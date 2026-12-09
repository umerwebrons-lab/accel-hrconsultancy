import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'

import '@fontsource-variable/plus-jakarta-sans'
import '@fontsource-variable/inter'
import '@fontsource-variable/inter/wght-italic.css'

import './styles/global.css'
import './styles/pages.css'
import App from './App.jsx'
import { resolve } from './routes.js'
import { BASE } from './lib/url.js'

const root = document.getElementById('root')
let path = `/${window.location.pathname.slice(BASE.length)}`.replace(/index\.html$/, '')
if (!path.endsWith('/')) path += '/'

resolve(path).then((route) => {
  const app = <StrictMode><App {...route} /></StrictMode>
  // Production pages are pre-rendered; the dev server starts from an empty root.
  if (root.firstElementChild) hydrateRoot(root, app)
  else createRoot(root).render(app)
})
