# salon_sample02

A multi-page static website for a hair, beauty and makeup salon. Built with plain HTML, CSS and JavaScript — no build step, no framework.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home |
| `about.html` | About / founder story |
| `services.html` | Service listing |
| `bridal.html` | Bridal & groom makeovers |
| `gallery.html` | Photo gallery |
| `contact.html` | Contact & enquiry form |
| `privacy.html`, `terms.html` | Legal |
| `404.html` | Not-found page |

## Structure

```
css/     base.css, components.css, pages.css
js/      main.js, animations.js, gallery.js, cursor.js, forms.js
assets/  img/
```

Supporting files: `.htaccess`, `robots.txt`, `sitemap.xml`, `site.webmanifest`, favicons.

## Running locally

Serve the directory over HTTP — opening the files directly with `file://` will break the manifest and some fetches.

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000

## Deploying

Copy the repository contents to any static host or web root. `.htaccess` supplies caching, compression and clean-URL rules for Apache; equivalent rules are needed on nginx or a CDN.
