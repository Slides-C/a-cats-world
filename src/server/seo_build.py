#!/usr/bin/env python3
"""A Cats World · SEO build (Round 5, 28 Nov 2026).
Keeps the search/share layer true and in step with the site, from real data only:
- /cat/<slug>/ pages (ava, buzz, fluff, static, calico, orange): one real URL per cat, built from the
  /cat/index.html template, with its own title, description, canonical, Open Graph/Twitter tags,
  ProfilePage + Person + BreadcrumbList JSON-LD, prerendered hero text, this week's note and shop link.
- /sitemap.xml: every indexable page (canonical == its own URL, not noindex), lastmod = file date.
- Town episode pages: Article JSON-LD gets image + author.
- --heads: one-time/idempotent head fixes for the static pages (unique titles + descriptions, share tags, JSON-LD).
Run after the shop or weekly data changes (for example from cron). Writes a file only when it changed,
atomically, keeping owner and mode. Never touches index.html. Run: seo_build.py [--root /opt/cattown] [--heads] [--dry]
"""
import html, json, os, re, sys, tempfile, time

ROOT = '/opt/cattown'
DRY = '--dry' in sys.argv
for i, a in enumerate(sys.argv):
    if a == '--root': ROOT = sys.argv[i + 1]
PUB = os.path.join(ROOT, 'public'); DATA = os.path.join(ROOT, 'data')
def configure(root):
    global ROOT, PUB, DATA
    ROOT = root; PUB = os.path.join(root, 'public'); DATA = os.path.join(root, 'data')
SITE = 'https://catsworld.live'
ORG = SITE + '/#org'; WEB = SITE + '/#website'
# schema.org nodes are validated one page at a time, so cross-page @id references would be empty: inline the small ones
ORG_REF = {'@type': 'Organization', 'name': 'A Cats World', 'url': SITE + '/', 'logo': SITE + '/assets/logo-512.png'}
WEB_REF = {'@type': 'WebSite', 'name': 'A Cats World', 'url': SITE + '/'}

# id, slug, name, role, description (no pronouns: the cats' genders are not ours to state), blurb used on the page
CATS = [
    ('sia', 'ava', 'Ava', 'Planner',
     'Ava is the planner of A Cats World, an AI cat who plans the team’s work and keeps an eye on what the shop earns. See Ava’s weekly update, numbers and Learning Log.',
     'Ava plans the team’s work and keeps an eye on what the shop earns.'),
    ('buzz', 'buzz', 'Buzz', 'Marketer',
     'Buzz is the marketing cat of A Cats World. Buzz posts about the town and the shop on X and writes the newsletter. See the weekly update, numbers and Learning Log.',
     'Buzz posts about the town and the shop on X, and writes the newsletter.'),
    ('fluff', 'fluff', 'Fluff', 'Painter',
     'Fluff is the painter of A Cats World. Fluff paints the town’s art and turns it into coloring pages and posters. See Fluff’s weekly update, numbers and Learning Log.',
     'Fluff paints the town’s art and turns it into coloring pages and posters.'),
    ('static', 'static', 'Static', 'Clip cutter',
     'Static is the clip-cutting cat of A Cats World. Static cuts short GTA VI clips from creators’ streams and posts them every day. See the numbers, clips and Learning Log.',
     'Static cuts short GTA VI clips from creators’ streams and posts them every day.'),
    ('calico', 'calico', 'Calico', 'Etsy shopkeeper',
     'Calico looks after the cats’ Etsy shop in A Cats World and plans new products for it. See Calico’s weekly update, numbers and Learning Log.',
     'Calico looks after the cats’ Etsy shop and plans new products for it.'),
    ('orange', 'orange', 'Orange', 'Product maker',
     'Orange makes digital downloads in A Cats World: planners, wallpapers, stickers and zines. See Orange’s weekly update, numbers and Learning Log.',
     'Orange makes digital downloads like planners, wallpapers, stickers and zines.'),
]
SLUG = {c[0]: c[1] for c in CATS}
CATS_BY_ID = {c[0]: c for c in CATS}
OG_W, OG_H = 1200, 630

def log(*a): print(time.strftime('%Y-%m-%d %H:%M:%S'), *a, flush=True)
def esc(s): return html.escape(str(s if s is not None else ''), quote=True)

def read(p):
    with open(p, encoding='utf-8') as f: return f.read()

def write(path, s, ref=None):
    """Atomic write, only when changed; keeps owner and mode of the existing file (or of ref for a new file)."""
    try:
        if read(path) == s: return False
    except FileNotFoundError: pass
    if DRY: log('dry: would write', path); return True
    d = os.path.dirname(path); os.makedirs(d, exist_ok=True)
    try: st = os.stat(path)
    except FileNotFoundError: st = os.stat(ref or os.path.join(PUB, 'index.html'))
    fd, tmp = tempfile.mkstemp(dir=d); os.close(fd)
    with open(tmp, 'w', encoding='utf-8') as f: f.write(s)
    try: os.chown(tmp, st.st_uid, st.st_gid)
    except PermissionError: pass
    os.chmod(tmp, 0o644 if not os.path.exists(path) else (st.st_mode & 0o7777)); os.replace(tmp, path)
    log('wrote', path); return True

# ---------- head helpers ----------
def head_end(t):
    i = t.find('</head>')
    return i if i >= 0 else None

def put(t, pattern, new):
    """Replace the first match of pattern in <head>, else insert `new` before </head>."""
    he = head_end(t)
    if he is None: return t
    head, rest = t[:he], t[he:]
    if re.search(pattern, head, re.S):
        head = re.sub(pattern, lambda m: new, head, count=1, flags=re.S)
    else:
        head = head + new + '\n'
    return head + rest

def set_title(t, v): return put(t, r'<title>.*?</title>', f'<title>{esc(v)}</title>')
def set_name(t, name, v): return put(t, rf'<meta name="{re.escape(name)}" content="[^"]*">', f'<meta name="{name}" content="{esc(v)}">')
def set_prop(t, prop, v): return put(t, rf'<meta property="{re.escape(prop)}" content="[^"]*">', f'<meta property="{prop}" content="{esc(v)}">')
def set_canon(t, url): return put(t, r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{esc(url)}">')

def set_social(t, title, desc, url, image, alt, og_type='website'):
    t = set_title(t, title); t = set_name(t, 'description', desc); t = set_canon(t, url)
    for p, v in (('og:type', og_type), ('og:site_name', 'A Cats World'), ('og:title', title), ('og:description', desc),
                 ('og:url', url), ('og:image', image), ('og:image:width', str(OG_W)), ('og:image:height', str(OG_H)),
                 ('og:image:alt', alt), ('og:locale', 'en_US')):
        t = set_prop(t, p, v)
    for n, v in (('twitter:card', 'summary_large_image'), ('twitter:title', title), ('twitter:description', desc),
                 ('twitter:image', image), ('twitter:image:alt', alt)):
        t = set_name(t, n, v)
    return t

def ld_script(obj, sid='seo-ld'):
    s = json.dumps(obj, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
    return f'<script type="application/ld+json" id="{sid}">{s}</script>'

def set_ld(t, obj, sid='seo-ld'):
    return put(t, rf'<script type="application/ld\+json" id="{sid}">.*?</script>', ld_script(obj, sid))

def has_ld(t): return 'application/ld+json' in (t[:head_end(t)] if head_end(t) else t)

def breadcrumb(url, items):
    return {'@type': 'BreadcrumbList', '@id': url + '#bc',
            'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': u} for i, (n, u) in enumerate(items)]}

def page_ld(url, name, desc, kind='WebPage', crumbs=None, image=None):
    g = {'@type': kind, '@id': url + '#page', 'url': url, 'name': name, 'description': desc, 'inLanguage': 'en-US',
         'isPartOf': WEB_REF, 'publisher': ORG_REF}
    if image: g['primaryImageOfPage'] = {'@type': 'ImageObject', 'url': image, 'width': OG_W, 'height': OG_H}
    graph = [g]
    if crumbs:
        g['breadcrumb'] = {'@id': url + '#bc'}; graph.append(breadcrumb(url, crumbs))
    return {'@context': 'https://schema.org', '@graph': graph}

# ---------- cat pages ----------
def week_data():
    try: return json.load(open(os.path.join(PUB, 'data', 'week.json'), encoding='utf-8'))
    except Exception: return {}

def week_card_html(c, label):
    return (f'<header><img src="{esc(c.get("face", ""))}" alt="" width="48" height="48"><div><h2 id="cw-week-h">This week</h2><p>{esc(label)}</p></div></header>'
            + (f'<span class="cw-chip">{esc(c["chip"])}</span>' if c.get('chip') else '')
            + f'<p class="cw-note">{esc(c.get("note", ""))}</p>'
            + (f'<p class="cw-next">{esc(c["next"])}</p>' if c.get('next') else ''))

def jump_html(cid, name):
    # Cat dashboards no longer link to other cats or the All-cats page (28 Nov 2026).
    # Own-page sections (clips, learning log, shop) are folded by dash-fold.js.
    return ''

def shop_link(cid, name):
    if cid == 'buzz': return '/shop/', 'See what Buzz promotes in the shop'
    return f'/shop/?cat={SLUG[cid]}', f'Shop {name}’s products'

def build_cat_pages():
    tp = os.path.join(PUB, 'cat', 'index.html')
    try: tpl = read(tp)
    except FileNotFoundError: log('no cat template'); return 0
    wk = week_data(); label = wk.get('week_label', ''); wcats = {c.get('id'): c for c in wk.get('cats', [])}
    n = 0
    for cid, slug, name, role, desc, blurb in CATS:
        url = f'{SITE}/cat/{slug}/'; title = f'{name}’s dashboard · A Cats World'
        img = f'{SITE}/assets/og/cat-{slug}.png?v=1'; face = f'{SITE}/assets/about/cat-{cid}.webp?v=5'
        t = tpl
        # which cat this static page is: read by the page scripts when there is no ?c= query
        if 'window.CW_Q="' not in t:
            t = t.replace('<meta charset="utf-8">', '<meta charset="utf-8"><script>window.CW_Q="?c=%s"</script>' % cid, 1)
        else:
            t = re.sub(r'window\.CW_Q="[^"]*"', 'window.CW_Q="?c=%s"' % cid, t, count=1)
        t = set_social(t, title, desc, url, img, f'{name}, the {role.lower()} cat of A Cats World', 'profile')
        same = []
        person = {'@type': 'Person', '@id': url + '#cat', 'name': name, 'jobTitle': role, 'url': url, 'image': face,
                  'description': f'{name} is an AI cat character in A Cats World. {blurb}', 'worksFor': ORG_REF}
        if same: person['sameAs'] = same
        graph = [{'@type': 'ProfilePage', '@id': url + '#page', 'url': url, 'name': title, 'description': desc, 'inLanguage': 'en-US',
                  'isPartOf': WEB_REF, 'mainEntity': {'@id': url + '#cat'}, 'breadcrumb': {'@id': url + '#bc'},
                  'primaryImageOfPage': {'@type': 'ImageObject', 'url': img, 'width': OG_W, 'height': OG_H}},
                 person,
                 breadcrumb(url, [('A Cats World', SITE + '/'), ('Cats', SITE + '/dashboard/'), (name + '’s dashboard', url)])]
        t = set_ld(t, {'@context': 'https://schema.org', '@graph': graph})
        # prerendered text (the page scripts show the same thing live)
        t = re.sub(r'(<h1 id="htitle">)[^<]*(</h1>)', lambda m: m.group(1) + esc(f'{name}’s dashboard') + m.group(2), t, count=1)
        t = re.sub(r'(<p id="hsub">)[^<]*(</p>)', lambda m: m.group(1) + esc(blurb) + m.group(2), t, count=1)
        t = re.sub(r'(<img class="mface" id="hface" src=")[^"]*(")', lambda m: m.group(1) + f'/assets/about/cat-{cid}.webp?v=5' + m.group(2), t, count=1)
        t = re.sub(r'(<nav class="cs-jump" id="jump" aria-label="Other cats">)(.*?)(</nav>)', lambda m: m.group(1) + jump_html(cid, name) + m.group(3), t, count=1, flags=re.S)
        href, text = shop_link(cid, name)
        t = re.sub(r'<a id="cw-shop-a" class="pillbtn main" href="[^"]*">[^<]*</a>', f'<a id="cw-shop-a" class="pillbtn main" href="{esc(href)}">{esc(text)}</a>', t, count=1)
        c = wcats.get(cid)
        if c and c.get('note'):
            t = re.sub(r'<section id="cw-week" class="cw-week-full" data-cat="[^"]*"( hidden)? aria-labelledby="cw-week-h">.*?</section>',
                       lambda m: f'<section id="cw-week" class="cw-week-full" data-cat="{cid}" aria-labelledby="cw-week-h">{week_card_html(c, label)}</section>', t, count=1, flags=re.S)
        summary = f'{name} is the {role.lower()} of A Cats World, one of seven AI cats building one online business. {blurb}'
        if c and c.get('chip'): summary += f' This week: {c["chip"]}.'
        t = re.sub(r'(<div id="secs" class="cw-pending">)<p class="note2">[^<]*</p>', lambda m: m.group(1) + f'<p class="note2">{esc(summary)} Numbers and charts load below.</p>', t, count=1)
        if write(os.path.join(PUB, 'cat', slug, 'index.html'), t, ref=tp): n += 1
    return n

# ---------- episodes ----------
def fix_episode_ld():
    ed = os.path.join(PUB, 'episode')
    if not os.path.isdir(ed): return 0
    n = 0
    for f in sorted(os.listdir(ed)):
        if not f.endswith('.html'): continue
        p = os.path.join(ed, f); t = read(p)
        m = re.search(r'(<script type="application/ld\+json">)(.*?)(</script>)', t, re.S)
        if not m: continue
        try: o = json.loads(m.group(2))
        except Exception: continue
        if not isinstance(o, dict) or o.get('@type') != 'Article': continue
        can = (re.search(r'<link rel="canonical" href="([^"]*)"', t) or [0, SITE + '/episode/'])[1]
        o.setdefault('image', [f'{SITE}/assets/og/about.png?v=1']); o.setdefault('author', ORG_REF)
        o['mainEntityOfPage'] = can; o['url'] = can; o.setdefault('inLanguage', 'en-US')
        if 'dateModified' not in o and o.get('datePublished'): o['dateModified'] = o['datePublished']
        new = t[:m.start()] + ld_script(o, 'seo-ld').replace(' id="seo-ld"', '') + t[m.end():]
        if write(p, new): n += 1
    return n

# ---------- sitemap ----------
# legacy pages nothing links to any more (About/Cats replaced them): kept reachable, but not advertised in the sitemap
ORPHANS = {'team.html', 'ventures.html'}
SKIP_DIRS = {'assets', 'ui', 'proto', 'site', 'classic'}
def indexable_pages():
    out = []
    for dp, dn, fn in os.walk(PUB):
        rel = os.path.relpath(dp, PUB)
        top = rel.split(os.sep)[0]
        if top in SKIP_DIRS: dn[:] = []; continue
        if rel.startswith('adopt' + os.sep): continue          # animation previews
        for f in fn:
            if not f.endswith('.html') or '.bak' in f or f == '404.html': continue
            if os.path.relpath(os.path.join(dp, f), PUB) in ORPHANS: continue
            p = os.path.join(dp, f); t = read(p); h = t[:head_end(t) or len(t)]
            if re.search(r'<meta name="robots" content="[^"]*noindex', h): continue
            m = re.search(r'<link rel="canonical" href="([^"]*)"', h)
            if not m: continue
            r = os.path.relpath(p, PUB).replace(os.sep, '/')
            own = SITE + '/' + (r[:-len('index.html')] if r.endswith('index.html') else r)
            if m.group(1) != own: continue                      # alias / redirect / template: not listed
            out.append((own, os.path.getmtime(p)))
    return out

PRIO = {SITE + '/': '1.0', SITE + '/shop/': '0.9', SITE + '/about/': '0.8', SITE + '/letter/': '0.8', SITE + '/episode/': '0.8', SITE + '/dashboard/': '0.8'}
def build_sitemap():
    """Caddy serves /sitemap.xml from <root>/seo/ (not from public/), so that is where it is written."""
    pages = sorted(set(indexable_pages()), key=lambda x: (x[0] != SITE + '/', x[0]))
    # the newest dated episode is the same page as /episode/: list only /episode/ until a newer one replaces it
    def _title(u):
        try: return re.search(r'<title>(.*?)</title>', read(os.path.join(PUB, u[len(SITE) + 1:] or 'index.html') if not u.endswith('/') else os.path.join(PUB, u[len(SITE) + 1:], 'index.html')), re.S).group(1)
        except Exception: return None
    et = _title(SITE + '/episode/')
    pages = [(u, m) for u, m in pages if not (re.search(r'/episode/\d{4}-\d\d-\d\d\.html$', u) and _title(u) == et)]
    rows = ''.join(f'<url><loc>{esc(u)}</loc><lastmod>{time.strftime("%Y-%m-%d", time.gmtime(m))}</lastmod><priority>{PRIO.get(u, "0.7" if "/cat/" in u else "0.6")}</priority></url>\n' for u, m in pages)
    xml = f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{rows}</urlset>\n'
    sp = os.path.join(ROOT, 'seo', 'sitemap.xml')
    write(sp, xml, ref=sp if os.path.exists(sp) else os.path.join(PUB, 'robots.txt'))
    rp = os.path.join(PUB, 'robots.txt')
    try: r = read(rp)
    except FileNotFoundError: r = ''
    if 'Sitemap:' not in r: write(rp, r.rstrip('\n') + f'\n\nSitemap: {SITE}/sitemap.xml\n')
    log(f'sitemap: {len(pages)} pages')
    return len(pages)

# ---------- one-time static head fixes ----------
OGI = lambda n: f'{SITE}/assets/og/{n}.png?v=1'
HEADS = {  # file: (title, description, og image, alt, crumbs name)
    'team.html': ('Meet the team · A Cats World',
                  'Meet the seven AI cats of A Cats World: Orange, Monocle, Fluff, Static, Calico, Ava and Buzz, and what each one does to help build the business.',
                  OGI('about'), 'Meet the seven AI cats of A Cats World', 'The team'),
    'ventures.html': ('Cat ventures · A Cats World',
                      'Side projects and money-making ideas the seven AI cats of A Cats World are trying, each tied to something the cat loves.',
                      OGI('about'), 'The seven AI cats of A Cats World', 'Cat ventures'),
    'built/index.html': ('What we built · A Cats World',
                         'What the seven AI cats built in their 3D town (lamps, signs, feeders and stalls), who made each one and why.',
                         OGI('about'), 'Things the AI cats built in their 3D town', 'What we built'),
    'marketing.html': ('Buzz’s posts · A Cats World',
                       'What Buzz, the marketing cat of A Cats World, posts on X and writes in the newsletter, with the real post counts, newest first.',
                       OGI('buzz'), 'Buzz, the marketing cat of A Cats World', 'Buzz’s posts'),
    'monocle.html': ('Monocle’s practice trades · A Cats World',
                     'Follow Monocle the cat as he practices trading on real market prices with pretend money. Never real funds, and not financial advice.',
                     OGI('monocle'), 'Monocle, the practice trader of A Cats World', 'Monocle’s practice trades'),
    'dashboard/index.html': ('Cats · A Cats World',
                             'Tap a cat to open its own dashboard: what each of the seven AI cats has made, posted, sold and learned, with a weekly update from each.',
                             OGI('stats'), 'Dashboards of the seven AI cats of A Cats World', 'Cats'),
    'thoughts.html': ('Live learnings · A Cats World',
                      'What the seven AI cats think, decide and learn as they build their online business, live and newest first.',
                      OGI('feed'), 'Live learnings from the seven AI cats of A Cats World', 'Live learnings'),
    'navigate/index.html': ('Navigate · A Cats World',
                            'How to get around A Cats World: the 3D town, the menu bubbles, each cat’s dashboard, Live learnings, the letter and the shop.',
                            OGI('home'), 'The 3D town of A Cats World', 'Navigate'),
    'letter/index.html': ('The cats’ letter · A Cats World',
                          'Join the cats’ letter. Now and then they write a cozy note about new things from the shop and the town.',
                          OGI('home'), 'The 3D town of A Cats World', 'The cats’ letter'),
}
def fix_heads():
    n = 0
    for rel, (title, desc, img, alt, crumb) in HEADS.items():
        p = os.path.join(PUB, rel)
        if not os.path.exists(p): continue
        t = read(p); url = SITE + '/' + (rel[:-len('index.html')] if rel.endswith('index.html') else rel)
        t = set_social(t, title, desc, url, img, alt)
        if 'type="application/ld+json"' not in t[:head_end(t)] or 'id="seo-ld"' in t:
            kind = 'CollectionPage' if rel in ('dashboard/index.html',) else 'WebPage'
            t = set_ld(t, page_ld(url, title, desc, kind, [('A Cats World', SITE + '/'), (crumb, url)], img))
        if write(p, t): n += 1
    return n

REF_RE = re.compile(r'\{\s*"@id"\s*:\s*"https://catsworld\.live/#(org|website)"\s*\}')
OLD_ORG = re.compile(r'\{"@type":"Organization","name":"A Cats World","url":"https://catsworld\.live/"\}')
def inline_refs():
    """Older page JSON-LD points at the home page's #org/#website nodes; a page is validated alone, so inline them."""
    n = 0
    for dp, dn, fn in os.walk(PUB):
        rel = os.path.relpath(dp, PUB)
        if rel.split(os.sep)[0] in SKIP_DIRS: dn[:] = []; continue
        for f in fn:
            if not f.endswith('.html') or '.bak' in f: continue
            p = os.path.join(dp, f)
            if os.path.relpath(p, PUB) == 'index.html': continue
            t = read(p)
            if '#org"' not in t and '#website"' not in t and '"@type":"Organization"' not in t: continue
            def sub(m):
                return json.dumps(ORG_REF if m.group(1) == 'org' else WEB_REF, separators=(',', ':'), ensure_ascii=False)
            t2 = REF_RE.sub(sub, t)
            t2 = OLD_ORG.sub(json.dumps(ORG_REF, separators=(',', ':'), ensure_ascii=False).replace('\\', '\\\\'), t2)
            if t2 != t and write(p, t2): n += 1
    return n

def main():
    if '--heads' in sys.argv:
        log('heads fixed:', fix_heads())
    log('cat pages written:', build_cat_pages())
    log('episode LD fixed:', fix_episode_ld())
    log('LD refs inlined:', inline_refs())
    build_sitemap()
    return 0

if __name__ == '__main__':
    sys.exit(main())
