"""A Cats World - authoritative simulation. Everything is a SIMULATION: no real money, no real tokens."""
import json, math, os, random, re, threading, time
from world_defs import *
import economy as E
import datetime as _dt
_HOME_TZ = _dt.timezone(_dt.timedelta(hours=8))   # star-import skips underscore names, so define here


def hod(W): return (W / 60.0) % 24
def fmt(W):
    m = int(W % 1440); return f"Day {real_day()} {m // 60:02d}:{m % 60:02d}"
def hm(W):
    m = int(W % 1440); return f"{m // 60:02d}:{m % 60:02d}"
def in_hours(h, a, b): return (a <= h < b) if a <= b else (h >= a or h < b)
def part_of_day(h):
    return 'night' if h < 5 or h >= 21 else 'early morning' if h < 8 else 'morning' if h < 12 else 'afternoon' if h < 17 else 'evening'
def h_ok(h): return 9 <= h < 21

def clamp(v, a, b): return a if v < a else b if v > b else v
def nm(cid): return CATS[cid]['name'] if cid in CATS else 'Town'

MAX_DECOR = 3   # most decorations one build can carry

_SIM_THOUGHT = re.compile(r"^The town could use .+\. I'll build one!?\.?$", re.I)

def is_simulated_build(b):
    """True for the Nov 17 rules-autopilot builds (canned thought, no AI src)."""
    if not isinstance(b, dict):
        return False
    if b.get('src') == 'ai':
        return False
    thought = (b.get('thought') or '').strip()
    if _SIM_THOUGHT.match(thought):
        return True
    reason = b.get('retired_reason') or ''
    if reason.startswith('Cleared from town in the Nov 28, 2026 tidy-up'):
        return True
    return False


def wb(t, n):
    """Trim text to n chars at a word boundary."""
    t = t or ""
    if len(t) <= n: return t
    c = t[:n]
    if t[n] != " ":
        i = c.rfind(" ")
        if i > n * 0.5: c = c[:i]
    return c.rstrip(" ,;:-")


SCHED = {
 'orange': [(6, 10, {'read_news': 3, 'check_budget': 1, 'hang_out': 1, 'listen_music': 1}), (10, 14, {'listen_music': 3, 'read_news': 1, 'stroll': 1}),
            (14, 19, {'read_news': 2, 'listen_music': 2, 'stroll': 1, 'hang_out': 1}), (19, 23, {'dance': 3, 'listen_music': 1, 'hang_out': 1})],
 'monocle': [(6, 12, {'study': 4, 'hang_out': 1}), (12, 17, {'study': 3, 'stroll': 1, 'hang_out': 1}),
             (17, 22, {'hang_out': 2, 'stroll': 1, 'dance': 1, 'study': 1})],
 'buzz': [(8, 13, {'write_marketing': 3, 'hang_out': 1, 'stroll': 1}), (13, 19, {'write_marketing': 2, 'hang_out': 2, 'stroll': 1}),
          (19, 23, {'dance': 2, 'hang_out': 1, 'write_marketing': 1})],
 'fluff': [(8, 18, {'paint': 5, 'stroll': 1, 'hang_out': 1, 'check_budget': 1}), (18, 22, {'dance': 2, 'hang_out': 1, 'paint': 1})],
 'static': [(12, 18, {'practice': 3, 'stroll': 2, 'hang_out': 2}), (18, 4, {'dj_set': 6})],
 'calico': [(5, 12, {'fish': 5, 'check_budget': 1}), (12, 17, {'fish': 3, 'hang_out': 1}), (17, 21, {'fish': 2, 'hang_out': 1, 'dance': 1})],
 'sia': [(13, 19, {'read_star_charts': 3, 'stroll': 1, 'hang_out': 1}), (19, 7, {'stargaze': 6, 'read_star_charts': 1})],
}
ACTION_ACT = {'sleep': 'sleep', 'nap': 'nap', 'eat': 'cafe', 'hang_out': 'fountain', 'stroll': 'wander', 'check_budget': 'wallet',
              'listen_music': 'music', 'read_news': 'terminal', 'study': 'study',
              'paint': 'paint', 'dj_set': 'dj', 'practice': 'practice', 'fish': 'fish', 'stargaze': 'stargaze', 'read_star_charts': 'read',
              'dance': 'dance', 'chat': 'chat', 'invite': 'chat', 'build': 'build', 'work_on': 'build', 'upgrade': 'build',
              'enjoy': 'enjoy', 'decorate': 'enjoy', 'watch': 'watch', 'write_marketing': 'market'}
# Usual solo work, used when an AI decision fails so cats rest at their own spots — never the fountain.
OWN_WORK = {
    'fluff': ('paint',),
    'calico': ('fish',),
    'orange': ('read_news', 'listen_music'),
    'static': ('practice', 'dj_set'),
    'buzz': ('write_marketing',),
    'monocle': ('study',),
    'sia': ('stargaze', 'read_star_charts'),
}
INVITE_ACTS = ['chess', 'dj', 'stargaze', 'fish', 'paint', 'build', 'enjoy', 'hang_out']
BASE_REL = {('calico', 'monocle'): 35, ('orange', 'static'): 40, ('fluff', 'sia'): 35, ('fluff', 'orange'): 30, ('calico', 'orange'): 25}
SAYS = {
 'orange': ['vibes are immaculate', "snack o'clock?", 'gm gm', 'this track slaps', 'comfy day', 'love this town'],
 'monocle': ['hmm, noted.', 'small sizes, big lessons', 'back to the journal', 'patience pays', 'interesting pattern...'],
 'fluff': ['the light is perfect!', "hold still, I'm sketching", 'so many colors', 'new mural soon?'],
 'static': ["tonight's gonna be loud", 'drop incoming', 'you coming to the club?', 'beats ready'],
 'calico': ['fish are biting', 'chess later?', 'quiet water, happy cat', 'one more cast'],
 'sia': ['clear skies tonight', 'Vega is so bright', 'look up sometime', 'so many stars'],
 'buzz': ['big news, folks!', 'that is a headline', 'smile for the post!', 'stay pawsome', 'what a town'],
}
RULE_QUERIES = {
    'orange': ['newsletter monetization beehiiv substack fees 2026', 'best selling notion templates niches 2026', 'how much do digital planners sell for etsy'],
    'fluff': ['etsy art print fees 2026', 'print on demand art prints margins', 'small business website design pricing freelancers'],
    'static': ['sell sample packs online platforms fees', 'royalty free music licensing marketplaces 2026', 'how much do event djs charge'],
    'calico': ['print on demand profit margins 2026', 'trending small shop products 2026', 'local services side hustle ideas demand'],
    'sia': ['bedtime story audio products demand 2026', 'printable habit tracker niches', 'how small teams plan product launches'],
    'buzz': ['grow x account from zero 2026 tactics', 'memecoin community marketing case studies', 'x ads cost per follower 2026'],
    'monocle': ['technical analysis basics for beginners', 'how traders keep a trading journal'],
}
REPLIES = ['haha yes!', 'same!', 'love that', 'for sure', 'meow!', "you're the best", 'good idea', "let's do it"]

class World:
    def __init__(self, data_dir, log, rate=1.0, start_w=None, first_build_factor=0.35):
        self.data_dir = data_dir; self.log = log; self.rate = rate
        self.lock = threading.RLock(); self.first_build_factor = first_build_factor
        os.makedirs(data_dir, exist_ok=True)
        self.path = os.path.join(data_dir, 'world.json')
        self.s = None
        if os.path.exists(self.path):
            try:
                self.s = json.load(open(self.path)); log('world: loaded', fmt(self.s['W']))
            except Exception as e:
                log('world: load failed, starting fresh', repr(e))
        if not self.s:
            self.s = self.fresh(start_w if start_w is not None else 7 * 60 + 20)
        self.brain = None; self.real = None; self.thoughts = None; self.marketer = None
        E.init(self.s); self.migrate()
        self.apply_struct_solids()

    def fresh(self, W):
        s = {'version': 3, 'W': float(W), 'seq': 0, 'cats': {}, 'structures': [], 'builds': [], 'feed': [], 'chronicle': [], 'games': {},
             }
        for i, (cid, c) in enumerate(CATS.items()):
            home = SPOTS[c['home']]
            rel = {o: {'score': BASE_REL.get(tuple(sorted((cid, o))), 20), 'note': ''} for o in CAT_IDS if o != cid}
            asleep = in_hours(hod(W), c['bed'], c['wake'])
            s['cats'][cid] = {'id': cid, 'pos': [home['x'], home['y']], 'walk': None, 'spot': dict(home), 'act': 'sleep', 'action': 'sleep',
                'act_t0': W, 'act_t1': W + (self.mins_until(W, c['wake']) if asleep else 1 + i * 4), 'arrived': True, 'data': {},
                'credits': c['budget'], 'thought': 'Zzz...', 'thought_src': 'rules', 'thought_t': W, 'goal': self.default_goal(cid),
                'habits': [], 'log': [], 'stm': [], 'ltm': [], 'summary': '', 'diary': [], 'rel': rel, 'built': [], 'invites': [],
                'lessons': [], 'pending': False, 'pending_since': 0, 'heard': None, 'stats': {}, 'events': [], 'dec': {'ai': 0, 'rules': 0}, 'last_ai': 0}
        self.chron(s, W, 'Day 1. A Cats World woke up: seven cats, one town, two goals ($1B market cap, $50k/month real revenue), every decision their own.', 'town')
        return s

    def migrate(self):
        s = self.s; W = s['W']; new = [cid for cid in CAT_IDS if cid not in s['cats']]
        if new:
            tmp = self.fresh(W)
            for cid in new:
                s['cats'][cid] = tmp['cats'][cid]
                for o in s['cats'].values():
                    if o['id'] != cid and cid not in o['rel']: o['rel'][cid] = {'score': 20, 'note': ''}
                self.chron(s, W, f"{nm(cid)} moved into town and opened the Marketing Kiosk on the plaza.", 'town', cid)
                self.feed(cid, f"{nm(cid)} moved into town!", 'town')
        s['econ'].setdefault('ventures', [])
        # 29 Nov 2026: the needs system (energy, hunger, social, mood) is gone. Drop the stats and any lessons/memories/habits about them.
        _nd = re.compile(r'\b(?:hungry|hunger|tummy|snacks?|eat(?:ing)?|energy|tired|nap(?:ping)?|lonely|my mood|social (?:need|at|is|low|energy))\b', re.I)
        for _c in s['cats'].values():
            _c.pop('needs', None)
            for _k in ('ltm', 'stm', 'lessons', 'habits'):
                _v = _c.get(_k)
                if isinstance(_v, list):
                    _c[_k] = [x for x in _v if not _nd.search(x if isinstance(x, str) else str((x or {}).get('text', '')))]
            if isinstance(_c.get('goal'), str) and _nd.search(_c['goal']): _c['goal'] = self.default_goal(_c['id'])
            for _inv in list(_c.get('invites') or []):
                if _inv.get('activity') == 'eat': _c['invites'].remove(_inv)
        s.setdefault('builds', [])
        s.setdefault('structures', s.get('structures') or [])
        # Town view = the builds flagged in_town (same objects, so progress is never out of sync).
        for b in s['builds']:
            if 'in_town' not in b:
                b['in_town'] = False
                b.setdefault('retired_reason', 'Cleared from town in the Nov 28, 2026 tidy-up. It is kept here.')
            b.setdefault('decor', 0)
        s['structures'] = [b for b in s['builds'] if b.get('in_town')]
        # 29 Nov 2026: clear leftover simulated (rules-autopilot) builds so the first AI-chosen one is genuinely first.
        sim = [b for b in s.get('builds', []) if is_simulated_build(b)]
        if sim:
            arch = os.path.join(self.data_dir, 'builds_archive_simulated_20261129.json')
            try:
                payload = {
                    'title': 'Simulated builds cleared 29 Nov 2026',
                    'exported_at': _dt.datetime.now(_HOME_TZ).isoformat(),
                    'note': 'Nov 17 rules-autopilot builds with canned thoughts, removed so the first AI-chosen build is genuinely first.',
                    'count': len(sim),
                    'items': sim,
                }
                tmp = arch + '.tmp'
                with open(tmp, 'w') as f:
                    json.dump(payload, f, indent=1)
                os.replace(tmp, arch)
            except Exception as e:
                self.log('world: archive simulated builds', type(e).__name__)
            drop = {b.get('id') for b in sim if b.get('id')}
            s['builds'] = [b for b in s['builds'] if b.get('id') not in drop]
            s['structures'] = [b for b in s['builds'] if b.get('in_town')]
            for c in s['cats'].values():
                if isinstance(c.get('built'), list):
                    c['built'] = [i for i in c['built'] if i not in drop]
            try:
                self.apply_struct_solids()
            except Exception as e:
                self.log('world: solids after sim clear', type(e).__name__)
            self.log('world: cleared simulated builds', len(sim))

    # AI-only (28 Nov 2026): canned/rules text is never written as a cat thought.
    ENGINE_TYPES = ('trade', 'ledger', 'report')   # factual execution records, labelled 'engine' not 'rules'
    def th(self, cid, typ, text, src='rules', **kw):
        if src == 'rules':
            if typ in self.ENGINE_TYPES: src = 'engine'
            else: return
        if self.thoughts:
            try: self.thoughts.add(cid, typ, text, src, self.s['W'], **kw)
            except Exception: pass

    LESSON_CAP = 24

    def add_cat_lesson(self, cid, text, src='rules', key=None, kind=None, announce=True, **extra):
        """One place for a cat's lessons (capped at 24). A lesson with the same key, or one nearly identical to an
        existing lesson, replaces it (moved to the newest end) instead of repeating. Returns 'new', 'replaced' or None."""
        if not isinstance(text, str) or not text.strip(): return None
        if src == 'rules': return None   # AI-only: no templated Learning Log lessons
        text = ' '.join(text.split())
        c = self.s['cats'].get(cid)
        if not c: return None
        ls = c.setdefault('lessons', [])
        try:
            from owner_requests import similar as _sim
        except Exception:
            _sim = lambda a, b: False
        W = self.s['W']
        rec = {'day': real_day(), 'text': text, 'src': src, 'ts': int(time.time())}
        if kind: rec['kind'] = kind
        if key: rec['key'] = key
        rec.update({k: v for k, v in extra.items() if v is not None})
        hit = None
        for i in range(len(ls) - 1, -1, -1):
            x = ls[i]
            if (key and x.get('key') == key) or x.get('text', '').lower() == text.lower() or (not key and not x.get('key') and _sim(x.get('text', ''), text)):
                hit = i; break
        if hit is not None:
            old = ls.pop(hit)
            same = old.get('text') == text
            ls.append(rec)
            if announce and not same and not key: self.th(cid, 'lesson', text, src)
            return 'replaced'
        ls.append(rec)
        if len(ls) > self.LESSON_CAP: del ls[:len(ls) - self.LESSON_CAP]
        if announce: self.th(cid, 'lesson', text, src)
        return 'new'

    def default_goal(self, cid):
        return {'orange': 'Have a cosy, fun day and make the town comfier', 'monocle': 'Learn technical analysis with paper money and write honest reviews',
                'fluff': 'Paint the town and leave some art on its walls', 'static': 'Throw the best set Club Static has heard',
                'calico': 'Catch something golden and win at chess', 'sia': 'Map a new constellation and share the sky', 'buzz': 'Tell the world what this town gets up to, honestly and charmingly'}[cid]

    def mins_until(self, W, hour):
        d = (hour * 60 - W % 1440) % 1440
        return d if d > 0 else 1440

    # ---------------- helpers ----------------
    def nid(self):
        self.s['seq'] += 1; return self.s['seq']

    def chron(self, s, W, text, kind='event', cat=None):
        s['chronicle'].append({'t': round(W, 2), 'text': text, 'kind': kind, 'cat': cat})
        if len(s['chronicle']) > 300: del s['chronicle'][:len(s['chronicle']) - 300]

    def feed(self, cid, text, kind='act', src=None, thought=None):
        e = {'id': self.nid(), 't': round(self.s['W'], 2), 'cat': cid, 'text': text, 'kind': kind}
        if src: e['src'] = src
        if thought: e['thought'] = thought
        self.s['feed'].append(e)
        if len(self.s['feed']) > 80: del self.s['feed'][:len(self.s['feed']) - 80]

    def event(self, c, kind, emote=None, say=None, text=None, **kw):
        e = {'t': round(self.s['W'], 2), 'kind': kind}
        if emote: e['emote'] = emote
        if say: e['say'] = say[:70]
        if text: e['text'] = text
        e.update(kw)
        c['events'].append(e)
        if len(c['events']) > 14: del c['events'][:len(c['events']) - 14]

    def mem(self, c, text):
        c['stm'].append(f"{hm(self.s['W'])} {text}")
        if len(c['stm']) > 12: del c['stm'][:len(c['stm']) - 12]

    def stat(self, c, key, n=1):
        d = str(int(self.s['W'] // 1440))
        st = c['stats'].setdefault(d, {}); st[key] = st.get(key, 0) + n
        if len(c['stats']) > 3:
            for k in sorted(c['stats'].keys(), key=int)[:-3]: del c['stats'][k]

    def today(self, c): return c['stats'].get(str(int(self.s['W'] // 1440)), {})

    def rel(self, a, b, delta, note=None):
        r = self.s['cats'][a]['rel'].get(b)
        if r is None: return
        r['score'] = int(clamp(r['score'] + delta, -100, 100))
        if note: r['note'] = note[:90]

    def tile_of(self, c):
        W = self.s['W']; w = c.get('walk')
        if w and W < w['t1']:
            u = clamp((W - w['t0']) / max(0.01, w['t1'] - w['t0']), 0, 1)
            return nearest_walkable(round(w['from'][0] + (w['to'][0] - w['from'][0]) * u), round(w['from'][1] + (w['to'][1] - w['from'][1]) * u))
        return list(c['pos'])

    def awake(self, c): return c['act'] not in ('sleep', 'nap')

    def taken_spots(self, except_id):
        return {(o['pos'][0], o['pos'][1]) for o in self.s['cats'].values() if o['id'] != except_id}

    # ---------------- structures ----------------
    def apply_struct_solids(self):
        """Keep the server walking grid in step with the builds currently in town (also frees retired ones)."""
        blocked = getattr(self, '_blocked', set())
        want = set()
        for st in self.s['structures']:
            for dx, dy in ((0, 0), (1, 0), (0, -1), (1, -1)):
                want.add((st['x'] + dx, st['y'] + dy))
        for (x, y) in blocked - want: SOLID[y * MW + x] = 0
        for (x, y) in want: SOLID[y * MW + x] = 1
        self._blocked = want
        clear_path_cache()

    def build_items(self):
        return self.s.setdefault('builds', [])

    def town_items(self):
        return [st for st in self.build_items() if st.get('in_town')]

    def free_plots(self, kind=None):
        """Curated build plots not already holding a build that is in town, optionally limited to a kind's zones."""
        used = {st['plot'] for st in self.town_items() if st.get('plot')}
        z = BUILD_CATALOG[kind]['zones'] if kind else None
        return [PLOT[pid] for pid in BUILD_PLOTS if pid in PLOT and pid not in used and (not z or PLOT[pid]['zone'] in z)]

    def retire_build(self, st, reason):
        """Take a finished build out of the 3D town. It stays on the What we built page, badged Retired."""
        if not st.get('in_town'): return
        st['in_town'] = False
        st['retired_at'] = _dt.datetime.now(_HOME_TZ).isoformat()
        st['retired_reason'] = reason
        if st in self.s['structures']: self.s['structures'].remove(st)
        self.apply_struct_solids()
        self.chron(self.s, self.s['W'], f"{st['name']} ({nm(st['owner'])}'s build) left the town view to keep things tidy. It stays on the What we built page.", 'build', st['owner'])

    def make_room(self, cid):
        """Enforce the tidy caps before a new build is placed. Only finished builds retire, oldest first.
        Returns an error string if no room can be made."""
        def oldest(pred):
            c_ = [x for x in self.town_items() if x.get('status') == 'done' and not x.get('upgrading') and pred(x)]
            return min(c_, key=lambda x: x.get('started_at') or '') if c_ else None
        while sum(1 for x in self.town_items() if x['owner'] == cid) >= MAX_PER_CAT_TOWN:
            o = oldest(lambda x: x['owner'] == cid)
            if not o: return 'you already have two builds going in town; finish one first'
            self.retire_build(o, f"{nm(cid)} started a newer build, so the oldest one moved off the town view (each cat keeps {MAX_PER_CAT_TOWN} in town).")
        while len(self.town_items()) >= MAX_TOWN_BUILDS:
            o = oldest(lambda x: True)
            if not o: return 'the town build plots are full right now'
            self.retire_build(o, f"The town view holds {MAX_TOWN_BUILDS} builds at a time, so the oldest one moved off to make room.")
        return None

    def struct(self, sid):
        return next((st for st in self.build_items() if st['id'] == sid), None)

    def active_project(self, cid):
        return next((st for st in self.build_items() if st['owner'] == cid and st['status'] == 'building'), None)


    # ---------------- options (valid actions) ----------------
    def options(self, cid):
        s = self.s; c = s['cats'][cid]; W = s['W']; h = hod(W); cd = CATS[cid]
        o = {}
        if in_hours(h, (cd['bed'] - 2) % 24, cd['wake']): o['sleep'] = 'go to bed at home (bedtime)'
        o['hang_out'] = 'hang out at the plaza fountain'
        o['stroll'] = 'walk somewhere; target = one of: ' + ', '.join(LANDMARKS.keys())
        o['check_budget'] = 'check your sim hobby budget at the Town Wallet'
        hob = {'listen_music': 'listen to lo-fi by your radio', 'read_news': 'read the Whisker Gazette (town news) at your desk',
               'study': 'study market notes in your journal (paper money only); put your study note in diary',
               'paint': 'paint at your easel (target = painting title)', 'practice': 'edit GTA VI clips at the club booth (hooks, captions, which campaign each clip suits)',
               'dj_set': 'play a DJ set at Club Static', 'fish': 'fish off the dock',
               'stargaze': 'stargaze through the telescope', 'read_star_charts': 'read star charts on your bench'}
        for a in cd['hobbies']:
            if a == 'dj_set' and not in_hours(h, 18, 4): continue
            if a == 'stargaze' and not in_hours(h, 19, 6): continue
            if a == 'practice' and in_hours(h, 18, 4): continue
            if a not in hob: continue
            o[a] = hob[a]
        if cid != 'static' and s['cats']['static']['act'] == 'dj': o['dance'] = 'dance at Club Static (Static is DJing)'
        awake = [x for x in CAT_IDS if x != cid and self.awake(s['cats'][x])]
        if awake:
            o['chat'] = 'walk over and talk; target = cat id (' + ', '.join(awake) + '); put your words in say'
            o['invite'] = 'invite a cat to do something together; target = cat id, activity = one of ' + ', '.join(INVITE_ACTS)
        hob_cats = [x for x in awake if ACTS.get(s['cats'][x]['act'], {}).get('hobby')]
        if hob_cats: o['watch'] = 'watch a friend do their hobby; target = cat id (' + ', '.join(hob_cats) + ')'
        if c['invites']:
            o['accept_invite'] = 'accept an invite; target = inviter id (' + ', '.join(i['from'] for i in c['invites']) + ')'
            o['decline_invite'] = 'politely decline; target = inviter id'
        proj = self.active_project(cid)
        if not proj and (s['econ']['biz'][cid]['balance'] if cid in E.BIZ else c['credits']) >= 4 and self.free_plots():
            empty = not self.town_items()
            lead = ('the 3D town is empty: start the first real town build that fits you (a structure in town, not a real_job or online product); '
                    if empty else
                    'start building something real in town that fits you; ')
            caps = ('' if empty else f'town holds {MAX_TOWN_BUILDS} builds and each cat keeps {MAX_PER_CAT_TOWN} (your oldest retires to the page); ')
            o['build'] = (lead +
                          'you choose the item (a catalog key from town.build_catalog), the plot (a free plot id from town.free_plots whose zone allows it) and a short name, '
                          'and say why in one plain sentence; it is placed on that plot, listed on the What we built page, and friends can help; '
                          + caps + 'build = {item, plot, name, why}')
        bl = [st['id'] for st in self.town_items() if st['status'] == 'building' and not st.get('upgrading')]
        if bl: o['work_on'] = 'work on a build in progress; target = build id (' + ', '.join(bl) + ')'
        up = [st['id'] for st in self.town_items() if st['status'] == 'done' and st['level'] < MAX_LEVEL and (s['econ']['biz'][cid]['balance'] if cid in E.BIZ else c['credits']) >= math.ceil(BUILD_CATALOG[st['kind']]['cost'] * 0.6)]
        if up and not proj: o['upgrade'] = 'upgrade a finished build in town to its next level; target = build id (' + ', '.join(up[:6]) + ')'
        done = [st['id'] for st in self.town_items() if st['status'] == 'done']
        dec = [st['id'] for st in self.town_items() if st['status'] == 'done' and st.get('decor', 0) < MAX_DECOR]
        if dec: o['decorate'] = "decorate or garden a finished build in town (yours or a friend's) with flowers, ribbons or lanterns; target = build id (" + ', '.join(dec[:8]) + ')'
        if done: o['enjoy'] = 'spend time at a finished build in town; target = build id (' + ', '.join(done[:8]) + ')'
        if cid in E.BIZ and self.awake(c) and not any(p['cat'] == cid and p['status'] == 'pending' for p in s['econ']['pitches']) and self.today(c).get('pitches', 0) < 2 and not any(p['cat'] == cid and s['W'] - p.get('t_decided', p['t']) < 360 for p in s['econ']['pitches'][-12:]):
            o['request_funding'] = "pitch Monocle's Treasury (funded only by his realized paper-trading profits) for sim credits; needs pitch {amount 3-25, purpose, payoff, item?}"
        if self.awake(c) and h_ok(hod(s['W'])) and self.today(c).get('ventures', 0) < 2:
            # 29 Nov 2026: money focus. Every cat (Buzz too) plans real ways to earn, in town or outside it, up to twice a day.
            o['plan_venture'] = ("plan a REAL way to make real money (product, service, content, gig, your own website or tool, in town or anywhere online); "
                                 "needs venture {title, idea, how_it_earns, platform, first_job {type, title, brief, price_usd?, community?} using one of your real job types, "
                                 "needs_owner true|false, owner_step (what the team must do if needs_owner), est_cost_usd}. "
                                 "First jobs that use what already exists go straight into the real job queue. Anything needing a new account sign-up, ID or tax/payout setup, a domain, hosting or money "
                                 "is saved as NEEDS OWNER for the team and never done automatically. Gig sites like Fiverr or Upwork are off-limits (they ban bot-run accounts): sell services from catsworld.live instead")
        if cid == 'buzz' and self.awake(c):
            st = self.marketer.status() if self.marketer else {'posts_today': 0, 'max_per_day': 6, 'next_slot_in_min': 0}
            free = st['posts_today'] < st['max_per_day'] and st['next_slot_in_min'] == 0
            o['write_marketing'] = ("write ONE X post (or a 2-3 part thread) about something real that happened in town or a cat's venture; needs post {parts: [..], topic}"
                                    if free else f"plan campaigns at the kiosk (no post slot free: {st['posts_today']}/{st['max_per_day']} today, next in {st['next_slot_in_min']} min); put the plan in diary")
        pend = [p['id'] for p in s['econ']['pitches'] if p['status'] == 'pending']
        if cid == 'monocle' and pend and self.awake(c):
            o['review_pitch'] = 'review a funding pitch; needs review {pitch, verdict: approve|partial|decline, amount, reason} (pending: ' + ', '.join(pend) + ')'
        R_ = getattr(self, 'research', None)
        if R_ and self.awake(c) and R_.left(cid) > 0 and not R_.busy(cid):
            o['research'] = (f"research on the real internet ({R_.left(cid)} lookups left today); needs research {{query: web search words}} OR {{url: a page from your results/links}}, plus why. "
                             "Use it to check real demand, prices, fees, platforms and competitors before and while building a venture")
        if getattr(self, 'desk', None) and self.awake(c): o.update(self.desk.options(self, cid))   # Monocle's paper desk (private plug-in)
        MB = getattr(self, 'mailbox', None)
        if MB and MB.on and self.awake(c) and MB.left(cid) > 0 and MB.unhandled():
            o['email_reply'] = (f"answer one email in the town inbox ({MB.left(cid)} replies left today); needs email {{msg: message id, text: 40-1200 chars, friendly, plain, no links, no prices}}. "
                                "Only reply when you can genuinely help; anything needing an account, payment, password or the owner goes to request_owner instead")
        Q_ = getattr(self, 'requests', None)
        if Q_ and self.awake(c) and Q_.filed_today(cid) < 3:
            o['request_owner'] = ("ask the team's human helper for something ONLY a human can do (create an account, buy/link the domain, add API keys, fund a wallet, approve real money, sign up for a platform); "
                                  "needs request {title, why, priority: high|normal|low, kind: account|domain|keys|funding|approval|purchase|content|other}. Check your open requests first; don't repeat")
        RJ = getattr(self, 'realjobs', None)
        if RJ and self.awake(c):
            try:
                from real_jobs import allowed_types, TYPE_DESC
                ty = allowed_types(cid)
                if ty and RJ.can_create(cid):
                    o['real_job'] = ("hand a REAL-WORLD job to the town's helper, who does it for real (no approval needed); type = one of: " + '; '.join(f"{t} = {TYPE_DESC[t]}" for t in ty) +
                                     ". needs real_job {type, title, brief (what to make: content, style, sizes, which cats appear; describe the cats as they really look)" +
                                     (", price_usd 1-100 for gumroad_product" if 'gumroad_product' in ty else '') +
                                     (", text (the full newsletter post, 150-600 words, warm, honest, correct English) for substack_post" if 'substack_post' in ty else '') +
                                     ", files (optional: result links from your finished jobs to reuse)}. Check real_world.your_jobs_waiting, titles_you_already_have and results first; never resubmit a similar title. If real_world.you_may_submit_real_job is false or jobs are already waiting, only send a genuinely new next step — otherwise do your usual work")
            except Exception as ex: self.log('realjobs opt', type(ex).__name__)
        if self.awake(c) and c['act'] not in ('chess', 'chesswait', 'chat', 'wander', 'wallet'): o['continue'] = 'keep doing what you are doing'
        if getattr(self, 'team', None): o.update(self.team.options(cid, self.awake(c), h_ok(h)))
        return o

    # ---------------- starting actions ----------------
    def start(self, c, action, act, spot, dur, data=None, seat=True):
        W = self.s['W']
        frm = self.tile_of(c); to = [spot['x'], spot['y']]
        taken = self.taken_spots(c['id'])
        if act == 'fish':
            # dock has 3 distinct slots along its length; if all are full, stand on the nearest free shore tile
            slots = [(24, 46), (24, 44), (24, 45)]
            free = [t for t in slots if t not in taken]
            to = list(free[0]) if free else nearest_walkable(24, 47, taken, 4)
            spot = dict(spot, f=1)
        elif (to[0], to[1]) in taken:
            # never share a tile: cats must keep at least one tile apart at every shared spot
            to = nearest_walkable(to[0], to[1], taken, 3)
        spot = dict(spot); spot['x'], spot['y'] = to
        wt = (walk_len(tuple(frm), tuple(to)) if frm != to else 0) / SPEED
        c['walk'] = {'from': frm, 'to': to, 't0': round(W, 3), 't1': round(W + wt, 3)} if wt > 0.4 else None
        c['pos'] = to; c['spot'] = spot; c['act'] = act; c['action'] = action
        c['act_t0'] = round(W + (wt if c['walk'] else 0), 3); c['act_t1'] = round(c['act_t0'] + dur, 3)
        c['arrived'] = False; c['data'] = data or {}
        if act not in ('wander', 'chat', 'chesswait'):
            c['log'].append([round(W, 1), act])
            if len(c['log']) > 80: del c['log'][:len(c['log']) - 80]
        cost = ACTS.get(act, {}).get('cost', 0)
        if cost: c['credits'] = max(0, c['credits'] - cost)

    def rdur(self, act, minutes=None):
        a, b = ACTS[act]['dur']
        if minutes:
            try: return float(clamp(int(minutes), a, b))
            except Exception: pass
        return random.uniform(a, b)

    def fountain(self, cid):
        fx = FOUNTAIN_SPOT[cid]; return {'x': fx[0], 'y': fx[1], 'f': 1 if fx[0] < 40 else -1, 'view': 'front'}

    def near_spot(self, cid, tp, dx=-2, dy=1, view='front'):
        near = nearest_walkable(tp['x'] + dx, tp['y'] + dy, self.taken_spots(cid), 3)
        return {'x': near[0], 'y': near[1], 'f': 1 if near[0] < tp['x'] else -1, 'view': view}

    def setup(self, cid, d):
        """Apply a validated decision. Returns None on success or an error string."""
        s = self.s; c = s['cats'][cid]; W = s['W']; h = hod(W); cd = CATS[cid]
        a = d.get('action'); tgt = d.get('target')
        if isinstance(a, str):
            alias = a.strip().lower().replace(' ', '_').replace('-', '_')
            if alias != a and alias in self.options(cid):
                a = alias
                d = dict(d)
                d['action'] = a
        if a not in self.options(cid):
            return f'invalid action {a}'
        home = SPOTS[cd['home']]
        if getattr(self, 'desk', None) and self.desk.handles(a):
            return self.desk.setup(self, cid, c, a, d)
        if a == 'sleep':
            if not in_hours(h, (cd['bed'] - 3) % 24, cd['wake']): return 'it is not bedtime yet'
            self.start(c, a, 'sleep', home, max(240, min(720, self.mins_until(W, cd['wake']) + random.uniform(0, 25))), seat=False)
        elif a == 'nap': self.start(c, a, 'nap', home, self.rdur('nap', d.get('minutes')), seat=False)
        elif a == 'hang_out': self.start(c, a, 'fountain', self.fountain(cid), self.rdur('fountain', d.get('minutes')))
        elif a == 'stroll':
            key = None
            if isinstance(tgt, str) and tgt.strip():
                for k in LANDMARKS:
                    if tgt.lower().strip() in k.lower() or k.lower() in tgt.lower(): key = k; break
            key = key or random.choice(list(LANDMARKS.keys())); p = LANDMARKS[key]
            self.start(c, a, 'wander', {'x': p[0], 'y': p[1], 'f': random.choice([1, -1]), 'view': 'front'}, self.rdur('wander'), {'where': key})
        elif a == 'check_budget': self.start(c, a, 'wallet', SPOTS['wallet'], self.rdur('wallet'))
        elif a == 'listen_music': self.start(c, a, 'music', SPOTS['orangeRadio'], self.rdur('music', d.get('minutes')))
        elif a == 'read_news': self.start(c, a, 'terminal', SPOTS['orangeDesk'], self.rdur('terminal', d.get('minutes')))
        elif a == 'study':
            self.start(c, a, 'study', SPOTS['monoBench'], self.rdur('study', d.get('minutes')), {'note': d.get('diary')})
        elif a == 'paint':
            title = tgt.strip() if isinstance(tgt, str) and 2 < len(tgt.strip()) <= 40 else 'Untitled'
            self.start(c, a, 'paint', SPOTS['easel'], self.rdur('paint', d.get('minutes')), {'title': title, 'seed': random.randint(1, 10 ** 9)})
        elif a == 'practice': self.start(c, a, 'practice', SPOTS['dj'], self.rdur('practice', d.get('minutes')), seat=False)
        elif a == 'dj_set': self.start(c, a, 'dj', SPOTS['dj'], min(self.rdur('dj', d.get('minutes')), max(60, self.mins_until(W, 4))), seat=False)
        elif a == 'fish': self.start(c, a, 'fish', SPOTS['dock'], self.rdur('fish', d.get('minutes')), {'casts': []}, seat=False)
        elif a == 'stargaze': self.start(c, a, 'stargaze', SPOTS['scope'], min(self.rdur('stargaze', d.get('minutes')), max(60, self.mins_until(W, 6))), seat=False)
        elif a == 'read_star_charts': self.start(c, a, 'read', SPOTS['siaBench'], self.rdur('read', d.get('minutes')))
        elif a == 'dance':
            ds = DANCE_SPOT[cid]; self.start(c, a, 'dance', {'x': ds[0], 'y': ds[1], 'f': 1, 'view': 'front'}, self.rdur('dance', d.get('minutes')), seat=False)
        elif a in ('chat', 'invite'):
            if tgt not in s['cats'] or tgt == cid or not self.awake(s['cats'][tgt]): return 'bad chat target'
            act_ = None
            if a == 'invite':
                act_ = d.get('activity') if d.get('activity') in INVITE_ACTS else 'hang_out'
            tp = s['cats'][tgt]['pos']
            sp = self.near_spot(cid, {'x': tp[0], 'y': tp[1]}, 1 if CAT_IDS.index(cid) % 2 else -1, 1, 'side')
            self.start(c, a, 'chat', sp, self.rdur('chat'), {'with': tgt, 'say': d.get('say'), 'activity': act_, 'kind': d.get('collab_kind')}, seat=False)
        elif a == 'accept_invite':
            inv = next((i for i in c['invites'] if i['from'] == tgt), c['invites'][0] if c['invites'] else None)
            if not inv: return 'no invite'
            c['invites'].remove(inv)
            return self.joint(inv['from'], cid, inv['activity'])
        elif a == 'decline_invite':
            inv = next((i for i in c['invites'] if i['from'] == tgt), None)
            if not inv: return 'no invite'
            c['invites'].remove(inv); self.rel(inv['from'], cid, -2); self.mem(s['cats'][inv['from']], f"{nm(cid)} declined my {inv['activity']} invite")
            c['act_t1'] = max(c['act_t1'], W + 20)
        elif a == 'build':
            b = d.get('build') if isinstance(d.get('build'), dict) else {}
            if not isinstance(b, dict): b = {}
            else: b = dict(b)
            if d.get('thought') and not b.get('thought'): b['thought'] = d.get('thought')
            if d.get('_src') and not b.get('src'): b['src'] = d.get('_src')
            for k in ('item', 'plot', 'name', 'why'):
                if not b.get(k) and d.get(k):
                    b[k] = d[k]
            return self.begin_build(cid, b)

        elif a == 'plan_venture':
            v = d.get('venture') if isinstance(d.get('venture'), dict) else None
            if not v or not v.get('title'): return 'venture needs a title and idea'
            RJ = getattr(self, 'realjobs', None)
            job, jerr, kind = (RJ.plan(cid, v, round(W, 1)) if RJ else (None, None, 'idea'))
            if kind == 'rejected': return jerr
            vs = s['econ']['ventures']; s['econ']['vseq'] = s['econ'].get('vseq', 0) + 1
            need = v.get('owner_step') or v.get('needs_setup') or v.get('needs_human') or ''
            if kind == 'needs_owner': status = 'needs owner' + (f' ({job["id"]})' if job else '') + (f'; first step in the job queue ({job["also_queued"]})' if job and job.get('also_queued') else '')
            elif job: status = f"in the job queue ({job['id']})"
            else: status = 'idea'
            x = {'id': f"v{s['econ']['vseq']}", 'cat': cid, 'title': v['title'], 'idea': v.get('idea', ''), 'how_it_earns': v.get('how_it_earns', ''),
                 'platform': v.get('platform') or '', 'first_job': (v.get('first_job') if isinstance(v.get('first_job'), dict) else None),
                 'first_steps': v.get('first_steps') or [], 'needs_setup': need if kind == 'needs_owner' else '', 'needs_owner': kind == 'needs_owner', 'est_cost_usd': v.get('est_cost_usd'),
                 'job_id': job['id'] if job else None, 'job_note': (jerr or '')[:200],
                 'status': status, 't': round(W, 1), 'ts': int(time.time()), 'src': d.get('_src', 'ai')}
            vs.append(x)
            if len(vs) > 60: del vs[:len(vs) - 60]
            self.stat(c, 'ventures')
            self.feed(cid, f"{nm(cid)} made a money plan: {x['title']}", 'venture')
            self.chron(s, W, f"{nm(cid)} made a plan to earn real money: “{x['title']}”.", 'venture', cid)
            self.th(cid, 'venture', f"{x['title']}: {x['idea']}", x['src'], how_it_earns=x['how_it_earns'], platform=x['platform'], status=x['status'], job_id=x['job_id'],
                    needs_owner=x['needs_owner'], needs_setup=x['needs_setup'], est_cost_usd=x['est_cost_usd'])
            if jerr and kind != 'needs_owner': c['ai_note'] = f"Your plan was saved, but its first job was not queued: {jerr[:160]}"
            if getattr(self, 'team', None): self.team.venture_logged(x)
            home = SPOTS.get({'orange': 'orangeDesk', 'monocle': 'monoDesk', 'fluff': 'easel', 'static': 'dj', 'calico': 'cafe', 'sia': 'siaBench'}.get(cid, 'wallet'))
            self.start(c, a, 'study' if cid == 'monocle' else 'read' if cid == 'sia' else 'terminal' if cid == 'orange' else 'enjoy', home if cid in ('orange', 'monocle', 'sia') else SPOTS['cafe'], self.rdur('study'))
        elif a == 'research':
            rq = d.get('research') if isinstance(d.get('research'), dict) else None
            if not rq: return 'research needs {query} or {url}'
            e = self.research.submit(cid, rq, d.get('_src', 'ai'))
            if e: return e
            c['data']['research'] = rq.get('query') or rq.get('url')
            self.feed(cid, f"{nm(cid)} is researching: {(rq.get('query') or rq.get('url'))[:70]}", 'research')
            home = SPOTS.get({'orange': 'orangeDesk', 'monocle': 'monoDesk', 'sia': 'siaBench'}.get(cid, ''), SPOTS['cafe'])
            self.start(c, a, 'study' if cid == 'monocle' else 'read' if cid == 'sia' else 'terminal' if cid == 'orange' else 'enjoy', home, self.rdur('study', 30))
        elif a == 'email_reply':
            err = self.mailbox.reply(cid, d.get('email'), d.get('_src', 'ai'))
            if err and not err.startswith(('links are', 'unsafe')): return err
            em = d.get('email') or {}
            m = next((x for x in self.mailbox.visible() if x['id'] == em.get('msg')), None)
            subj = (m or {}).get('subject', 'an email')[:80]
            if err: self.th(cid, 'email', f"Started a reply to “{subj}” but the safety check stopped it ({err}).", d.get('_src', 'ai'), status='blocked')
            else:
                self.th(cid, 'email', f"Answered an email from {(m or {}).get('domain', '?')}: “{subj}”", d.get('_src', 'ai'), status='queued')
                self.feed(cid, f"{nm(cid)} answered a message in the town inbox", 'email')
            self.start(c, a, 'terminal' if cid == 'orange' else 'wallet', SPOTS['orangeDesk'] if cid == 'orange' else SPOTS['wallet'], self.rdur('wallet', 15))
        elif a == 'real_job':
            RJ = getattr(self, 'realjobs', None)
            if not RJ: return 'real jobs are not available'
            e, err = RJ.create(cid, d.get('real_job'), d.get('_src', 'ai'), round(W, 1))
            if not e: return err
            self.stat(c, 'real_jobs')
            lbl = {'canva_design': 'a Canva design', 'gumroad_product': 'a Gumroad product', 'substack_post': 'a newsletter post', 'etsy_listing': 'an Etsy listing',
                   'web_build': 'a web build', 'service_offer': 'a service offer', 'owner_setup': 'a needs-owner setup step'}.get(e['type'], 'a job')
            self.th(cid, 'real_job', (f"Asked the team for a setup step (needs owner): {e['title']}" if e['status'] == 'needs_owner' else f"Sent the helper a real job ({lbl}): {e['title']}"), d.get('_src', 'ai'), job_id=e['id'], job_type=e['type'], status=e['status'])
            self.feed(cid, f"{nm(cid)} started a real job: {lbl}, “{e['title']}”", 'real_job')
            self.chron(s, W, f"{nm(cid)} sent off a real-world job: {lbl}, “{e['title']}”.", 'real_job', cid)
            if cid == 'orange': self.start(c, a, 'terminal', SPOTS['orangeDesk'], self.rdur('terminal', 20))
            elif cid == 'fluff': self.start(c, a, 'paint', SPOTS['easel'], self.rdur('paint', 30), {'title': e['title'][:40], 'seed': random.randint(1, 10 ** 9)})
            elif cid == 'buzz': self.start(c, a, 'market', SPOTS['kiosk'], self.rdur('market'))
            elif cid == 'static': self.start(c, a, 'practice', SPOTS['dj'], self.rdur('practice', 20), seat=False)
            else: self.start(c, a, 'wallet', SPOTS['wallet'], self.rdur('wallet', 10))
        elif a == 'request_owner':
            e, merged = self.requests.file(cid, d.get('request'), d.get('_src', 'ai'), round(W, 1))
            if not e: return merged
            if merged and e['cat'] != cid: txt = f"Backed {nm(e['cat'])}'s request to the team: {e['title']}"
            elif merged: txt = f"Nudged my request to the team again: {e['title']}"
            else: txt = f"Asked the team ({e['priority']}): {e['title']}. Why: {e['why']}"
            self.th(cid, 'request', txt, d.get('_src', 'ai'), request_id=e['id'], priority=e['priority'], kind=e['kind'])
            if not merged:
                self.feed(cid, f"{nm(cid)} sent the team a request: {e['title']}", 'request')
                self.chron(s, W, f"{nm(cid)} asked the team for help: “{e['title']}”.", 'request', cid)
            self.start(c, a, 'wallet', SPOTS['wallet'], self.rdur('wallet', 10))
        elif a in ('write_tokenomics', 'plan_campaign', 'allocate_treasury', 'record_story'):
            src = d.get('_src', 'ai')
            if src != 'ai': return 'AI-only: no rules allocation'
            e = self.team.handle(cid, a, d, src)
            if e: return e
            self.stat(c, a)
            if a in ('write_tokenomics', 'record_story'): self.start(c, a, 'read', SPOTS['siaBench'], self.rdur('study'))
            elif a == 'plan_campaign': self.start(c, a, 'market', SPOTS['kiosk'], self.rdur('market'))
            else: self.start(c, a, 'study', SPOTS['monoDesk'], self.rdur('study'))
        elif a == 'write_marketing':
            pt = d.get('post') if isinstance(d.get('post'), dict) else None
            item = None
            if pt and pt.get('parts') and self.marketer and not (getattr(self, 'team', None) and self.team.killed()) and 'no post slot' not in self.options(cid).get('write_marketing', 'no post slot'):
                item = self.marketer.submit(pt['parts'], pt.get('topic'), d.get('_src', 'ai'), 'buzz', W)
                self.stat(c, 'posts')
                lbl = {'posted': 'posted', 'queued': 'is posting', 'would post': 'drafted (dry run)', 'blocked': 'had a post blocked'}.get(item['status'], item['status'])
                self.feed(cid, f"Buzz {lbl}: “{item['text'][:90]}”" + (f" ({item['reason']})" if item['status'] == 'blocked' else ''), 'marketing')
            self.start(c, a, 'market', SPOTS['kiosk'], self.rdur('market'), {'post': item['id'] if item else None})
        elif a == 'request_funding':
            pt = d.get('pitch') if isinstance(d.get('pitch'), dict) else None
            if not pt: return 'nothing to pitch (AI must write the pitch)'
            if pt.get('item') and pt['item'] not in BUILD_CATALOG: pt['item'] = None
            x = E.new_pitch(s, cid, pt, W, d.get('_src', 'ai'))
            if isinstance(x, str): return x
            self.stat(c, 'pitches')
            self.feed(cid, f"{nm(cid)} pitched Monocle's Treasury: {x['amount']} sim credits to {x['purpose'][:90]}", 'econ')
            self.th(cid, 'pitch', f"Asked Monocle for {x['amount']} sim credits: {x['purpose']}", x['src'], payoff=x['payoff'], item=x['item'], pitch=x['id'])
            mo = s['cats']['monocle']
            if self.awake(mo):
                tp = mo['pos']; sp = self.near_spot(cid, {'x': tp[0], 'y': tp[1]}, -1, 1, 'side')
                self.start(c, a, 'chat', sp, self.rdur('chat'), {'with': 'monocle', 'say': d.get('say')}, seat=False)
            else: self.start(c, a, 'wallet', SPOTS['wallet'], self.rdur('wallet'))
        elif a == 'review_pitch':
            rv = d.get('review') if isinstance(d.get('review'), dict) else None
            pid = (rv or {}).get('pitch') or tgt
            x = next((p for p in s['econ']['pitches'] if p['id'] == pid and p['status'] == 'pending'), None)
            if not x: x = next((p for p in s['econ']['pitches'] if p['status'] == 'pending'), None)
            if not x: return 'no such pitch'
            if not rv or rv.get('verdict') not in ('approve', 'partial', 'decline') or not str(rv.get('reason') or '').strip():
                return 'pitch review needs the AI verdict and reason'
            v, amt, why = rv.get('verdict'), rv.get('amount'), rv.get('reason')
            x2, err = E.decide_pitch(s, x['id'], v, amt, why, W, d.get('_src', 'ai'))
            if err: return err
            self.th('monocle', 'review', f"{x2['status'].capitalize()} {nm(x2['cat'])}'s pitch ({x2['granted']}/{x2['amount']}): {x2['reply']}", d.get('_src', 'ai'), pitch=x2['id'])
            self.feed('monocle', f"Monocle {x2['status']} {nm(x2['cat'])}'s pitch ({x2['granted']}/{x2['amount']} sim credits): {x2['reply'][:100]}", 'econ')
            o = s['cats'][x2['cat']]; self.mem(o, f"Monocle {x2['status']} my pitch: {x2['granted']} credits. \"{x2['reply'][:60]}\"")
            self.mem(c, f"{x2['status']} {nm(x2['cat'])}'s pitch for {x2['granted']}/{x2['amount']}")
            if x2['granted'] > 0:
                self.rel(x2['cat'], 'monocle', 4); o['funded'] = {'item': x2['item'], 'pitch': x2['id']} if x2['item'] else None
                self.chron(s, W, f"Monocle's Treasury granted {nm(x2['cat'])} {x2['granted']} sim credits: {x2['purpose'][:80]}.", 'econ', 'monocle')
            else: self.rel(x2['cat'], 'monocle', -1)
            self.start(c, a, 'review', SPOTS['monoDesk'], max(15, self.rdur('review') * 0.5), {})
        elif a == 'work_on':
            st = self.struct(tgt) if isinstance(tgt, str) else None
            if not st or st['status'] != 'building' or not st.get('in_town'): return 'bad structure'
            self.start(c, a, 'build', self.work_spot(st), self.rdur('build', d.get('minutes')), {'struct': st['id']})
        elif a == 'upgrade':
            st = self.struct(tgt) if isinstance(tgt, str) else None
            if not st or st['status'] != 'done' or st['level'] >= MAX_LEVEL or not st.get('in_town'): return 'bad upgrade'
            cost = math.ceil(BUILD_CATALOG[st['kind']]['cost'] * 0.6)
            if cid in E.BIZ:
                if self.s['econ']['biz'][cid]['balance'] < cost: return 'not enough business balance'
                E.ledger(self.s, cid, -cost, f"Upgraded {st['name']}", self.s['W'], 'build')
            else:
                if c['credits'] < cost: return 'not enough credits'
                c['credits'] -= cost
            st['status'] = 'building'; st['upgrading'] = True; st['progress'] = 0.0
            st['work'] = BUILD_CATALOG[st['kind']]['work'] * 0.6; st['owner_up'] = cid
            self.feed(cid, f"{nm(cid)} started upgrading {st['name']} to level {st['level'] + 1}", 'build')
            self.start(c, a, 'build', self.work_spot(st), self.rdur('build'), {'struct': st['id']})
        elif a == 'enjoy':
            st = self.struct(tgt) if isinstance(tgt, str) else None
            if not st or st['status'] != 'done' or not st.get('in_town'): return 'bad structure'
            self.start(c, a, 'enjoy', self.work_spot(st), self.rdur('enjoy', d.get('minutes')), {'struct': st['id']})
        elif a == 'decorate':
            st = self.struct(tgt) if isinstance(tgt, str) else None
            if not st or st['status'] != 'done' or not st.get('in_town') or st.get('decor', 0) >= MAX_DECOR: return 'bad decorate target'
            self.start(c, a, 'enjoy', self.work_spot(st), self.rdur('enjoy', d.get('minutes')), {'struct': st['id'], 'decorate': True})
        elif a == 'watch':
            o = s['cats'].get(tgt)
            if not o or tgt == cid: return 'bad watch target'
            self.start(c, a, 'watch', self.near_spot(cid, o['spot']), self.rdur('watch'), {'with': tgt})
        elif a == 'continue':
            if c['act'] not in ACTS or not self.awake(c): return 'nothing to continue'
            c['act_t1'] = round(max(W, c['act_t0']) + self.rdur(c['act'], d.get('minutes')) * 0.7, 3)
        return None

    def work_spot(self, st):
        return {'x': st['x'], 'y': st['y'] + 1, 'f': 1, 'view': 'side'}

    def begin_build(self, cid, b):
        """A cat's own AI-made choice (item, plot, name, why). Placed on a curated plot, recorded in builds and visible in town."""
        s = self.s; c = s['cats'][cid]
        item = resolve_build_kind(b.get('item'))
        if not item: return f"unknown build item {str(b.get('item'))[:30]}"
        cat_ = BUILD_CATALOG[item]
        biz = cid in E.BIZ; bal = s['econ']['biz'][cid]['balance'] if biz else 0
        if (bal if biz else c['credits']) < cat_['cost']: return f"not enough {'business balance' if biz else 'credits'} (builds are paid from your business balance and Treasury grants)"
        if self.active_project(cid): return 'already building'
        # Tidy: only finished builds can be retired to make room; check there is a spot BEFORE changing anything.
        zones = cat_['zones']
        compat = [PLOT[pid] for pid in BUILD_PLOTS if pid in PLOT and (not zones or PLOT[pid]['zone'] in zones)]
        town = self.town_items()
        retirable = lambda x: x.get('status') == 'done' and not x.get('upgrading')
        if not any(q['id'] not in {x['plot'] for x in town} or any(retirable(x) and x['plot'] == q['id'] for x in town) for q in compat):
            return 'no free plot for that item'
        e = self.make_room(cid)
        if e: return e
        free = self.free_plots(item)
        if not free:
            occ = [x for x in self.town_items() if retirable(x) and x.get('plot') in {q['id'] for q in compat}]
            if not occ: return 'no free plot for that item'
            self.retire_build(min(occ, key=lambda x: x.get('started_at') or ''), 'The oldest build on that spot moved off the town view to make room for a newer one.')
            free = self.free_plots(item)
            if not free: return 'no free plot for that item'
        raw_plot = b.get('plot')
        if isinstance(raw_plot, str):
            m = re.search(r'\\bp\\d+\\b', raw_plot.strip().lower())
            raw_plot = m.group(0) if m else raw_plot.strip()
        p = PLOT.get(raw_plot) if isinstance(raw_plot, str) else None
        if not p or p not in free:
            me = c['pos']; p = min(free, key=lambda q: math.hypot(q['x'] - me[0], q['y'] - me[1]))
        try:
            import public_filter as _pf; bad = _pf.BAD
        except Exception:
            bad = None
        nmx = b.get('name')
        name = nmx.strip() if isinstance(nmx, str) and 2 < len(nmx.strip()) <= 36 else f"{nm(cid)}'s {cat_['name'].lower()}"
        if bad and bad.search(name): name = f"{nm(cid)}'s {cat_['name'].lower()}"
        first = not any(x.get('status') == 'done' for x in self.build_items())
        thought = b.get('thought') if isinstance(b.get('thought'), str) else (c.get('thought') or '')
        raw_why = b.get('why') if isinstance(b.get('why'), str) and b.get('why').strip() else thought
        why = self._build_why(raw_why, cat_['name'])
        if bad and bad.search(why): why = self._build_why('', cat_['name'])
        why = why[:220]
        now = _dt.datetime.now(_HOME_TZ)
        st = {'id': f"s{self.nid()}", 'kind': item, 'plot': p['id'], 'x': p['x'], 'y': p['y'], 'owner': cid, 'name': name, 'level': 1,
              'progress': 0.0, 'work': cat_['work'] * (self.first_build_factor if first else 1.0), 'status': 'building', 'started': round(s['W'], 1),
              'finished': None, 'helpers': [], 'zone': p['zone'], 'near': p['near'], 'in_town': True, 'decor': 0, 'src': b.get('src') or 'ai',
              'thought': thought, 'why': why, 'started_at': now.isoformat(), 'date': f"{now.strftime('%B')} {now.day}, {now.year}"}
        fund = c.get('funded') and c['funded'].get('item') == item
        if biz: E.ledger(s, cid, -cat_['cost'], f"Built {name}", s['W'], 'build')
        else: c['credits'] -= cat_['cost']
        if fund: st['funded_by'] = c['funded']['pitch']; c['funded'] = None
        self.build_items().append(st); s['structures'].append(st); c.setdefault('built', []).append(st['id'])
        self.apply_struct_solids()
        self.stat(c, 'starts')
        self.feed(cid, f"{nm(cid)} started building {name} ({cat_['name']}) near {p['near']}", 'build')
        self.chron(s, s['W'], f"{nm(cid)} broke ground on {name} ({cat_['name']}) near {p['near']}.", 'build', cid)
        self.start(c, 'build', 'build', self.work_spot(st), self.rdur('build'), {'struct': st['id']}, seat=False)
        return None

    def joint(self, inviter, invitee, act):
        s = self.s; a = s['cats'][inviter]; b = s['cats'][invitee]; h = hod(s['W'])
        self.rel(inviter, invitee, 4); self.rel(invitee, inviter, 4)
        self.feed(invitee, f"{nm(invitee)} accepted {nm(inviter)}'s invite ({act.replace('_', ' ')})", 'social')
        self.mem(a, f"{nm(invitee)} accepted my invite to {act}"); self.mem(b, f"I joined {nm(inviter)} for {act}")
        free_a = self.awake(a) and a['act'] not in ('chess', 'chesswait', 'dj') and not a['pending']
        if act == 'chess':
            if not free_a: return 'inviter busy'
            gid = f"g{self.nid()}"
            s['games'][gid] = {'a': inviter, 'b': invitee, 'started': None, 'dur': self.rdur('chess'), 'created': s['W']}
            self.start(a, 'chess', 'chesswait', SPOTS['chessA'], 80, {'game': gid}, seat=False)
            self.start(b, 'chess', 'chesswait', SPOTS['chessB'], 80, {'game': gid}, seat=False)
            return None
        if act == 'enjoy':
            st = next((x for x in self.town_items() if x['owner'] == inviter and x['status'] == 'done'), None) or next((x for x in self.town_items() if x['status'] == 'done'), None)
            if st:
                self.start(b, 'enjoy', 'enjoy', self.work_spot(st), self.rdur('enjoy'), {'struct': st['id']})
                if free_a: self.start(a, 'enjoy', 'enjoy', self.work_spot(st), self.rdur('enjoy'), {'struct': st['id']})
                return None
            act = 'hang_out'
        if act == 'build':
            st = self.active_project(inviter)
            if st:
                self.start(b, 'work_on', 'build', self.work_spot(st), self.rdur('build'), {'struct': st['id']}); return None
            act = 'hang_out'
        if act == 'dj' and s['cats']['static']['act'] != 'dj':
            st_ = s['cats']['static']
            if in_hours(h, 18, 4) and self.awake(st_) and not st_['pending'] and st_['act'] not in ('chess', 'chesswait'):
                self.start(st_, 'dj_set', 'dj', SPOTS['dj'], min(240, self.mins_until(s['W'], 4)), seat=False)
            else: act = 'hang_out'
        if act == 'stargaze' and not in_hours(h, 19, 6): act = 'hang_out'
        if act == 'hang_out':
            self.start(b, 'hang_out', 'fountain', self.fountain(invitee), self.rdur('fountain'))
            if free_a: self.start(a, 'hang_out', 'fountain', self.fountain(inviter), self.rdur('fountain'))
            return None
        host = {'dj': 'static', 'stargaze': 'sia', 'fish': 'calico', 'paint': 'fluff'}[act]
        hostc = s['cats'][host]
        guests = [x for x in (inviter, invitee) if x != host and (x == invitee or free_a)]
        if act != 'dj' and hostc['act'] not in ('stargaze', 'fish', 'paint'):
            if not (self.awake(hostc) and not hostc['pending'] and hostc['act'] not in ('chess', 'chesswait')):
                return self.joint(inviter, invitee, 'hang_out')
            hs = {'stargaze': ('stargaze', 'scope'), 'fish': ('fish', 'dock'), 'paint': ('paint', 'easel')}[act]
            data = {'casts': []} if act == 'fish' else {'title': random.choice(PAINTINGS), 'seed': random.randint(1, 10 ** 9)} if act == 'paint' else {}
            self.start(hostc, hs[0], hs[0], SPOTS[hs[1]], self.rdur(hs[0]), data, seat=False)
        for gid_ in guests:
            g = s['cats'][gid_]
            if act == 'dj':
                ds = DANCE_SPOT[gid_]; self.start(g, 'dance', 'dance', {'x': ds[0], 'y': ds[1], 'f': 1, 'view': 'front'}, self.rdur('dance'), seat=False)
            else:
                self.start(g, 'watch', 'watch', self.near_spot(gid_, hostc['spot']), self.rdur('watch'), {'with': host})
        return None

    # ---------------- per-tick ----------------
    def tick(self, dt_real):
        with self.lock:
            s = self.s; dW = dt_real * self.rate
            W0 = s['W']; s['W'] = W = W0 + dW
            if getattr(self, 'desk', None): self.desk.tick(self)
            if int(W // 1440) != int(W0 // 1440): self.new_day()
            self.games_tick()
            if int(W) != int(W0): self.econ_tick()
            for cid in CAT_IDS:
                c = s['cats'][cid]
                if not c['arrived'] and W >= c['act_t0']:
                    c['arrived'] = True; c['walk'] = None; self.on_arrive(c)
                if c['arrived']: self.act_tick(c, dW)
                if c['pending'] and W - c['pending_since'] > (150 if (self.brain and getattr(self.brain, 'slow', None) and self.brain.slow(cid)) else 40):
                    reason = c.pop('pending_reason', None)
                    c['pending'] = False; self.log('brain: decision timeout for', cid)
                    if reason == 'trade_scan':
                        if c['act_t1'] > W + 1e5: self.restore_t1(c)
                    else:
                        self.restore_t1(c); self.go_idle(cid, 'timeout')
                if not c['pending'] and W >= c['act_t1']:
                    self.on_end(c); self.request(cid, 'done')
                elif c['heard'] and not c['pending'] and c['arrived'] and self.awake(c) and c['act'] not in ('chess', 'chesswait', 'dj', 'chat', 'build') and not c['heard'].get('collab'):
                    if W - c['heard']['t'] > 1.5: self.request(cid, 'heard')
                elif c['heard'] and not self.awake(c): c['heard'] = None
                c['invites'] = [i for i in c['invites'] if W - i['t'] <= 120]
            if self.brain:
                for cid, d, err in self.brain.results():
                    self.apply_ai(cid, d, err)

    def earn(self, cid, amt, text):
        if cid not in E.BIZ: return
        amt = round(amt * 0.5 * E.boost(self.s, cid), 2); W = self.s['W']
        E.ledger(self.s, cid, amt, text, W, 'revenue'); E.ledger(self.s, cid, -round(amt * 0.3, 2), 'Supplies', W, 'cost')
        self.stat(self.s['cats'][cid], 'revenue', amt)

    def econ_tick(self):
        s = self.s; W = s['W']; E.tick_reports(self, W)
        if getattr(self, 'team', None):
            try: self.team.tick()
            except Exception as ex: self.log('team: tick error', ex)
        for p in s['econ']['pitches']:
            if p['status'] == 'pending' and W - p['t'] > 1440: p['status'] = 'expired'

    def new_day(self):
        E.daily_rent(self, self.s['W'])
        s = self.s; D = int(s['W'] // 1440) + 1
        for cid, c in s['cats'].items():
            c['credits'] = CATS[cid]['budget']; self.update_habits(c)
        # AI-only: no simulated 'Day N' feed line
        if getattr(self, 'team', None): self.team.new_day(D)
        pass   # AI-only: no simulated 'Day N began' chronicle line

    def update_habits(self, c):
        W = self.s['W']
        for hbt in list(c['habits']):
            cnt = sum(1 for t, a in c['log'] if a == hbt.get('act') and t > W - 2880)
            if hbt.get('act') and cnt == 0 and hbt.get('src') != 'ai':
                c['habits'].remove(hbt); self.mem(c, f"dropped habit: {hbt['text']}")
        if False:   # AI-only: habits come only from the AI's 'habit' field
            for p in self.patterns(c):
                if p['n'] >= 3 and not any(hb.get('act') == p['act'] for hb in c['habits']):
                    txt = f"{ACTS[p['act']]['label']} around {p['hour']:02d}:00"
                    c['habits'].append({'text': txt, 'act': p['act'], 'hour': p['hour'], 'since': int(W // 1440) + 1, 'src': 'rules'})
                    self.feed(c['id'], f"{nm(c['id'])} picked up a habit: {txt.lower()}", 'habit'); break

    def patterns(self, c):
        W = self.s['W']; by = {}
        for t, a in c['log']:
            if t > W - 2880 and a in ACTS and a != 'sleep': by.setdefault(a, []).append(hod(t))
        out = []
        for a, hs in by.items():
            if len(hs) < 2: continue
            sx = sum(math.cos(x / 24 * 2 * math.pi) for x in hs); sy = sum(math.sin(x / 24 * 2 * math.pi) for x in hs)
            out.append({'act': a, 'n': len(hs), 'hour': int(round((math.atan2(sy, sx) / (2 * math.pi) * 24) % 24)) % 24})
        return sorted(out, key=lambda p: -p['n'])[:5]

    def on_arrive(self, c):
        s = self.s; cid = c['id']; act = c['act']; d = c['data']; W = s['W']
        if act == 'chat':
            o = s['cats'].get(d.get('with'))
            line = d.get('say') if isinstance(d.get('say'), str) and d.get('say').strip() else None
            if o and line:
                _CB = getattr(self, 'collab', None); _pub = True
                try: _pub = (not _CB) or _CB._public_ok(cid, line)   # Monocle's bubble never carries trading specifics (29 Nov 2026)
                except Exception: _pub = True
                if _pub: self.event(c, 'say', say=line)
                if self.awake(o): o['heard'] = {'from': cid, 'text': line, 't': round(W, 1)}
                self.mem(c, f"I told {nm(o['id'])}: \"{line}\""); self.mem(o, f"{nm(cid)} said to me: \"{line}\"")
                self.rel(cid, o['id'], 3); self.rel(o['id'], cid, 3)
                if _pub: self.feed(cid, f"{nm(cid)} to {nm(o['id'])}: “{line}”", 'say')
                if _CB and self.awake(o):   # the listener's own AI answers (cat-to-cat collaboration, 29 Nov 2026)
                    try: _CB.on_chat(cid, o['id'], line, d.get('kind'))
                    except Exception as _ex: self.log('collab: on_chat', type(_ex).__name__)
                if d.get('activity'):
                    o['invites'] = [i for i in o['invites'] if i['from'] != cid] + [{'from': cid, 'activity': d['activity'], 't': round(W, 1)}]
                    self.feed(cid, f"{nm(cid)} invited {nm(o['id'])} to {d['activity'].replace('_', ' ')}", 'social')
                    if self.awake(o) and not o['heard']: o['heard'] = {'from': cid, 'text': f"(invite: {d['activity']})", 't': round(W, 1)}
        elif act == 'fish': d.setdefault('casts', []).append(round(W, 2)); self.event(c, 'start')
        elif act == 'paint': self.event(c, 'start', emote='star'); self.feed(cid, f"Fluff started painting “{d.get('title')}”", 'act')
        elif act == 'dj': self.event(c, 'start', emote='note'); self.feed(cid, 'Static started a set at Club Static', 'act'); self.stat(c, 'sets')
        elif act == 'cafe': self.event(c, 'start', emote='heart')
        elif act == 'stargaze': self.event(c, 'start', emote='star')
        elif act == 'build':
            st = self.struct(d.get('struct'))
            if st and cid not in (st['owner'], st.get('owner_up')) and cid not in st['helpers']:
                st['helpers'].append(cid); self.rel(st['owner'], cid, 5); self.rel(cid, st['owner'], 3)
                self.feed(cid, f"{nm(cid)} is helping build {st['name']}", 'build')
        elif act == 'enjoy':
            st = self.struct(d.get('struct'))
            if st: self.event(c, 'start', emote='heart'); self.mem(c, f"spent time at {st['name']}")
            if st and d.get('decorate') and not d.get('decorated') and st.get('in_town') and st.get('decor', 0) < MAX_DECOR:
                d['decorated'] = True; st['decor'] = st.get('decor', 0) + 1
                if cid != st['owner'] and cid not in st['helpers']:
                    st['helpers'].append(cid); self.rel(st['owner'], cid, 4); self.rel(cid, st['owner'], 3)
                self.event(c, 'built', emote='star'); self.stat(c, 'decor')
                self.feed(cid, f"{nm(cid)} decorated {st['name']}", 'build')
                self.mem(c, f"decorated {st['name']}")
                if cid != st['owner']: self.mem(s['cats'][st['owner']], f"{nm(cid)} decorated my {st['name']}")
                self.chron(s, W, f"{nm(cid)} decorated {st['name']}" + (f" ({nm(st['owner'])}'s build)" if cid != st['owner'] else '') + '.', 'build', cid)

    def act_tick(self, c, dW):
        s = self.s; act = c['act']; d = c['data']; W = s['W']; cid = c['id']
        if act == 'fish':
            if random.random() < dW / 32:
                f = random.choice(FISH); self.event(c, 'catch', emote='fish'); d.setdefault('casts', []).append(round(W + 3, 2))
                self.stat(c, 'fish')
                if 'boot' not in f and 'snail' not in f: self.earn(cid, random.uniform(2, 4), f"Sold {f} to the Fish Café")
                if 'golden' in f: self.mem(c, 'caught a golden koi!')
            elif random.random() < dW / 40: d.setdefault('casts', []).append(round(W, 2))
            if len(d.get('casts', [])) > 8: d['casts'] = d['casts'][-8:]
        elif act == 'dj':
            dancers = sum(1 for o in s['cats'].values() if o['act'] == 'dance' and o['arrived'])
            d['tix'] = d.get('tix', 0) + dW / 60 * (4 + 2.5 * dancers)
            if d['tix'] >= 3: self.earn(cid, d['tix'], f"Club night tickets ({dancers} dancing)"); d['tix'] = 0
            if random.random() < dW / 55:
                self.event(c, 'track', emote='note'); self.stat(c, 'tracks')
        elif act == 'stargaze':
            watchers = sum(1 for o in s['cats'].values() if o['act'] == 'watch' and o['arrived'])
            d['tix'] = d.get('tix', 0) + dW / 60 * (2.5 + 2.5 * watchers)
            if d['tix'] >= 3: self.earn(cid, d['tix'], f"Sky tour tickets ({watchers} guests)"); d['tix'] = 0
            if random.random() < dW / 50:
                x = random.choice(STARS); self.event(c, 'star', emote='star', shoot=('shooting' in x)); self.stat(c, 'stars')
        elif act == 'build':
            st = self.struct(d.get('struct'))
            if st and st['status'] == 'building':
                st['progress'] = min(1.0, st['progress'] + dW / st['work'] * (1.0 if cid in (st['owner'], st.get('owner_up')) else 0.8))
                if st['progress'] >= 1.0: self.finish_build(st, cid)
            else: c['act_t1'] = min(c['act_t1'], W)

    def finish_build(self, st, cid):
        s = self.s; W = s['W']
        if st.get('upgrading'):
            st['level'] += 1; st['upgrading'] = False
            self.feed(cid, f"{st['name']} was upgraded to level {st['level']}!", 'build')
            self.chron(s, W, f"{st['name']} was upgraded to level {st['level']} by {nm(st.get('owner_up', cid))}.", 'build', cid)
        else:
            self.feed(cid, f"{nm(st['owner'])} finished building {st['name']}!", 'build')
            helpers = ', '.join(nm(h) for h in st['helpers'])
            self.chron(s, W, f"{nm(st['owner'])} finished {st['name']} ({BUILD_CATALOG[st['kind']]['name']}) near {st['near']}" + (f", with help from {helpers}." if helpers else '.'), 'build', st['owner'])
            st['finished'] = round(W, 1)
            now = _dt.datetime.now(_HOME_TZ)
            st['finished_at'] = now.isoformat()
            if not st.get('date'):
                st['date'] = f"{now.strftime('%B')} {now.day}, {now.year}"
        st['status'] = 'done'; st['progress'] = 1.0
        # Finished builds stay in town (tidy caps retire the oldest later) and are listed on the What we built page.
        if st.get('in_town') and st not in s['structures']: s['structures'].append(st)
        self.apply_struct_solids()
        for hid in {st['owner'], *st['helpers']}:
            c = s['cats'][hid]; self.event(c, 'built', emote='star'); self.mem(c, f"{st['name']} is finished"); self.stat(c, 'builds')
        for c in s['cats'].values():
            if c['act'] == 'build' and c['data'].get('struct') == st['id']: c['act_t1'] = min(c['act_t1'], W + 3)

    def _build_why(self, thought, kind_name):
        import re as _re
        t = (thought or '').strip()
        t = _re.sub(r"\bSia'?s\b", "Ava's", t)
        t = _re.sub(r"\bSia\b", "Ava", t)
        t = t.replace('colour', 'color').replace('Colour', 'Color').replace('cosy', 'cozy').replace('Cosy', 'Cozy')
        for _a, _b in (('favourite', 'favorite'), ('neighbour', 'neighbor'), ('organis', 'organiz'), ('practis', 'practic'), ('centre', 'center'), ('behaviour', 'behavior'), ('grey', 'gray'), ('realis', 'realiz'), ('prioritis', 'prioritiz')):
            t = t.replace(_a, _b).replace(_a.capitalize(), _b.capitalize())
        t = _re.sub(r'\s+', ' ', t)
        t = _re.sub(r"\s*I['’]ll build one!?\.?\s*$", '', t, flags=_re.I).strip()
        if t and t[-1] not in '.!?':
            t += '.'
        if t:
            return t
        n = (kind_name or 'something').lower()
        article = "" if n.endswith("s") and not n.endswith("ss") and " " in n else "a "
        return f"The town could use {article}{n}."

    def public_builds(self):
        """Public What we built records: every build, who made it, what, when, why, helpers, and whether it is in town now."""
        def _near(t):
            t = t or ''
            t = re.sub(r'(?i)\bthe Town Wallet\b', 'the town square', t)
            return re.sub(r'(?i)\btown wallet\b', 'town square', t)
        builds = []
        with self.lock:
            for st in self.build_items():
                if is_simulated_build(st): continue
                if st.get('status') not in ('done', 'building'): continue
                kind = st.get('kind'); cn = BUILD_CATALOG.get(kind) or {}
                oid = st.get('owner'); cat_id = 'ava' if oid == 'sia' else oid
                if st.get('in_town'):
                    if st.get('status') == 'building' and not st.get('upgrading') and not st.get('finished'): state, label = 'building', 'Building now'
                    else: state, label = 'in_town', 'In town now'
                else: state, label = 'retired', 'Retired'
                why = st.get('why') or self._build_why(st.get('thought'), cn.get('name'))
                builds.append({
                    'id': st.get('id'), 'name': st.get('name'), 'cat': nm(oid), 'cat_id': cat_id,
                    'kind': cn.get('name') or (kind or '').replace('_', ' '), 'kind_key': kind,
                    'near': _near(st.get('near')), 'helpers': [nm(h) for h in (st.get('helpers') or []) if h in CATS],
                    'why': _near(why), 'date': st.get('date') or '', 'level': st.get('level') or 1,
                    'started_at': st.get('started_at'), 'finished_at': st.get('finished_at'),
                    'state': state, 'state_label': label, 'in_town': bool(st.get('in_town')),
                    'progress': round(float(st.get('progress') or 0), 2) if state == 'building' else 1.0,
                    'decor': st.get('decor') or 0, 'retired_at': st.get('retired_at'),
                    'retired_reason': st.get('retired_reason') if state == 'retired' else None,
                })
        builds.sort(key=lambda x: (x.get('started_at') or '', x.get('id') or ''), reverse=True)
        return {'title': 'What we built', 'count': len(builds), 'in_town_count': sum(1 for b in builds if b['in_town']),
                'retired_count': sum(1 for b in builds if not b['in_town']), 'town_limit': MAX_TOWN_BUILDS, 'items': builds, 'builds': builds,
                'note': 'Everything the cats have built. Builds marked In town now are standing in the 3D town; Retired ones moved off the town view to keep it tidy but stay on this list.'}

    def games_tick(self):
        s = self.s; W = s['W']
        for gid, g in list(s['games'].items()):
            A, B = s['cats'][g['a']], s['cats'][g['b']]
            inA = A['act'] in ('chesswait', 'chess') and A['data'].get('game') == gid
            inB = B['act'] in ('chesswait', 'chess') and B['data'].get('game') == gid
            if not g['started']:
                if inA and inB and A['arrived'] and B['arrived']:
                    g['started'] = W
                    for x in (A, B):
                        x['act'] = 'chess'; x['act_t0'] = round(W, 3); x['act_t1'] = round(W + g['dur'], 3); x['data']['appt'] = {'D': int(gid[1:])}
                        x['pending'] = False
                    self.feed(g['a'], f"{nm(g['a'])} and {nm(g['b'])} started a chess game in the park", 'social'); self.event(A, 'start', emote='!')
                elif W - g['created'] > 90 or not (inA or inB):
                    for x in (A, B):
                        if x['data'].get('game') == gid: x['act_t1'] = min(x['act_t1'], W)
                    del s['games'][gid]
            elif W >= g['started'] + g['dur'] - 0.5 or not (inA and inB):
                if inA and inB:
                    sk = {'calico': 0.62, 'monocle': 0.55}; pa, pb = sk.get(g['a'], 0.45), sk.get(g['b'], 0.45)
                    x = random.random() * (pa + pb + 0.15)
                    res = g['a'] if x < pa else g['b'] if x < pa + pb else 'draw'
                    if res == 'draw': txt = f"{nm(g['a'])} and {nm(g['b'])} drew their chess game"
                    else:
                        lo = g['b'] if res == g['a'] else g['a']; txt = f"{nm(res)} beat {nm(lo)} at chess"; self.stat(s['cats'][res], 'chess_w')
                    self.feed(g['a'], txt, 'chess'); self.chron(s, W, txt + '.', 'event', g['a'])
                    if 'calico' in (g['a'], g['b']): self.earn('calico', 3, 'Chess lesson fee')
                    for x in (A, B):
                        self.event(x, 'chess', emote='star'); self.mem(x, txt); self.rel(x['id'], g['b'] if x is A else g['a'], 3)
                        x['act_t1'] = min(x['act_t1'], W)
                for x in (A, B):
                    if x['data'].get('game') == gid: x['act_t1'] = min(x['act_t1'], W)
                del s['games'][gid]

    def on_end(self, c):
        s = self.s; act = c['act']; d = c['data']; cid = c['id']; W = s['W']
        if act == 'paint' and d.get('title') and not d.get('done') and W - c['act_t0'] > 20:
            d['done'] = True; self.event(c, 'painting', emote='star'); self.stat(c, 'paintings')
            self.feed(cid, f"{nm(cid)} finished “{d['title']}” and hung it in the gallery", 'painting')
            self.chron(s, W, f"{nm(cid)} hung a new painting in the gallery: “{d['title']}”.", 'art', cid); self.mem(c, f"finished painting {d['title']}")
            self.earn(cid, random.uniform(6, 12), f"Prints of “{d['title']}” sold")
        elif act in ('terminal', 'music') and cid == 'orange' and W - c['act_t0'] > 20 and not d.get('done'):
            d['done'] = True; self.earn(cid, random.uniform(3, 6), 'Zine issue sold' if act == 'terminal' else 'Listening-corner visitors')
        elif act == 'read' and cid == 'sia' and W - c['act_t0'] > 20 and not d.get('done'):
            d['done'] = True; self.earn(cid, random.uniform(1.5, 3), 'Star-chart prints sold')
        elif act == 'study' and not d.get('done'):
            d['done'] = True; note = d.get('note')
            if note:   # AI-only: only the AI's own study note is written
                self.feed(cid, f"{nm(cid)} studied: {note[:120]}", 'study'); self.stat(c, 'studies')
        elif act == 'review' and not d.get('done'):
            d['done'] = True; L = d.get('lesson')
            if getattr(self, 'desk', None): self.desk.review(self, L, d.get('src', 'ai'))


    # ---------------- decisions ----------------
    def request(self, cid, reason):
        c = self.s['cats'][cid]
        if self.brain and self.brain.can_call(cid, reason):
            if self.brain.submit(cid, self.observe(cid)):
                c['pending'] = True; c['pending_since'] = self.s['W']
                c['act_t1'] = c['act_t1'] + 1e6
                return
        self.go_idle(cid, reason)

    def restore_t1(self, c):
        if c['act_t1'] > self.s['W'] + 1e5: c['act_t1'] -= 1e6
        if c['act_t1'] < self.s['W']: c['act_t1'] = self.s['W']

    def apply_ai(self, cid, d, err):
        c = self.s['cats'][cid]
        if not c['pending']: return
        reason = c.pop('pending_reason', None)
        c['pending'] = False
        if reason != 'trade_scan' or c['act_t1'] > self.s['W'] + 1e5:
            self.restore_t1(c)
        if reason == 'trade_scan':
            if getattr(self, 'desk', None): self.desk.apply_scan(self, cid, d, err)
            return
        if err or not d:
            if self._maybe_retry_ai(cid, err or 'empty or invalid decision'):
                return
            self.go_idle(cid, 'ai-error'); return
        e = self.setup(cid, d)
        if e:
            self.log('brain: rejected', cid, d.get('action'), e)
            if self._maybe_retry_ai(cid, e, action=d.get('action')):
                return
            self.go_idle(cid, 'ai-invalid'); return
        self.after_decision(cid, d, 'ai')


    def after_decision(self, cid, d, src):
        d.pop('_src', None)
        s = self.s; c = s['cats'][cid]; W = s['W']
        if src == 'ai': c.pop('idle', None)
        c['dec'][src] = c['dec'].get(src, 0) + 1
        if src == 'ai': c['last_ai'] = W
        c['heard'] = None
        th = d.get('thought')
        if th: c['thought'] = th; c['thought_src'] = src; c['thought_t'] = round(W, 1)
        if isinstance(d.get('owner_need'), dict) and src == 'ai':
            try:
                qp = os.path.join(self.data_dir, 'owner_question.json'); nq = json.load(open(qp))
                if nq.get('active') and cid not in nq.setdefault('answered', {}):
                    on = d['owner_need']; nq['answered'][cid] = dict(on, ts=int(time.time()))
                    tmp = qp + '.tmp'; json.dump(nq, open(tmp, 'w'), indent=1); os.replace(tmp, qp)
                    self.th(cid, 'owner_need', f"My #1 need right now: {on['need']}. Why: {on.get('why','')} Cost: {on.get('cost','?')}.", src, needs_owner=on.get('needs_owner'))
            except Exception as ex: self.log('owner_need', type(ex).__name__)
        self.th(cid, 'decision', th or d.get('action', ''), src, action=d.get('action'), target=d.get('target') if isinstance(d.get('target'), str) else None, say=d.get('say'))
        if d.get('diary'): self.th(cid, 'diary', d['diary'], src)
        if d.get('goal') and d['goal'] != c['goal']: self.th(cid, 'goal', d['goal'], src)
        if d.get('remember'): self.th(cid, 'memory', d['remember'], src)
        if isinstance(d.get('habit'), dict) and (d['habit'].get('keep') or d['habit'].get('drop')): self.th(cid, 'habit', ('Keep: ' + d['habit']['keep']) if d['habit'].get('keep') else ('Drop: ' + d['habit']['drop']), src)
        if d.get('say') and c['act'] != 'chat': self.event(c, 'say', say=d['say'])
        if d.get('diary'):
            c['diary'].append({'t': round(W, 1), 'text': d['diary'], 'src': src})
            if len(c['diary']) > 30: del c['diary'][:len(c['diary']) - 30]
            if cid == 'monocle' and c['act'] == 'study': c['data']['note'] = d['diary']
        if d.get('goal') and d['goal'] != c['goal']:
            c['goal'] = d['goal']; self.feed(cid, f"{nm(cid)} set a new goal: {d['goal']}", 'goal', src)
        hb = d.get('habit')
        if isinstance(hb, dict):
            if hb.get('keep') and len(c['habits']) < 6 and not any(h['text'].lower() == hb['keep'].lower() for h in c['habits']):
                c['habits'].append({'text': hb['keep'], 'act': c['act'], 'hour': int(hod(W)), 'since': real_day(), 'src': src})
                self.feed(cid, f"{nm(cid)} decided to keep a habit: {hb['keep']}", 'habit', src)
            if hb.get('drop'):
                for h in list(c['habits']):
                    if hb['drop'].lower()[:20] in h['text'].lower() or h['text'].lower()[:20] in hb['drop'].lower():
                        c['habits'].remove(h); self.feed(cid, f"{nm(cid)} dropped a habit: {h['text']}", 'habit', src)
        if d.get('remember'):
            c['ltm'].append(f"Day {real_day()}: {d['remember']}")
            if len(c['ltm']) > 14:
                old = c['ltm'][:6]; c['ltm'] = c['ltm'][6:]
                c['summary'] = (c['summary'] + ' ' + ' '.join(x.split(': ', 1)[-1] for x in old)).strip()[-600:]
        L = d.get('learned')
        if isinstance(L, str) and L:
            self.add_cat_lesson(cid, L, src)
        ab = d.get('about')
        if isinstance(ab, dict) and ab.get('cat') in c['rel'] and isinstance(ab.get('note'), str) and ab['note']:
            c['rel'][ab['cat']]['note'] = ab['note'][:90]
        if c['act'] == 'review': c['data']['src'] = src
        label = self.label(c)
        self.feed(cid, f"{nm(cid)} → {label[0].lower() + label[1:]}", 'decision', src, th)
        self.mem(c, f"decided: {label}")
        self.log_decision(cid, d, src)
        if getattr(self, 'team', None):
            try: self.team.on_decision(cid, d, src)
            except Exception as ex: self.log('team: standup error', ex)

    def log_decision(self, cid, d, src):
        try:
            p = os.path.join(self.data_dir, 'decisions.jsonl')
            with open(p, 'a') as f:
                f.write(json.dumps({'w': fmt(self.s['W']), 'real': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()), 'cat': cid, 'src': src,
                                    'd': {k: d.get(k) for k in ('action', 'target', 'activity', 'thought', 'say', 'diary', 'goal', 'build', 'trade', 'lesson', 'learned', 'habit', 'remember', 'research', 'request', 'email', 'real_job') if d.get(k)}}) + '\n')
            if os.path.getsize(p) > 5_000_000: os.replace(p, p + '.1')
        except Exception: pass

    def label(self, c):
        if c.get('action') == 'plan_venture' and c['act'] != 'sleep': return 'Sketching a real-world venture idea'
        if c.get('action') == 'research' and c['act'] != 'sleep': return 'Researching online'
        if c.get('action') == 'email_reply' and c['act'] != 'sleep': return 'Answering the town inbox'
        if c.get('action') == 'request_owner' and c['act'] != 'sleep': return 'Writing a request for help'
        if c.get('action') == 'real_job' and c['act'] != 'sleep': return 'Working on a real-world job'
        if c['act'] != 'sleep' and c.get('action') in ('write_tokenomics', 'plan_campaign', 'allocate_treasury', 'record_story'):
            return {'record_story': 'Recording an audio story', 'write_tokenomics': 'Revising the tokenomics plan', 'plan_campaign': 'Planning a growth campaign', 'allocate_treasury': "Splitting the treasury budget"}[c['action']]
        a = c['act']; d = c['data']; s = self.s
        if a == 'chat' and d.get('with'): return f"Chatting with {nm(d['with'])}"
        if a == 'paint' and d.get('title'): return f"Painting “{d['title']}”"
        if a == 'build' and d.get('struct'):
            st = self.struct(d['struct']); return f"Building {st['name']} ({int(st['progress'] * 100)}%)" if st else 'Building'
        if a == 'enjoy' and d.get('struct'):
            st = self.struct(d['struct']); return f"Enjoying {st['name']}" if st else 'Enjoying a town spot'
        if a == 'watch' and d.get('with'): return f"Watching {nm(d['with'])}"
        if a in ('chess', 'chesswait'):
            g = s['games'].get(d.get('game'))
            if g:
                o = g['b'] if g['a'] == c['id'] else g['a']
                return ('Playing chess with ' if a == 'chess' else 'Waiting at the chess table for ') + nm(o)
        if a == 'wander' and d.get('where'): return f"Strolling to {d['where']}"
        return ACTS.get(a, {}).get('label', a)

    # ---------------- no AI decision: quiet idle (AI-only, 28 Nov 2026) ----------------
    # The old rules autopilot (decide_rules / rule_choice: canned thoughts, SAYS lines, scripted builds,
    # pitches, invites and diaries) was removed. When the AI is unavailable, errors, is pacing, or the daily
    # cap is hit, the cat just rests in a neutral pose: no thought, no speech, no decision, no feed line.
    IDLE_MIN = 20
    IDLE_CAPPED_MIN = 300   # sim minutes (~5 real minutes) when the cat is out of AI budget

    def own_work_action(self, cid, opts=None):
        """The cat's usual solo work, if it is currently a valid action."""
        opts = self.options(cid) if opts is None else opts
        for a in OWN_WORK.get(cid, ()):
            if a in opts:
                return a
        return None

    def _maybe_retry_ai(self, cid, error, action=None):
        """One extra AI ask after a real_job (or similar) rejection. Falls back to go_idle if this is already a retry or the cap is tight."""
        err_s = ' '.join(str(error or '').split())[:240]
        act = (action or '')
        if act != 'real_job' and 'real_job' not in err_s and 'invalid action' not in err_s:
            return False
        c = self.s['cats'][cid]
        if c.get('ai_retry'):
            c.pop('ai_retry', None)
            return False
        br = getattr(self, 'brain', None)
        if not (br and hasattr(br, 'can_retry') and br.can_retry(cid)):
            return False
        c['ai_retry'] = err_s
        obs = self.observe(cid)
        if not br.submit(cid, obs):
            c.pop('ai_retry', None)
            return False
        c['pending'] = True
        c['pending_since'] = self.s['W']
        c['pending_reason'] = 'retry'
        c['act_t1'] = c['act_t1'] + 1e6
        self.log('brain: retry', cid, err_s[:160])
        return True

    def go_idle(self, cid, reason):
        # Silent rest at this cat's own spot (home, nap, or usual work). The fountain is only for real social hang-outs.
        s = self.s; c = s['cats'][cid]; W = s['W']; h = hod(W); cd = CATS[cid]; opts = self.options(cid)
        c['heard'] = None
        c.pop('ai_retry', None)
        a = None
        if 'sleep' in opts and in_hours(h, cd['bed'], cd['wake']):
            a = 'sleep'
        else:
            a = self.own_work_action(cid, opts)
        # 1 Dec 2026: when this cat has no AI room left (own slice or team cap), re-polling every 20 sim-minutes
        # only churned the same idle pose (one cat logged the same idle action every ~20 s for hours). Rest longer then.
        mins = self.IDLE_MIN
        br = getattr(self, 'brain', None)
        try:
            if br and (not br._cat_room(cid) or float(br._day().get('usd') or 0) >= br._cap_now()):
                mins = self.IDLE_CAPPED_MIN
        except Exception: pass
        e = self.setup(cid, {'action': a, 'minutes': mins, '_src': 'idle'}) if a else 'no idle pose'
        if e and a not in (None, 'sleep'):
            # 29 Nov 2026: no more needs-driven naps; if the usual work pose fails, rest quietly at home (internal pose only, not an AI option).
            self.log('idle: work pose failed', cid, a, e)
            a = 'home'
            self.start(c, 'nap', 'nap', SPOTS[cd['home']], mins, seat=False); e = None
        if not a or e:
            c['act_t1'] = W + mins
        elif a != 'sleep':
            c['act_t1'] = min(c['act_t1'], W + mins)
        c['idle'] = {'reason': reason, 'since': round(W, 1), 'pose': a}
        c['dec']['idle'] = c['dec'].get('idle', 0) + 1
        # log only when the idle reason/pose changes, or every 10 real minutes, not on every 20 s repeat
        key = (reason, a); last = getattr(self, '_idle_log', {})
        if key != last.get(cid, (None, 0))[0] or time.time() - last.get(cid, (None, 0))[1] > 600:
            last[cid] = (key, time.time()); self._idle_log = last
            self.log('idle:', cid, reason, a or 'none', ('(%d min)' % mins) if mins != self.IDLE_MIN else '')


            # Do not freeze his current town act; the decision is about the book, not a pose.

    # ---------------- observation for the LLM ----------------
    def observe(self, cid):
        s = self.s; c = s['cats'][cid]; W = s['W']; h = hod(W)
        others = {}
        for o in CAT_IDS:
            if o == cid: continue
            oc = s['cats'][o]; dd = abs(oc['pos'][0] - c['pos'][0]) + abs(oc['pos'][1] - c['pos'][1])
            others[o] = f"{self.label(oc)} near {near_name(*oc['pos'])}, {dd} tiles away"
        obs = {
            'time': f"{fmt(W)} ({part_of_day(h)})", 'you_are': f"{self.label(c)} near {near_name(*c['pos'])}",
            'sim_credits': f"{c['credits']}/{CATS[cid]['budget']}", 'goal': c['goal'],
            'habits': [x['text'] for x in c['habits']], 'noticed_patterns': [f"{ACTS[p['act']]['label']} ~{p['hour']:02d}:00 x{p['n']}" for p in self.patterns(c)[:3]],
            'memories': c['ltm'][-6:], 'older_summary': c['summary'][-300:], 'recent': c['stm'][-8:], 'others': others,
            'relationships': {o: f"{r['score']:+d}" + (f" ({r['note']})" if r['note'] else '') for o, r in c['rel'].items()},
            'invites': [f"{nm(i['from'])} ({i['from']}) invited you to {i['activity']}" for i in c['invites']],
            'just_heard': (f"{nm(c['heard']['from'])} said: \"{c['heard']['text']}\"" if c['heard'] else None),
            'town': {'structures': [f"{x['id']} {x['name']} ({x['kind']}, " + (f"level {x['level']}" if x['status'] == 'done' else f"{int(x['progress'] * 100)}% built") + f", by {nm(x['owner'])})" for x in s['structures']][-12:],
                     'free_plots': [f"{p['id']} near {p['near']} ({p['zone']} zone)" for p in self.free_plots()],
                     'build_rules': f"Town shows at most {MAX_TOWN_BUILDS} builds and each cat keeps {MAX_PER_CAT_TOWN}; building past that retires your oldest finished build to the What we built page. Pick a catalog item that fits you and a free plot whose zone allows it, name it, and give a one-sentence why. You may also decorate or upgrade builds, and invite friends to build or enjoy one.",
                     'build_catalog': {k: f"{v['cost']} cr" + (f", {'/'.join(v['zones'])} only" if v['zones'] else '') for k, v in BUILD_CATALOG.items()},
                     'headlines': [x['text'] for x in s['chronicle'][-3:]],
                     'visitor_stone': (self.visitors.for_brain() if getattr(self, 'visitors', None) else None)},
            'valid_actions': self.options(cid),
        }
        if not self.town_items():
            note = ("The 3D town has no cat-built structures yet, and the What we built page is empty. "
                    "When it fits your money plans, you may start the first real town build with action build "
                    "and build {item, plot, name, why}: pick a catalog item that fits you, a free plot, a short name, "
                    "and one plain US English sentence on why and who it is for. "
                    "This is a structure in the 3D town, separate from real_job and real_world.your_build (those are online products).")
            obs['town']['note'] = note
            obs['town_is_empty'] = note
            obs['town']['build_rules'] = "The plots are empty and waiting for the first build you choose yourself. " + obs['town']['build_rules']
        if getattr(self, 'team', None): obs['team'] = self.team.brief(cid)
        if getattr(self, 'collab', None):
            _cb = self.collab.brief(cid)
            if _cb: obs['collab'] = _cb
        _ls = c.get('lessons', [])
        obs['your_lessons'] = [f"Day {x['day']}: {x['text']}" for x in [x for x in _ls if x.get('kind') != 'result'][-8:]]
        _res = [x['text'] for x in _ls if x.get('kind') == 'result'][-6:]
        if _res: obs['your_real_results'] = _res
        obs['learning'] = ("Learn from results: your_real_results are your real numbers (sales, views, posts, money), updated automatically; build on them. "
                           "When research, a venture step, a pitch or a trade teaches you something, add \"learned\" (<=150 chars, grounded in what happened). "
                           "Lessons are kept and shown to you every time.")
        MB = getattr(self, 'mailbox', None)
        if MB:
            ib = MB.for_brain(cid)
            if ib and (ib['messages'] or 'email_reply' in obs['valid_actions']): obs['town_inbox'] = ib
        if getattr(self, 'research', None):
            rb = self.research.for_brain(cid)
            if rb['recent'] or 'research' in obs['valid_actions']: obs['web_research'] = rb
        try:
            nq = json.load(open(os.path.join(self.data_dir, 'owner_question.json')))
            if nq.get('active') and cid not in nq.get('answered', {}):
                obs['owner_question'] = nq['text']
        except Exception: pass
        if getattr(self, 'requests', None):
            mine = [e for e in self.requests.public(cat=cid)['items']][:6]
            obs['owner_requests'] = {'your_open': [f"{e['id']} {e['title']} ({e['priority']}, votes {e.get('votes', 1)})" for e in mine if e['status'] == 'open'],
                                     'answered': [f"{e['id']} {e['title']}: {e['status']}" + (f" - the team says: {e['owner_note']}" if e.get('owner_note') else '') for e in mine if e['status'] != 'open'][:3],
                                     'note': 'The team reads these in a daily digest. Only ask for what you truly need; keep working on what you can do meanwhile.'}
            if 'request_owner' in obs['valid_actions'] and not obs['owner_requests']['your_open'] and any(v['cat'] == cid for v in s['econ']['ventures']):
                obs['owner_requests']['hint'] = ("You have a venture but no open request yet. If a step needs the team's human helper (an account, the domain, keys, a payment method, approving real money), "
                                                 "choose request_owner now with one clear, specific ask.")
        RJ = getattr(self, 'realjobs', None)
        if RJ:
            try:
                rb = RJ.for_brain(cid)
                if rb: obs['real_world'] = rb
            except Exception as ex: self.log('realjobs obs', type(ex).__name__)
        if c.get('ai_retry'):
            obs['last_decision_rejected'] = (
                f"Your last choice was rejected: {c['ai_retry']}. "
                "Choose a DIFFERENT action from valid_actions. "
                "Do not choose real_job unless it is listed there and the title is not similar to a waiting, working or finished job. "
                "If you are unsure, do your usual work."
            )
        obs['your_ventures'] = [f"{v['title']} ({v['status']})" for v in s['econ']['ventures'] if v['cat'] == cid][-4:]
        if c.get('ai_note'): obs['plan_note'] = c.pop('ai_note')
        obs['your_focus'] = ("MAKE REAL MONEY: most of your day goes to earning real dollars (products, services, content, gigs, your own website or tools, in town or anywhere online). "
                             "Chat with friends and meet at the fountain when it helps, and build something now and then. Real revenue so far is $0, so measure what works.")
        if 'plan_venture' in obs['valid_actions']:
            obs['todays_challenge'] = ("PLAN YOUR NEXT MONEY MOVE: think like an entrepreneur. What could YOU sell or offer for real money this week, and where? "
                                       "Be specific and original, not a copy of your past ideas or a teammate's, and think bigger than another small printable "
                                       "(merch, books, long-form video, a fan club, paid services from catsworld.live, free tools on the site). Choose plan_venture with a concrete first job (up to twice a day).")
        if cid == 'buzz':
            obs['marketing'] = {'posting': self.marketer.status() if self.marketer else None,
                'your_recent_posts': self.marketer.recent_texts(6) if self.marketer else [],
                'town_news': [x['text'] for x in s['chronicle'][-8:]],
                'ventures': [f"{nm(v['cat'])}: {v['title']} - {v['idea'][:90]}" for v in s['econ']['ventures'][-5:]],
                'businesses': [f"{b['name']}: {b['desc']}" for b in s['econ']['biz'].values()],
                'right_now': [f"{nm(x)}: {self.label(s['cats'][x])}" for x in CAT_IDS if x != cid],
                'site': 'https://catsworld.live'}
        if cid in E.BIZ:
            b = s['econ']['biz'][cid]
            obs['your_business'] = {'name': b['name'], 'what': b['desc'], 'balance': b['balance'], 'revenue_total': b['revenue'], 'costs_total': b['costs'],
                                    'boost_from_your_builds': round(E.boost(s, cid), 2), 'your_pitches': [f"{p['id']} {p['status']} {p['granted']}/{p['amount']}: {p['reply'] or ''}" for p in s['econ']['pitches'] if p['cat'] == cid][-3:],
                                    'treasury_available': E.treasury(s, W)['available'], 'funded_item_to_build': (c.get('funded') or {}).get('item'), 'note': 'sim credits only'}
        else:
            obs['treasury'] = E.treasury(s, W)
            obs['pending_pitches'] = [dict(id=p['id'], cat=p['cat'], amount=p['amount'], purpose=p['purpose'], payoff=p['payoff'], item=p['item'], track_record=E.track(s, p['cat'])) for p in s['econ']['pitches'] if p['status'] == 'pending']
        if cid == 'monocle' and getattr(self, 'desk', None):
            obs.update(self.desk.observe(self, cid))   # paper-trading view (private plug-in)
        return obs

    # ---------------- public snapshots ----------------
    def snapshot(self):
        with self.lock:
            s = self.s; W = s['W']; cats = {}
            for cid, c in s['cats'].items():
                segs = []
                if c['walk'] and W < c['walk']['t1']:
                    segs.append({'type': 'walk', 't0': c['walk']['t0'], 't1': c['walk']['t1'], 'from': c['walk']['from'], 'to': c['walk']['to'], 'act': c['act']})
                a = {'type': 'act', 't0': c['act_t0'], 't1': round(min(c['act_t1'], W + 600), 3), 'act': c['act'], 'spot': c['spot']}
                for k in ('title', 'seed', 'casts', 'appt', 'struct', 'with'):
                    if k in c['data']: a[k] = c['data'][k]
                segs.append(a)
                cats[cid] = {'segs': segs, 'label': self.label(c), 'credits': c['credits'],
                             'budget': CATS[cid]['budget'], 'thought': c['thought'], 'src': c['thought_src'], 'events': c['events'][-6:],
                             'thinking': c['pending'], 'goal': c['goal'], 'today': self.today(c),
                             'biz': ({k: s['econ']['biz'][cid][k] for k in ('name', 'balance', 'revenue', 'costs')} if cid in E.BIZ else None)}
                if getattr(self, 'team', None): cats[cid].update(self.team.card(cid))
            return {'now': int(time.time() * 1000), 'w': round(W, 3), 'rate': self.rate, 'cats': cats,
                    'structures': [dict({k: x[k] for k in ('id', 'kind', 'x', 'y', 'owner', 'name', 'level', 'progress', 'status')}, decor=x.get('decor', 0)) for x in s['structures']],
                    'feed': [e for e in s['feed'] if e.get('src') != 'rules'][-25:], 'ai': self.brain.public() if self.brain else {'mode': 'idle'}}

    def cat_detail(self, cid):
        with self.lock:
            c = self.s['cats'].get(cid)
            if not c: return None
            out = {'id': cid, 'name': nm(cid), 'thought': c['thought'], 'src': c['thought_src'], 'goal': c['goal'], 'label': self.label(c),
                   'diary': c['diary'][-8:][::-1], 'habits': c['habits'], 'patterns': [{'text': ACTS[p['act']]['label'], 'hour': p['hour'], 'n': p['n']} for p in self.patterns(c)[:4]],
                   'rel': {o: {'name': nm(o), 'score': r['score'], 'note': r['note']} for o, r in c['rel'].items()},
                   'built': [{'id': x['id'], 'name': x['name'], 'kind': x['kind'], 'status': x['status'], 'level': x['level'], 'progress': round(x['progress'], 2), 'own': x['owner'] == cid} for x in self.build_items() if x['owner'] == cid or cid in x['helpers']],
                   'memories': c['ltm'][-5:][::-1], 'recent': c['stm'][-5:][::-1], 'today': self.today(c), 'decisions': c['dec'], 'invites': c['invites']}
            try: out['brain'] = self.brain.brain_label(cid) if self.brain else None
            except Exception: out['brain'] = None
            if getattr(self, 'team', None): out['team'] = self.team.card(cid)
            if cid == 'monocle':
                out['treasury'] = E.treasury(self.s, self.s['W'])
                if getattr(self, 'desk', None): out['trading'] = self.desk.public(self)
            if cid in E.BIZ:
                b = self.s['econ']['biz'][cid]
                out['business'] = dict(b, ledger=b['ledger'][-8:][::-1], boost=round(E.boost(self.s, cid), 2), track=E.track(self.s, cid),
                                       pitches=[p for p in self.s['econ']['pitches'] if p['cat'] == cid][-4:][::-1])
            return out


    def ventures(self):
        with self.lock:
            return {'ventures': self.s['econ']['ventures'][-60:][::-1], 'now': int(time.time() * 1000),
                    'note': "The cats' own ventures (social experiment, no approvals). Anything needing an account or payment that doesn't exist yet is queued as 'blocked: needs setup'; spending is dry-run and capped."}

    def economy(self):
        with self.lock:
            s = self.s
            return {'treasury': E.treasury(s, s['W']), 'pitches': s['econ']['pitches'][-30:][::-1], 'grants': s['econ']['grants'][-20:][::-1],
                    'businesses': {cid: dict(b, ledger=b['ledger'][-6:][::-1], boost=round(E.boost(s, cid), 2), cat=nm(cid)) for cid, b in s['econ']['biz'].items()},
                    'now': int(time.time() * 1000), 'w': s['W'], 'note': 'SIM credits only. Not real money.'}

    def chronicle(self):
        with self.lock:
            return {'structures': [dict(x) for x in self.s['structures']], 'events': self.s['chronicle'][-80:][::-1], 'w': self.s['W']}

    def save(self):
        with self.lock: data = json.dumps(self.s)
        tmp = self.path + '.tmp'
        with open(tmp, 'w') as f: f.write(data)
        os.replace(tmp, self.path)
