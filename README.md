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
  .htaccess             HTTPS, old-URL redirects, caching, compression
```

To add a blog post: add `src/content/posts/<slug>.json`, an entry in `posts-index.json` and one in `seo.json`.

## Deploy

### GitHub Pages (review link)
Run `npm run deploy:pages`. It builds for the `/accel-hrconsultancy/` sub-path, hides the preview from search engines and publishes `dist/` to the `gh-pages` branch.

### Hostinger shared hosting (production)
1. Run `npm run build`.
2. Upload the **contents** of `dist/` to `public_html/`, using the hPanel File Manager or FTP. Upload the contents, not the folder itself.
3. The default build targets the domain root. For a sub-folder, set `BASE_PATH` when building.
4. Contact form: `contact.php` sends to `hello@accelhrc.com`. Set `FROM_ADDRESS` in `contact.php` to a mailbox on the hosted domain so mail isn't rejected. If PHP mail is unavailable, the form falls back to opening the visitor's email app.

## Assets
- Client logos and team photos come from the current Accel website.
- Stock photography is from Unsplash (free licence) and is self-hosted in `public/media/stock`.
