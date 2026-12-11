import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { useMediaCapabilities } from '../../hooks/useMediaCapabilities.js'

const EASE_IN_OUT = [0.77, 0, 0.175, 1]

/**
 * Aspect-locked media frame with scroll-triggered clip-path uncurtain reveal.
 * Prevents layout shift (CLS) by reserving explicit aspectRatio before media loads.
 */
export function RevealImage({ aspectRatio = '4 / 5', src, alt = '', children, className = '' }) {
  const { prefersReducedMotion } = useMediaCapabilities()
  const containerRef = useRef(null)
  const [revealed, setRevealed] = useState(
    () => prefersReducedMotion || typeof IntersectionObserver === 'undefined',
  )

  useEffect(() => {
    if (revealed || prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      return undefined
    }

    const node = containerRef.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true)
            observer.disconnect()
            break
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [revealed, prefersReducedMotion])

  const isVisible = revealed || prefersReducedMotion

  return (
    <div
      ref={containerRef}
      style={{ aspectRatio }}
      className={`relative w-full overflow-hidden bg-surface ${className}`}
    >
      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 0.9 }
            : { clipPath: 'inset(0 0 100% 0)', opacity: 0.72 }
        }
        animate={
          isVisible
            ? { clipPath: 'inset(0 0 0% 0)', opacity: 1 }
            : prefersReducedMotion
              ? { opacity: 0.9 }
              : { clipPath: 'inset(0 0 100% 0)', opacity: 0.72 }
        }
        transition={{ duration: prefersReducedMotion ? 0.18 : 0.58, ease: EASE_IN_OUT }}
        className="h-full w-full"
      >
        {src ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          children
        )}
      </motion.div>
    </div>
  )
}
