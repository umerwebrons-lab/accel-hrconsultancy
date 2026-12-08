// URL map. Paths mirror the previous WordPress site so existing links and rankings carry over.
import { reading } from './data/related'

const page = (slug) => () => import(`./content/pages/${slug}.json`).then((m) => m.default)
const postIndex = () => import('./content/posts-index.json').then((m) => m.default)
const posts = import.meta.glob('./content/posts/*.json')

export const SERVICE_PATHS = {
  '/services/career-support/': 'career-support-services',
  '/services/employee-handbook/': 'employee-handbook',
  '/services/employee-reference-check/': 'employees-reference-check',
  '/services/headhunting/': 'headhunting-services',
  '/services/hrms-consulting/': 'hrms-consulting-services',
  '/services/international-recruitment/': 'international-recruitments',
  '/services/manpower/': 'manpower-services',
  '/services/orientation-program/': 'orientation-program',
  '/services/organization-restructuring/': 'organization-restructuring',
  '/services/policies-procedures/': 'policies-procedures',
  '/services/psychometric-assessments/': 'psychometric-assessments',
  '/services/recruitment/': 'recruitment-services',
}

const LANDING = {
  '/services/outsourcing/': 'outsourcing',
  '/recruitment-agency-abu-dhabi/': 'recruitment-agency-abu-dhabi',
  '/recruitment-agency-riyadh/': 'recruitment-agency-riyadh',
  '/recruitment-agency-dammam/': 'recruitment-agency-dammam',
  '/recruitment-agency-india/': 'recruitment-agency-india',
}

const STATIC = {
  '/': { view: () => import('./pages/Home') },
  '/about/': { view: () => import('./pages/About') },
  '/services/': { view: () => import('./pages/ServicesHub') },
  '/services/resume/': { view: () => import('./pages/Resume') },
  '/recruitment-agency-dubai/': { view: () => import('./pages/Dubai'), data: async () => ({ posts: reading('/recruitment-agency-dubai/', await postIndex()) }) },
  '/our-clients/': { view: () => import('./pages/OurClients') },
  '/contact-us/': { view: () => import('./pages/ContactUs') },
  '/current-openings/': { view: () => import('./pages/Openings'), data: page('current-openings') },
  '/apply-for-jobs/': { view: () => import('./pages/Apply') },
  '/post-a-job/': { view: () => import('./pages/PostJob') },
  '/blog/': { view: () => import('./pages/Blog'), data: postIndex },
}

export const staticPaths = () => [
  ...Object.keys(STATIC),
  ...Object.keys(SERVICE_PATHS),
  ...Object.keys(LANDING),
  ...Object.keys(posts).map((f) => `/${f.split('/').pop().replace('.json', '')}/`),
]

function match(path) {
  if (STATIC[path]) return STATIC[path]
  if (SERVICE_PATHS[path]) {
    return {
      view: () => import('./pages/Service'),
      data: async () => ({ ...(await page(SERVICE_PATHS[path])()), posts: reading(path, await postIndex()) }),
    }
  }
  if (LANDING[path]) {
    return {
      view: () => import('./pages/Landing'),
      data: async () => ({ ...(await page(LANDING[path])()), posts: reading(path, await postIndex()) }),
    }
  }
  const post = posts[`./content/posts/${path.replaceAll('/', '')}.json`]
  if (post) {
    return {
      view: () => import('./pages/Article'),
      data: async () => {
        const data = (await post()).default
        const index = await postIndex()
        const group = index.filter((p) => p.topic === data.topic)
        const at = group.findIndex((p) => p.slug === data.slug)
        const related = [...group.slice(at + 1), ...group.slice(0, at)].slice(0, 3)
        return { ...data, related }
      },
    }
  }
  return { view: () => import('./pages/NotFound') }
}

export async function resolve(path) {
  const route = match(path)
  const [view, data] = await Promise.all([route.view(), route.data?.()])
  return { path, Page: view.default, data }
}
