import { useEffect } from 'react'
import { site } from '../../data/site'

/**
 * Keeps <title> and the description in sync during client-side navigation.
 * The first load already has them in the HTML (scripts/prerender.mjs writes them per page).
 */
export default function Seo({ title, description }) {
  useEffect(() => {
    document.title = title ?? `${site.name} — Luxury Amenities in Dubai`
    const meta = document.querySelector('meta[name="description"]')
    if (meta && description) meta.setAttribute('content', description)
  }, [title, description])
  return null
}
