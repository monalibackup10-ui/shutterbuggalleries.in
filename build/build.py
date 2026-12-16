"""Builds the Shutterbug Galleries pages from the content/ folder.

The owner edits photos, journal posts, testimonials and contact details at /admin
(admin/admin.js). Each save changes a file in content/, and a GitHub Action
runs this script, which:
  1. prepares every photo: a 2000px and a 1000px JPEG next to the upload
  2. writes the HTML pages in the site root (one page per journal post)

Run it yourself with:  python3 build/build.py
(needs: pip install pillow pyyaml markdown)
"""
import os, json, html as _html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = ROOT
def load(path):
    with open(os.path.join(ROOT, "content", path), encoding="utf-8") as f:
        return json.load(f)
def esc(s):
    return _html.escape(str(s or "").strip(), quote=True)

S = load("settings.json")
SITE = "https://shutterbuggalleries.in"
IG = "https://www.instagram.com/shutterbuggalleries.in/"
YT = "https://www.youtube.com/@singhsankesh"
GG = "https://share.google/ypmaqYlLk88E1BYRO"
EMAIL = S.get("email") or "sankesh@shutterbuggalleries.in"
WA_NUM = "".join(ch for ch in str(S.get("whatsapp_number") or "919096680666") if ch.isdigit())
WA_SHOW = S.get("whatsapp_display") or ("+" + WA_NUM)
WA = f"https://wa.me/{WA_NUM}"
CITY = S.get("city") or "Nagpur"

CATS = [("wedding", "Wedding"), ("bride", "Bride"), ("baarat", "Baarat"), ("haldi", "Haldi"),
        ("sangeet", "Sangeet &amp; Engagement"), ("pre-wedding", "Pre-wedding")]
CAT_LABEL = dict(CATS)

# ---------------------------------------------------------------------------
# Photos
# ---------------------------------------------------------------------------
from PIL import Image, ImageOps

def prepare(rel):
    """Make sure <name>.jpg (max 2000px) and <name>-1000.jpg exist for an
    image, and return (jpg path, width, height). Uploads from the CMS
    usually arrive as large WebP files; they get JPEG copies here."""
    rel = rel.strip().lstrip("/")
    src = os.path.join(ROOT, rel)
    stem, ext = os.path.splitext(rel)
    big, small = stem + ".jpg", stem + "-1000.jpg"
    pbig, psmall = os.path.join(ROOT, big), os.path.join(ROOT, small)
    if not os.path.exists(src):
        return None
    if not (os.path.exists(pbig) and os.path.exists(psmall)):
        im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
        a = im.copy(); a.thumbnail((2000, 2000), Image.LANCZOS)
        a.save(pbig, "JPEG", quality=80, optimize=True, progressive=True)
        b = im.copy(); b.thumbnail((1000, 1000), Image.LANCZOS)
        b.save(psmall, "JPEG", quality=78, optimize=True, progressive=True)
        print("prepared", big)
    with Image.open(pbig) as im:
        w, h = im.size
    return big, w, h

P, BY_CAT = {}, {}
for _cat, _label in CATS:
    BY_CAT[_cat] = []
    for _it in load(f"portfolio/{_cat}.json").get("photos", []) or []:
        if not _it or not _it.get("image"):
            continue
        _r = prepare(_it["image"])
        if not _r:
            print("missing image, skipped:", _it["image"]); continue
        _src, _w, _h = _r
        _key = os.path.splitext(os.path.basename(_src))[0]
        while _key in P: _key += "-2"
        _t = esc(_it.get("title")) or "Untitled"
        P[_key] = dict(src=_src, w=_w, h=_h, fx=f'{int(_it.get("focus") if _it.get("focus") is not None else 50)}%',
                       t=_t, a=esc(_it.get("description")) or _t, c=_label, k=_cat, wide=bool(_it.get("keep_wide")))
        BY_CAT[_cat].append(_key)
if not P:
    raise SystemExit("No photos found in content/portfolio. Add at least one photo.")

# The home page and other pages ask for particular photos by short name.
# If the owner removes one, another photo from the same chapter (or any
# photo) quietly takes its place, so the site never breaks.
ALIAS = {"above": "from-above", "arms": "arms-wide-open", "bridge": "blue-bridge", "bsmile": "bride-with-a-smile", "bw": "tradition-in-black-and-white", "carry": "carrying-the-lehenga", "couple": "better-together-couple", "crew": "better-together-crew", "dancing": "dancing-groom", "embrace": "evening-embrace", "evening": "evening-light", "filming": "everyone-filming", "friend": "groom-and-friend", "garden": "garden-walk", "girls": "bride-and-her-girls", "glowing": "close-and-glowing", "grass": "golden-grass", "groomhaldi": "groom-gets-the-haldi", "handsup": "hands-up-for-haldi", "happily": "happily-ever-after", "hilltop": "hilltop", "hug": "the-big-hug", "jeep": "the-jeep-crew", "king": "king-of-the-road", "leaves": "through-the-leaves", "lehdetail": "lehenga-detail", "lehtree": "lehenga-in-the-tree", "milk": "milk-and-turmeric", "mirror": "bride-in-the-mirror", "mist": "through-the-mist", "namaste": "namaste-under-petals", "nath": "nath-and-kundan", "paint": "painted-together", "petnight": "petals-at-night", "petsmile": "petals-and-a-smile", "pheras": "the-pheras-smile", "red": "red-dress", "rideout": "the-ride-out", "royal": "the-royal-pair", "shades": "guest-in-shades", "shore": "shoreline-walk", "shower": "shower-of-petals", "shy": "shy-in-the-garden", "silence": "silence-speaks", "sparklers": "veil-and-sparklers", "splash": "sunset-splash", "stage": "on-the-stage", "steps": "every-step", "together": "side-by-side", "touch": "a-touch-of-yellow", "twirl": "the-twirl", "vintage": "vintage-car-arrival", "whispers": "whispers-on-the-dancefloor"}
ALIAS_CAT = {"above": "pre-wedding", "arms": "baarat", "bridge": "pre-wedding", "bsmile": "bride", "bw": "bride", "carry": "bride", "couple": "sangeet", "crew": "sangeet", "dancing": "baarat", "embrace": "sangeet", "evening": "pre-wedding", "filming": "haldi", "friend": "baarat", "garden": "pre-wedding", "girls": "bride", "glowing": "sangeet", "grass": "pre-wedding", "groomhaldi": "haldi", "handsup": "haldi", "happily": "wedding", "hilltop": "pre-wedding", "hug": "sangeet", "jeep": "baarat", "king": "baarat", "leaves": "baarat", "lehdetail": "bride", "lehtree": "bride", "milk": "haldi", "mirror": "bride", "mist": "wedding", "namaste": "wedding", "nath": "bride", "paint": "pre-wedding", "petnight": "wedding", "petsmile": "wedding", "pheras": "wedding", "red": "pre-wedding", "rideout": "pre-wedding", "royal": "wedding", "shades": "wedding", "shore": "pre-wedding", "shower": "wedding", "shy": "bride", "silence": "haldi", "sparklers": "wedding", "splash": "pre-wedding", "stage": "wedding", "steps": "pre-wedding", "together": "pre-wedding", "touch": "haldi", "twirl": "sangeet", "vintage": "wedding", "whispers": "sangeet"}
_used = {}
class _Photos(dict):
    def __missing__(self, key):
        stem = ALIAS.get(key)
        if stem is not None and dict.__contains__(self, stem):
            return dict.__getitem__(self, stem)
        cat = ALIAS_CAT.get(key)
        pool = BY_CAT.get(cat) or [k for c, _ in CATS for k in BY_CAT[c]]
        n = _used.get(cat, 0); _used[cat] = n + 1
        return dict.__getitem__(self, pool[n % len(pool)])
P = _Photos(P)

TESTIMONIALS = [t for t in (load("testimonials.json").get("testimonials") or []) if t and t.get("quote")]

def img(key, lazy=True, alt=None, extra="", sizes="(max-width: 900px) 100vw, 60vw", eager=False):
    p = P[key]
    a = p["a"] if alt is None else alt
    load = ' loading="lazy" decoding="async"' if lazy else (' decoding="async"' if eager else ' fetchpriority="high" decoding="async"')
    small = p["src"][:-4] + "-1000.jpg"
    return (f'<img src="{p["src"]}" srcset="{small} {round(p["w"] * min(1, 1000 / max(p["w"], p["h"])))}w, {p["src"]} {p["w"]}w"'
            f' sizes="{sizes}" width="{p["w"]}" height="{p["h"]}" alt="{a}"'
            f' style="--fx:{p["fx"]}"{load}{extra}>')

def frame(key, ar=None, reveal=True, parallax=False, lazy=True, cls=""):
    attrs = ""
    if reveal: attrs += ' data-reveal="image"'
    if parallax: attrs += " data-parallax"
    style = f' style="--ar:{ar}"' if ar else ""
    c = f"frame {cls}".strip()
    return f'<div class="{c}"{attrs}{style}>{img(key, lazy)}</div>'

NAV = [("index.html", "Home"), ("portfolio.html", "Portfolio"), ("services.html", "Services"),
       ("about.html", "About"), ("journal.html", "Journal"), ("contact.html", "Contact")]

def head(title, desc, path, og="petnight", hero="light", preload=None, cls="", ld=""):
    p = P[og]
    pre = f'\n<link rel="preload" as="image" href="{P[preload]["src"][:-4]}-1000.jpg" fetchpriority="high">' if preload else ""
    return f'''<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<!-- PROTOTYPE: remove the next line when the real site launches -->
<meta name="robots" content="noindex">
<link rel="canonical" href="{SITE}/{path}">
<meta name="theme-color" content="#1C1A18">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Shutterbug Galleries">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{SITE}/{path}">
<meta property="og:image" content="{SITE}/{p["src"]}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300..600;1,300..600&family=Jost:wght@300..500&display=swap">
<link rel="stylesheet" href="assets/css/style.css">{pre}{ld}
<script>
/* Turns animations on only if JS runs and the visitor hasn't asked for reduced motion.
   Safety net: if the animation scripts fail to load, content shows after 4s. */
(function(d){{var r=d.documentElement;r.classList.add("js");
if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){{r.classList.add("motion");
setTimeout(function(){{if(!window.__motionReady)r.classList.remove("motion")}},4000)}}}})(document);
</script>
</head>
<body data-hero="{hero}" class="{cls}">
<a class="skip-link" href="#main">Skip to content</a>
<div class="curtain" aria-hidden="true"><div class="mark"><span class="l1">Shutterbug</span><span class="l2">Galleries</span></div><div class="bar"><i></i></div></div>
<div class="cursor" aria-hidden="true"></div>
'''

def header(current):
    links = "\n".join(
        f'      <a href="{h}"{" aria-current=\"page\"" if h == current else ""}>{t}</a>'
        for h, t in NAV[1:5])
    mlinks = "\n".join(
        f'      <li><a href="{h}"{" aria-current=\"page\"" if h == current else ""}><span>0{i+1}</span>{t}</a></li>'
        for i, (h, t) in enumerate(NAV))
    return f'''
<header class="site-header">
  <div class="wrap">
    <a class="logo" href="index.html" aria-label="Shutterbug Galleries, home"><span class="l1">Shutterbug</span><span class="l2">Galleries</span></a>
    <nav class="nav" aria-label="Main">
{links}
      <a class="btn" href="contact.html">Book your date</a>
    </nav>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu"><span class="label">Menu</span><span class="bars" aria-hidden="true"></span></button>
  </div>
</header>

<div class="menu" id="menu">
  <nav aria-label="Mobile">
    <ul>
{mlinks}
    </ul>
  </nav>
  <div class="menu-foot"><a href="{WA}" target="_blank" rel="noopener">WhatsApp</a><a href="mailto:{EMAIL}">Email</a><a href="{IG}" target="_blank" rel="noopener">Instagram</a><a href="{YT}" target="_blank" rel="noopener">YouTube</a></div>
</div>
'''

def footer(scripts=("gsap", "ScrollTrigger", "SplitText", "lenis")):
    s = "\n".join(f'<script src="assets/vendor/{n}.min.js" defer></script>' for n in scripts)
    return f'''
<footer class="site-footer">
  <div class="wrap">
    <div class="footer-top">
      <div>
        <p class="eyebrow">Enquiries</p>
        <h2>Let’s tell <em>your story.</em></h2>
        <a class="btn gold" href="contact.html">Check your date <span class="arrow"></span></a>
      </div>
      <div class="footer-col">
        <h3>Explore</h3>
        <ul>{"".join(f'<li><a href="{h}">{t}</a></li>' for h, t in NAV)}</ul>
      </div>
      <div class="footer-col">
        <h3>Follow</h3>
        <ul>
          <li><a href="{IG}" target="_blank" rel="noopener">Instagram</a></li>
          <li><a href="{YT}" target="_blank" rel="noopener">YouTube</a></li>
          <li><a href="{GG}" target="_blank" rel="noopener">Google reviews</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h3>Contact</h3>
        <ul>
          <li><a href="mailto:{EMAIL}">{EMAIL}</a></li>
          <li><a href="{WA}" target="_blank" rel="noopener">WhatsApp {WA_SHOW}</a></li>
          <li>Based in {CITY}, India</li>
          <li>Available worldwide</li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 Shutterbug Galleries. Photographs by Sankesh Rawal.</span>
      <button class="to-top" type="button">Back to top ↑</button>
    </div>
  </div>
</footer>

{s}
<script src="assets/js/main.js" defer></script>
</body>
</html>
'''

def cta(key="royal",eyebrow="Planning a wedding?", title="Let’s talk about <em>your day.</em>"):
    return f'''
  <section class="cta" aria-label="Book your date">
    <div class="bg">{img(key, alt="")}</div>
    <div class="inner wrap">
      <p class="eyebrow no-line">{eyebrow}</p>
      <h2 data-reveal="lines">{title}</h2>
      <p>Tell me your dates, the venue and what matters most to you. I’ll reply with availability and how we can work together.</p>
      <a class="btn light" href="contact.html">Book your date <span class="arrow"></span></a>
    </div>
  </section>'''

# ---------------------------------------------------------------------------
# Journal posts: one Markdown file each in content/journal/
# ---------------------------------------------------------------------------
import re, datetime, yaml, markdown as _md

def register(path, alt=""):
    """Prepare any image (cover or picture inside a post) and return its key in P."""
    path = str(path or "").strip().lstrip("/")
    if not path:
        return None
    r = prepare(path)
    if not r:
        print("missing image, skipped:", path); return None
    for k, v in dict.items(P):
        if v["src"] == r[0]:
            return k
    key = "img:" + r[0]
    dict.__setitem__(P, key, dict(src=r[0], w=r[1], h=r[2], fx="50%", t=esc(alt), a=esc(alt) or "Photograph",
                                  c="", k="", wide=False))
    return key

def _attrs(tag):
    return {m.group(1): _html.unescape(m.group(2)) for m in re.finditer(r'(\w+)="([^"]*)"', tag)}

def render_body(text):
    out = _md.markdown(text or "", extensions=["extra", "sane_lists"])
    def fig_one(tag):
        a = _attrs(tag)
        key = register(a.get("src"), a.get("alt", ""))
        if not key:
            return ""
        cap = esc(a.get("title") or "")
        return f'<figure>{frame(key, ar="3 / 2")}' + (f'<figcaption>{cap}</figcaption>' if cap else "") + '</figure>'
    # A photo on its own line (or anywhere else) becomes a full-width figure.
    out = re.sub(r'<p>\s*(<img[^>]*>)\s*</p>|(<img[^>]*>)', lambda m: fig_one(m.group(1) or m.group(2)), out)
    return out

MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August",
          "September", "October", "November", "December"]
POSTS = []
_jdir = os.path.join(ROOT, "content", "journal")
for _fn in sorted(os.listdir(_jdir)) if os.path.isdir(_jdir) else []:
    if not _fn.endswith(".md"):
        continue
    with open(os.path.join(_jdir, _fn), encoding="utf-8") as _f:
        _raw = _f.read()
    _m = re.match(r'^---\s*\n(.*?)\n---\s*\n?(.*)$', _raw, re.S)
    _fm, _body = (yaml.safe_load(_m.group(1)) or {}, _m.group(2)) if _m else ({}, _raw)
    if _fm.get("draft"):
        continue
    _slug = re.sub(r'[^a-z0-9-]+', '-', os.path.splitext(_fn)[0].lower()).strip('-')
    _title = str(_fm.get("title") or _slug.replace("-", " ").capitalize())
    _d = _fm.get("date") or datetime.date(2026, 1, 1)
    if isinstance(_d, str):
        try: _d = datetime.date.fromisoformat(_d[:10])
        except ValueError: _d = datetime.date(2026, 1, 1)
    if isinstance(_d, datetime.datetime): _d = _d.date()
    _words = len(re.findall(r"\w+", _body))
    POSTS.append(dict(
        slug=_slug, url=f"journal-{_slug}.html", date=_d,
        date_show=f"{_d.day} {MONTHS[_d.month - 1]} {_d.year}",
        t=esc(_title.replace("*", "")),
        th=re.sub(r'\*(.+?)\*', r'<em>\1</em>', esc(_title)),
        cat=esc(_fm.get("category") or "Journal"),
        read=f"{max(1, round(_words / 200))} min read",
        x=esc(_fm.get("excerpt") or ""),
        author=esc(_fm.get("author") or "Sankesh Rawal"),
        cover_path=_fm.get("cover"), cover_alt=_fm.get("cover_description") or _title.replace("*", ""),
        body=_body))
POSTS.sort(key=lambda p: p["date"], reverse=True)
for _p in POSTS:
    _p["k"] = register(_p["cover_path"], _p["cover_alt"]) or "shy"

def post_card(p):
    return f'''
        <a class="post-card" href="{p["url"]}" data-cursor="Read" data-tilt>
          {frame(p["k"])}
          <div class="meta"><span class="cat">{p["cat"]}</span><span>{p["read"]}</span></div>
          <h3>{p["t"]}</h3>
          <p>{p["x"]}</p>
        </a>'''

def write(name, html):
    for a, b in (("assets/css/", ""), ("assets/js/", ""), ("assets/vendor/", ""), ("assets/img/", "")):
        html = html.replace(a, b)
    for a, b in (("+91 90966 80666", WA_SHOW), ("919096680666", WA_NUM),
                 ("sankesh@shutterbuggalleries.in", EMAIL), ("Nagpur", CITY)):
        html = html.replace(a, b)
    with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
        f.write(html)
    print("wrote", name)

import json as _json
LD = "\n<script type=\"application/ld+json\">\n" + _json.dumps({
  "@context": "https://schema.org", "@type": "ProfessionalService",
  "name": "Shutterbug Galleries", "description": "Wedding, haldi, sangeet, baarat, bridal and pre-wedding photography and films by Sankesh Rawal.",
  "url": SITE + "/", "image": SITE + "/" + P["petnight"]["src"],
  "email": EMAIL, "telephone": "+" + WA_NUM, "founder": {"@type": "Person", "name": "Sankesh Rawal"},
  "address": {"@type": "PostalAddress", "addressLocality": CITY, "addressRegion": "Maharashtra", "addressCountry": "IN"},
  "areaServed": "Worldwide", "sameAs": [u for u in (IG, YT) if u]
}, indent=2) + "\n</script>"

# =====================================================================
# HOME
# =====================================================================
hcards = "".join(f'''
        <figure class="hcard">
          <div class="frame">{img(k)}</div>
          <figcaption class="caption"><span class="t">{P[k]["t"]}</span><span>{P[k]["c"]}</span></figcaption>
        </figure>''' for k in ["hug", "twirl", "crew", "carry", "filming", "friend", "embrace", "touch"])

# 3D hero: photo cards floating at different depths.
# x/y = offset from centre (vw/vh), z = depth in px, w = width (vw). m* = phone layout; mw=0 hides on phones.
H3D = [("namaste",   0,  -2, -560, 30,    0, -19, -320, 64),
       ("glowing", -35, -20, -140, 12,  -31, -36,  -60, 30),
       ("sparklers",33, -25, -330, 17,   31, -40, -220, 42),
       ("handsup", -37,  25,   40, 14,  -28,  31,   40, 38),
       ("mirror",   36,  21,    0, 11,   31,  29,    0, 28),
       ("royal",   -15, -37, -920, 13,    0,   0,    0,  0),
       ("dancing",  16,  35, -720, 12,    0,   0,    0,  0),
       ("bsmile",  -47,  -2, -780, 12,    0,   0,    0,  0),
       ("petsmile", 47,  -5, -990, 13,    0,   0,    0,  0),
       ("lehdetail", 9, -34,  180,  7,    0,   0,    0,  0),
       ("shower",  -47,  35,  140, 10,    0,   0,    0,  0),
       ("groomhaldi",46, 37, -320, 12,    0,   0,    0,  0)]
h3d_cards = "".join(
    f'\n        <div class="h3d-card{" no-m" if mw == 0 else ""}" style="--x:{x};--y:{y};--z:{z};--w:{w};--mx:{mx};--my:{my};--mz:{mz};--mw:{mw or 1}">'
    f'<div class="h3d-in{" main" if i == 0 else ""}">{img(k, lazy=False, eager=i > 0, alt="", sizes="(max-width: 900px) 60vw, 30vw")}</div></div>'
    for i, (k, x, y, z, w, mx, my, mz, mw) in enumerate(H3D))

# Chapters ring: two photos per category, arranged on a rotating 3D cylinder
RING = [("wedding", "pheras"), ("bride", "shy"), ("baarat", "arms"), ("haldi", "milk"), ("sangeet", "whispers"), ("pre-wedding", "red"),
        ("wedding", "vintage"), ("bride", "girls"), ("baarat", "jeep"), ("haldi", "groomhaldi"), ("sangeet", "twirl"), ("pre-wedding", "grass")]
ring_cards = "".join(
    f'\n          <a class="ring-card" href="portfolio.html#{c}" style="--i:{i}" data-cursor="View"'
    f'{" tabindex=\"-1\" aria-hidden=\"true\"" if i >= 6 else ""}><div class="frame">{img(k, alt="", sizes="(max-width: 900px) 40vw, 18vw")}</div>'
    f'<span class="ring-label">{CAT_LABEL[c]}</span></a>'
    for i, (c, k) in enumerate(RING))

marq = "<span>Weddings <b>✦</b> Haldi <b>✦</b> Sangeet <b>✦</b> Baarat <b>✦</b> Bridal portraits <b>✦</b> Pre-weddings <b>✦</b> Films &amp; reels <b>✦</b> </span>"

quotes_html = "".join(f'''
      <div class="tm{' is-on' if i == 0 else ''}">
        <blockquote>{esc(t["quote"])}</blockquote>
        <cite>{esc(t.get("names"))}{(' · ' + esc(t["place"])) if t.get("place") else ''}</cite>
      </div>''' for i, t in enumerate(TESTIMONIALS))
quote_section = (f'''  <section class="section paper quote" aria-label="Kind words">
    <div class="wrap narrow" data-reveal="fade">
      <span class="mark" aria-hidden="true">“</span>{quotes_html}
    </div>
  </section>
''' if TESTIMONIALS else "")

home = head("Shutterbug Galleries | Wedding Photographer in Nagpur, available worldwide",
            "Luxury wedding, haldi, sangeet, baarat and pre-wedding photography and films by Sankesh Rawal. Based in Nagpur, photographing weddings across India and worldwide. Check your date.",
            "", og="petnight", hero="dark", preload="namaste", cls="page-home", ld=LD) + header("index.html") + f'''
<main id="main">

  <section class="hero hero3d" aria-label="Introduction">
    <div class="h3d-scene" aria-hidden="true">
      <div class="h3d-stage">{h3d_cards}
      </div>
    </div>
    <div class="hero-content">
      <div class="wrap">
        <p class="eyebrow no-line" data-reveal="fade" data-intro>Wedding photography &amp; films · Nagpur &amp; worldwide</p>
        <h1 data-reveal="lines" data-intro>Your wedding, <em>as it felt.</em></h1>
        <div class="hero-side" data-reveal="fade" data-intro>
          <p>Photographs and films that keep the small moments: the glance before the vows, the family laughing, the petals in the air.</p>
          <a class="btn light" href="contact.html">Book your date <span class="arrow"></span></a>
        </div>
      </div>
    </div>
    <div class="scroll-cue" aria-hidden="true">Scroll <i></i></div>
  </section>

  <section class="section intro">
    <div class="wrap grid-12">
      <div class="label-col"><p class="eyebrow">The approach</p></div>
      <div class="text-col">
        <p class="statement" data-reveal="words">I photograph weddings the way they are lived: <em>warm, loud, emotional</em> and fleeting. Not a performance for the camera, but your day exactly as it happened.</p>
        <div class="signature" data-reveal="fade"><span class="sig">Sankesh Rawal</span><a class="link-line" href="about.html">About the studio</a></div>
      </div>
    </div>
  </section>

  <section class="ring-sec dark" aria-labelledby="ring-h">
    <div class="ring-pin">
      <div class="wrap ring-head">
        <p class="eyebrow">Every chapter</p>
        <h2 id="ring-h">From haldi to <em>happily ever after.</em></h2>
      </div>
      <div class="ring-scene">
        <div class="ring">{ring_cards}
        </div>
      </div>
      <p class="ring-hint" aria-hidden="true"><span class="hint-fine">Move your cursor or drag to roll</span><span class="hint-touch">Swipe to roll</span> · select a chapter to see it</p>
    </div>
  </section>

  <section class="section" aria-labelledby="sel-h">
    <div class="wrap">
      <div class="feature-head">
        <div><p class="eyebrow">Selected work</p><h2 id="sel-h" data-reveal="lines">Moments, <em>kept.</em></h2></div>
        <a class="link-line" href="portfolio.html">View the portfolio</a>
      </div>
      <div class="grid-12 feature-grid">
        <a class="f f1" href="portfolio.html#{P["petnight"]["k"]}" data-cursor="View" data-tilt>{frame("petnight", parallax=True)}<div class="caption"><span class="t">{P["petnight"]["t"]}</span><span>01 — {P["petnight"]["c"]}</span></div></a>
        <a class="f f2" href="portfolio.html#{P["happily"]["k"]}" data-cursor="View" data-tilt>{frame("happily")}<div class="caption"><span class="t">{P["happily"]["t"]}</span><span>02 — {P["happily"]["c"]}</span></div></a>
        <a class="f f3" href="portfolio.html#{P["mist"]["k"]}" data-cursor="View" data-tilt>{frame("mist", parallax=True)}<div class="caption"><span class="t">{P["mist"]["t"]}</span><span>03 — {P["mist"]["c"]}</span></div></a>
        <a class="f f4" href="portfolio.html#{P["couple"]["k"]}" data-cursor="View" data-tilt>{frame("couple")}<div class="caption"><span class="t">{P["couple"]["t"]}</span><span>04 — {P["couple"]["c"]}</span></div></a>
      </div>
    </div>
  </section>

  <section class="hscroll dark" aria-labelledby="frames-h">
    <div class="hscroll-inner">
      <div class="hscroll-track">
        <div class="hscroll-intro">
          <p class="eyebrow">In frames</p>
          <h2 id="frames-h">The day, <em>frame by frame.</em></h2>
          <p class="muted">From the haldi in the morning to the last dance under the lights.</p>
          <a class="link-line" href="portfolio.html">Explore the gallery</a>
        </div>{hcards}
      </div>
    </div>
    <div class="hscroll-progress" aria-hidden="true"><i></i></div>
  </section>

  <div class="marquee" aria-hidden="true"><div class="marquee-track">{marq}{marq}</div></div>

  <section class="section" aria-labelledby="svc-h">
    <div class="wrap">
      <div class="feature-head">
        <div><p class="eyebrow">Services</p><h2 id="svc-h" data-reveal="lines">What I <em>photograph</em></h2></div>
        <a class="link-line" href="services.html">All services</a>
      </div>
      <div class="svc-cards">
        <a class="svc-card" href="services.html#wedding" data-cursor="Discover" data-tilt>{frame("stage")}<span class="num">I.</span><h3>Wedding days</h3><p>Haldi, sangeet, baarat and the wedding itself: full coverage with candid moments as well as family portraits.</p><span class="link-line">Discover</span></a>
        <a class="svc-card" href="services.html#pre-wedding" data-cursor="Discover" data-tilt>{frame("evening")}<span class="num">II.</span><h3>Pre-wedding shoots</h3><p>Relaxed sessions in places that mean something to you, planned around good light.</p><span class="link-line">Discover</span></a>
        <a class="svc-card" href="services.html#films" data-cursor="Discover" data-tilt>{frame("shower")}<span class="num">III.</span><h3>Films &amp; reels</h3><p>Highlight films and short reels you can share with everyone who couldn’t be there.</p><span class="link-line">Discover</span></a>
      </div>
    </div>
  </section>

{quote_section}
  <section class="section" aria-labelledby="j-h">
    <div class="wrap">
      <div class="feature-head">
        <div><p class="eyebrow">Journal</p><h2 id="j-h" data-reveal="lines">Stories <em>&amp; notes</em></h2></div>
        <a class="link-line" href="journal.html">Read the journal</a>
      </div>
      <div class="posts" data-reveal="stagger">{"".join(post_card(p) for p in POSTS[:3])}
      </div>
    </div>
  </section>
{cta()}
</main>
''' + footer()
write("index.html", home)

# =====================================================================
# PORTFOLIO
# =====================================================================
# Each chapter is laid out in complete rows, so the grid looks tidy both in
# "All" and when one filter is chosen. Tall photos go into the narrow slots.
ROWS = [["wide", ""], ["", "", ""], ["half", "half"], ["", "wide"], ["", "", ""]]
def layout(keys):
    tall = [k for k in keys if P[k]["h"] > P[k]["w"]]
    land = [k for k in keys if k not in tall]
    out, r = [], 0
    while tall or land:
        n = len(tall) + len(land)
        row = ROWS[r % len(ROWS)]; r += 1
        if len(row) > n or (len(row) == 3 and n - 3 == 1):
            row = {1: ["full"], 2: ["half", "half"], 3: ["", "", ""], 4: ["half", "half"]}.get(n, row)
        for size in row:
            narrow = size == ""
            pool = (tall or land) if narrow else (land or tall)
            if narrow and pool is land:
                pick = next((k for k in land if not P[k]["wide"]), land[0])
            else:
                pick = pool[0]
            pool.remove(pick)
            if not narrow and P[pick]["h"] > P[pick]["w"]:
                size = ""          # never crop a tall photo into a wide frame
            out.append((pick, size))
    return out

order = []
for c, _ in CATS:
    order += layout(BY_CAT[c])
counts = {}
for k, _ in order: counts[P[k]["k"]] = counts.get(P[k]["k"], 0) + 1
def fbtn(key, label, n, on=False):
    return f'<button type="button" data-filter="{key}" aria-pressed="{"true" if on else "false"}">{label}<sup>{n:02d}</sup></button>'
_cats = [c for c, _ in CATS if counts.get(c)]
filters_html = ("" if len(_cats) < 2 else
    '<div class="filters" role="group" aria-label="Filter photographs">'
    + fbtn("all", "All", len(order), True) + "".join(fbtn(c, CAT_LABEL[c], counts[c]) for c in _cats) + '</div>')
gitems = "".join(f'''
        <figure class="g-item {size}" data-cat="{P[k]["k"]}">
          <button type="button" data-title="{P[k]["t"]}" data-label="{P[k]["c"]}" data-cursor="View" data-tilt aria-label="Open photograph: {P[k]["t"]}">{frame(k)}</button>
          <figcaption class="caption"><span class="t">{P[k]["t"]}</span><span>{P[k]["c"]}</span></figcaption>
        </figure>''' for k, size in order)

portfolio = head("Portfolio | Shutterbug Galleries wedding photography",
                 "Wedding, bridal, baarat, haldi, sangeet, engagement and pre-wedding photography by Sankesh Rawal. Browse selected frames and films.",
                 "portfolio", og="namaste", cls="page-portfolio") + header("portfolio.html") + f'''
<main id="main">
  <section class="page-hero">
    <div class="wrap">
      <div class="row">
        <div>
          <p class="eyebrow" data-reveal="fade" data-intro>Portfolio</p>
          <h1 data-reveal="lines" data-intro>Moments, <em>kept.</em></h1>
        </div>
        <p class="lead" data-reveal="fade" data-intro>Every chapter of the celebration, from the haldi to the baarat, the vows and the pre-wedding story. Choose a chapter, then select a photograph to see it full screen.</p>
      </div>
    </div>
  </section>

  <section class="section" style="padding-top:0" aria-label="Gallery">
    <div class="wrap">
      {filters_html}
      <div class="gallery">{gitems}
      </div>
    </div>
  </section>

  <section class="section tight" style="padding-top:0" aria-label="Films">
    <div class="wrap">
      <a class="film" href="{YT}" target="_blank" rel="noopener" data-cursor="Play">
        {frame("dancing", parallax=True, cls="unfold")}
        <div class="film-text">
          <div><p class="eyebrow">Films &amp; reels</p><h2>Watch the <em>films</em></h2></div>
          <span class="play" aria-hidden="true"></span>
        </div>
        <span class="visually-hidden">(opens YouTube in a new tab)</span>
      </a>
    </div>
  </section>
{cta("vintage")}
</main>

<dialog class="lightbox" aria-label="Photograph viewer">
  <div class="lb-top"><span class="lb-count">01 / {len(order):02d}</span><button class="lb-btn lb-close" type="button">Close ✕</button></div>
  <div class="lb-stage">
    <button class="lb-btn lb-prev" type="button" aria-label="Previous photograph">←</button>
    <img src="" alt="">
    <button class="lb-btn lb-next" type="button" aria-label="Next photograph">→</button>
  </div>
  <div class="lb-bottom">
    <div><div class="t"></div><div class="c"></div></div>
    <a class="btn light lb-cta" href="{WA}" target="_blank" rel="noopener" data-whatsapp="{WA_NUM}">Book a shoot like this <span class="arrow"></span></a>
  </div>
</dialog>
''' + footer(("gsap", "ScrollTrigger", "SplitText", "Flip", "lenis"))
write("portfolio.html", portfolio)

# =====================================================================
# SERVICES
# =====================================================================
def svc(id_, key, num, title, text, items, flip=False, extra=""):
    lis = "".join(f"<li>{i}</li>" for i in items)
    return f'''
      <div class="grid-12 svc-block{" flip" if flip else ""}" id="{id_}">
        <div class="media">{frame(key, parallax=True)}</div>
        <div class="body">
          <span class="num">{num}</span>
          <h2 data-reveal="lines">{title}</h2>
          <p class="lead">{text}</p>
          <ul class="list">{lis}</ul>
          <div class="price"><span class="k">Investment</span><span class="v">Packages on request</span></div>
          <a class="btn" href="contact.html">Check my date <span class="arrow"></span></a>{extra}
        </div>
      </div>'''

faq = [
  ("How far in advance should we book?", "As early as you can. Dates in the wedding season are often reserved months ahead, so send your date first and I’ll confirm availability."),
  ("Do you travel for weddings?", 'Yes. I’m based in Nagpur and photograph weddings across India and around the world. Tell me your venue when you enquire and I’ll include travel in your proposal.'),
  ("How many photographs will we receive, and when?", '<span class="ph">[Add your typical delivery: number of edited photographs, film length and how long it takes.]</span>'),
  ("Can we see a complete wedding gallery?", "Of course. Ask when you enquire and I’ll share full galleries from weddings similar to yours."),
]
faq_html = "".join(f'''
        <details><summary>{q}<span class="pm" aria-hidden="true"></span></summary><div class="answer"><p>{a}</p></div></details>''' for q, a in faq)

steps = [("Enquire", "Send your date, venue and a little about the two of you."),
         ("Conversation", "A call to talk through your plans, rituals and what matters most."),
         ("Reserve", "Your date is held for you once the booking is agreed."),
         ("The day", "I’m there for the moments, the people and the light."),
         ("Delivery", "Your photographs and films, edited with care and delivered online.")]
steps_html = "".join(f'<div class="step"><span class="n">0{i+1}</span><h3>{t}</h3><p>{d}</p></div>' for i, (t, d) in enumerate(steps))

services = head("Services | Wedding, pre-wedding photography & films | Shutterbug Galleries",
                "Wedding day coverage, pre-wedding shoots and wedding films by Sankesh Rawal. See what’s included and how booking works.",
                "services", og="stage", cls="page-services") + header("services.html") + f'''
<main id="main">
  <section class="page-hero">
    <div class="wrap">
      <div class="row">
        <div>
          <p class="eyebrow" data-reveal="fade" data-intro>Services</p>
          <h1 data-reveal="lines" data-intro>Coverage, <em>considered.</em></h1>
        </div>
        <p class="lead" data-reveal="fade" data-intro>Three ways to work together, each one planned around your day, your people and the light.</p>
      </div>
    </div>
  </section>

  <div class="wrap wide-image">{frame("petnight", parallax=True, lazy=False, cls="unfold")}</div>

  <section class="section" aria-label="Services">
    <div class="wrap">
{svc("wedding", "mirror", "I.", "Wedding <em>days</em>",
     "Every chapter of the celebration: haldi, sangeet and engagement, the baarat and the wedding itself, with candid moments as well as family portraits.",
     ["Haldi, sangeet, baarat and wedding-day coverage", "Candid storytelling alongside family portraits", "A planning call to understand your rituals and timeline", "A private online gallery to share with family"])}
{svc("pre-wedding", "grass", "II.", "Pre-wedding <em>shoots</em>",
     "Relaxed sessions in places that mean something to you, planned around good light.",
     ["Help choosing a location that feels like you", "Timed for the softest light of the day", "Guidance on outfits and colours", "Edited photographs ready to share"], flip=True)}
{svc("films", "mist", "III.", "Films <em>&amp; reels</em>",
     "Highlight films and short reels you can share with everyone who couldn’t be there.",
     ["A cinematic highlight film of your day", "Short reels made for Instagram", "Sound and speeches woven into the story", "Delivered online, ready to share"],
     extra=f' <a class="link-line" style="margin-left:1.5rem" href="{YT}" target="_blank" rel="noopener">Watch samples</a>')}
    </div>
  </section>

  <section class="section dark" aria-labelledby="how-h">
    <div class="wrap">
      <div class="feature-head">
        <div><p class="eyebrow">How it works</p><h2 id="how-h" data-reveal="lines">From first message <em>to final gallery.</em></h2></div>
      </div>
      <div class="steps" data-reveal="stagger">{steps_html}</div>
    </div>
  </section>

  <section class="section" aria-labelledby="faq-h">
    <div class="wrap narrow">
      <p class="eyebrow">Questions</p>
      <h2 id="faq-h" data-reveal="lines" style="margin-bottom:3rem">Good to <em>know</em></h2>
      <div class="faq">{faq_html}
      </div>
    </div>
  </section>
{cta("whispers")}
</main>
''' + footer()
write("services.html", services)

# =====================================================================
# ABOUT
# =====================================================================
principles = [("Presence, not posing", "Most of your day should simply happen. I guide gently when it helps, and step back when it matters."),
              ("Light first", "Good light changes everything. I plan portraits and pre-wedding sessions around it."),
              ("The whole family", "A wedding belongs to everyone. Parents, grandparents, cousins and friends are part of the story.")]
pr_html = "".join(f'<div class="principle"><span class="n">0{i+1}</span><h3>{t}</h3><p>{d}</p></div>' for i, (t, d) in enumerate(principles))

about = head("About Sankesh Rawal | Shutterbug Galleries",
             "Shutterbug Galleries is the work of Nagpur-based wedding photographer and filmmaker Sankesh Rawal, available worldwide. Warm, candid, cinematic.",
             "about", og="girls", cls="page-about") + header("about.html") + f'''
<main id="main">
  <section class="page-hero">
    <div class="wrap">
      <div class="row">
        <div>
          <p class="eyebrow" data-reveal="fade" data-intro>About</p>
          <h1 data-reveal="lines" data-intro>Hello, I’m <em>Sankesh.</em></h1>
        </div>
        <p class="lead" data-reveal="fade" data-intro>Wedding photographer and filmmaker, and the person behind Shutterbug Galleries.</p>
      </div>
    </div>
  </section>

  <section class="section" style="padding-top:0">
    <div class="wrap grid-12 about-intro">
      <div class="media">
        {frame("lehtree", lazy=False)}
        <p class="caption"><span class="ph">Replace with a portrait of Sankesh</span></p>
      </div>
      <div class="body">
        <p class="eyebrow">The studio</p>
        <p class="statement" style="font-size:clamp(1.7rem,3vw,2.6rem);margin-bottom:2rem" data-reveal="lines">I photograph weddings the way they are lived: warm, loud, emotional and fleeting.</p>
        <p class="muted">My job is to notice: the grandmother wiping away a tear, the friends who can’t stop dancing, the quiet second before the vows. And then to keep it for you, exactly as it felt.</p>
        <p class="muted">Based in Nagpur, I photograph weddings across India and around the world, wherever your celebration takes us.</p>
        <div class="signature"><span class="sig">Sankesh Rawal</span></div>
      </div>
    </div>
  </section>

  <section class="section paper" aria-labelledby="pr-h">
    <div class="wrap">
      <p class="eyebrow">Philosophy</p>
      <h2 id="pr-h" data-reveal="lines" style="margin-bottom:clamp(3rem,6vw,5rem)">What I <em>believe in</em></h2>
      <div class="principles" data-reveal="stagger">{pr_html}</div>
    </div>
  </section>

  <section class="section tight wide-image" aria-hidden="true"><div class="wrap">{frame("shower", parallax=True, cls="unfold")}</div></section>

  <section class="section" style="padding-top:0" aria-labelledby="find-h">
    <div class="wrap">
      <p class="eyebrow">Elsewhere</p>
      <h2 id="find-h" data-reveal="lines" style="margin-bottom:3rem">Where to find <em>new work</em></h2>
      <div class="socials">
        <a href="{IG}" target="_blank" rel="noopener">Instagram <small>New work</small></a>
        <a href="{YT}" target="_blank" rel="noopener">YouTube <small>Films</small></a>
        <a href="{GG}" target="_blank" rel="noopener">Google <small>Reviews</small></a>
      </div>
    </div>
  </section>
{cta("red")}
</main>
''' + footer()
write("about.html", about)

# =====================================================================
# JOURNAL
# =====================================================================
journal_posts = ""
if POSTS:
    f0 = POSTS[0]
    journal_posts = f'''
      <a class="post-featured" href="{f0["url"]}" data-cursor="Read" data-tilt>
        {frame(f0["k"], parallax=True)}
        <div>
          <div class="post-card"><div class="meta"><span class="cat">{f0["cat"]}</span><span>{f0["read"]}</span></div></div>
          <h2 data-reveal="lines">{f0["th"]}</h2>
          <p class="lead">{f0["x"]}</p>
          <span class="link-line">Read the article</span>
        </div>
      </a>
      <div class="posts" data-reveal="stagger">{"".join(post_card(p) for p in POSTS[1:])}
      </div>'''
else:
    journal_posts = '<p class="lead">New stories are on their way.</p>'

journal = head("Journal | Wedding stories & planning guides | Shutterbug Galleries",
               "Wedding stories, planning guides and notes from behind the camera by photographer Sankesh Rawal.",
               "journal.html", og=(POSTS[0]["k"] if POSTS else "shy"), cls="page-journal") + header("journal.html") + f'''
<main id="main">
  <section class="page-hero">
    <div class="wrap">
      <div class="row">
        <div>
          <p class="eyebrow" data-reveal="fade" data-intro>Journal</p>
          <h1 data-reveal="lines" data-intro>Stories <em>&amp; notes.</em></h1>
        </div>
        <p class="lead" data-reveal="fade" data-intro>Wedding stories, planning guides and notes from behind the camera.</p>
      </div>
    </div>
  </section>

  <section class="section" style="padding-top:0">
    <div class="wrap">{journal_posts}
    </div>
  </section>
</main>
''' + footer()
write("journal.html", journal)

# =====================================================================
# JOURNAL POSTS (one page each)
# =====================================================================
for _p in POSTS:
    others = [q for q in POSTS if q is not _p][:3]
    more = (f'''
  <section class="section" aria-labelledby="more-h">
    <div class="wrap">
      <div class="feature-head"><div><p class="eyebrow">Keep reading</p><h2 id="more-h">More from <em>the journal</em></h2></div><a class="link-line" href="journal.html">All stories</a></div>
      <div class="posts" data-reveal="stagger">{"".join(post_card(q) for q in others)}
      </div>
    </div>
  </section>''' if others else "")
    page = head(f'{_p["t"]} | Shutterbug Galleries Journal', _p["x"] or _p["t"],
                _p["url"], og=_p["k"], cls="page-post") + header("journal.html") + f'''
<main id="main">
  <article>
    <header class="article-hero">
      <div class="wrap">
        <p class="eyebrow no-line" data-reveal="fade" data-intro>{_p["cat"]}</p>
        <h1 data-reveal="lines" data-intro>{_p["th"]}</h1>
        <div class="article-meta" data-reveal="fade" data-intro><span>By {_p["author"]}</span><span>{_p["date_show"]}</span><span>{_p["read"]}</span></div>
      </div>
    </header>

    <div class="wrap article-cover">{frame(_p["k"], parallax=True, lazy=False, cls="unfold")}</div>

    <div class="wrap">
      <div class="prose">
{render_body(_p["body"])}
      </div>
    </div>
  </article>
{more}
</main>
''' + footer()
    write(_p["url"], page)

# Remove pages of posts that were deleted or renamed in the editor.
_keep = {q["url"] for q in POSTS} | {"journal.html", "journal-post.html"}
for _fn in os.listdir(OUT):
    if _fn.startswith("journal-") and _fn.endswith(".html") and _fn not in _keep:
        os.remove(os.path.join(OUT, _fn)); print("removed old post page", _fn)

# The old sample address keeps working: it now opens the newest post.
if POSTS:
    write("journal-post.html", f'''<!DOCTYPE html>
<html lang="en-IN"><head><meta charset="utf-8"><title>Journal | Shutterbug Galleries</title>
<meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url={POSTS[0]["url"]}">
<link rel="canonical" href="{SITE}/{POSTS[0]["url"]}"></head>
<body><p><a href="{POSTS[0]["url"]}">Read the journal</a></p></body></html>
''')

# =====================================================================
# CONTACT
# =====================================================================
chips = "".join(f'<label class="chip"><input type="checkbox" name="services" value="{v}"><span>{v}</span></label>'
                for v in ["Wedding", "Haldi", "Sangeet / Engagement", "Baarat", "Pre-wedding", "Bridal portraits", "Films & reels"])
contact = head("Book your date | Contact Shutterbug Galleries",
               "Check availability for your wedding or pre-wedding shoot with Nagpur-based photographer Sankesh Rawal. WhatsApp +91 90966 80666 or email sankesh@shutterbuggalleries.in.",
               "contact", og="petsmile", cls="page-contact") + header("contact.html") + f'''
<main id="main">
  <section class="page-hero" style="padding-bottom:var(--section)">
    <div class="wrap contact-grid">
      <aside class="contact-aside">
        <p class="eyebrow" data-reveal="fade" data-intro>Book your date</p>
        <h1 data-reveal="lines" data-intro style="font-size:clamp(3rem,6.5vw,6rem)">Let’s talk about <em>your day.</em></h1>
        <p class="lead" data-reveal="fade" data-intro style="margin-top:2rem">Tell me your dates, the venue and what matters most to you. I’ll reply with availability and how we can work together.</p>
        <div class="contact-direct">
          <a href="{WA}" target="_blank" rel="noopener"><span class="k">WhatsApp</span><span class="v">{WA_SHOW}</span></a>
          <a href="mailto:{EMAIL}"><span class="k">Email</span><span class="v">{EMAIL}</span></a>
          <a href="{IG}" target="_blank" rel="noopener"><span class="k">Instagram</span><span class="v">@shutterbuggalleries.in</span></a>
          <div><span class="k">Based in</span><span class="v">Nagpur, India · Available worldwide</span></div>
        </div>
        <p class="eyebrow">What happens next</p>
        <ol class="next-steps">
          <li>I reply with my availability for your date.</li>
          <li>We arrange a call to talk through your plans.</li>
          <li>You receive a tailored proposal for your day.</li>
        </ol>
      </aside>

      <form class="form" id="enquiry" action="#" method="post" data-reveal="fade" data-whatsapp="{WA_NUM}" data-email="{EMAIL}">
        <p class="form-note">Fields marked * are required. Sending opens WhatsApp with your details already filled in. Prefer email? Use the email button.</p>
        <div class="field"><label for="f-name">Your name *</label><input id="f-name" name="name" autocomplete="name" required></div>
        <div class="field"><label for="f-partner">Partner’s name</label><input id="f-partner" name="partner"></div>
        <div class="field"><label for="f-email">Email *</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
        <div class="field"><label for="f-phone">Phone / WhatsApp *</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" required></div>
        <div class="field"><label for="f-date">Wedding date *</label><input id="f-date" name="date" type="date" required></div>
        <div class="field"><label for="f-venue">Venue &amp; city</label><input id="f-venue" name="venue"></div>
        <fieldset class="field full"><legend>I’m interested in</legend><div class="chips">{chips}</div></fieldset>
        <div class="field full"><label for="f-msg">Tell me about your day</label><textarea id="f-msg" name="message" rows="5"></textarea></div>
        <div class="field full"><label for="f-src">How did you hear about us?</label>
          <select id="f-src" name="source"><option value="">Choose one</option><option>Instagram</option><option>YouTube</option><option>Google</option><option>A friend or family member</option><option>A venue or planner</option><option>Other</option></select></div>
        <div class="field full form-actions"><button class="btn solid" type="submit">Send on WhatsApp <span class="arrow"></span></button><button class="btn" type="button" data-send="email">Send by email</button></div>
        <div class="form-status" role="status"><strong>Thank you.</strong> Your enquiry is ready to send: just press send in WhatsApp or your email app. If nothing opened, message <a href="{WA}" target="_blank" rel="noopener" style="text-decoration:underline">{WA_SHOW}</a> on WhatsApp or write to <a href="mailto:{EMAIL}" style="text-decoration:underline">{EMAIL}</a>.</div>
      </form>
    </div>
  </section>

  <div class="wrap wide-image" style="padding-bottom:var(--section)">{frame("petsmile", parallax=True, cls="unfold")}</div>
</main>
''' + footer()
write("contact.html", contact)

print("Done:", sum(len(v) for v in BY_CAT.values()), "portfolio photos,", len(POSTS), "journal posts.")
