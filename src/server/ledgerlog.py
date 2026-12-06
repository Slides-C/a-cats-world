"""Permanent per-cat money log for A Cats World. Every sim-economy ledger entry (revenue, costs, grants) is appended to
data/ledger.jsonl with its real timestamp, so each cat's full history survives the 30-entry rolling ledger in world.json.
SIM CREDITS ONLY: these are not dollars. Real money lives in team.real_ledger (verified) and is reported separately."""
import datetime, json, os, threading, time

HOME_TZ = datetime.timezone(datetime.timedelta(hours=8))
def _day(ts): return datetime.datetime.fromtimestamp(ts, HOME_TZ).strftime('%Y-%m-%d')

class LedgerLog:
    def __init__(self, data_dir, log=print):
        self.path = os.path.join(data_dir, 'ledger.jsonl'); self.log = log; self.lock = threading.Lock()
        self.rows = []   # all rows (small: a few thousand per year)
        try:
            with open(self.path) as f:
                for ln in f:
                    try: self.rows.append(json.loads(ln))
                    except Exception: pass
        except FileNotFoundError: pass

    def seed(self, econ, W_now=None, rate=1.0):
        """First run only: copy the rolling ledgers already in world.json so history does not start empty."""
        if self.rows or not econ: return
        now = time.time(); rows = []
        for cid, b in econ.get('biz', {}).items():
            for e in b.get('ledger', []): rows.append({'cat': cid, 'w': e.get('t'), 'amt': e.get('amt', 0), 'kind': e.get('kind'), 'text': e.get('text', ''), 'seeded': True})
        if not rows: return
        wref = W_now if W_now is not None else max(r['w'] or 0 for r in rows)   # world minutes advance `rate` per real second
        for r in sorted(rows, key=lambda r: r['w'] or 0): r['ts'] = int(now - max(0, wref - (r['w'] or 0)) / max(rate, 1e-6)); self._write(r)

    def _write(self, r):
        with self.lock:
            self.rows.append(r)
            try:
                with open(self.path, 'a') as f: f.write(json.dumps(r, ensure_ascii=False) + '\n')
            except Exception as e: self.log('ledgerlog: write failed', type(e).__name__)

    def add(self, cid, amt, text, W, kind, balance=None):
        self._write({'ts': int(time.time()), 'cat': cid, 'w': round(W, 1) if W is not None else None, 'amt': round(amt, 2), 'kind': kind, 'text': (text or '')[:200], 'bal': balance})

    def summary(self, cid=None, limit=80):
        with self.lock: rows = [r for r in self.rows if cid is None or r['cat'] == cid]
        tot = {}; days = {}
        for r in rows:
            t = tot.setdefault(r['cat'], {'revenue': 0.0, 'costs': 0.0, 'grants': 0.0, 'entries': 0, 'since': r['ts']})
            k = r.get('kind'); a = r.get('amt', 0) or 0; t['entries'] += 1
            if k == 'revenue': t['revenue'] += a
            elif k == 'grant': t['grants'] += a
            elif a < 0: t['costs'] += -a
            d = days.setdefault((r['cat'], _day(r['ts'])), {'revenue': 0.0, 'costs': 0.0, 'grants': 0.0})
            if k == 'revenue': d['revenue'] += a
            elif k == 'grant': d['grants'] += a
            elif a < 0: d['costs'] += -a
        for t in tot.values():
            for k in ('revenue', 'costs', 'grants'): t[k] = round(t[k], 2)
            t['net'] = round(t['revenue'] - t['costs'], 2)
        out = {'unit': 'sim credits', 'simulated': True, 'note': 'Sim-economy credits, not money. Real earnings are in the Real section (verified ledger only).', 'totals': tot}
        if cid:
            out['days'] = [{'date': d, **{k: round(v, 2) for k, v in x.items()}} for (c, d), x in sorted(days.items(), key=lambda kv: kv[0][1])][-30:]
            out['entries'] = rows[-limit:][::-1]
        return out
