# Accel HR Consultants: website

Redesign of [accel-hrconsulting.com](https://accel-hrconsulting.com/). Homepage phase. Inner pages follow once the client approves the direction.

**Stack:** React 19 + Vite, GSAP (ScrollTrigger) for scroll-driven animation, Lenis smooth scrolling, self-hosted Manrope and DM Sans fonts. The output is fully static, so it runs on Hostinger shared hosting with no Node server.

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
  App.jsx               page composition and shared scroll-reveal system (data-anim attributes)
  data/content.js       all copy, carried over from the current site
  components/           one file per homepage section
  hooks/smooth.js       Lenis + ScrollTrigger integration
  styles/global.css     design tokens and all styles
public/
  media/                logo, client logos, team photos, stock photography (Unsplash licence)
  contact.php           form handler for Hostinger (PHP mail())
  .htaccess             HTTPS, SPA fallback, caching, compression
```

## Deploy

### GitHub Pages (review link)
Run `npm run deploy:pages`. It builds the site and publishes `dist/` to the `gh-pages` branch.

### Hostinger shared hosting (production)
1. Run `npm run build`.
2. Upload the **contents** of `dist/` to `public_html/`, using the hPanel File Manager or FTP. Upload the contents, not the folder itself.
3. The build uses relative paths, so it also works from a sub-folder.
4. Contact form: `contact.php` sends to `hello@accelhrc.com`. Set `FROM_ADDRESS` in `contact.php` to a mailbox on the hosted domain so mail isn't rejected. If PHP mail is unavailable, the form falls back to opening the visitor's email app.

## Assets
- Client logos and team photos come from the current Accel website.
- Stock photography is from Unsplash (free licence) and is self-hosted in `public/media/stock`.
