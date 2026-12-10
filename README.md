# Shutterbug Gallery: redesign prototype

This folder is a **clickable design prototype** of the new website. It is separate from
the live site: the `index.html` in the main folder (your current website) has not been changed.

It is built with plain **HTML, CSS and JavaScript** (no framework, nothing to install),
so you can open it, read it and learn from it. Once you approve the design, we'll move it
into Astro with a CMS for the Journal (see "Next steps").

## How to preview it on your computer

1. Download this branch from GitHub (green **Code** button → **Download ZIP**), or use GitHub Desktop.
2. Open the `redesign` folder.
3. Double-click `index.html` to open it in Chrome, Safari or Edge.

For the most accurate preview (smooth scroll and page transitions behave best this way),
install the free **Live Server** extension in VS Code, right-click `redesign/index.html`
and choose **Open with Live Server**.

## What's in the folder

| File | What it is |
|---|---|
| `index.html` | Home page |
| `portfolio.html` | Portfolio, with filters and a full-screen photo viewer |
| `services.html` | Services, process steps and FAQ |
| `about.html` | About Sankesh |
| `journal.html` | Journal / blog list |
| `journal-post.html` | Template for a single blog article |
| `contact.html` | Book your date: enquiry form |
| `assets/css/style.css` | **All the design.** Colours and fonts are at the very top (`:root`). |
| `assets/js/main.js` | All interactions and animations, with comments for each part. |
| `assets/img/` | Photos and the small tab icon (`favicon.svg`). |
| `assets/vendor/` | Animation libraries: GSAP 3.15 (free "Standard" licence) and Lenis 1.3 (MIT). |

## The design system (in plain words)

- **Colours:** ivory `#F6F1E8` background, warm paper `#EEE6D8`, charcoal `#1C1A18`,
  muted gold `#A88A5C`. Gold text uses a darker shade (`#86683A`) so it stays easy to read.
- **Fonts:** *Cormorant Garamond* (elegant serif for headings) and *Jost* (clean sans-serif for
  small labels and body text), both free from Google Fonts.
- **Layout:** generous white space, crisp square corners, thin gold hairlines, small spaced-out
  capital labels above headings: the "editorial magazine" look.

## The animations

| Effect | Where | Made with |
|---|---|---|
| Brand preloader (first visit), then a charcoal curtain between pages | All pages | GSAP |
| Smooth "buttery" scrolling | All pages | Lenis |
| Headings rise line by line | All headings | GSAP SplitText |
| Photos are unveiled with a wipe plus a gentle zoom | All photos | GSAP ScrollTrigger |
| Photos drift slightly inside their frames as you scroll (parallax) | Large photos | GSAP ScrollTrigger |
| The approach text lights up word by word | Home | SplitText + ScrollTrigger |
| Pinned sideways-scrolling gallery | Home ("The day, frame by frame") | ScrollTrigger pin |
| Slow moving text ribbon | Home | CSS |
| Photos glide into place when you filter | Portfolio | GSAP Flip |
| "View" / "Read" cursor bubble over photos | Desktop only | GSAP |

**Accessibility built in:** if a visitor's phone or computer is set to *reduce motion*, all
animations switch off. If JavaScript fails to load, every word and photo is still visible.
The photo viewer works with the keyboard (← → Esc) and with swipes on phones.

## Things only you can fill in

Look for gold text with a **dashed underline** on the pages. Those are placeholders:

- [ ] Phone, WhatsApp and email (contact page and footer)
- [ ] Your city or area (very important for Google)
- [ ] A real testimonial from a past couple (home page)
- [ ] A portrait of yourself (about page) and a few lines about you
- [ ] Which cities you travel to, and what you deliver (services FAQ)
- [ ] Check the "what's included" lists on the services page match your real packages
- [ ] Choose one brand name: "Shutterbug **Gallery**" or "Shutterbug **Galleries**"
- [ ] The journal posts are samples: write your own, or edit them

## Important: photos

The current photos are only about **800 pixels wide**. They look fine in small frames, but they
will look soft on full-screen sections and on large or high-resolution screens. For launch, export
your best 30–60 photos at **2400 px on the long side**, JPEG quality around 80. Portrait-orientation
(vertical) photos will make the editorial layouts look even better.

## Next steps (after you approve the design)

1. Tell me what you'd like changed: colours, fonts, wording, layout, animation speed.
2. Move the design into **Astro**, so the header and footer are written once and photos are
   automatically resized and compressed.
3. Connect a **CMS** (Sanity recommended) so you can publish Journal posts from a simple editor.
4. Connect the enquiry form so it emails you.
5. Set up automatic deployment from GitHub to your Hostinger hosting, and launch.
