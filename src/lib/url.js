// All internal links and public assets go through the build's base path
// ("/" on the live domain, "/accel-hrconsultancy/" on the GitHub Pages preview).
export const BASE = import.meta.env.BASE_URL
export const url = (p = '/') => (p.startsWith('/') ? BASE + p.slice(1) : p)
export const withBase = (html = '') => html.replace(/(href|src)="\/(?!\/)/g, `$1="${BASE}`)
