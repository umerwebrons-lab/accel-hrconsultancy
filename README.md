# Accel HR Consultants: website

Redesign of [accel-hrconsulting.com](https://accel-hrconsulting.com/): homepage, inner pages and the full blog. URLs match the previous WordPress site so links and search rankings carry over.

**Stack:** React 19 + Vite, GSAP (ScrollTrigger) for scroll-driven animation, Lenis smooth scrolling, self-hosted Plus Jakarta Sans and Inter fonts. The output is fully static, so it runs on Hostinger shared hosting with no Node server.

## Develop

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # serve the production build locally
```

## Structure

```
src/
  routes.js             URL map (same paths as the old site)
  App.jsx               shell and shared scroll-reveal system (data-anim attributes)
  pages/                one template per page type
  components/           sections and shared pieces
  content/              imported page and blog content (JSON), SEO titles and descriptions
  data/content.js       navigation, services, team, offices, testimonials
  styles/               global.css (tokens, homepage), pages.css (inner pages)
scripts/prerender.mjs   writes one HTML file per URL, sitemap.xml, robots.txt, 404.html
public/
  media/                logo, client logos, team photos, stock and blog images
  contact.php           form handler for Hostinger (enquiries, applications with CV, vacancies)
  .htaccess             HTTPS, old-URL redirects, caching, compression, security headers
  lib/phpmailer/        SMTP library used by contact.php
```

To add a blog post: add `src/content/posts/<slug>.json`, an entry in `posts-index.json` and one in `seo.json`.

## Deploy

### GitHub Pages (review link)
Run `npm run deploy:pages`. It builds for the `/accel-hrconsultancy/` sub-path, hides the preview from search engines and publishes `dist/` to the `gh-pages` branch.

### Hostinger (production, automatic)
Push to `main` (from VS Code or anywhere else). `.github/workflows/deploy.yml` builds and checks the site, then commits the result to the `hostinger` branch, which Hostinger puts on accel-hrconsulting.com. A build that fails its checks is never published. Don't edit the `hostinger` branch by hand. To see which commit is live, open https://accel-hrconsulting.com/version.txt.

### Contact form email (Brevo or SMTP)
`contact.php` reads its mail settings (a Brevo API key, or an SMTP login) from `domains/accel-hrconsulting.com/accel-mail-config.php` on the server, next to `public_html`. The format is in `docs/accel-mail-config.example.php`; never commit the filled-in file. While it is empty, or if the mail service refuses, mail goes out through PHP's `mail()`. Failures are logged beside it in `accel-mail.log`.

## Assets
- Client logos and team photos come from the current Accel website.
- Stock photography is from Unsplash (free licence) and is self-hosted in `public/media/stock`.
