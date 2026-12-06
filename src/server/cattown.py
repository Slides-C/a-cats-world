#!/usr/bin/env python3
"""A Cats World - authoritative world server + static site. Python stdlib only.
SIMULATION / PAPER ONLY: no wallet, no transactions, no real money. Secrets come from the environment and are never served.

Public edition: the town engine, the cats' brains and budget, research, team requests, collaboration and the site.
Monocle's paper-trading desk plugs in through world.desk (see paper_desk.py); this edition ships a no-op desk."""
import gzip, json, mimetypes, os, re as _re, signal, sys, threading, time, urllib.parse
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import world as W_
from brain import Brain
from world_defs import CAT_IDS
from paper_desk import PaperDesk
import public_filter
import letter as _letter

PUBLIC = os.path.realpath(os.environ.get('CATTOWN_PUBLIC', os.path.join(HERE, '..', 'public')))
DATA = os.environ.get('CATTOWN_DATA', os.path.join(HERE, '..', 'data'))
HOST = os.environ.get('CATTOWN_HOST', '0.0.0.0'); PORT = int(os.environ.get('CATTOWN_PORT', '8080'))
RATE = float(os.environ.get('CATTOWN_RATE', '1.0'))  # world minutes per real second (1.0 = 24-minute world day)
os.makedirs(DATA, exist_ok=True)

def log(*a):
    print(time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()), *a, flush=True)

world = W_.World(DATA, log, rate=RATE, start_w=float(os.environ['CATTOWN_START_W']) if os.environ.get('CATTOWN_START_W') else None)
world.desk = PaperDesk()   # swap in your own desk object with the same methods to give Monocle a practice book
brain = Brain(world, DATA, log, os.environ.get('XAI_API_KEY', ''), os.environ.get('CATTOWN_LLM_URL', 'https://api.x.ai/v1/chat/completions'),
              os.environ.get('CATTOWN_MODEL', 'grok-4.20-0309-non-reasoning'), float(os.environ.get('CATTOWN_DAILY_CAP_USD', '3.0')),
              float(os.environ.get('CATTOWN_PRICE_IN', '1.25')) / 1e6, float(os.environ.get('CATTOWN_PRICE_CACHED', '0.20')) / 1e6,
              float(os.environ.get('CATTOWN_PRICE_OUT', '2.50')) / 1e6, rpm=int(os.environ.get('CATTOWN_RPM', '6')),
              research_cap_usd=float(os.environ.get('CATTOWN_RESEARCH_CAP_USD', '5.0')))
world.brain = brain

from thoughts import ThoughtLog
thoughts = ThoughtLog(DATA); world.thoughts = thoughts
from visitors import Visitors
visitors = Visitors(DATA); world.visitors = visitors
import economy as _econ
from ledgerlog import LedgerLog
ledgerlog = LedgerLog(DATA, log)
try: ledgerlog.seed(world.s.get('econ'), world.s.get('W'), RATE)
except Exception as _e: log('ledgerlog: seed failed', type(_e).__name__)
_econ.SINK = ledgerlog.add
from research import Research
from owner_requests import Requests
research = Research(DATA, log); world.research = research
requests_box = Requests(DATA, log); world.requests = requests_box
def _research_done(cid, e):
    with world.lock:
        c = world.s['cats'].get(cid)
        if e.get('ok'):
            if e['kind'] == 'search':
                txt = f"Searched the web for “{e['query']}”: " + '; '.join(r['title'][:70] for r in e['results'][:3])
            else:
                txt = f"Read {e.get('title') or 'a page'} ({urllib.parse.urlsplit(e['url']).hostname})"
            if c: world.mem(c, ('searched: ' + e['query']) if e['kind'] == 'search' else ('read: ' + (e.get('title') or e['url'])[:60]))
        else:
            txt = f"Web research didn't work ({e.get('error')}): " + (e.get('query') or e.get('url') or '')
        world.th(cid, 'research', txt, e.get('src', 'ai'), query=e.get('query'), url=e.get('url'), why=e.get('why'), research_id=e['id'], ok=e.get('ok'))
research.on_done = _research_done
log('research:', 'on' if research.on else 'off', 'per cat/day', research.per_cat, 'team/day', research.team_cap)
from support import Support
support = Support(DATA, log, brain.killed)
log('support:', support.health()['delivery'])

# Cat-to-cat collaboration: real AI exchanges, named strategies and team meetings, billed per cat inside the one team cap
from collab import Collab
collab = Collab(world, brain, DATA, log); world.collab = collab
threading.Thread(target=collab.run_forever, daemon=True).start()
log('cattown: start', W_.fmt(world.s['W']), 'rate', RATE, 'llm', 'on' if (os.environ.get('XAI_API_KEY') or os.environ.get('GEMINI_API_KEY')) else 'off')

_snap = {'t': 0, 'body': b''}
def state_json():
    now = time.time()
    if now - _snap['t'] > 0.4:
        snap = world.snapshot(); snap['visitors'] = visitors.public()
        _snap['body'] = json.dumps(snap, separators=(',', ':'), ensure_ascii=False).encode(); _snap['t'] = now
    return _snap['body']

EMAIL_RE = _re.compile(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$")
_contact = {'t': 0, 'v': None}
def contact_public():
    """Public town contact config from data/contact.json (one shared town email + optional public links). Only whitelisted, validated fields are served."""
    now = time.time()
    if now - _contact['t'] < 10 and _contact['v'] is not None: return _contact['v']
    try:
        with open(os.path.join(DATA, 'contact.json')) as f: c = json.load(f)
    except Exception: c = {}
    em = str(c.get('town_email') or '').strip()
    links = c.get('links') if isinstance(c.get('links'), dict) else {}
    out = {'town_email': em if EMAIL_RE.match(em) else None,
           'links': {k: str(links[k]).strip() for k in ('x', 'pinterest', 'shop', 'newsletter') if str(links.get(k) or '').startswith('https://')}}
    _contact.update(t=now, v=out); return out

POST_ROUTES = {'/api/support', '/api/letter/join'}
STATIC_EXT = {'.webmanifest', '.html', '.js', '.css', '.png', '.jpg', '.jpeg', '.ttf', '.woff2', '.svg', '.ico', '.webp', '.txt', '.xml'}

def OLD_UI_REDIRECT(path):
    """Retired routes: redirect to the current pages."""
    if path in ('/index.html',): return '/'
    if path in ('/builds', '/builds/'): return '/built/'
    if path == '/data' or path.startswith('/data/'): return '/'
    if path in ('/cat/monocle', '/cat/monocle/'): return '/monocle.html'
    return None

def _json_file(path, default):
    try:
        with open(path) as f: return json.load(f)
    except Exception: return default

def site_visits_public():
    """Aggregate page views from the privacy-safe web server log (built by site_visits.py). No IPs or browser details exist to share."""
    return _json_file(os.path.join(DATA, 'site_visits.json'), {'today': {'views': 0}, 'note': 'not ready yet'})

def cron_health_public():
    """Scheduled-job status (written by cron_health.py): job, state, last success. No log text."""
    return _json_file(os.path.join(PUBLIC, 'status', 'cron_health.json'), {'overall': 'unknown', 'note': 'not ready yet'})


class H(BaseHTTPRequestHandler):
    server_version = 'ACatsWorld/3'; sys_version = ''
    def log_message(self, *a): pass

    def _send(self, code, body, ctype='application/json; charset=utf-8', cache='no-store'):
        try:
            _p = self.path.split('?', 1)[0]
            _ip = self.client_address[0]
            _internal = _ip in ('127.0.0.1', '::1') and not self.headers.get('X-Forwarded-For')
            if ctype.startswith('application/json') and _p.startswith('/api/') and not _internal and self.command in ('GET', 'HEAD'):
                body = public_filter.filter_body(_p, body)
        except Exception as _e:
            log('public filter', type(_e).__name__)
        if 'gzip' in (self.headers.get('Accept-Encoding') or '') and len(body) > 1200 and (ctype.startswith('application/json') or ctype.startswith('text') or 'javascript' in ctype):
            body = gzip.compress(body, 5); enc = True
        else: enc = False
        self.send_response(code)
        self.send_header('Content-Type', ctype); self.send_header('Content-Length', str(len(body))); self.send_header('Cache-Control', cache)
        self.send_header('X-Content-Type-Options', 'nosniff'); self.send_header('Referrer-Policy', 'no-referrer')
        if enc: self.send_header('Content-Encoding', 'gzip')
        self.end_headers()
        if self.command != 'HEAD': self.wfile.write(body)

    def _json(self, obj, code=200): self._send(code, json.dumps(obj, separators=(',', ':'), ensure_ascii=False).encode())

    def _qs(self):
        qs = urllib.parse.parse_qs(urllib.parse.urlsplit(self.path).query)
        return lambda k: (qs.get(k) or [None])[0]

    def do_HEAD(self): self.do_GET()

    def do_GET(self):
        try:
            path = self.path.split('?', 1)[0]
            if path == '/api/letter/count': return self._json({'n': _letter.count()})
            if path == '/letter/unsubscribe':
                _ok = _letter.unsubscribe(urllib.parse.parse_qs(self.path.partition('?')[2]).get('t', [''])[0])
                _m = 'You are unsubscribed. The cats will miss you, and you will not get any more letters.' if _ok else 'That link is not valid any more.'
                return self._send(200, ('<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Cats letter</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap"><body style="margin:0;min-height:100vh;font:17px Inter,system-ui,sans-serif;color:#fff;text-align:center;padding:15vh 20px;box-sizing:border-box;background:linear-gradient(rgba(14,8,24,.62),rgba(14,8,24,.78)),url(/assets/town/still-port-860.webp) center/cover fixed"><div style="max-width:520px;margin:0 auto;padding:28px 24px;border-radius:18px;background:rgba(22,15,30,.55);border:1px solid rgba(255,255,255,.15);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)"><h1 style="font-size:22px;line-height:1.35;margin:0 0 18px">' + _m + '</h1><p style="margin:0"><a href="/#town" style="display:inline-block;padding:10px 18px;border-radius:999px;background:linear-gradient(135deg,#ff5fa2,#d6457f);color:#fff;text-decoration:none;font-weight:700">Return to town</a></p></div>').encode(), 'text/html; charset=utf-8')
            if path == '/api/state':
                brain.last_view = time.time()
                try: visitors.hit(self.client_address[0], self.headers.get('User-Agent'))
                except Exception: pass
                return self._send(200, state_json())
            if path.startswith('/api/cat/'):
                cid = path[9:]
                d = world.cat_detail(cid) if cid in CAT_IDS else None
                return self._json(d) if d else self._json({'error': 'not found'}, 404)
            if path == '/api/builds': return self._json(world.public_builds())
            if path == '/api/chronicle': return self._json(world.chronicle())
            if path == '/api/economy': return self._json(world.economy())
            if path == '/api/ventures': return self._json(world.ventures())
            if path == '/api/contact': return self._json(contact_public())
            if path == '/api/support/token': return self._json({'token': support.token(), 'topics': list(__import__('support').TOPICS)})
            if path == '/api/ledger':
                c = self._qs()('cat')
                if c is not None and c not in CAT_IDS: return self._json({'error': 'unknown cat'}, 404)
                return self._json(ledgerlog.summary(c))
            if path == '/api/site-visits': return self._json(site_visits_public())
            if path == '/api/cron-health': return self._json(cron_health_public())
            if path in ('/api/requests', '/api/research'):
                g = self._qs()
                if g('cat') and g('cat') not in CAT_IDS: return self._json({'error': 'unknown cat'}, 404)
                if path == '/api/requests': return self._json(requests_box.public(g('status'), g('cat')))
                return self._json(research.public(g('cat'), g('limit') or 40))
            if path == '/api/thoughts':
                g = self._qs()
                try: before = int(g('before')) if g('before') else None
                except ValueError: before = None
                res = thoughts.query(g('cat'), g('type'), g('q'), g('src'), before, g('limit') or 50)
                res['items'] = [dict(e, text=public_filter.tidy_thought(e.get('text'))) for e in res.get('items') or []]
                return self._json(res)
            if path == '/api/monocle':
                with world.lock: return self._json(world.desk.public(world))
            if path == '/api/collab':
                return self._json(collab.public())
            if path == '/api/health':
                with world.lock:
                    return self._json({'ok': True, 'world': W_.fmt(world.s['W']), 'ai': brain.status(), 'structures': len(world.s['structures']),
                                       'research': research.public(limit=1)['today'], 'requests_open': requests_box.public()['open'], 'support': support.health()})
            if path.startswith('/api/'): return self._json({'error': 'not found'}, 404)
            _r = OLD_UI_REDIRECT(path)  # old UI routes -> 301 to the new pages
            if _r:
                self.send_response(301); self.send_header('Location', _r); self.send_header('Content-Length', '0'); self.send_header('Cache-Control', 'no-cache'); self.end_headers(); return
            if path == '/': path = '/index.html'
            elif path.endswith('/'): path += 'index.html'
            elif '.' not in os.path.basename(path) and os.path.isdir(os.path.realpath(os.path.join(PUBLIC, path.lstrip('/')))) and os.path.realpath(os.path.join(PUBLIC, path.lstrip('/'))).startswith(PUBLIC + os.sep):
                self.send_response(301); self.send_header('Location', path + '/'); self.send_header('Content-Length', '0'); self.end_headers(); return
            fp = os.path.realpath(os.path.join(PUBLIC, path.lstrip('/')))
            ext = os.path.splitext(fp)[1].lower()
            if not fp.startswith(PUBLIC + os.sep) or ext not in STATIC_EXT or os.path.basename(fp).startswith('.') or not os.path.isfile(fp):
                return self._send(404, b'not found', 'text/plain; charset=utf-8')
            ctype = mimetypes.guess_type(fp)[0] or 'application/octet-stream'
            if ctype.startswith('text/') or ctype in ('application/javascript', 'text/javascript'): ctype += '; charset=utf-8'
            with open(fp, 'rb') as f: body = f.read()
            self._send(200, body, ctype, 'no-cache' if ext in ('.html', '.js', '.css') else 'public, max-age=3600')
        except (BrokenPipeError, ConnectionResetError): pass
        except Exception as e:
            import traceback as _tb
            _fr = _tb.extract_tb(e.__traceback__)[-1] if e.__traceback__ else None
            log('http error', type(e).__name__, self.path.split('?', 1)[0][:80], (f"{os.path.basename(_fr.filename)}:{_fr.lineno} {_fr.name}" if _fr else ''), str(e)[:120])
            try: self._json({'error': 'server error'}, 500)
            except Exception: pass


    def do_POST(self):
        try:
            path = self.path.split('?', 1)[0]
            if path not in POST_ROUTES: return self._send(405, b'method not allowed', 'text/plain')
            if not (self.headers.get('Content-Type') or '').lower().startswith('application/json'): return self._json({'ok': False, 'error': 'Bad request.'}, 415)
            org = self.headers.get('Origin')
            if org and urllib.parse.urlsplit(org).netloc != (self.headers.get('Host') or ''): return self._json({'ok': False, 'error': 'Bad origin.'}, 403)
            try: n = int(self.headers.get('Content-Length') or 0)
            except ValueError: n = 0
            if n <= 0 or n > 8000: return self._json({'ok': False, 'error': 'Message is too long.' if n > 8000 else 'Bad request.'}, 413 if n > 8000 else 400)
            raw = self.rfile.read(n)
            if path == '/api/letter/join':
                try: body = json.loads(raw)
                except Exception: body = None
                if not isinstance(body, dict): return self._json({'ok': False, 'error': 'Bad request.'}, 400)
                ip = self.client_address[0]
                if ip in ('127.0.0.1', '::1') and self.headers.get('X-Forwarded-For'): ip = self.headers.get('X-Forwarded-For').split(',')[-1].strip()[:64]
                code, out = _letter.join(ip, body)
                return self._json(out, code)
            code, out = support.submit(self.client_address[0], raw, self.headers.get('User-Agent') or '')
            return self._json(out, code)
        except (BrokenPipeError, ConnectionResetError): pass
        except Exception as e:
            log('http error', type(e).__name__, self.path.split('?', 1)[0][:80], str(e)[:120])
            try: self._json({'ok': False, 'error': 'server error'}, 500)
            except Exception: pass
    def do_PUT(self): self._send(405, b'method not allowed', 'text/plain')
    do_DELETE = do_PATCH = do_PUT

def sim_loop():
    last = time.time(); last_save = last
    while True:
        time.sleep(0.25)
        now = time.time(); dt = min(5.0, now - last); last = now
        try: world.tick(dt)
        except Exception as e:
            import traceback; log('tick error', ''.join(traceback.format_exception(e))[-1500:])
        if now - last_save > 15:
            last_save = now
            try: world.save(); brain.save(); visitors.save()
            except Exception as e: log('save error', repr(e))

def shutdown(*_):
    log('cattown: stopping, saving world')
    try: world.save(); brain.save(); visitors.save()
    finally: os._exit(0)

if __name__ == '__main__':
    signal.signal(signal.SIGTERM, shutdown); signal.signal(signal.SIGINT, shutdown)
    threading.Thread(target=sim_loop, daemon=True).start()
    srv = ThreadingHTTPServer((HOST, PORT), H); srv.daemon_threads = True
    log(f'cattown: listening on {HOST}:{PORT}')
    srv.serve_forever()
