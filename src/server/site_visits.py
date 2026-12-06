#!/usr/bin/env python3
"""Daily site visit summary for catsworld.live from Caddy's privacy-safe access log (no IPs or user agents are logged).
Counts page views (not unique people) by page and by referrer domain, per local day. Writes aggregate counts only:
/opt/cattown/data/site_visits.json (cats) and /opt/cattown/public/data/site_visits.json (stats page). Cron: every 15 min."""
import glob, gzip, json, os, re, time, datetime, collections
HOME_TZ = datetime.timezone(datetime.timedelta(hours=8))
LOGS = sorted(glob.glob('/var/log/caddy/catsworld-access*.log*'))
OUT = ['/opt/cattown/data/site_visits.json', '/opt/cattown/public/data/site_visits.json']
SKIP = re.compile(r'^/(api|assets|ui|proto)/|\.(js|css|png|webp|jpe?g|gif|svg|ico|woff2?|ttf|mp4|json|xml|txt|webmanifest|map|wav|mp3)$', re.I)
OWN = {'catsworld.live', 'www.catsworld.live'}
days = collections.defaultdict(lambda: {'views': 0, 'bot_hits': 0, 'pages': collections.Counter(), 'referrers': collections.Counter(), 'hours': collections.Counter(),
                                        'channels': collections.Counter(), 'campaigns': collections.Counter(), 'sampler': collections.Counter()})
# 2026-11-28 channel tracking: utm_source (letters, digits, - and _ only) wins; otherwise the referrer domain is mapped to a channel name.
TAG = re.compile(r'^[a-z0-9_-]{1,24}$')
REF_CHANNEL = [('t.co', 'x'), ('x.com', 'x'), ('twitter.com', 'x'), ('instagram.com', 'instagram'), ('tiktok.com', 'tiktok'), ('etsy.com', 'etsy'),
               ('substack.com', 'substack'), ('pinterest.', 'pinterest'), ('gumroad.com', 'gumroad'), ('google.', 'google search'), ('bing.com', 'bing search'),
               ('duckduckgo.com', 'duckduckgo search'), ('reddit.com', 'reddit'), ('youtube.com', 'youtube'), ('facebook.com', 'facebook'), ('linkedin.com', 'linkedin')]
def tag(v):
    v = (v or '').strip().lower()
    return v if TAG.match(v) else ''
def channel_of(src, ref):
    if src: return src
    for k, name in REF_CHANNEL:
        if ref == k or ref.endswith('.' + k) or (k.endswith('.') and k in ref + '.'): return name
    return ref.removeprefix('www.') if ref else '(direct or app)'
for f in LOGS:
    op = gzip.open if f.endswith('.gz') else open
    try:
        with op(f, 'rt', errors='replace') as fh:
            for line in fh:
                try: e = json.loads(line)
                except Exception: continue
                r = e.get('request') or {}
                path = (r.get('uri') or '/').split('?')[0]
                dt = datetime.datetime.fromtimestamp(e.get('ts', 0), HOME_TZ); d = days[dt.strftime('%Y-%m-%d')]
                if e.get('agent') == 'zzBOTzz': d['bot_hits'] += 1; continue
                _ref = (e.get('referer_host') or '').lower(); _src = tag(e.get('utm_source')); _cmp = tag(e.get('utm_campaign'))
                if path in ('/free', '/free/') and r.get('method') == 'GET' and e.get('status') in (301, 302, 303, 307, 308):
                    d['sampler'][channel_of(_src, _ref)] += 1; continue
                if r.get('method') != 'GET' or e.get('status') not in (200, 304) or SKIP.search(path): continue
                if path.endswith('/index.html'): path = path[:-10]
                d['views'] += 1; d['pages'][path] += 1; d['hours'][dt.hour] += 1
                ref = (e.get('referer_host') or '').lower()
                if ref and ref not in OWN: d['referrers'][ref.removeprefix('www.')] += 1
                elif not ref: d['referrers']['(direct or app)'] += 1
                if not (ref in OWN and not _src):   # internal navigation is not a new visit source
                    d['channels'][channel_of(_src, ref)] += 1
                    if _cmp: d['campaigns'][_cmp] += 1
    except Exception: pass
now = datetime.datetime.now(HOME_TZ)
today, yday = now.strftime('%Y-%m-%d'), (now - datetime.timedelta(days=1)).strftime('%Y-%m-%d')
def pack(k):
    d = days.get(k)
    if not d: return {'day': k, 'views': 0, 'bot_hits': 0, 'pages': [], 'referrers': [], 'hours': {}, 'channels': [], 'campaigns': [], 'sampler_clicks': []}
    return {'day': k, 'views': d['views'], 'bot_hits': d['bot_hits'], 'pages': d['pages'].most_common(15),
            'referrers': d['referrers'].most_common(15), 'hours': {str(h): c for h, c in sorted(d['hours'].items())},
            'channels': d['channels'].most_common(12), 'campaigns': d['campaigns'].most_common(12), 'sampler_clicks': d['sampler'].most_common(12)}
def week():
    ks = sorted(days)[-7:]; ch = collections.Counter(); sm = collections.Counter(); cp = collections.Counter()
    for k in ks: ch.update(days[k]['channels']); sm.update(days[k]['sampler']); cp.update(days[k]['campaigns'])
    return {'days': ks, 'channels': ch.most_common(12), 'campaigns': cp.most_common(12), 'sampler_clicks': sm.most_common(12)}
out = {'generated_ts': int(time.time()), 'logging_since': '2026-11-22 15:25',
       'note': 'Page views from the privacy-safe web log (no IP addresses or browser details are kept). Bots are left out. One person can make several views.',
       'today': pack(today), 'yesterday': pack(yday), 'last_7_days': week(),
       'last_14_days': [{'day': k, 'views': days[k]['views']} for k in sorted(days)[-14:]]}
for p in OUT:
    tmp = p + '.tmp'; json.dump(out, open(tmp, 'w'), indent=1); os.chmod(tmp, 0o644); os.replace(tmp, p)
print('site visits:', out['today']['views'], 'today,', out['yesterday']['views'], 'yesterday')
