# Himali Tech Website (`himalitech.in`)

Static multi-page website for **Himali Tech**. Plain HTML, CSS and a little JavaScript: no build step and no backend of its own. One page has a form (`/societiq/join/`), sent to the Societiq API. Every other call to action is a `mailto:info@himalitech.in` link with the subject filled in.

## Pages

| URL | File |
|---|---|
| `/` | `index.html` |
| `/societiq/` | `societiq/index.html` (product, pilot programme, FAQ) |
| `/societiq/join/` | `societiq/join/index.html` + `join.js` (a society asks for Societiq) |
| `/about/` | `about/index.html` (story, founder, company facts) |
| `/security/` | `security/index.html` |
| `/careers/` | `careers/index.html` |
| `/blog/` | `blog/index.html`, one folder per post under `blog/` |
| `/contact/` | `contact/index.html` |
| `/privacy/`, `/terms/` | legal pages |
| any missing page | `404.html` |

Shared files: `styles.css`, `main.js` (theme toggle, mobile menu, scroll reveal, copy email), `favicon.svg`, `assets/` (logo, social-share image `og-image.png`, Gmail logo `gmail-logo.png`), `sitemap.xml`, `robots.txt`.

The header and footer are repeated in every page. When you change them, change every `.html` file.

Links use root paths (`/styles.css`), so preview through a local server, not by opening the file.

## Local preview

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

To try the form, serve the site on port 8088 (`python3 -m http.server 8088`): on `localhost` the form is sent to the local Societiq API on port 8080, which accepts it only from there.

## Adding a blog post

1. Copy a folder in `blog/` (for example `blog/why-we-are-building-societiq/`) to `blog/<new-slug>/`.
2. Edit the title, description, canonical and `og:url`, the JSON-LD block, the date and the text.
3. Add a card for it at the top of `blog/index.html` (and in "From the blog" on `index.html` if it should show on the home page).
4. Add its URL to `sitemap.xml`.

## Hosting

- **Now:** GitHub Pages from `main` (with `CNAME`). Pushing to `main` updates the site.
- **Planned:** S3 + CloudFront (`infra/site.yaml`, `deploy.sh`). The CloudFront function serves `index.html` for folder URLs and redirects `www`; missing pages get `404.html`. `deploy.sh` syncs the whole folder to S3.
