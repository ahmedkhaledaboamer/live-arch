import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { getMeta, loadPage } from './content'
import './index.css'

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Load this page's content before hydrating, so the first render matches the prerendered HTML.
const meta = getMeta(window.location.pathname)
const ready = meta ? loadPage(meta.id) : Promise.resolve()

ready.then(() => {
  const root = document.getElementById('root')
  if (root.hasChildNodes()) hydrateRoot(root, app)
  else createRoot(root).render(app)
})
