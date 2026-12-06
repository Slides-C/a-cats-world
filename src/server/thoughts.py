"""Persistent log of the cats' thinking (thoughts, goals, plans, ventures, decisions, lessons, trade reasoning, marketing).
Rotating JSONL on disk + an in-memory window for the public read-only API. Never stores secrets."""
import json, os, re, threading, time, collections

MAX_BYTES = 8_000_000   # rotate thoughts.jsonl at ~8 MB
KEEP_FILES = 4          # thoughts.jsonl + .1 .. .3 (~32 MB, weeks of history)
WINDOW = 6000           # entries kept in memory for search/paging
TYPES = ['decision', 'diary', 'goal', 'memory', 'habit', 'lesson', 'trade', 'pitch', 'review', 'report', 'venture', 'marketing', 'standup', 'tokenomics', 'campaign', 'allocation', 'ledger', 'research', 'request', 'email', 'chat', 'strategy']
SECRETISH = re.compile(r'(xai-[A-Za-z0-9]{8,}|sk-[A-Za-z0-9]{8,}|[A-Za-z0-9_\-]{40,}|-----BEGIN)')

class ThoughtLog:
    def __init__(self, data_dir):
        self.path = os.path.join(data_dir, 'thoughts.jsonl'); self.lock = threading.Lock()
        self.mem = collections.deque(maxlen=WINDOW); self.seq = 0
        files = [self.path + f'.{i}' for i in range(KEEP_FILES - 1, 0, -1)] + [self.path]
        for p in files:
            try:
                with open(p) as f:
                    for line in f:
                        try: e = json.loads(line); self.mem.append(e); self.seq = max(self.seq, e.get('id', 0))
                        except Exception: pass
            except FileNotFoundError: pass

    def add(self, cat, typ, text, src='rules', w=None, **extra):
        if not text: return
        text = SECRETISH.sub('[redacted]', str(text))[:600]
        with self.lock:
            self.seq += 1
            e = {'id': self.seq, 'ts': int(time.time()), 'w': round(w, 1) if w is not None else None, 'cat': cat, 'type': typ, 'src': src, 'text': text}
            for k, v in extra.items():
                if v not in (None, '', [], {}): e[k] = SECRETISH.sub('[redacted]', v)[:300] if isinstance(v, str) else v
            self.mem.append(e)
            try:
                with open(self.path, 'a') as f: f.write(json.dumps(e, ensure_ascii=False) + '\n')
                if os.path.getsize(self.path) > MAX_BYTES:
                    for i in range(KEEP_FILES - 1, 0, -1):
                        src_p = self.path if i == 1 else self.path + f'.{i - 1}'
                        if os.path.exists(src_p): os.replace(src_p, self.path + f'.{i}')
            except Exception: pass

    def query(self, cat=None, typ=None, q=None, src=None, before=None, limit=50):
        limit = max(1, min(100, int(limit or 50)))
        cats = set(cat.split(',')) if cat else None; types = set(typ.split(',')) if typ else None
        ql = (q or '').lower().strip()[:80]
        out = []; matched = 0
        with self.lock: items = list(self.mem)
        for e in reversed(items):
            if cats and e['cat'] not in cats: continue
            if types and e['type'] not in types: continue
            if src and e.get('src') != src: continue
            if not src and e.get('src') == 'rules': continue   # AI-only: old autopilot lines hidden from the public log (kept on disk)
            if ql and ql not in (e['text'] + ' ' + json.dumps({k: v for k, v in e.items() if k not in ('text', 'id', 'ts', 'w')}, ensure_ascii=False)).lower(): continue
            matched += 1
            if before and e['id'] >= before: continue
            if len(out) < limit: out.append(e)
        return {'items': out, 'next_before': out[-1]['id'] if len(out) == limit else None, 'matched': matched,
                'oldest_ts': items[0]['ts'] if items else None, 'window': len(items), 'types': TYPES}
