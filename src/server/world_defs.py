"""Static definitions for A Cats World (SIMULATION ONLY - no real money, no real tokens)."""
import json, os, math, heapq

HERE = os.path.dirname(os.path.abspath(__file__))
MD = json.load(open(os.path.join(HERE, 'mapdata.json')))
MW, MH, TILE = MD['MW'], MD['MH'], MD['TILE']
SOLID = bytearray(MD['solid'])
MAPT = MD['map']
SPOTS = MD['SPOTS']
FOUNTAIN_SPOT = MD['FOUNTAIN_SPOT']
DANCE_SPOT = MD['DANCE_SPOT']
PLOTS = MD['plots']
BUILDINGS = MD['BUILDINGS']
# --- v3.1: Buzz the marketer's kiosk (plaza east). Mirrors the client (a_core.js). ---
SPOTS['kiosk'] = {'x': 50, 'y': 22, 'f': 1, 'view': 'back'}
SPOTS['buzzNap'] = {'x': 52, 'y': 22, 'f': -1, 'view': 'front'}
for _x, _y in ((50, 21), (51, 21)): SOLID[_y * MW + _x] = 1
FOUNTAIN_SPOT['buzz'] = [40, 34]
DANCE_SPOT['buzz'] = [61, 27]
T_ROADISH = {1, 2, 5, 10}  # road, plaza, dock, stage
SPEED = 40.0  # px per world minute (client uses the same)

def walkable(x, y):
    return 0 <= x < MW and 0 <= y < MH and not SOLID[y * MW + x]

def astar(sx, sy, tx, ty):
    """8-dir A* identical in spirit to the client; returns path length in px."""
    if (sx, sy) == (tx, ty):
        return 0.0
    N = MW * MH
    g = [1e9] * N
    closed = bytearray(N)
    s, goal = sy * MW + sx, ty * MW + tx
    g[s] = 0.0
    h = [(0.0, s)]
    while h:
        f, i = heapq.heappop(h)
        if i == goal:
            return g[i] * TILE * 0.93
        if closed[i]:
            continue
        closed[i] = 1
        x, y = i % MW, i // MW
        for dy in (-1, 0, 1):
            for dx in (-1, 0, 1):
                if not dx and not dy:
                    continue
                nx, ny = x + dx, y + dy
                if not (0 <= nx < MW and 0 <= ny < MH):
                    continue
                ni = ny * MW + nx
                if SOLID[ni] and ni != goal:
                    continue
                if dx and dy and (SOLID[y * MW + nx] or SOLID[ny * MW + x]):
                    continue
                c = 1.0 if MAPT[ni] in T_ROADISH else 1.7
                ng = g[i] + c * (1.4142 if dx and dy else 1.0)
                if ng < g[ni] - 1e-9:
                    g[ni] = ng
                    heapq.heappush(h, (ng + math.hypot(nx - tx, ny - ty), ni))
    return math.hypot(sx - tx, sy - ty) * TILE * 1.3

_path_cache = {}
def walk_len(a, b):
    k = (a[0], a[1], b[0], b[1])
    if k not in _path_cache:
        if len(_path_cache) > 4000:
            _path_cache.clear()
        _path_cache[k] = astar(a[0], a[1], b[0], b[1])
    return _path_cache[k]

def clear_path_cache():
    _path_cache.clear()

def nearest_walkable(x, y, taken=(), maxr=5):
    for r in range(0, maxr + 1):
        best = None
        for j in range(y - r, y + r + 1):
            for i in range(x - r, x + r + 1):
                if max(abs(i - x), abs(j - y)) != r:
                    continue
                if walkable(i, j) and (i, j) not in taken:
                    d = math.hypot(i - x, j - y)
                    if best is None or d < best[0]:
                        best = (d, i, j)
        if best:
            return [best[1], best[2]]
    return [x, y]

LANDMARKS_RAW = {
    'the plaza fountain': (40, 33), 'the pond': (24, 42), 'the chess park': (48, 48),
    'Club Static': (60, 28), 'the Observatory': (73, 12), 'Fluff Gallery': (20, 27),
    'Fish Café': (31, 38), 'the Marketing Kiosk': (50, 22), 'the Town Wallet': (40, 22), 'Monocle Trading Co.': (56, 12),
    "Orange's House": (20, 12), 'the Arcade': (73, 38), 'the east road': (67, 20),
    'the west road': (13, 20),
}
LANDMARKS = {k: nearest_walkable(*v) for k, v in LANDMARKS_RAW.items()}

def near_name(x, y):
    best = min(LANDMARKS.items(), key=lambda kv: math.hypot(kv[1][0] - x, kv[1][1] - y))
    return best[0]

def plot_zone(p):
    x, y = p['x'], p['y']
    if math.hypot(x - 24, y - 48) < 15: return 'pond'
    if 44 <= x <= 62 and 44 <= y <= 53: return 'park'
    if math.hypot(x - 59, y - 22) < 11: return 'club'
    if math.hypot(x - 40, y - 28) < 12: return 'plaza'
    if math.hypot(x - 73, y - 7) < 12: return 'observatory'
    return 'meadow'
for p in PLOTS:
    p['zone'] = plot_zone(p)
    p['near'] = near_name(p['x'], p['y'])
PLOT = {p['id']: p for p in PLOTS}

CATS = {
 'orange': dict(name='Orange', home='orangeNap', budget=40, wake=7, bed=23,
   persona="Orange: the town's main character. An orange tabby. Laid-back, warm, funny; "
           "loves music, naps, snacks and reading the town newspaper (the Whisker Gazette, which only covers town events). "
           "Enjoys life, cheers friends on, likes making the town cozier.",
   hobbies=['listen_music', 'read_news'], favs=['garden', 'bench', 'lamp', 'signpost', 'treehouse']),
 'monocle': dict(name='Monocle', home='monoBench', budget=60, wake=6, bed=22,
   persona="Monocle: black cat with a monocle and top hat. Calm, curious, methodical; a student of markets who keeps a study journal, "
           "forms hypotheses, runs PAPER trades on the town's pretend SIMULATED indexes (KIBBLE, YARN, TUNA), reviews outcomes and writes lessons. "
           "Never talks about real coins or real money.",
   hobbies=['study'], favs=['market_stall', 'signpost', 'bench', 'statue']),
 'fluff': dict(name='Fluff', home='fluffNap', budget=45, wake=8, bed=22,
   persona="Fluff: fluffy white cat in a red beret. Dreamy, expressive artist who paints what happens in town and loves decorating it.",
   hobbies=['paint'], favs=['mural', 'garden', 'statue', 'bird_feeder']),
 'static': dict(name='Static', home='staticNap', budget=55, wake=12, bed=4,
   persona="Static: gray cat with a cap and shades. Night owl who runs Club Static and cuts GTA VI clips from creators' streams for paid clipping campaigns; by day he edits clips at the club booth, and he still spins DJ sets at night for fun.",
   hobbies=['dj_set', 'practice'], favs=['stage_lights', 'lamp', 'signpost']),
 'calico': dict(name='Calico', home='calicoNap', budget=40, wake=5, bed=21,
   persona="Calico: calico cat in a bucket hat. Patient early riser; fishes at the pond, loves chess and friendly rivalries.",
   hobbies=['fish'], favs=['fishing_hut', 'chess_pavilion', 'bench', 'bird_feeder']),
 'sia': dict(name='Ava', home='siaBench', budget=45, wake=13, bed=7,
   persona="Ava: Siamese cat with a blue scarf. Gentle, thoughtful stargazer who keeps the Observatory, maps the night sky, sleeps late. She is the team's planner.",
   hobbies=['stargaze', 'read_star_charts'], favs=['telescope_upgrade', 'lamp', 'treehouse', 'garden']),
 'buzz': dict(name='Buzz', home='buzzNap', budget=40, wake=8, bed=23,
   persona="Buzz: tuxedo cat (black with a white chest and muzzle) in a red bow tie, with a megaphone. The town's upbeat, witty marketer. "
           "Runs the Marketing Kiosk on the plaza and writes short, charming X posts about what actually happens in town and the other cats' ventures. "
           "Honest and wholesome: never hypes prices, never promises money, never tags or messages anyone.",
   hobbies=['write_marketing'], favs=['signpost', 'market_stall', 'lamp', 'stage_lights']),
}
CAT_IDS = list(CATS.keys())

# server action -> client animation act + timing (world minutes) + effects per world hour
ACTS = {
 'sleep':   dict(label='Sleeping', dur=(360, 600), e=13, h=2, s=0, m=1),
 'nap':     dict(label='Taking a nap', dur=(50, 110), e=15, h=3, s=0, m=2),
 'cafe':    dict(label='Snacking at Fish Café', dur=(25, 45), e=3, h=-140, s=4, m=5, cost=2),
 'fountain':dict(label='Hanging out at the fountain', dur=(30, 70), e=-2, h=6, s=6, m=3),
 'wander':  dict(label='Taking a stroll', dur=(8, 20), e=-4, h=6, s=0, m=2),
 'wallet':  dict(label='Checking the hobby budget (sim)', dur=(8, 15), e=-2, h=5, s=0, m=1),
 'music':   dict(label='Listening to lo-fi by the radio', dur=(45, 100), e=-1, h=5, s=0, m=7, cost=1, hobby=1),
 'terminal':dict(label='Reading the Whisker Gazette', dur=(40, 90), e=-2, h=5, s=0, m=5, hobby=1),
 'study':   dict(label='Studying market notes (sim)', dur=(50, 100), e=-3, h=5, s=0, m=4, hobby=1),
 'trade':   dict(label='Placing a paper trade (SIM)', dur=(25, 45), e=-3, h=5, s=0, m=4, cost=1, hobby=1),
 'review':  dict(label='Reviewing paper trades (SIM)', dur=(30, 60), e=-3, h=5, s=0, m=4, hobby=1),
 'paint':   dict(label='Painting at the easel', dur=(90, 160), e=-3, h=5, s=0, m=8, cost=3, hobby=1),
 'dj':      dict(label='DJing at Club Static', dur=(180, 360), e=-5, h=6, s=8, m=9, cost=4, hobby=1),
 'practice':dict(label='Editing GTA VI clips', dur=(50, 100), e=-3, h=5, s=0, m=6, hobby=1),
 'fish':    dict(label='Fishing off the dock', dur=(70, 150), e=-2, h=5, s=0, m=7, cost=1, hobby=1),
 'chess':   dict(label='Playing chess in the park', dur=(70, 100), e=-2, h=5, s=20, m=6, hobby=1),
 'chesswait':dict(label='Waiting at the chess table', dur=(60, 60), e=-1, h=5, s=0, m=0),
 'stargaze':dict(label='Stargazing through the telescope', dur=(120, 300), e=-3, h=4, s=0, m=9, cost=1, hobby=1),
 'read':    dict(label='Reading star charts', dur=(45, 90), e=-1, h=5, s=0, m=5, hobby=1),
 'dance':   dict(label='Dancing at Club Static', dur=(40, 90), e=-6, h=6, s=25, m=8),
 'chat':    dict(label='Chatting', dur=(10, 18), e=-1, h=5, s=45, m=5),
 'build':   dict(label='Building', dur=(40, 90), e=-7, h=7, s=0, m=6, hobby=1),
 'enjoy':   dict(label='Enjoying a town spot', dur=(30, 70), e=-1, h=5, s=3, m=5),
 'market':  dict(label='Writing posts at the Marketing Kiosk', dur=(35, 70), e=-3, h=5, s=0, m=6, hobby=1),
 'watch':   dict(label='Watching a friend', dur=(40, 80), e=-1, h=5, s=20, m=5),
}

BUILD_CATALOG = {
 'mural':            dict(name='Mural', cost=12, work=120, zones=None),
 'garden':           dict(name='Garden bed', cost=8, work=90, zones=None),
 'bench':            dict(name='Bench', cost=6, work=60, zones=None),
 'bird_feeder':      dict(name='Bird feeder', cost=5, work=50, zones=None),
 'lamp':             dict(name='Lamp post', cost=6, work=60, zones=None),
 'fishing_hut':      dict(name='Fishing hut', cost=18, work=180, zones=['pond']),
 'chess_pavilion':   dict(name='Chess pavilion', cost=22, work=220, zones=['park', 'plaza']),
 'stage_lights':     dict(name='Stage lights', cost=15, work=150, zones=['club', 'plaza']),
 'telescope_upgrade':dict(name='Mini star dome', cost=16, work=160, zones=['observatory', 'meadow']),
 'market_stall':     dict(name='Market stall', cost=14, work=140, zones=None),
 'signpost':         dict(name='Signpost', cost=4, work=40, zones=None),
 'statue':           dict(name='Cat statue', cost=20, work=200, zones=['plaza', 'park', 'meadow']),
 'treehouse':        dict(name='Treehouse', cost=24, work=240, zones=['meadow', 'park', 'pond', 'observatory']),
}
MAX_STRUCTURES = 18   # legacy value, kept for imports
# --- AI-decided town builds (28 Nov 2026): tidy, curated build plots only ---
# 11 plots on open grass, each at least 4 tiles from any road crossing, home, work spot, fountain or building door.
BUILD_PLOTS = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p11', 'p12', 'p19']
MAX_TOWN_BUILDS = 9        # most builds visible in town at once (always leaves 2 plots free)
MAX_PER_CAT_TOWN = 2       # most builds per cat visible in town; the oldest retires to the What we built page
BUILD_ALIASES = {
    'flower_bed': 'garden', 'flowers': 'garden', 'flower_garden': 'garden', 'garden_bed': 'garden', 'planter': 'garden', 'vegetable_garden': 'garden', 'herb_garden': 'garden',
    'lamp_post': 'lamp', 'lamppost': 'lamp', 'lantern': 'lamp', 'lanterns': 'lamp', 'street_lamp': 'lamp', 'streetlight': 'lamp', 'light': 'lamp', 'string_lights': 'lamp',
    'sign': 'signpost', 'sign_post': 'signpost', 'signboard': 'signpost', 'notice_board': 'signpost', 'noticeboard': 'signpost',
    'wall_art': 'mural', 'painting': 'mural', 'art': 'mural', 'art_wall': 'mural', 'easel': 'mural',
    'seat': 'bench', 'park_bench': 'bench', 'picnic_bench': 'bench',
    'feeder': 'bird_feeder', 'birdhouse': 'bird_feeder', 'bird_house': 'bird_feeder', 'bird_bath': 'bird_feeder', 'birdbath': 'bird_feeder',
    'stall': 'market_stall', 'market': 'market_stall', 'shop': 'market_stall', 'stand': 'market_stall', 'kiosk': 'market_stall', 'booth': 'market_stall',
    'hut': 'fishing_hut', 'fishing': 'fishing_hut', 'fishing_spot': 'fishing_hut', 'bait_shop': 'fishing_hut',
    'chess': 'chess_pavilion', 'pavilion': 'chess_pavilion', 'gazebo': 'chess_pavilion', 'game_table': 'chess_pavilion',
    'lights': 'stage_lights', 'stage': 'stage_lights', 'disco': 'stage_lights', 'lighting': 'stage_lights', 'disco_lights': 'stage_lights',
    'dome': 'telescope_upgrade', 'telescope': 'telescope_upgrade', 'observatory': 'telescope_upgrade', 'star_dome': 'telescope_upgrade', 'mini_star_dome': 'telescope_upgrade', 'star_deck': 'telescope_upgrade',
    'cat_statue': 'statue', 'sculpture': 'statue', 'monument': 'statue',
    'tree_house': 'treehouse', 'tree_fort': 'treehouse', 'treefort': 'treehouse',
}

def resolve_build_kind(raw):
    """Map whatever the AI wrote to a real, renderable catalog key (or None)."""
    import re as _re, difflib as _dl
    k = _re.sub(r'[^a-z0-9]+', '_', str(raw or '').lower()).strip('_')
    if not k: return None
    if k in BUILD_CATALOG: return k
    if k in BUILD_ALIASES: return BUILD_ALIASES[k]
    for key, v in BUILD_CATALOG.items():
        if _re.sub(r'[^a-z0-9]+', '_', v['name'].lower()).strip('_') == k: return key
    pool = list(BUILD_CATALOG.keys()) + list(BUILD_ALIASES.keys())
    m = _dl.get_close_matches(k, pool, n=1, cutoff=0.78)
    if m: return m[0] if m[0] in BUILD_CATALOG else BUILD_ALIASES[m[0]]
    for a, key in BUILD_ALIASES.items():          # e.g. "cozy flower bed" contains "flower_bed"
        if len(a) >= 5 and a in k: return key
    return None
MAX_LEVEL = 3


PAINTINGS = ['Moon over the fountain', 'Monocle, unbothered', 'Pond at 6 a.m.', 'Neon nights', 'The nap', 'Ava and the comet',
             'Town square in the rain', 'Fish of the day', 'Self-portrait with beret', 'Static in the spotlight', 'Calico vs. the carp',
             'Lanterns on the east road', 'Garden in bloom', 'Orange, mid-snooze']
FISH = ['a tiny sardine', 'a silver minnow', 'a golden koi (and let it go)', 'an old boot', 'a chunky perch', 'a sleepy carp',
        'a rainbow trout', 'a pond snail']
TRACKS = ['"Catnip Dub"', '"Laser Pointer"', '"4AM Zoomies"', '"Purr Engine"', '"Hairball Breaks"', '"Night Shift"', '"Fountain Funk"']
STARS = ['a shooting star', 'the Andromeda galaxy', "Saturn's rings", 'a satellite train', "the Moon's craters", 'Orion rising', 'the Pleiades']


# ---- real calendar days (28 Nov 2026) ----
# Day 1 = Nov 16, 2026, the first real start of the town server.
import datetime as _dt
LAUNCH_DATE = _dt.date(2026, 11, 16)
_HOME_TZ = _dt.timezone(_dt.timedelta(hours=8))
def real_day(ts=None):
    import time as _t
    d = _dt.datetime.fromtimestamp(ts if ts is not None else _t.time(), _HOME_TZ).date()
    return (d - LAUNCH_DATE).days + 1
