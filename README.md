# Oyama142857 — Personal Website

A responsive, single-page Japanese portfolio built with plain HTML, CSS, and JavaScript.

## CMS\n\n- `admin.html` — GitHub-token-gated full-screen announcement editor\n- `data/announcements.json` — announcement records (drafts and publication schedule included)\n- `announcement.html` — public announcement detail page\n- The CMS writes directly to the `main` branch through the GitHub Contents API. Use a fine-grained token scoped to this repository with Contents read/write permission. The token is held in session storage only and cleared on logout.\n- Scheduled announcements become visible automatically at their publication time because the public site filters the JSON feed at request time. GitHub Pages does not run scheduled jobs.\n- **Security limitation:** this is a static public GitHub Pages site. Token validation gates the CMS interface, but it does not make the repository or public site private. Do not store secrets or private content here.\n\n## Files

- `index.html` — portfolio homepage
- `contact.html` — social/contact links
- `styles.css` — layout, responsive styles, and motion
- `script.js` — scroll reveals and landscape parallax
- `assets/` — brand icon and favicon

## Development

Open `index.html` in a browser. No build step or package manager is required.

## Deployment

GitHub Actions deploys the repository root to GitHub Pages when changes are pushed to `main`.

The site respects `prefers-reduced-motion` and provides a reduced-animation experience when requested by the operating system.
