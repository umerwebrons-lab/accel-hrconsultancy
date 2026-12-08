import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'

import '@fontsource/manrope/400.css'
import '@fontsource/manrope/500.css'
import '@fontsource/manrope/600.css'
import '@fontsource/manrope/700.css'
import '@fontsource/manrope/800.css'
import '@fontsource/dm-sans/400.css'
import '@fontsource/dm-sans/500.css'
import '@fontsource/dm-sans/600.css'
import '@fontsource/dm-sans/700.css'
import '@fontsource/dm-sans/400-italic.css'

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
