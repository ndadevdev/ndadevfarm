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
