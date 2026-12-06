#!/usr/bin/env python3
"""A Cats World cron health (28 Nov 2026, second-audit fixes).

  cron_health.py run NAME -- COMMAND...   run COMMAND, pass its output through, record the result for NAME
  cron_health.py check                    judge every job, write the status files and the /status/ page

Status files:
  /opt/cattown/data/cron_health.json            full detail (private, never served)
  /opt/cattown/public/status/cron_health.json   public-safe summary: job, state, last success, next due (no output text)
  /opt/cattown/public/status/index.html         the same as a page (noindex)

States: ok | late (no success inside its window) | failed (last run exited non-zero) | waiting (first run not due yet) | missing (never ran and overdue)
Jobs that have no recorded run yet fall back to the mtime of their log (or data) file, so the page is useful straight away.
Stdlib only. Remove the wrapper from a cron line to stop recording; remove /etc/cron.d/cattown-cronhealth to stop the checker.
"""
import re, fcntl, html, json, os, subprocess, sys, tempfile, time
from datetime import datetime, timezone, timedelta

DATA = '/opt/cattown/data/cron_health.json'
PUB = '/opt/cattown/public/status'
LOCK = '/opt/cattown/data/.cron_health.lock'
AW = timezone(timedelta(hours=8))   # the town's home time zone
H = 3600

# name: label, schedule (plain), max seconds since the last success, log file, first_due (unix) or None
JOBS = {
    # Example entries: add one line per scheduled job you run (wrap the cron command in `cron_health.py run NAME -- ...`).
    'site_visits':    ('Site visit counts',    'every 15 minutes',                45 * 60, '/var/log/cattown_sitevisits.log', None),
    'seo_build':      ('Search pages',         'daily',                           27 * H, '/var/log/cattown_seo.log', None),
}

def now(): return int(time.time())

def load():
    try:
        with open(DATA, encoding='utf-8') as f: return json.load(f)
    except Exception: return {'jobs': {}}

def save_atomic(path, text, mode=0o644):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    fd, tmp = tempfile.mkstemp(dir=os.path.dirname(path), prefix='.ch-')
    with os.fdopen(fd, 'w', encoding='utf-8') as f: f.write(text)
    os.chmod(tmp, mode); os.replace(tmp, path)

def locked(fn):
    os.makedirs(os.path.dirname(LOCK), exist_ok=True)
    with open(LOCK, 'a') as lk:
        fcntl.flock(lk, fcntl.LOCK_EX)
        try: return fn()
        finally: fcntl.flock(lk, fcntl.LOCK_UN)

def run(name, cmd):
    t0 = now(); tail = []
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, errors='replace')
    for line in p.stdout:
        sys.stdout.write(line); sys.stdout.flush()
        tail.append(line); tail = tail[-12:]
    rc = p.wait(); t1 = now()
    out = ''.join(tail)[-600:]
    def upd():
        d = load(); j = d.setdefault('jobs', {}).setdefault(name, {})
        j.update(last_start=t0, last_end=t1, last_exit=rc, last_seconds=t1 - t0)
        if rc == 0: j['last_ok'] = t1
        else: j['last_fail'] = t1; j['last_error'] = out
        j['runs'] = int(j.get('runs', 0)) + 1
        save_atomic(DATA, json.dumps(d, indent=1), 0o600)
    locked(upd)
    return rc

def ago(sec):
    if sec < 90: return 'just now'
    if sec < 5400: return f'{round(sec / 60)} min ago'
    if sec < 172800: return f'{round(sec / H)} h ago'
    return f'{round(sec / 86400)} days ago'

def judge(name, rec, t):
    label, sched, maxage, log, first_due = JOBS[name]
    r = dict(rec or {}); src = 'wrapper'
    last_ok = r.get('last_ok')
    if last_ok is None and log and os.path.exists(log) and os.path.getsize(log) > 0:
        last_ok = int(os.path.getmtime(log)); src = 'log file'
    if last_ok is None and not log and r.get('last_ok') is None:
        src = 'none'
    failed = r.get('last_exit') not in (None, 0) and (r.get('last_fail', 0) >= (r.get('last_ok') or 0))
    if failed: state = 'failed'
    elif last_ok is None:
        state = 'waiting' if (first_due and t < first_due + 20 * 60) else 'missing'
    elif t - last_ok > maxage: state = 'late'
    else: state = 'ok'
    return {'label': label, 'schedule': sched, 'state': state, 'last_ok': last_ok, 'last_ok_source': src,
            'max_age_seconds': maxage, 'last_exit': r.get('last_exit'), 'last_error': r.get('last_error'),
            'first_due': first_due, 'runs_recorded': r.get('runs', 0)}

def pub_text(s):
    """Public wording: no time-zone label, AM/PM in caps."""
    s = re.sub(r"\s*UTC\+8\b", "", s or "")
    s = re.sub(r'\b(\d{1,2}(?::\d\d)?) ?(am|pm)\b', lambda m: m.group(1) + ' ' + m.group(2).upper(), s)
    return re.sub(r'\s*\bmemecoin\b', '', s, flags=re.I)

ORDER = {'ok': 0, 'waiting': 0, 'late': 1, 'missing': 2, 'failed': 3}
WORD = {'ok': 'Working', 'waiting': 'Waiting for its first run', 'late': 'Late', 'missing': 'Never ran', 'failed': 'Last run failed'}

def page(summary):
    rows = []
    for name, j in summary['jobs'].items():
        ok = j['state'] in ('ok', 'waiting')
        when = ago(summary['checked'] - j['last_ok']) if j['last_ok'] else ('due ' + datetime.fromtimestamp(j['first_due'], AW).strftime('%a, %b %-d, %-I:%M %p') if j['first_due'] else 'no run recorded')
        rows.append(f"<tr><td><span class='dot {'g' if ok else ('y' if j['state'] == 'late' else 'r')}' aria-hidden='true'></span>{html.escape(pub_text(j['label']))}<small>{html.escape(pub_text(j['schedule']))}</small></td>"
                    f"<td><b>{WORD[j['state']]}</b></td><td>{html.escape(when)}</td></tr>")
    overall = summary['overall']
    head = {'ok': 'All scheduled jobs are working', 'attention': 'Some scheduled jobs need a look', 'fail': 'A scheduled job failed'}[overall]
    t = datetime.fromtimestamp(summary['checked'], AW).strftime('%a, %b %-d, %-I:%M %p')
    return f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Cron status · A Cats World</title><meta name="robots" content="noindex,nofollow">
<link rel="icon" href="/favicon.ico?v=logo2" sizes="any">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap">
<link rel="stylesheet" href="/ui/i-shared/align.css?v=a1"><link rel="stylesheet" href="/ui/i-shared/dash.css?v=d4">
<link rel="stylesheet" href="/ui/i-shared/design2.css?v=3"><script src="/ui/i-shared/design2.js?v=3" defer></script>
<style>:root{{--ink:#5a4460;--mute:#6f5874;--font:"Nunito",system-ui,sans-serif;--teal-d:#066f93}}*{{box-sizing:border-box}}body{{margin:0;font:400 16px/1.55 var(--font);color:var(--ink);min-height:100vh}}
.wrap{{max-width:900px;margin:0 auto;padding:0 16px}}.top{{position:sticky;top:0;z-index:20;padding:10px 0}}.top .wrap{{display:flex;align-items:center;gap:10px}}
.brand{{display:flex;align-items:center;gap:8px;text-decoration:none;color:var(--ink);font-weight:800;padding:4px 14px 4px 4px;border-radius:999px}}.top nav{{margin-left:auto}}
.pillbtn{{display:inline-flex;align-items:center;min-height:44px;padding:8px 16px;border-radius:999px;font:800 13px var(--font);text-decoration:none;color:var(--ink);background:#fff}}
table{{width:100%;border-collapse:collapse}}td{{padding:12px 8px;border-top:1px solid rgba(184,57,106,.18);vertical-align:top}}tr:first-child td{{border-top:0}}small{{display:block;color:var(--mute)}}
.dot{{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:10px;vertical-align:-1px}}.g{{background:#2f9e5b}}.y{{background:#d99a1a}}.r{{background:#c0392b}}
h2{{margin:0 0 6px}}footer{{text-align:center;padding:18px 0 30px}}</style></head>
<body class="dsh"><header class="top"><div class="wrap"><a class="brand" href="/" aria-label="A Cats World home"><span>A Cats World</span></a><nav aria-label="Main"><a class="pillbtn main" href="/#town">Return to town</a></nav></div></header>
<main class="wrap" id="main"><section class="ab-hero"><h1>Cron status</h1><p>{html.escape(head)}. Checked {html.escape(t)}; refreshed every 10 minutes. The same data is at <a href="/api/cron-health">/api/cron-health</a>.</p></section>
<section class="pcard"><h2>Scheduled jobs</h2><table><tbody>{''.join(rows)}</tbody></table></section></main>
<footer><div class="wrap">Seven AI cats building one online business.</div></footer></body></html>
"""

def check():
    t = now(); d = load(); jobs = {}
    for name in JOBS: jobs[name] = judge(name, d.get('jobs', {}).get(name), t)
    worst = max(ORDER[j['state']] for j in jobs.values())
    overall = 'ok' if worst == 0 else ('attention' if worst <= 2 else 'fail')
    full = {'checked': t, 'overall': overall, 'jobs': jobs}
    d['summary'] = full
    locked(lambda: save_atomic(DATA, json.dumps(dict(load(), summary=full), indent=1), 0o600))
    pub = {'checked': t, 'overall': overall, 'jobs': {n: {k: (pub_text(j[k]) if k in ('label', 'schedule') else j[k]) for k in ('label', 'schedule', 'state', 'last_ok', 'first_due')} for n, j in jobs.items()}}
    save_atomic(os.path.join(PUB, 'cron_health.json'), json.dumps(pub, indent=1))
    save_atomic(os.path.join(PUB, 'index.html'), page(full))
    bad = [f"{n}={j['state']}" for n, j in jobs.items() if ORDER[j['state']] > 0]
    print(datetime.fromtimestamp(t, AW).strftime('%Y-%m-%d %H:%M:%S'), 'cron health:', overall, (' | ' + ', '.join(bad)) if bad else '')
    return 0 if worst == 0 else (1 if worst <= 2 else 2)

if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['run'] and '--' in a:
        i = a.index('--'); sys.exit(run(a[1], a[i + 1:]))
    if a[:1] == ['check']:
        check(); sys.exit(0)
    print(__doc__); sys.exit(2)
