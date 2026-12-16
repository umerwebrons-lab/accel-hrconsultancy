// Writes one HTML file per URL (with its own title, description and canonical),
// plus sitemap.xml, robots.txt and 404.html.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { graph, SITE } from './schema.mjs'

// Same Google verification and Analytics property as the previous site.
const VERIFY = 'x-O7jPQsnyQN7eNlDip8wBffGCkfZQDHXa_WxfCrOSE'
const GA = 'G-911SHBTEF9'
// Analytics only loads on the live domain, never on previews or localhost.
const analytics = `<script>if (/(^|\\.)accel-hrconsulting\\.com$/.test(location.hostname)) { var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=${GA}'; document.head.appendChild(s); window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments) }; gtag('js', new Date()); gtag('config', '${GA}') }</script>`
const noindex = process.env.NOINDEX === '1' // preview builds must not compete with the live domain
const template = readFileSync('dist/index.html', 'utf8')
const seo = JSON.parse(readFileSync('src/content/seo.json', 'utf8'))
const { render, staticPaths } = await import(pathToFileURL(join(process.cwd(), 'dist-ssr/entry-server.js')))

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const base = process.env.BASE_PATH || '/'

function page(path, html, data) {
  const m = seo[path] || {}
  const title = m.title || 'Page not found | Accel HR Consultants'
  const description = m.description || ''
  const canonical = SITE + path
  const post = data?.date ? data : undefined
  // Share image: the article cover, otherwise the page's photo (kept even when banners are off).
  const hero = html.match(/<section class="page-hero[^"]*" data-share="([^"]+)"/)?.[1]
  const image = SITE + (post?.image?.src || (hero ? hero.replace(base, '/') : '/media/photo/dubai.webp'))
  const hidden = noindex || !seo[path]
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="robots" content="${hidden ? 'noindex, nofollow' : 'follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large'}" />`,
    seo[path] && `<link rel="canonical" href="${canonical}" />`,
    `<meta name="google-site-verification" content="${VERIFY}" />`,
    '<meta property="og:locale" content="en_US" />',
    `<meta property="og:type" content="${post || path !== '/' ? 'article' : 'website'}" />`,
    '<meta property="og:site_name" content="Accel HR Consultancy" />',
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${image}" />`,
    post && `<meta property="article:published_time" content="${post.date}" />`,
    post && `<meta property="article:modified_time" content="${post.modified}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    seo[path] && `<script type="application/ld+json">${JSON.stringify(graph({ path, title, description, image, post })).replace(/</g, '\\u003c')}</script>`,
    !hidden && analytics,
  ]
  const head = tags.filter(Boolean).join('\n    ')
  return template
    .replace(/<!--head-->[\s\S]*<!--\/head-->/, () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`)
}

const paths = staticPaths()
const modified = {}
for (const path of paths) {
  const { html, data } = await render(path)
  if (data?.date) modified[path] = (data.modified || data.date).slice(0, 10)
  const dir = join('dist', path)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), page(path, html, data))
}
const lost = await render('/404/')
writeFileSync('dist/404.html', page('/404/', lost.html))

writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `<url><loc>${SITE}${p}</loc>${modified[p] ? `<lastmod>${modified[p]}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`)
writeFileSync('dist/robots.txt', noindex ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`)
rmSync('dist-ssr', { recursive: true, force: true })
console.log(`Pre-rendered ${paths.length} pages (base ${base}${noindex ? ', noindex' : ''}).`)
