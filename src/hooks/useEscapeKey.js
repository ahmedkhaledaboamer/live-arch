import { useEffect, useRef } from 'react'

/** Calls `handler` when Escape is pressed, while `enabled` is true. */
export default function useEscapeKey(handler, enabled = true) {
  const handlerRef = useRef(handler)
  handlerRef.current = handler

  useEffect(() => {
    if (!enabled) return
    const onKey = (event) => {
      if (event.key === 'Escape') handlerRef.current(event)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [enabled])
}
