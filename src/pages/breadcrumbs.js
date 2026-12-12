import { getMeta } from '../content'

const groupFallback = {
  brands: { label: 'Trading' },
  laad: null,
}

/** Home › parent page › this page. */
export function crumbsFor(meta) {
  const trail = [{ label: 'Home', href: '/' }]
  const parentPath =
    meta.parent ?? (meta.type === 'project' ? '/projects/' : meta.type === 'post' ? '/blog/' : null)
  const parent = parentPath && getMeta(parentPath)
  if (parent) trail.push({ label: parent.name, href: parent.path })
  else if (groupFallback[meta.group]) trail.push(groupFallback[meta.group])
  trail.push({ label: meta.name })
  return trail
}
