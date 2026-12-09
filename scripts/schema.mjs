// Structured data carried over from the previous site (Organization, WebSite, WebPage,
// BreadcrumbList, Article and the local EmploymentAgency listing).
export const SITE = 'https://accel-hrconsulting.com'
const NAME = 'Accel HR Consultancy'
const ORG = `${SITE}/#organization`
const WEB = `${SITE}/#website`
const LOGO = `${SITE}/media/brand/accel-logo-full.png`
const SAME_AS = [
  'https://www.google.com/maps?cid=7165975205857138767',
  'https://www.linkedin.com/company/accel-hr-consulting',
  'https://www.facebook.com/people/Accel-Human-Resource-Consultants/100063714153858/',
  'https://www.instagram.com/accel.hrc/',
  'https://x.com/accelhrc',
]

const agency = {
  '@type': 'EmploymentAgency',
  '@id': `${SITE}/#agency`,
  name: 'Accel Human Resource Consultants',
  alternateName: 'Accel HR Consultants',
  url: `${SITE}/`,
  logo: LOGO,
  image: `${SITE}/media/photo/dubai.webp`,
  telephone: '+97143969600',
  email: 'info@accel-hrconsulting.com',
  foundingDate: '2013',
  address: { '@type': 'PostalAddress', streetAddress: 'Office 108, First Floor, Al Nasr Plaza, Oud Metha', addressLocality: 'Dubai', addressRegion: 'Dubai', addressCountry: 'AE' },
  geo: { '@type': 'GeoCoordinates', latitude: 25.2434732, longitude: 55.3134584 },
  hasMap: SAME_AS[0],
  areaServed: ['Dubai', 'United Arab Emirates', 'Saudi Arabia', 'GCC'],
  sameAs: SAME_AS,
}

const label = (slug) => slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()).replace(/\b(Hr|Hrms|Cv)\b/g, (w) => w.toUpperCase())

export function graph({ path, title, description, image, post }) {
  const url = SITE + path
  const parts = path.split('/').filter(Boolean)
  const crumbs = [['Home', '/'], ...parts.map((p, i) => [i === parts.length - 1 && post ? post.title : label(p), `/${parts.slice(0, i + 1).join('/')}/`])]
  if (post) crumbs.splice(1, 0, ['Blog', '/blog/'])
  const nodes = [
    { '@type': 'Organization', '@id': ORG, name: NAME, url: `${SITE}/`, logo: { '@type': 'ImageObject', url: LOGO }, sameAs: SAME_AS },
    { '@type': 'WebSite', '@id': WEB, url: `${SITE}/`, name: NAME, publisher: { '@id': ORG }, inLanguage: 'en-US' },
    { '@type': 'ImageObject', '@id': `${url}#primaryimage`, url: image },
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, isPartOf: { '@id': WEB }, primaryImageOfPage: { '@id': `${url}#primaryimage` }, inLanguage: 'en-US', ...(parts.length && { breadcrumb: { '@id': `${url}#breadcrumb` } }), ...(post && { datePublished: post.date, dateModified: post.modified }) },
  ]
  if (parts.length) nodes.push({ '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: crumbs.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + p })) })
  else nodes.push(agency)
  if (post) nodes.push({ '@type': 'BlogPosting', '@id': `${url}#article`, headline: post.title, description, datePublished: post.date, dateModified: post.modified, image: { '@id': `${url}#primaryimage` }, author: { '@type': 'Person', name: 'Accel HR Consultants' }, publisher: { '@id': ORG }, mainEntityOfPage: { '@id': `${url}#webpage` }, inLanguage: 'en-US' })
  return { '@context': 'https://schema.org', '@graph': nodes }
}
