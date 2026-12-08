// Writes one HTML file per URL (with its own title, description and canonical),
// plus sitemap.xml, robots.txt and 404.html.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const SITE = 'https://accel-hrconsulting.com'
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
  const image = SITE + (data?.image?.src || '/media/stock/dubai-skyline.webp')
  let head = `<title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:type" content="${data?.date ? 'article' : 'website'}" />
    <meta property="og:site_name" content="Accel HR Consultants" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${image}" />
    <meta name="twitter:card" content="summary_large_image" />`
  if (noindex || !seo[path]) head += '\n    <meta name="robots" content="noindex, nofollow" />'
  if (data?.date) {
    const ld = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: data.title, datePublished: data.date, dateModified: data.modified, image, mainEntityOfPage: canonical, publisher: { '@type': 'Organization', name: 'Accel HR Consultants' } }
    head += `\n    <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`
  }
  return template
    .replace(/<!--head-->[\s\S]*<!--\/head-->/, () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`)
}

const paths = staticPaths()
for (const path of paths) {
  const { html, data } = await render(path)
  const dir = join('dist', path)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), page(path, html, data))
}
const lost = await render('/404/')
writeFileSync('dist/404.html', page('/404/', lost.html))

writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `<url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`)
writeFileSync('dist/robots.txt', noindex ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`)
rmSync('dist-ssr', { recursive: true, force: true })
console.log(`Pre-rendered ${paths.length} pages (base ${base}${noindex ? ', noindex' : ''}).`)
