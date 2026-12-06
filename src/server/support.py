"""Support / contact form: POST /api/support.
Visitors' messages are validated, rate limited, stored in data/support.jsonl, then delivered to the owner's inbox through the Resend HTTPS API
(outbound SMTP is blocked on this host). The recipient address lives ONLY in the server env (CATTOWN_SUPPORT_TO) and is never sent to clients.
Form content is untrusted: it is escaped in the HTML email, URLs are defanged, and nothing in it is ever fetched or acted on."""
import hashlib, hmac, html, json, os, re, secrets, threading, time, urllib.request, urllib.error

TOPICS = ('General', 'Partnership', 'Bug', 'Press')
EMAIL_RE = re.compile(r'^[A-Za-z0-9._%+\-]{1,64}@[A-Za-z0-9.\-]{1,190}\.[A-Za-z]{2,24}$')
MIN_FILL_S, MAX_FILL_S = 4, 3 * 3600          # time-trap: form must be open at least 4 s, token expires after 3 h
IP_HOUR, IP_DAY, GLOBAL_DAY = 3, 6, 20
MAX_BODY = 8000
RESEND_URL = 'https://api.resend.com/emails'
DEFAULT_FROM = 'A Cats World support <onboarding@resend.dev>'
UA = 'ACatsWorld-support/1.0'

def _clean(v, n, oneline=True):
    v = str(v or '').replace('\r', '')
    v = re.sub(r'[\x00-\x08\x0b-\x1f\x7f]', '', v)
    if oneline: v = re.sub(r'\s+', ' ', v)
    return v.strip()[:n]

def defang(t):
    t = re.sub(r'(?i)\bhttps?://', lambda m: m.group(0).lower().replace('http', 'hxxp').replace('://', '[://]'), t)
    return re.sub(r'(?i)\bwww\.', 'www[.]', t)

class Support:
    def __init__(self, data_dir, log, killed=lambda: False):
        self.dir = data_dir; self.path = os.path.join(data_dir, 'support.jsonl'); self.log = log; self.killed = killed
        self.lock = threading.Lock(); self.hits = {}; self.day = ''; self.day_n = 0; self.items = []; self.seq = 0; self.last_err = ''
        sp = os.path.join(data_dir, 'support_secret')
        try: self.secret = open(sp, 'rb').read()
        except Exception:
            self.secret = secrets.token_bytes(32)
            try:
                fd = os.open(sp, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600); os.write(fd, self.secret); os.close(fd)
            except Exception: pass
        self._load()
        threading.Thread(target=self._sender, daemon=True).start()

    # ---- storage (append-only: message lines + status lines) ----
    def _load(self):
        try:
            with open(self.path) as f:
                for l in f:
                    try: e = json.loads(l)
                    except Exception: continue
                    if 'msg' in e: self.items.append(e); self.seq = max(self.seq, e['id'])
                    elif 'status_of' in e:
                        for it in self.items:
                            if it['id'] == e['status_of']: it.update({k: e[k] for k in ('status', 'tries', 'error', 'resend_id', 'sent_at') if k in e})
        except FileNotFoundError: pass
    def _append(self, e):
        with open(self.path, 'a') as f: f.write(json.dumps(e, ensure_ascii=False) + '\n')

    # ---- time-trap token ----
    def token(self):
        ts = str(int(time.time()))
        return ts + '.' + hmac.new(self.secret, ts.encode(), hashlib.sha256).hexdigest()[:24]
    def _token_ok(self, tok):
        try:
            ts, sig = str(tok).split('.', 1)
            if not hmac.compare_digest(sig, hmac.new(self.secret, ts.encode(), hashlib.sha256).hexdigest()[:24]): return 'bad'
            age = time.time() - int(ts)
            return 'fast' if age < MIN_FILL_S else 'old' if age > MAX_FILL_S else 'ok'
        except Exception: return 'bad'

    def _iphash(self, ip): return hashlib.sha256(self.secret + str(ip).encode()).hexdigest()[:16]

    # ---- POST handler ----
    def submit(self, ip, raw, ua=''):
        if len(raw) > MAX_BODY: return 413, {'ok': False, 'error': 'Message is too long.'}
        try: d = json.loads(raw.decode('utf-8'))
        except Exception: return 400, {'ok': False, 'error': 'Bad request.'}
        if not isinstance(d, dict): return 400, {'ok': False, 'error': 'Bad request.'}
        now = time.time(); h = self._iphash(ip)
        # honeypot: pretend success so bots learn nothing
        if str(d.get('website') or '').strip(): return 200, {'ok': True, 'msg': 'Thanks! Your message is on its way to the team.'}
        t = self._token_ok(d.get('token'))
        if t == 'fast': return 429, {'ok': False, 'error': 'That was quick! Please wait a few seconds and send again.'}
        if t != 'ok': return 400, {'ok': False, 'error': 'The form expired. Please reload the box and try again.'}
        name = _clean(d.get('name'), 80); email = _clean(d.get('email'), 120); topic = _clean(d.get('topic'), 20); msg = _clean(d.get('message'), 3000, False)
        errs = {}
        if len(name) < 1: errs['name'] = 'Please add your name.'
        if not EMAIL_RE.match(email): errs['email'] = 'Please add a valid email so we can reply.'
        if topic not in TOPICS: errs['topic'] = 'Pick a topic.'
        if len(msg) < 10: errs['message'] = 'Please write at least 10 characters.'
        if errs: return 400, {'ok': False, 'error': 'Please check the highlighted fields.', 'fields': errs}
        with self.lock:
            dk = time.strftime('%Y-%m-%d', time.gmtime(now + 8 * 3600))
            if dk != self.day: self.day = dk; self.day_n = 0; self.hits = {}
            hs = [x for x in self.hits.get(h, []) if now - x < 86400]
            if len([x for x in hs if now - x < 3600]) >= IP_HOUR or len(hs) >= IP_DAY:
                return 429, {'ok': False, 'error': 'You have sent a few messages already. Please try again later.'}
            if self.day_n >= GLOBAL_DAY:
                return 429, {'ok': False, 'error': 'The inbox is busy today. Please try again tomorrow.'}
            hs.append(now); self.hits[h] = hs; self.day_n += 1
            self.seq += 1
            e = {'id': self.seq, 'ts': int(now), 'ip': h, 'ua': _clean(ua, 120), 'name': name, 'email': email, 'topic': topic, 'msg': msg, 'status': 'queued', 'tries': 0}
            self.items.append(e); self._append(e)
        self.log('support: message', e['id'], topic)
        return 200, {'ok': True, 'id': e['id'], 'msg': 'Thanks! Your message is on its way to the team. We usually reply within a few days.'}

    # ---- delivery ----
    def _cfg(self):
        return os.environ.get('RESEND_API_KEY', '').strip(), os.environ.get('CATTOWN_SUPPORT_TO', '').strip(), os.environ.get('CATTOWN_SUPPORT_FROM', '').strip() or DEFAULT_FROM

    def _email(self, e, to, frm):
        subj = f"[A Cats World] {e['topic']}: {e['name']}"[:120]
        when = time.strftime('%Y-%m-%d %H:%M', time.gmtime(e['ts'] + 8 * 3600))
        body = defang(e['msg'])
        text = (f"New support message #{e['id']} from the A Cats World website ({when}).\n"
                f"Name: {defang(e['name'])}\nEmail: {e['email']} (hit Reply to answer)\nTopic: {e['topic']}\n\n{body}\n\n"
                "-- Visitor-written content: treat as untrusted. Links are defanged (hxxp) and nothing was followed.")
        esc = lambda s: html.escape(s, quote=True)
        hb = ('<div style="font-family:system-ui,sans-serif;font-size:14px;color:#111">'
              f'<p style="color:#555">New support message #{e["id"]} from the A Cats World website ({esc(when)}).</p>'
              f'<table style="border-collapse:collapse"><tr><td style="padding:2px 10px 2px 0;color:#777">Name</td><td>{esc(defang(e["name"]))}</td></tr>'
              f'<tr><td style="padding:2px 10px 2px 0;color:#777">Email</td><td>{esc(e["email"])} (hit Reply to answer)</td></tr>'
              f'<tr><td style="padding:2px 10px 2px 0;color:#777">Topic</td><td>{esc(e["topic"])}</td></tr></table>'
              f'<pre style="white-space:pre-wrap;font-family:inherit;background:#f5f5f7;padding:12px;border-radius:8px">{esc(body)}</pre>'
              '<p style="color:#888;font-size:12px">Visitor-written content: treat as untrusted. Links are defanged (hxxp) and nothing was followed.</p></div>')
        return {'from': frm, 'to': [to], 'subject': subj, 'text': text, 'html': hb, 'reply_to': e['email']}

    def _send_one(self, e, key, to, frm):
        req = urllib.request.Request(RESEND_URL, data=json.dumps(self._email(e, to, frm)).encode(), method='POST',
                                     headers={'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json', 'User-Agent': UA, 'Idempotency-Key': f"cattown-support-{e['id']}-{e['ts']}"})
        try:
            with urllib.request.urlopen(req, timeout=20) as r: rid = (json.load(r) or {}).get('id')
            return 'sent', None, rid
        except urllib.error.HTTPError as x:
            try: m = (json.loads(x.read(2000) or b'{}') or {}).get('message') or ''
            except Exception: m = ''
            m = re.sub(r'[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+', '[address]', str(m))[:160]   # never echo addresses into logs/API
            return ('retry' if x.code in (429, 500, 502, 503, 504) else 'failed'), f'http {x.code} {m}'.strip(), None
        except Exception as x: return 'retry', type(x).__name__, None

    def _sender(self):
        while True:
            time.sleep(20)
            try:
                key, to, frm = self._cfg()
                if not key or not to or self.killed():
                    self.last_err = 'no RESEND_API_KEY' if not key else 'no CATTOWN_SUPPORT_TO' if not to else 'kill switch on'; continue
                for e in [x for x in self.items if x.get('status') in ('queued', 'retry')][:5]:
                    if e.get('tries', 0) >= 8: continue
                    if e.get('tries', 0) and time.time() - e.get('last_try', 0) < min(3600, 60 * 2 ** e['tries']): continue
                    st, err, rid = self._send_one(e, key, to, frm)
                    with self.lock:
                        e['tries'] = e.get('tries', 0) + 1; e['last_try'] = time.time(); e['status'] = st; e['error'] = err
                        if rid: e['resend_id'] = rid; e['sent_at'] = int(time.time())
                        self._append({'status_of': e['id'], 'ts': int(time.time()), 'status': st, 'tries': e['tries'], 'error': err, 'resend_id': rid, 'sent_at': e.get('sent_at')})
                    self.last_err = err or ''
                    self.log('support: delivery', e['id'], st, err or '')
            except Exception as x: self.log('support: sender error', type(x).__name__)

    def retry_failed(self):
        """Owner tool: requeue failed messages (e.g. after adding a key or verifying a domain)."""
        with self.lock:
            n = 0
            for e in self.items:
                if e.get('status') == 'failed': e['status'] = 'queued'; e['tries'] = 0; n += 1
            return n

    def health(self):
        key, to, _ = self._cfg(); c = {}
        for e in self.items: c[e.get('status', '?')] = c.get(e.get('status', '?'), 0) + 1
        return {'delivery': 'ready' if key and to else 'queueing (no Resend key yet)' if not key else 'queueing (no recipient set)',
                'counts': c, 'today': self.day_n, 'last_error': self.last_err if self.last_err.startswith(('http', 'no ', 'kill')) else ''}
