# AGENTS.md

## What this is

A static gardening website template ("Gardener" by HTML Codex). Pure HTML/CSS/JS -- no package manager, no build tool, no tests, no CI.

## Repo structure

```
index.html          # Homepage
about.html          # About page
contact.html        # Contact page
service.html        # Services page
project.html        # Projects / portfolio
feature.html        # Features page
quote.html          # Free quote form
team.html           # Team members
testimonial.html    # Testimonials
404.html            # 404 error page
css/
  bootstrap.min.css # Compiled custom Bootstrap
  style.css         # Template styles
scss/
  bootstrap.scss    # Bootstrap variable overrides (primary: #0d6efd, etc.)
  bootstrap/scss/   # Bootstrap source (needed if recompiling)
js/
  main.js           # Custom JS (WOW, counter, isotope, carousel)
lib/                # Vendored JS libs (jQuery, Bootstrap, OwlCarousel, etc.)
img/                # Images
```

## Development

- **No build step needed** for HTML/JS/CSS changes -- open any `.html` in a browser.
- **SCSS changes** (e.g. Bootstrap `$primary` color): recompile `scss/bootstrap.scss` with `sass scss/bootstrap.scss css/bootstrap.min.css --style compressed`. Requires `sass` CLI globally.
- **Dev server**: use any static server, e.g. `npx serve .` or `python -m http.server 8080`.

## Conventions

- Template attribution footer line (line 700-701 in every HTML file) must be preserved per HTML Codex license.
- All JS library paths are relative (`lib/`, `js/`, `css/`). No CDN-switching without updating vendored libs.
- Changes to page structure (navbar, footer) must replicate across all HTML files.

## Session notes (customization done)

### Branding
- "Gardener" → "ndadevfarm" across all 10 HTML files
- Primary color: `#348E38` → `#0d6efd`, Light: `#E8F5E9` → `#E8F0FE`, Dark: `#0F4229` → `#0D2135`
- Footer copyright: `© 2026 ndadev`

### Navbar
- Glassmorphism: `rgba(255,255,255,.85)` + `backdrop-filter: blur(16px)` on scroll
- Gradient logo (`#0d6efd`→`#4a9eff`), leaf icon rotate on hover
- CTA "Dapatkan Penawaran": pill (`border-radius: 50px`), blue (`#0d6efd`), glow shadow; hover `#0b5ed7`
- Glass dropdown + slide hover, mobile active link bg biru muda
- Mobile: pill → `border-radius: 8px`

### Hero
- Ken Burns slow zoom (scale 1→1.12), button glow + shine animation
- Heading underline pulse
- Overlay gradient (`rgba(0,0,0,.4)` → `rgba(0,0,0,.1)`)
- Nav controls hidden → show on click/tap → auto-hide 3s
- Mobile icon size: 2.5rem

### Animations
- WOW.js replaced with Intersection Observer + CSS transitions (`reveal` class)
- All `wow fadeIn*` → `reveal`, `lib/wow/wow.min.js` removed but `lib/wow/wow.js` retained
- Threshold: 0.15

### Top Features (Mobile)
- 3 mini white cards (rounded-14, shadow, border) in a row
- Each: 28px gradient circle icon + `.55rem` label
- Tap card → popup above (position absolute, 140px width, speech bubble arrow)
- Popup via inline `data-title`/`data-desc` attributes + JS

### About Section (redesigned)
- Split screen: `g-0`, `rounded-4`, `shadow`
- Left `col-lg-6`: image with gradient overlay + glass badge "Sejak 2000" + solid blue badge "25+ Tahun Pengalaman"
- Right `col-lg-6`: white panel with 3-slide carousel (Tentang Kami / Visi Kami / Layanan Kami)
- Auto-slide 4s, dot navigasi (active dot wider), `.6s cubic-bezier(.4,0,.2,1)` transition
- Decorative leaf icon top-right corner
- "JELAJAHI" link with underline + arrow

### Service
- "Baca Selengkapnya" max-width 200px, pill, icon rotate on hover

### Projects
- All `reveal` & `data-delay` removed (no scroll animation)

### Back-to-top
- White border-blue, hover solid blue

### CSS
- `btn-primary` overridden in `.navbar .btn-primary` with explicit blue bg
- `!important` cascade override block at end of `style.css` for mobile breakpoints
- `bootstrap.min.css` NOT recompiled (still carries old green `$primary` from template; overrides in `style.css` handle it)

### Git
- Remote: `git@github.com:ndadevdev/ndadevfarm.git`
- Branch `main` is default (merged from `master`)
