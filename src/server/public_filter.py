"""Public API filter (website tidy-up, 21 Nov 2026).
The token/launch is postponed and must not be visible anywhere public, including raw /api JSON.
This hides (does not delete) token, wallet and launch fields from responses sent to outside visitors.
Requests from the server itself (127.0.0.1 without X-Forwarded-For) get the full data."""
import json, re

BAD = re.compile(r"Cats['\u2019] Purse|" r'\btokens?\b|tokenomic|memecoin|solana|crypto|airdrop|market[ _]cap|\bwallets?\b|buyback|\blaunch(?:es|ed|ing)?\b|\bSOL\b|\bmint(?:ed|ing)?\b|\b[1-9A-HJ-NP-Za-km-z]{43,44}\b', re.I)
KEY_DROP = re.compile(r'^(tokenomics.*|wallets?(_.*)?|.*_sol|sol|mint.*|tokens|launch.*|new_launch|burn|chain_test|launched|market_cap|crypto|live_requested|treasury_wallet|address|addresses|purse.*)$', re.I)   # purse.*: the Cats' Purse stays hidden (review 29 Nov 2026)
SKIP = ('/api/support/token',)

def _has_bad(o):
    if isinstance(o, str): return bool(BAD.search(o))
    if isinstance(o, dict): return any(_has_bad(v) for k, v in o.items() if not KEY_DROP.match(str(k)))
    if isinstance(o, list): return any(_has_bad(v) for v in o)
    return False

# Endpoints whose list items are counted by the website (jobs, trades): blank the words, keep the item.
BLANK_ONLY = ('/api/dashboard', '/api/real_jobs', '/api/real-jobs', '/api/monocle', '/api/static/clipping')
KEEP_KEYS = {'asset', 'assets', 'id', 'type', 'status', 'cat', 'side'}

def clean(o, drop=True):
    if isinstance(o, dict):
        out = {}
        for k, v in o.items():
            if KEY_DROP.match(str(k)): continue
            if str(k) in KEEP_KEYS: out[k] = v; continue
            if isinstance(v, str) and BAD.search(v): out[k] = ''; continue
            out[k] = clean(v, drop)
        return out
    if isinstance(o, list):
        if drop: return [clean(v, drop) for v in o if not _has_bad(v)]
        return [clean(v, drop) for v in o if not (isinstance(v, str) and BAD.search(v))]
    return o


# ---- visitor wording in raw API text (review 29 Nov 2026, round 2) ----
# Old needs chatter is dropped (narrative list items) or blanked; owner / Perth / AWST wording is reworded.
# Only string VALUES change; keys and enum values (KEEP_KEYS, needs_owner, owner_setup...) are left alone.
NEEDS = re.compile(r"\b(?:hungry|hunger|tummy|snacks?|eat(?:ing)?|ate|energy (?:at|is|was|low|high|levels?|full)|low energy|social (?:at|is|was|low|need|energy|level|score)|lift(?:ed)? my (?:mood|social)|lonely|feel(?:ing)? (?:a bit |so |kind of |really )?(?:isolated|lonely|tired|sleepy|drained|hungry)|(?:boost(?:s|ed)?|recharge|raise|refill) (?:my |our |her |his )?(?:social )?energy|(?:boost(?:s|ed)?|lift(?:s|ed)?) my mood|(?<!X )my mood|(?<!X )mood (?:at|is|was|boost))\b", re.I)
NARRATIVE = {'text', 'thought', 'note', 'say', 'said', 'line', 'bubble', 'doing', 'waiting_for', 'msg', 'message'}
BLANK_NOTES = {'entry_note', 'exit_note', 'why', 'reason', 'why_in', 'why_out', 'close_note'}
NARRATIVE_LISTS = {'memories', 'memory', 'diary', 'journal', 'thoughts', 'lessons', 'recent'}
DAYN = re.compile(r'^Day \d+(?:\s+(?:early|morning|afternoon|evening|night|late))?\s*[:.,\-\u2013]\s*', re.I)
WORDS = [(re.compile(a, f), b) for a, b, f in (
    (r'\s*\(\s*(?:AWST|Perth(?: time)?)\s*\)', '', 0), (r'\s+AWST\b', '', 0), (r'\bAWST\s*', '', 0),
    (r'\bAustralia/Perth\b', 'Etc/GMT-8', 0), (r'\bPerth[- ]time\b', 'local time', re.I),
    (r'\b(?:in|around|near|across|for) Perth\b', 'locally', 0), (r'\bPerth\s+(?=[a-z])', '', 0), (r'\bPerth\b', 'local', 0),
    (r"\b([Tt])he owner(?:['\u2019]s)?\b", lambda m: m.group(1) + ("he team's" if m.group(0).endswith('s') else 'he team'), 0),
    (r'\bneeds owner\b(?= approval| sign| set| OK| ok)', 'needs team', 0), (r'\bneeds owner\b', 'needs the team', 0),
    (r"\bowner['\u2019]s\b", "team's", 0), (r'\bowners?\b', 'team', 0), (r'\bOwners?\b', 'Team', 0),
    (r'\b(\d{1,2}(?::\d\d)?) ?(am|pm)\b', lambda m: m.group(1) + ' ' + m.group(2).upper(), 0),
)]

def _needsy(o):
    return isinstance(o, dict) and any(isinstance(o.get(k), str) and NEEDS.search(o[k]) for k in NARRATIVE)

def _word(t):
    for rx, b in WORDS: t = rx.sub(b, t)
    return re.sub(r'  +', ' ', t)

def visitor_words(o, key=None):
    if isinstance(o, dict):
        return {k: (v if str(k) in KEEP_KEYS else visitor_words(v, str(k))) for k, v in o.items()}
    if isinstance(o, list):
        if key in NARRATIVE_LISTS:
            o = [v for v in o if not (isinstance(v, str) and NEEDS.search(v))]
            return [visitor_words(v, 'text' if isinstance(v, str) else key) for v in o if not _needsy(v)]
        return [visitor_words(v, key) for v in o if not _needsy(v)]
    if isinstance(o, str):
        if key in BLANK_NOTES and NEEDS.search(o): return ''   # trade notes: blank the words, keep the trade
        if key in NARRATIVE:
            if NEEDS.search(o): return ''
            o = DAYN.sub('', DAYN.sub('', o))
        return _word(o) if o else o
    return o

_memo = {}
# US date formats for visitors (review 29 Nov 2026): "6:17pm, Sunday 29 Nov 2026" -> "6:17 PM, Sunday, Nov 29, 2026",
# "Mon 23 Nov" -> "Mon, Nov 23", "29 Nov 2026" -> "Nov 29, 2026".
_MON = r'(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)'
_US1 = re.compile(r'\b(\d{1,2}):(\d\d)\s?(am|pm), (Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday) (\d{1,2}) ' + _MON + r'[a-z]* (\d{4})\b')
_US2 = re.compile(r'\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday) (\d{1,2}) ' + _MON + r'\b( \d{4})?')
_US3 = re.compile(r'\b(\d{1,2}) ' + _MON + r'[a-z]* (\d{4})\b')
def us_dates(s):
    s = _US1.sub(lambda m: f"{m.group(1)}:{m.group(2)} {m.group(3).upper()}, {m.group(4)}, {m.group(6)} {m.group(5)}, {m.group(7)}", s)
    s = _US2.sub(lambda m: f"{m.group(1)}, {m.group(3)} {m.group(2)}" + (f",{m.group(4)}" if m.group(4) else ''), s)
    s = _US3.sub(lambda m: f"{m.group(2)} {m.group(1)}, {m.group(3)}", s)
    return s
def filter_body(path, body):
    """body: JSON bytes. Returns filtered JSON bytes (memoised for identical cached bodies such as /api/state)."""
    if any(path.startswith(s) for s in SKIP): return body
    m = _memo.get(path)
    if m and m[0] is body: return m[1]
    try:
        d = json.loads(body)
    except Exception:
        return body
    d = clean(d, not any(path.startswith(b) for b in BLANK_ONLY))
    # Cat builds are shown in the 3D town again (AI-decided, capped and tidy; 28 Nov 2026) and listed on /built/.
    d = visitor_words(d)
    out = us_dates(json.dumps(d, separators=(',', ':'), ensure_ascii=False)).encode()
    if len(_memo) > 200: _memo.clear()
    _memo[path] = (body, out)
    return out


# ---- visitor-facing tidy-up of the cats' own words (audit fix, 22 Nov 2026) ----
INTERNAL_WORDS = {
    'owner_need': "the team's question", 'owner_needs': "the team's question", 'real_job': 'real job', 'real_jobs': 'real jobs',
    'right_now': 'right now', 'paper_trade': 'practice trade', 'gumroad_product': 'shop product', 'canva_design': 'design',
    'substack_post': 'newsletter post', 'deep_research': 'deep research', 'owner_question': "the team's question",
   
}
HIDE_WORDS = re.compile(r'\bowner_(?:need|needs|question)\b')
US_UK = ((r'\bcolouring\b', 'coloring'), (r'\bColouring\b', 'Coloring'), (r'\bcolours?\b', lambda m: m.group(0).replace('colour', 'color')),
         (r'\bfavourites?\b', lambda m: m.group(0).replace('favourite', 'favorite')), (r'\bpractising\b', 'practicing'),
         (r'\bprioritis(e|ed|es|ing)\b', r'prioritiz\1'), (r'\borganis(e|ed|es|ing|ation)\b', r'organiz\1'), (r'\bcosy\b', 'cozy'), (r'\bSia\b', 'Ava'))   # US English (28 Nov 2026)
SNAKE = re.compile(r'\b[a-z]+(?:_[a-z0-9]+)+\b')
H24 = re.compile(r'\b([01]?\d|2[0-3]):([0-5]\d)\b(?!\s*(?:am|pm|AM|PM|a\.m\.|p\.m\.))')


def _h12(m):
    h, mi = int(m.group(1)), m.group(2)
    return f"{(h % 12) or 12}:{mi} {'AM' if h < 12 else 'PM'}"


def tidy_thought(text, strict=False, max_len=None):
    """Plain-English version of a cat's thought for visitors.
    - internal action names (owner_need, real_job...) are rephrased; with strict=True any other snake_case word hides the thought (returns None)
    - 24-hour times become 12-hour (08:00 -> 8:00 AM)
    - text that was cut off mid-word is trimmed back to the last whole word with an ellipsis"""
    if not isinstance(text, str): return text
    t = ' '.join(text.split())
    if not t: return t
    if strict and HIDE_WORDS.search(t): return None
    t = re.sub(r'\b(answer|reply)(?: to| in| via)? owner_needs?\b', r"\1 the team's question", t)
    for k, v in INTERNAL_WORDS.items():
        t = re.sub(r'\b' + re.escape(k) + r'\b', v, t)
    if SNAKE.search(t):
        if strict: return None
        t = SNAKE.sub(lambda m: m.group(0).replace('_', ' '), t)
    t = H24.sub(_h12, t)
    for a, b in US_UK: t = re.sub(a, b, t)
    if max_len and len(t) > max_len:
        t = t[:max_len]
        t = t.rsplit(' ', 1)[0] if ' ' in t else t
        t = t.rstrip(' ,;:-–—') + '…'
    elif len(t) >= 100 and not re.search(r'[.!?…)"\'”’]$', t):
        # stored thoughts were capped at a fixed length; don't show half a word
        t = t.rsplit(' ', 1)[0].rstrip(' ,;:-–—&') + '…' if ' ' in t else t + '…'
    return t
