import { useCallback, useMemo } from 'react'
import { SmoothScrollContext } from '../../hooks/useSmoothScroll.js'
import { useLenisGsap } from '../../hooks/useLenisGsap.js'
import { useMediaCapabilities } from '../../hooks/useMediaCapabilities.js'

/**
 * Provides Lenis + GSAP ScrollTrigger synchronization plus overlay scroll-lock controls.
 */
export function SmoothScrollProvider({ children }) {
  const { prefersReducedMotion } = useMediaCapabilities()
  const lenisRef = useLenisGsap(!prefersReducedMotion)

  const scrollTo = useCallback(
    (target, options = {}) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -72, ...options })
        return
      }

      if (typeof target === 'string') {
        const element = document.querySelector(target)
        element?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
      } else if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
      }
    },
    [lenisRef, prefersReducedMotion],
  )

  const lock = useCallback(() => {
    lenisRef.current?.stop()
  }, [lenisRef])

  const unlock = useCallback(() => {
    lenisRef.current?.start()
  }, [lenisRef])

  const value = useMemo(
    () => ({
      scrollTo,
      lock,
      unlock,
      isReducedMotion: prefersReducedMotion,
    }),
    [scrollTo, lock, unlock, prefersReducedMotion],
  )

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>
}
