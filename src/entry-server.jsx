import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App'
import { getMeta, loadPage, pages } from './content'
import { site } from './data/site'

/** Every path to prerender. */
export const routes = pages.map((p) => p.path)
export { pages, site }

/** HTML for one path, with that page's content loaded first. */
export async function render(url) {
  const meta = getMeta(url)
  if (meta) await loadPage(meta.id)
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
  return { html, meta }
}
