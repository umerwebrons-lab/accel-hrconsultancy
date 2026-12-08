import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { resolve, staticPaths } from './routes.js'

export { staticPaths }
export async function render(path) {
  const route = await resolve(path)
  return { html: renderToString(<StrictMode><App {...route} /></StrictMode>), data: route.data }
}
