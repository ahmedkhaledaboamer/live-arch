import { useEffect, useState } from 'react'
import { getLoadedPage, loadPage } from '../content'

/**
 * A page's full content (blocks, gallery). Synchronous when it is already loaded —
 * always the case on the server and for the first page in the browser — so
 * hydration matches the prerendered HTML.
 */
export default function usePageData(id) {
  const [page, setPage] = useState(() => getLoadedPage(id))

  useEffect(() => {
    let alive = true
    const loaded = getLoadedPage(id)
    if (loaded) setPage(loaded)
    else {
      setPage(null)
      loadPage(id).then((p) => alive && setPage(p))
    }
    return () => {
      alive = false
    }
  }, [id])

  return page?.id === id ? page : null
}
