# Himali Tech Website (`himalitech.in`)

Static single-page website for **Himali Tech** with Home, Products (featuring Societiq), and Contact sections.

## Local preview

Open `index.html` directly in a browser, or run a local HTTP server:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Before going live

1. **Google Workspace alias:** Create `info@himalitech.in` as an alias in Google Workspace Admin Console so emails sent to the Contact address arrive in your inbox.
2. **AWS S3 + CloudFront + Route 53:**
   - Route 53 hosted zone `Z042222635ME6O9NN38ED` is ready with Google Workspace DNS records copied; switch GoDaddy name servers to Route 53.
   - Request an ACM TLS certificate in **`us-east-1`** covering `himalitech.in` and `www.himalitech.in`.
   - Upload `index.html` and `styles.css` to a private S3 bucket served through CloudFront (Origin Access Control), with `www.himalitech.in` redirecting to `https://himalitech.in`.
   - Tag AWS resources with `Project=himalitech-website` and `Env=prod`.
3. **GitHub:** Add `https://himalitech.in` to the `himali-tech` organisation profile once live.
