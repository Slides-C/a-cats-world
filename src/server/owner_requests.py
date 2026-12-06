"""Requests from the cats to the human owner: things only a human can do (accounts, domain, keys, funding, approvals of real money).
Stored in data/requests.jsonl (one JSON object per line; the whole file is rewritten on change, it stays small).
Similar open requests are merged (votes go up instead of duplicates). Served read-only at /api/requests with a daily digest.
Nothing is emailed or posted from here."""
import datetime, json, os, re, threading, time

HOME_TZ = datetime.timezone(datetime.timedelta(hours=8))
KINDS = ('account', 'domain', 'keys', 'funding', 'approval', 'purchase', 'content', 'other')
PRIOS = ('high', 'normal', 'low')
BLOCK = re.compile(r"(private key|seed phrase|mnemonic|password|-----BEGIN|xai-[A-Za-z0-9]{6,}|sk-[A-Za-z0-9]{6,}|[1-9A-HJ-NP-Za-km-z]{40,44}|\bf+u+c+k|\bshit)", re.I)
STOP = set('a an the to for of and or my our me us we i you your please need needs can could would get set up setup on in with so it is be this that'.split())

def tt(s, n):
    if not isinstance(s, str): return ''
    s = ' '.join(s.replace('\n', ' ').split()).strip().strip('"')
    if BLOCK.search(s): return ''
    return s[:n]

def words(s): return {w for w in re.findall(r'[a-z0-9]+', s.lower()) if w not in STOP and len(w) > 2}

# things the owner already set up (22 Nov 2026): asks that only mention these are rejected
KNOWN = set("""etsy gumroad canva substack twitter tiktok youtube instagram paypal shop shops seller sellers account accounts store listing listings product products
integration verified verification verify fully live active already ready blocked none new current currently queued access upload uploads tools tool confirm confirmation
approval flow final tweaks any wider reach expanding beyond gumroads payout payouts digital sales via real job real_job if not using test well done check open opens""".split())
def novel(s): return words(s) - KNOWN

def similar(a, b):
    A, B = words(a), words(b)
    if not A or not B: return False
    j = len(A & B) / len(A | B)
    return j >= 0.5 or (len(A & B) >= 3 and j >= 0.34)

class Requests:
    def __init__(self, data_dir, log):
        self.path = os.path.join(data_dir, 'requests.jsonl'); self.log = log; self.lock = threading.Lock(); self.items = []; self.seq = 0
        try:
            with open(self.path) as f:
                for line in f:
                    try: e = json.loads(line); self.items.append(e); self.seq = max(self.seq, int(e['id'][1:]))
                    except Exception: pass
        except FileNotFoundError: pass
        try: self.mtime = os.path.getmtime(self.path)
        except Exception: self.mtime = 0

    def _reload_if_edited(self):
        """the owner (or the parent bot) may edit status lines by hand: pick that up"""
        try: m = os.path.getmtime(self.path)
        except Exception: return
        if m != self.mtime:
            self.items = []
            with open(self.path) as f:
                for line in f:
                    try: e = json.loads(line); self.items.append(e); self.seq = max(self.seq, int(e['id'][1:]))
                    except Exception: pass
            self.mtime = m

    def _save(self):
        tmp = self.path + '.tmp'
        with open(tmp, 'w') as f:
            for e in self.items: f.write(json.dumps(e, ensure_ascii=False) + '\n')
        os.replace(tmp, self.path); self.mtime = os.path.getmtime(self.path)

    def open_for(self, cid): 
        with self.lock: return [e for e in self.items if e['status'] == 'open' and (e['cat'] == cid or cid in e.get('also', []))]

    def filed_today(self, cid):
        d = datetime.datetime.now(HOME_TZ).strftime('%Y-%m-%d')
        with self.lock: return sum(1 for e in self.items if e['cat'] == cid and e.get('day') == d)

    def file(self, cid, req, src='ai', w=None):
        """returns (entry, merged: bool) or (None, error)"""
        if not isinstance(req, dict): return None, 'request needs {title, why, priority, kind}'
        title = tt(req.get('title'), 90); why = tt(req.get('why'), 260)
        if not title or not why: return None, 'request needs a title and why (no keys, passwords or seed phrases)'
        prio = str(req.get('priority') or 'normal').lower(); prio = prio if prio in PRIOS else 'normal'
        kind = str(req.get('kind') or 'other').lower(); kind = kind if kind in KINDS else 'other'
        now = int(time.time())
        if len(novel(title.replace('Set up:', ''))) < 2:
            return None, 'already set up: the X account, Etsy shop, Gumroad, Canva, Substack, PayPal and Static\'s clip accounts all exist, so this was not filed'
        with self.lock:
            self._reload_if_edited()
            for e in self.items:
                if e['status'] != 'open' and now - int(e.get('last_ts') or e.get('ts') or 0) < 30 * 86400 and similar(e['title'], title):
                    return None, f"this was already answered ({e['id']}: {e['status']}" + (f", {e['owner_note']}" if e.get('owner_note') else '') + ')'
            for e in self.items:
                if e['status'] == 'open' and (similar(e['title'], title) or similar(e['title'] + ' ' + e['why'], title + ' ' + why) and kind == e['kind']):
                    if cid != e['cat'] and cid not in e.setdefault('also', []): e['also'].append(cid)
                    e['votes'] = e.get('votes', 1) + 1; e['last_ts'] = now
                    if PRIOS.index(prio) < PRIOS.index(e['priority']): e['priority'] = prio
                    self._save(); return e, True
            self.seq += 1
            e = {'id': f'r{self.seq}', 'ts': now, 'last_ts': now, 'day': datetime.datetime.now(HOME_TZ).strftime('%Y-%m-%d'), 'w': w, 'cat': cid, 'title': title, 'why': why,
                 'priority': prio, 'kind': kind, 'status': 'open', 'votes': 1, 'also': [], 'src': src, 'ref': tt(str(req.get('ref') or ''), 40) or None, 'owner_note': None}
            self.items.append(e)
            if len(self.items) > 300:
                closed = [x for x in self.items if x['status'] != 'open']
                for x in closed[:len(self.items) - 300]: self.items.remove(x)
            self._save(); return e, False

    def public(self, status=None, cat=None):
        with self.lock:
            self._reload_if_edited(); items = list(self.items)
        rank = lambda e: (PRIOS.index(e['priority']), -e.get('votes', 1), -e['ts'])
        sel = [e for e in items if (not status or e['status'] == status) and (not cat or e['cat'] == cat or cat in e.get('also', []))]
        opn = sorted([e for e in items if e['status'] == 'open'], key=rank)
        return {'open': len(opn), 'items': sorted(sel, key=lambda e: (e['status'] != 'open',) + rank(e)), 'digest': self.digest(opn),
                'how_to_close': "Owner: set status to 'done' or 'declined' (and owner_note) on the line in data/requests.jsonl; the cats see it on their next decision."}

    def digest(self, opn=None):
        if opn is None:
            with self.lock: opn = sorted([e for e in self.items if e['status'] == 'open'], key=lambda e: (PRIOS.index(e['priority']), -e.get('votes', 1)))
        now = time.time(); new = [e for e in opn if now - e['ts'] < 86400]
        lines = [f"{len(opn)} open request(s) from the cats ({len(new)} new in the last 24h)."]
        for p in PRIOS:
            g = [e for e in opn if e['priority'] == p]
            if not g: continue
            lines.append(f"{p.upper()}:")
            for e in g[:12]:
                who = e['cat'].capitalize() + (' +' + ', '.join(x.capitalize() for x in e['also']) if e.get('also') else '')
                lines.append(f"- [{e['id']}] {e['title']} ({e['kind']}, {who}): {e['why']}")
        return {'date': datetime.datetime.now(HOME_TZ).strftime('%Y-%m-%d'), 'generated_local': datetime.datetime.now(HOME_TZ).strftime('%Y-%m-%d %H:%M'), 'text': '\n'.join(lines),
                'counts': {p: sum(1 for e in opn if e['priority'] == p) for p in PRIOS}, 'new_24h': len(new)}
