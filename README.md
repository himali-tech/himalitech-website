# Himali Tech Website (`himalitech.in`)

Static multi-page website for **Himali Tech**. Plain HTML, CSS and a little JavaScript: no build step, no forms, no backend. Every call to action is a `mailto:info@himalitech.in` link with the subject filled in.

## Pages

| URL | File |
|---|---|
| `/` | `index.html` |
| `/divyhomes/` | `divyhomes/index.html` (product, pilot programme, FAQ) |
| `/about/` | `about/index.html` (story, founder, company facts) |
| `/security/` | `security/index.html` |
| `/careers/` | `careers/index.html` |
| `/blog/` | `blog/index.html`, one folder per post under `blog/` |
| `/contact/` | `contact/index.html` |
| `/privacy/`, `/terms/` | legal pages |
| `/societiq/` and three blog posts with the old name | only lead to the new addresses (renamed on 31 Dec 2026) |
| any missing page | `404.html` |

Shared files: `styles.css`, `main.js` (theme toggle, mobile menu, scroll reveal, copy email), `favicon.svg`, `assets/` (logo, social-share image `og-image.png`, Gmail logo `gmail-logo.png`), `sitemap.xml`, `robots.txt`.

The header and footer are repeated in every page. When you change them, change every `.html` file.

Links use root paths (`/styles.css`), so preview through a local server, not by opening the file.

## Local preview

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Adding a blog post

1. Copy a folder in `blog/` (for example `blog/why-we-are-building-divyhomes/`) to `blog/<new-slug>/`.
2. Edit the title, description, canonical and `og:url`, the JSON-LD block, the date and the text.
3. Add a card for it at the top of `blog/index.html` (and in "From the blog" on `index.html` if it should show on the home page).
4. Add its URL to `sitemap.xml`.

## Hosting

- **Now:** GitHub Pages from `main` (with `CNAME`). Pushing to `main` updates the site.
- **Planned:** S3 + CloudFront (`infra/site.yaml`, `deploy.sh`). The CloudFront function serves `index.html` for folder URLs and redirects `www`; missing pages get `404.html`. `deploy.sh` syncs the whole folder to S3.
