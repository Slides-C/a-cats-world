"""Renderers for the cats' product builder (cat_builder.py). Pillow only.
Every product is drawn from a JSON spec the owning cat's own AI wrote: cards, sheets, posters or panels.
Printables are light (cheap to print); covers use the cat's own look. US Letter pages at 200 dpi."""
import io, math, os, random, zipfile
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ASSETS = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'builder_assets')
FB = os.path.join(ASSETS, 'fonts', 'Fredoka-Bold.ttf')
FM = os.path.join(ASSETS, 'fonts', 'Fredoka-Med.ttf')
FR = os.path.join(ASSETS, 'fonts', 'Nunito-Reg.ttf')
PW, PH = 1700, 2200            # US Letter at 200 dpi
NAMES = {'monocle': 'Monocle', 'sia': 'Ava', 'buzz': 'Buzz', 'fluff': 'Fluff', 'static': 'Static', 'calico': 'Calico', 'orange': 'Orange'}

# Each cat's look. bg/bg2: cover gradient; ink: text on paper; a1-a3: accents; dark: covers are dark (neon glow) or light.
STYLE = {
    'static':  dict(bg=(16, 9, 38), bg2=(54, 18, 96), a1=(178, 255, 64), a2=(255, 84, 200), a3=(70, 220, 255), ink=(28, 22, 52), head=(20, 14, 48), dark=True,
                    motif='neon'),
    'orange':  dict(bg=(255, 241, 222), bg2=(255, 205, 160), a1=(232, 116, 36), a2=(98, 150, 120), a3=(196, 84, 60), ink=(72, 44, 28), head=(112, 62, 36), dark=False,
                    motif='cozy'),
    'calico':  dict(bg=(246, 250, 238), bg2=(208, 236, 196), a1=(46, 150, 84), a2=(240, 136, 44), a3=(60, 60, 70), ink=(34, 40, 36), head=(36, 104, 64), dark=False,
                    motif='checks'),
    'fluff':   dict(bg=(255, 240, 246), bg2=(214, 228, 255), a1=(222, 64, 96), a2=(104, 144, 226), a3=(250, 176, 80), ink=(62, 48, 80), head=(150, 48, 84), dark=False,
                    motif='dots'),
    'sia':     dict(bg=(14, 20, 50), bg2=(44, 58, 112), a1=(255, 212, 116), a2=(146, 184, 255), a3=(214, 170, 255), ink=(30, 34, 70), head=(24, 30, 72), dark=True,
                    motif='stars'),
    'monocle': dict(bg=(248, 244, 232), bg2=(226, 216, 190), a1=(184, 142, 44), a2=(52, 54, 64), a3=(120, 90, 40), ink=(26, 26, 32), head=(30, 30, 38), dark=False,
                    motif='grid'),
    'buzz':    dict(bg=(255, 246, 204), bg2=(255, 214, 90), a1=(30, 30, 30), a2=(232, 64, 64), a3=(60, 140, 220), ink=(30, 30, 30), head=(30, 30, 30), dark=False,
                    motif='dots'),
}
PAPER = (255, 255, 255)

def font(p, s): return ImageFont.truetype(p, max(8, int(s)))

def wrap(d, text, ft, maxw):
    out = []
    for para in str(text).split('\n'):
        line = ''
        for w in para.split(' '):
            t = (line + ' ' + w).strip()
            if d.textlength(t, font=ft) <= maxw or not line: line = t
            else: out.append(line); line = w
        out.append(line)
    return out

def fit_block(d, text, path, size, maxw, maxh, lh=1.25, minsize=14):
    """largest font size (<= size) whose wrapped text fits maxw x maxh"""
    s = size
    while s > minsize:
        ft = font(path, s); lines = wrap(d, text, ft, maxw)
        if len(lines) * s * lh <= maxh and all(d.textlength(l, font=ft) <= maxw for l in lines): return ft, lines
        s -= 2
    ft = font(path, minsize); return ft, wrap(d, text, ft, maxw)

def fit_line(d, text, path, size, maxw, minsize=12):
    s = size
    while s > minsize and d.textlength(text, font=font(path, s)) > maxw: s -= 2
    return font(path, s)

def ctext(d, cx, cy, text, ft, fill):
    b = d.textbbox((0, 0), text, font=ft); d.text((cx - (b[2] - b[0]) / 2 - b[0], cy - (b[3] - b[1]) / 2 - b[1]), text, font=ft, fill=fill)

def portrait(cid, size, ring=None, ring_w=10):
    """the cat's own town portrait, round"""
    p = os.path.join(ASSETS, f'cat-{cid}.webp')
    try: im = Image.open(p).convert('RGBA')
    except Exception: im = Image.new('RGBA', (240, 240), (200, 200, 220, 255))
    im = im.resize((size, size), Image.LANCZOS)
    m = Image.new('L', (size, size), 0); ImageDraw.Draw(m).ellipse([0, 0, size - 1, size - 1], fill=255)
    out = Image.new('RGBA', (size + 2 * ring_w, size + 2 * ring_w), (0, 0, 0, 0))
    if ring: ImageDraw.Draw(out).ellipse([0, 0, out.width - 1, out.height - 1], fill=ring + (255,))
    im.putalpha(m); out.alpha_composite(im, (ring_w, ring_w)); return out

def glow_rrect(base, box, col, width=6, radius=24, blur=14):
    lay = Image.new('RGBA', base.size, (0, 0, 0, 0)); ImageDraw.Draw(lay).rounded_rectangle(box, radius=radius, outline=col + (255,), width=width * 2)
    base.alpha_composite(lay.filter(ImageFilter.GaussianBlur(blur)))
    ImageDraw.Draw(base).rounded_rectangle(box, radius=radius, outline=col + (255,), width=width)

def glow_text(base, cx, cy, text, ft, col, blur=10):
    lay = Image.new('RGBA', base.size, (0, 0, 0, 0)); ctext(ImageDraw.Draw(lay), cx, cy, text, ft, col + (255,))
    base.alpha_composite(lay.filter(ImageFilter.GaussianBlur(blur))); ctext(ImageDraw.Draw(base), cx, cy, text, ft, (255, 255, 255, 255) if sum(col) < 600 else col + (255,))

def background(cid, w, h, seed=1):
    S = STYLE[cid]; rnd = random.Random(seed)
    im = Image.new('RGBA', (w, h)); d = ImageDraw.Draw(im)
    for y in range(h):
        t = y / max(1, h - 1); d.line([0, y, w, y], fill=tuple(int(S['bg'][i] * (1 - t) + S['bg2'][i] * t) for i in range(3)) + (255,))
    m = S['motif']; u = max(w, h) / 1000
    lay = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)   # motifs on their own layer, then blended
    if m in ('neon', 'stars'):
        for _ in range(int(140 * w * h / 4e6) + 20):
            x, y, r = rnd.randrange(w), rnd.randrange(int(h * 0.75)), rnd.choice((1, 1, 2, 2, 3)) * u
            d.ellipse([x - r, y - r, x + r, y + r], fill=(255, 255, 255, rnd.randrange(90, 230)))
        if m == 'neon':  # grid floor
            hz = int(h * 0.80)
            for i in range(0, 14):
                yy = hz + (h - hz) * (i / 13) ** 1.8; d.line([0, yy, w, yy], fill=S['a2'] + (120,), width=max(1, int(2 * u)))
            for i in range(-12, 13):
                d.line([w / 2 + i * w / 24, hz, w / 2 + i * w / 4, h], fill=S['a2'] + (90,), width=max(1, int(2 * u)))
    elif m == 'dots':
        for _ in range(int(26 * w * h / 4e6) + 8):
            x, y, r = rnd.randrange(w), rnd.randrange(h), rnd.randrange(10, 34) * u
            d.ellipse([x - r, y - r, x + r, y + r], fill=rnd.choice((S['a1'], S['a2'], S['a3'])) + (34,))
    elif m == 'checks':
        s = int(80 * u)
        for y in range(0, h, s):
            for x in range(0, w, s):
                if (x // s + y // s) % 2: d.rectangle([x, y, x + s, y + s], fill=S['a1'] + (18,))
    elif m == 'grid':
        s = int(60 * u)
        for x in range(0, w, s): d.line([x, 0, x, h], fill=S['a2'] + (26,), width=1)
        for y in range(0, h, s): d.line([0, y, w, y], fill=S['a2'] + (26,), width=1)
    elif m == 'cozy':
        for _ in range(int(18 * w * h / 4e6) + 6):
            x, y, r = rnd.randrange(w), rnd.randrange(h), rnd.randrange(40, 110) * u
            d.ellipse([x - r, y - r, x + r, y + r], fill=(255, 255, 255, 46))
        lay = lay.filter(ImageFilter.GaussianBlur(6 * u))
    im.alpha_composite(lay)
    return im

# ---------------- pages ----------------
def page(cid, title, sub, idx=None, total=None):
    """a light printable page with the cat's header band; returns (image, draw, y where content starts)"""
    S = STYLE[cid]; im = Image.new('RGBA', (PW, PH), PAPER + (255,)); d = ImageDraw.Draw(im); M = 100
    d.rectangle([0, 0, PW, 230], fill=S['head'] + (255,)); d.rectangle([0, 230, PW, 242], fill=S['a1'] + (255,))
    pr = portrait(cid, 150, ring=S['a1'], ring_w=6); im.alpha_composite(pr, (PW - M - pr.width, 115 - pr.height // 2))
    ft = fit_line(d, title, FB, 70, PW - 2 * M - 200); d.text((M, 50), title, font=ft, fill=(255, 255, 255))
    if sub: d.text((M, 150), sub, font=fit_line(d, sub, FM, 36, PW - 2 * M - 200), fill=S['a1'] if S['dark'] else S['bg'])
    foot = f'Designed by {NAMES[cid]}, an AI cat of A Cats World  ·  catsworld.live'
    d.line([M, PH - 110, PW - M, PH - 110], fill=(205, 205, 215), width=3); d.text((M, PH - 88), foot, font=font(FM, 28), fill=(120, 116, 140))
    if idx and total: t = f'{idx} / {total}'; d.text((PW - M - d.textlength(t, font=font(FM, 28)), PH - 88), t, font=font(FM, 28), fill=(120, 116, 140))
    return im, d, 290

def guide_page(cid, name, steps, extra=None):
    im, d, y = page(cid, 'How to use', name); S = STYLE[cid]; M = 110
    for i, s in enumerate(steps, 1):
        ft = font(FR, 36); lines = wrap(d, s, ft, PW - 2 * M - 90)
        d.ellipse([M, y, M + 60, y + 60], fill=S['a1']); ctext(d, M + 30, y + 30, str(i), font(FB, 34), (255, 255, 255) if not S['dark'] else S['head'])
        for l in lines: d.text((M + 90, y + 6), l, font=ft, fill=S['ink']); y += 50
        y += 30
    if extra:
        y += 20
        for l in wrap(d, extra, font(FR, 30), PW - 2 * M): d.text((M, y), l, font=font(FR, 30), fill=(90, 86, 110)); y += 42
    return im

def render_cards(cid, spec):
    """cards: 9 per page (3x3, 2.5 x 3.5 in poker size at 200 dpi = 500 x 700), with cut lines; plus one page of backs"""
    S = STYLE[cid]; cards = spec['cards']; cw, ch = 500, 700; gx = (PW - 3 * cw) // 2; gy = 120
    pages = []; per = 9; n = math.ceil(len(cards) / per)
    for p in range(n):
        im = Image.new('RGBA', (PW, PH), PAPER + (255,)); d = ImageDraw.Draw(im)
        for k, c in enumerate(cards[p * per:(p + 1) * per]):
            x = gx + (k % 3) * cw; y = gy + (k // 3) * ch
            d.rectangle([x, y, x + cw, y + ch], outline=(200, 200, 210), width=1)   # cut line
            box = [x + 22, y + 22, x + cw - 22, y + ch - 22]
            d.rounded_rectangle(box, radius=30, fill=(S['bg'] if not S['dark'] else (250, 250, 255)) + (255,), outline=S['a1'] + (255,), width=8)
            d.rounded_rectangle([box[0], box[1], box[2], box[1] + 130], radius=30, fill=S['head'] + (255,)); d.rectangle([box[0], box[1] + 100, box[2], box[1] + 130], fill=S['head'] + (255,))
            num = str(p * per + k + 1); d.text((box[0] + 24, box[1] + 22), num, font=font(FB, 34), fill=S['a1'])
            tf = fit_line(d, c['title'], FB, 44, cw - 150); ctext(d, (box[0] + box[2]) / 2 + 20, box[1] + 66, c['title'], tf, (255, 255, 255))
            bf, lines = fit_block(d, c['text'], FR, 48, cw - 110, ch - 300)
            ty = box[1] + 170
            for l in lines: d.text((box[0] + 34, ty), l, font=bf, fill=S['ink']); ty += int(bf.size * 1.3)
            d.text((box[0] + 30, box[3] - 54), NAMES[cid], font=font(FM, 26), fill=S['a1'])
        d.text((gx, PH - 70), f'Cut along the gray lines. Sheet {p + 1} of {n}.  Designed by {NAMES[cid]}, an AI cat of A Cats World.', font=font(FM, 26), fill=(130, 126, 150))
        pages.append(im)
    # backs
    im = Image.new('RGBA', (PW, PH), PAPER + (255,)); d = ImageDraw.Draw(im); pr = portrait(cid, 220, ring=S['a1'], ring_w=8)
    for k in range(9):
        x = gx + (k % 3) * cw; y = gy + (k // 3) * ch; d.rectangle([x, y, x + cw, y + ch], outline=(200, 200, 210), width=1)
        b = background(cid, cw - 44, ch - 44, seed=7); im.alpha_composite(b, (x + 22, y + 22))
        d.rounded_rectangle([x + 22, y + 22, x + cw - 22, y + ch - 22], radius=30, outline=S['a1'] + (255,), width=8)
        im.alpha_composite(pr, (x + cw // 2 - pr.width // 2, y + ch // 2 - pr.height // 2 - 50))
        bt = spec.get('card_back') or spec['product_name'][:24]
        tf = fit_line(d, bt, FB, 46, cw - 90); ctext(d, x + cw / 2, y + ch / 2 + 130, bt, tf, (255, 255, 255) if S['dark'] else S['head'])
    d.text((gx, PH - 70), 'Optional card backs: print on the back of the card sheets (flip on the long edge).', font=font(FM, 26), fill=(130, 126, 150))
    pages.append(im)
    return pages, f'{len(cards)} printable cards (9 per US Letter page, 2.5 x 3.5 in) plus a page of card backs'

def _section_h(s):
    t = s['type']
    if t == 'table': return 90 + 58 * (s['rows'] + 1)
    if t == 'lines': return 70 + 62 * s['lines']
    if t == 'checklist': return 70 + 60 * len(s['items'])
    if t == 'boxes': return 70 + 190 * math.ceil(len(s['boxes']) / min(3, len(s['boxes'])))
    return 100

def render_sheets(cid, spec):
    S = STYLE[cid]; pages = []; M = 100; sheets = spec['sheets']
    for i, sh in enumerate(sheets, 1):
        im, d, y = page(cid, sh['title'], spec['product_name'], i, len(sheets))
        if sh.get('intro'):
            ft = font(FR, 32)
            for l in wrap(d, sh['intro'], ft, PW - 2 * M)[:3]: d.text((M, y), l, font=ft, fill=(80, 76, 100)); y += 44
            y += 16
        avail = PH - 140 - y; need = sum(_section_h(s) + 30 for s in sh['sections']); k = min(2.2, avail / max(1, need)); kf = max(.8, min(1.15, k))
        for s in sh['sections']:
            h = int(_section_h(s) * k); d.text((M, y), s['label'], font=font(FB, int(38 * kf)), fill=S['head']); top = y + int(60 * kf); bot = y + h
            t = s['type']
            if t == 'table':
                cols = s['columns']; rows = s['rows']; rh = (bot - top) / (rows + 1); cw = (PW - 2 * M) / len(cols)
                d.rectangle([M, top, PW - M, top + rh], fill=S['a1'] + (60,) if False else tuple(int(c * .25 + 255 * .75) for c in S['a1']))
                for j, c in enumerate(cols):
                    ctext(d, M + cw * j + cw / 2, top + rh / 2, c, fit_line(d, c, FM, min(30, int(rh * .55)), cw - 16), S['ink'])
                for r in range(rows + 2): d.line([M, top + r * rh, PW - M, top + r * rh], fill=(170, 170, 185), width=2)
                for j in range(len(cols) + 1): d.line([M + cw * j, top, M + cw * j, top + (rows + 1) * rh], fill=(170, 170, 185), width=2)
            elif t == 'lines':
                n = s['lines']; lh = (bot - top) / n
                for r in range(n): d.line([M, top + (r + 1) * lh - 8, PW - M, top + (r + 1) * lh - 8], fill=(175, 175, 190), width=2)
            elif t == 'checklist':
                n = len(s['items']); lh = (bot - top) / n; ft = font(FR, min(32, int(lh * .55)))
                for r, it in enumerate(s['items']):
                    yy = top + r * lh; bx = int(lh * .5)
                    d.rounded_rectangle([M, yy + 6, M + bx, yy + 6 + bx], radius=8, outline=S['a1'], width=4)
                    d.text((M + bx + 24, yy + 4), it, font=fit_line(d, it, FR, ft.size, PW - 2 * M - bx - 30), fill=S['ink'])
            elif t == 'boxes':
                bxs = s['boxes']; nc = min(3, len(bxs)); nr = math.ceil(len(bxs) / nc); bw = (PW - 2 * M - (nc - 1) * 24) / nc; bh = (bot - top - (nr - 1) * 20) / nr
                for j, lab in enumerate(bxs):
                    x = M + (j % nc) * (bw + 24); yy = top + (j // nc) * (bh + 20)
                    d.rounded_rectangle([x, yy, x + bw, yy + bh], radius=18, outline=S['a1'], width=4)
                    d.text((x + 18, yy + 12), lab, font=fit_line(d, lab, FM, 28, bw - 36), fill=S['head'])
            y = bot + 30
        pages.append(im)
    return pages, f'{len(sheets)} printable US Letter sheet' + ('s' if len(sheets) != 1 else '')

def render_posters(cid, spec):
    S = STYLE[cid]; pages = []; pngs = []
    for i, p in enumerate(spec['posters'], 1):
        W, H = 2400, 3000
        im = background(cid, W, H, seed=i * 13); d = ImageDraw.Draw(im); M = 170
        d.rounded_rectangle([M - 60, M - 60, W - M + 60, H - M + 60], radius=60, outline=S['a1'] + (255,), width=18)
        pr = portrait(cid, 640, ring=S['a1'], ring_w=16); im.alpha_composite(pr, (W // 2 - pr.width // 2, int(H * 0.52)))
        txt = (255, 255, 255) if S['dark'] else S['head']
        hf, hl = fit_block(d, p['headline'], FB, 300, W - 2 * M - 80, 1000, lh=1.12, minsize=90); y = M + 120
        for l in hl: ctext(d, W / 2, y + hf.size / 2, l, hf, S['a1'] if S['dark'] else txt); y += int(hf.size * 1.12)
        sf, sl = fit_block(d, p['sub'], FM, 130, W - 2 * M - 120, 520, lh=1.2, minsize=60); y += 60
        for l in sl: ctext(d, W / 2, y + sf.size / 2, l, sf, txt if S['dark'] else S['ink']); y += int(sf.size * 1.2)
        ctext(d, W / 2, H - M - 10, f'Designed by {NAMES[cid]}  ·  A Cats World', font(FM, 64), txt)
        pngs.append((f'poster-{i:02d}-8x10in-300dpi.png', im.convert('RGB')))
        pg = Image.new('RGBA', (PW, PH), PAPER + (255,)); t = im.resize((1500, 1875), Image.LANCZOS); pg.alpha_composite(t, (100, 160))
        ImageDraw.Draw(pg).text((100, PH - 120), f'Poster {i}: print at 8 x 10 in (PNG in the zip) or on this Letter page.', font=font(FM, 28), fill=(120, 116, 140))
        pages.append(pg)
    return pages, f'{len(pngs)} posters as 8 x 10 in 300 dpi PNGs plus a print-ready PDF', pngs

PANEL_FORMATS = {'twitch_panel': (320, 100), 'screen_16x9': (1920, 1080), 'screen_9x16': (1080, 1920)}

def render_panels(cid, spec):
    S = STYLE[cid]; fmt = spec['panels']['format']; W, H = PANEL_FORMATS[fmt]; pngs = []; cols = [S['a1'], S['a2'], S['a3']]
    sc = 3 if fmt == 'twitch_panel' else 1
    for i, it in enumerate(spec['panels']['items'], 1):
        w, h = W * sc, H * sc; im = background(cid, w, h, seed=i * 5); col = cols[(i - 1) % 3]
        if fmt == 'twitch_panel':
            pad = 18; glow_rrect(im, [pad, pad, w - pad, h - pad], col, width=7, radius=40, blur=12)
            ft = fit_line(ImageDraw.Draw(im), it['label'].upper(), FB, 120, w - 160); glow_text(im, w / 2, h / 2, it['label'].upper(), ft, col, blur=10)
        else:
            m = int(min(w, h) * 0.07); glow_rrect(im, [m, m, w - m, h - m], col, width=10, radius=60, blur=22)
            pr = portrait(cid, int(min(w, h) * 0.30), ring=col, ring_w=10)
            im.alpha_composite(pr, (w // 2 - pr.width // 2, int(h * (0.16 if fmt == 'screen_16x9' else 0.20))))
            d = ImageDraw.Draw(im); ft = fit_line(d, it['label'], FB, int(min(w, h) * 0.13), w - 4 * m)
            glow_text(im, w / 2, h * (0.62 if fmt == 'screen_16x9' else 0.56), it['label'], ft, col, blur=14)
            if it.get('sub'):
                sf, sl = fit_block(d, it['sub'], FM, int(min(w, h) * 0.05), w - 5 * m, h * 0.14)
                yy = h * (0.74 if fmt == 'screen_16x9' else 0.65)
                for l in sl: ctext(ImageDraw.Draw(im), w / 2, yy, l, sf, (255, 255, 255) if S['dark'] else S['head']); yy += sf.size * 1.25
        out = im.convert('RGB')
        safe = ''.join(ch if ch.isalnum() else '-' for ch in it['label'].lower()).strip('-')[:30] or f'item{i}'
        pngs.append((f'{i:02d}-{safe}-{W}x{H}.png', out.resize((W, H), Image.LANCZOS) if sc > 1 else out))
        if sc > 1: pngs.append((f'hires/{i:02d}-{safe}-{W * sc}x{H * sc}.png', out))
    n = len(spec['panels']['items'])
    label = {'twitch_panel': f'{n} Twitch-size panel images (320 x 100 px), each also as a 960 x 300 high-res copy', 'screen_16x9': f'{n} full-screen 1920 x 1080 PNG scenes',
             'screen_9x16': f'{n} vertical 1080 x 1920 PNG scenes'}[fmt]
    return label, pngs

def to_pdf(pages, out, title, cid):
    rgb = [p.convert('RGB') for p in pages]
    rgb[0].save(out, 'PDF', save_all=True, append_images=rgb[1:], resolution=200.0, title=title, author=f'{NAMES[cid]} (A Cats World, AI)', creator='A Cats World product builder')

# ---------------- covers ----------------
def _frame(im, w):
    im = im.convert('RGBA'); h = int(w * im.height / im.width); im = im.resize((w, h), Image.LANCZOS)
    card = Image.new('RGBA', (w + 24, h + 24), (255, 255, 255, 255)); card.alpha_composite(im, (12, 12))
    sh = Image.new('RGBA', (card.width + 80, card.height + 80), (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle([40, 54, 40 + card.width, 54 + card.height], radius=20, fill=(0, 0, 0, 140))
    sh = sh.filter(ImageFilter.GaussianBlur(18)); sh.alpha_composite(card, (40, 40)); return sh

def covers(cid, title, sub, previews, bullets, outdir):
    """cover-1 hero (2000x2000), cover-2 what's inside (2000x2000), thumbnail 800x800"""
    S = STYLE[cid]; N = 2000; txt = (255, 255, 255) if S['dark'] else S['head']; os.makedirs(outdir, exist_ok=True); files = []
    # hero
    im = background(cid, N, N, seed=3); d = ImageDraw.Draw(im)
    d.rounded_rectangle([90, 80, N - 90, 560], radius=60, fill=(S['head'] if S['dark'] else (255, 255, 255)) + (235,))
    glow_rrect(im, [90, 80, N - 90, 560], S['a1'], width=10, radius=60, blur=20 if S['dark'] else 6)
    tf, tl = fit_block(d, title, FB, 170, N - 340, 300, lh=1.08, minsize=80); y = 150 + (300 - len(tl) * tf.size * 1.08) / 2
    for l in tl: ctext(d, N / 2, y + tf.size / 2, l, tf, S['a1'] if S['dark'] else S['head']); y += tf.size * 1.08
    sf = fit_line(d, sub, FM, 84, N - 340); ctext(d, N / 2, 485, sub, sf, txt if S['dark'] else S['ink'])
    pv = previews[:3]
    if pv and all(p.width / p.height > 1.8 for p in pv):     # wide strips (panels): a fanned vertical stack
        for k, p in enumerate(pv):
            f = _frame(p, 1240).rotate((-3, 2, -2)[k], resample=Image.BICUBIC, expand=True)
            im.alpha_composite(f, (int(N / 2 - f.width / 2 + (-60, 60, 0)[k]), int(820 + k * 300 - f.height / 2)))
    elif pv:
        rots = [-7, 0, 7] if len(pv) == 3 else [-5, 5][:len(pv)]
        xs = [N * .27, N * .5, N * .73] if len(pv) == 3 else ([N * .36, N * .64] if len(pv) == 2 else [N * .5])
        order = [0, 2, 1] if len(pv) == 3 else list(range(len(pv)))
        for k in order:
            p = pv[k]; wide = p.width / p.height > 1.2; fw = 760 if wide else 560
            f = _frame(p, fw).rotate(rots[k], resample=Image.BICUBIC, expand=True)
            im.alpha_composite(f, (int(xs[k] - f.width / 2), int(1180 - f.height / 2)))
    pr = portrait(cid, 300, ring=S['a1'], ring_w=12); im.alpha_composite(pr, (120, N - 120 - pr.height))
    d = ImageDraw.Draw(im); by = f'Designed by {NAMES[cid]}'
    d.rounded_rectangle([470, N - 330, N - 110, N - 150], radius=40, fill=(S['head'] if S['dark'] else (255, 255, 255)) + (230,))
    ctext(d, (470 + N - 110) / 2, N - 285, by, fit_line(d, by, FB, 80, N - 680), S['a1'] if S['dark'] else S['head'])
    ctext(d, (470 + N - 110) / 2, N - 198, 'An AI cat of A Cats World  ·  digital download', fit_line(d, 'An AI cat of A Cats World  ·  digital download', FM, 50, N - 680), txt if S['dark'] else S['ink'])
    p1 = os.path.join(outdir, 'cover-1-hero-2000x2000.png'); im.convert('RGB').save(p1, optimize=True); files.append(p1)
    th = im.convert('RGB').resize((800, 800), Image.LANCZOS); p0 = os.path.join(outdir, 'thumbnail-800.png'); th.save(p0, optimize=True)
    # what's inside
    im = background(cid, N, N, seed=9); d = ImageDraw.Draw(im)
    ctext(d, N / 2, 170, "What's inside", font(FB, 150), S['a1'] if S['dark'] else S['head'])
    grid = previews[:6]; n = len(grid); nc = 3 if n in (3, 5, 6) else (2 if n in (2, 4) else 1); nr = max(1, math.ceil(n / nc))
    cw = (N - 220) / nc; chh = 940 / nr
    for k, p in enumerate(grid):
        bw = cw - 70; bh = chh - 70; w0 = int(min(bw, bh * p.width / p.height)) - 24
        f = _frame(p, max(120, w0)); cx = 110 + cw * (k % nc) + cw / 2; cy = 300 + chh * (k // nc) + chh / 2
        im.alpha_composite(f, (int(cx - f.width / 2), int(cy - f.height / 2)))
    d = ImageDraw.Draw(im); y = 1290
    d.rounded_rectangle([110, 1250, N - 110, N - 90], radius=50, fill=(S['head'] if S['dark'] else (255, 255, 255)) + (225,))
    for b in bullets[:5]:
        ft = fit_line(d, b, FM, 62, N - 380); d.ellipse([170, y + 16, 206, y + 52], fill=S['a1']); d.text((240, y), b, font=ft, fill=txt if S['dark'] else S['ink']); y += 120
    p2 = os.path.join(outdir, 'cover-2-inside-2000x2000.png'); im.convert('RGB').save(p2, optimize=True); files.append(p2)
    return files, p0

def zipdir(root, out):
    base = os.path.dirname(root.rstrip('/'))
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for dp, dn, fn in os.walk(root):
            for f in sorted(fn): fp = os.path.join(dp, f); z.write(fp, os.path.relpath(fp, base))
    return out
