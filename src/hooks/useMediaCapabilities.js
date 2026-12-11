import { useEffect, useState } from 'react'

export function detectWebGLSupport() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false
  }

  if (!window.WebGLRenderingContext) {
    return false
  }

  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

function readMediaCapabilities() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return {
      prefersReducedMotion: false,
      hasFinePointer: true,
      isCompactViewport: false,
      supportsWebGL: false,
    }
  }

  return {
    prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    hasFinePointer: window.matchMedia('(hover: hover) and (pointer: fine)').matches,
    isCompactViewport: window.matchMedia('(max-width: 767px)').matches,
    supportsWebGL: detectWebGLSupport(),
  }
}

/**
 * Tracks user motion preferences, pointer precision, viewport size, and WebGL capability.
 * Updates strictly inside MediaQueryList change events to avoid effect-time setState loops.
 */
export function useMediaCapabilities() {
  const [capabilities, setCapabilities] = useState(readMediaCapabilities)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const compactViewportQuery = window.matchMedia('(max-width: 767px)')

    const handleChange = () => {
      setCapabilities(readMediaCapabilities())
    }

    reducedMotionQuery.addEventListener('change', handleChange)
    finePointerQuery.addEventListener('change', handleChange)
    compactViewportQuery.addEventListener('change', handleChange)

    return () => {
      reducedMotionQuery.removeEventListener('change', handleChange)
      finePointerQuery.removeEventListener('change', handleChange)
      compactViewportQuery.removeEventListener('change', handleChange)
    }
  }, [])

  return capabilities
}
