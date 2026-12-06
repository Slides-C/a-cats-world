"""Privacy-safe visitor counter for the plaza Visitor Stone.
No IP address or user agent is ever stored or logged: each viewer is reduced to a salted SHA-256 digest, and the salt is random,
kept only in memory and rotated every day, so digests cannot be linked across days or reversed. Only aggregate
counts are written to disk."""
import hashlib, json, os, secrets, threading, time, datetime

HOME_TZ = datetime.timezone(datetime.timedelta(hours=8))
NOW_WINDOW = 90  # seconds: a viewer counts as "here now" if their page polled in this window

class Visitors:
    def __init__(self, data_dir):
        self.fp = os.path.join(data_dir, 'visitors.json'); self.lock = threading.Lock()
        self.salt = secrets.token_bytes(16); self.day = self._day(); self.seen = {}; self.today = set()
        self.stats = {'day': self.day, 'today': 0, 'peak_now': 0, 'all_time_daily_sum': 0}
        try:
            with open(self.fp) as f: d = json.load(f)
            if isinstance(d, dict): self.stats.update({k: d[k] for k in self.stats if k in d})
        except Exception: pass
        if self.stats['day'] != self.day: self._rollover()
    @staticmethod
    def _day(): return datetime.datetime.now(HOME_TZ).strftime('%Y-%m-%d')
    def _rollover(self):
        self.salt = secrets.token_bytes(16); self.today = set(); self.seen = {}; self.day = self._day()
        self.stats.update(day=self.day, today=0, peak_now=0)
    def hit(self, ip, ua):
        now = time.time()
        with self.lock:
            if self._day() != self.day: self._rollover()
            k = hashlib.sha256(self.salt + (ip or '').encode() + b'|' + (ua or '')[:200].encode()).digest()[:12]
            self.seen[k] = now
            if k not in self.today:
                self.today.add(k); self.stats['today'] = max(self.stats['today'], len(self.today))  # never lower a restored count
                self.stats['all_time_daily_sum'] += 1
            if len(self.seen) > 5000:
                for kk in [kk for kk, t in self.seen.items() if now - t > NOW_WINDOW]: del self.seen[kk]
    def now(self):
        t = time.time(); return sum(1 for v in self.seen.values() if t - v < NOW_WINDOW)
    def public(self):
        with self.lock:
            n = self.now(); self.stats['peak_now'] = max(self.stats['peak_now'], n)
            return {'now': n, 'today': self.stats['today'], 'peak_today': self.stats['peak_now'], 'note': 'unique viewers, privacy-safe (no IPs stored)'}
    def for_brain(self):
        p = self.public()
        return (f"The glowing Visitor Stone in the plaza shows {p['now']} human visitor(s) watching the town right now "
                f"({p['today']} visited today). You can notice it, wonder about them, or mention it in your diary; never ask them for money.")
    def save(self):
        with self.lock: d = dict(self.stats)
        tmp = self.fp + '.tmp'
        with open(tmp, 'w') as f: json.dump(d, f)
        os.replace(tmp, self.fp)
