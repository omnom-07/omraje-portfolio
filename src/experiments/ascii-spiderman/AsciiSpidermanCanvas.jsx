import { useEffect, useRef } from 'react'
import { useMediaCapabilities } from '../../hooks/useMediaCapabilities.js'
import { loadAsciiSpidermanGrid } from './asciiConverter.js'
import { ASCII_SPIDERMAN_CONFIG, ENABLE_ASCII_SPIDERMAN } from './config.js'
import './asciiSpiderman.css'

/**
 * Experimental Canvas-based animated ASCII Spider-Man Easter egg.
 * Hanging from the top edge of the Hero section with subtle swing, gradual assembly,
 * restrained glyph flickering, hover scatter-and-reform, and full reduced-motion support.
 * Completely gated by ENABLE_ASCII_SPIDERMAN.
 */
export function AsciiSpidermanCanvas({ enabled = ENABLE_ASCII_SPIDERMAN }) {
  const canvasRef = useRef(null)
  const hoverStateRef = useRef({ active: false, impulse: 0, pointerX: 0.5, pointerY: 0.5 })
  const { prefersReducedMotion } = useMediaCapabilities()

  useEffect(() => {
    if (!enabled) return undefined
    const canvas = canvasRef.current
    if (!canvas) return undefined

    let ctx = null
    try {
      ctx = canvas.getContext('2d')
    } catch {
      return undefined
    }
    if (!ctx) return undefined

    let cancelled = false
    let rafId = null
    let gridData = null
    let width = canvas.clientWidth || 160
    let height = canvas.clientHeight || 260

    const syncCanvasSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth || 160
      height = canvas.clientHeight || 260
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    syncCanvasSize()

    let resizeObserver = null
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        syncCanvasSize()
        if (prefersReducedMotion && gridData) {
          drawFrame(performance.now(), 1)
        }
      })
      resizeObserver.observe(canvas)
    }

    const startTime = performance.now()
    const glitchChars = ASCII_SPIDERMAN_CONFIG.glitchChars

    const drawFrame = (now, forcedProgress = null) => {
      if (!gridData || cancelled) return
      const { cells, cols, rows } = gridData

      ctx.clearRect(0, 0, width, height)

      const elapsed = now - startTime
      const rawProgress =
        forcedProgress !== null
          ? forcedProgress
          : Math.min(1, elapsed / ASCII_SPIDERMAN_CONFIG.assembleDurationMs)

      // Smoothly decay or sustain hover impulse without triggering React renders
      const hover = hoverStateRef.current
      if (hover.active) {
        hover.impulse = Math.min(1, hover.impulse + 0.12)
      } else {
        hover.impulse = Math.max(0, hover.impulse - 0.055)
      }

      // Subtle pendulum swing anchored at the top web line (width/2, 0)
      const swingAngle = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.0014) * 0.042

      ctx.save()
      ctx.translate(width / 2, 0)
      ctx.rotate(swingAngle)
      ctx.translate(-width / 2, 0)

      const cellW = width / cols
      const cellH = height / rows
      const fontSize = Math.max(4, Math.min(cellW * 1.48, cellH * 1.25))

      ctx.font = `800 ${fontSize.toFixed(2)}px "JetBrains Mono", ui-monospace, monospace`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      const flickerBucket = Math.floor(elapsed / 120)

      for (let i = 0; i < cells.length; i += 1) {
        const cell = cells[i]

        // Gradual assembly progress per character
        const localT =
          forcedProgress !== null
            ? 1
            : Math.min(1, Math.max(0, (rawProgress - cell.assembleDelay * 0.55) / 0.45))
        if (localT <= 0.02) continue

        const ease = 1 - Math.pow(1 - localT, 3)
        const assembleOffset = (1 - ease)

        // Hover scatter repulsion near pointer + gentle burst
        let hoverPushX = 0
        let hoverPushY = 0
        if (!prefersReducedMotion && hover.impulse > 0.01) {
          const dx = cell.nx - hover.pointerX
          const dy = cell.ny - hover.pointerY
          const dist = Math.hypot(dx, dy) + 0.08
          const proximity = Math.max(0.22, 1 - dist * 1.15)
          hoverPushX = cell.scatterX * hover.impulse * proximity * 0.55
          hoverPushY = cell.scatterY * hover.impulse * proximity * 0.55
        }

        const drawX = cell.nx * width + cell.scatterX * assembleOffset + hoverPushX
        const drawY = cell.ny * height + cell.scatterY * assembleOffset + hoverPushY

        // Occasional lightweight character flickering & micro-distortion
        let glyph = cell.char
        let alpha = ease
        if (!prefersReducedMotion && !cell.isHighlight) {
          const tickHash = Math.sin(flickerBucket * 19.3 + cell.flickerPhase)
          if (tickHash > 0.968) {
            glyph = glitchChars[(flickerBucket + i) % glitchChars.length]
            alpha *= 0.72
          }
        }

        ctx.globalAlpha = alpha
        if (cell.isHighlight) {
          ctx.lineWidth = Math.max(0.9, fontSize * 0.28)
          ctx.strokeStyle = '#171717'
          ctx.strokeText(glyph, drawX, drawY)
        }
        ctx.fillStyle = cell.color
        ctx.fillText(glyph, drawX, drawY)
      }

      ctx.globalAlpha = 1
      ctx.restore()
    }

    const animate = (now) => {
      if (cancelled) return
      drawFrame(now)
      rafId = requestAnimationFrame(animate)
    }

    loadAsciiSpidermanGrid(ASCII_SPIDERMAN_CONFIG)
      .then((loaded) => {
        if (cancelled) return
        gridData = loaded
        if (prefersReducedMotion) {
          drawFrame(performance.now(), 1)
        } else {
          rafId = requestAnimationFrame(animate)
        }
      })
      .catch(() => {
        // Silently degrade if source fails to load so HeroSection remains unaffected
      })

    return () => {
      cancelled = true
      if (rafId !== null) {
        cancelAnimationFrame(rafId)
      }
      resizeObserver?.disconnect()
    }
  }, [enabled, prefersReducedMotion])

  if (!enabled) return null

  const updatePointer = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    hoverStateRef.current.pointerX = (event.clientX - rect.left) / rect.width
    hoverStateRef.current.pointerY = (event.clientY - rect.top) / rect.height
  }

  return (
    <div
      role="img"
      aria-label="Animated ASCII Spider-Man Easter egg hanging from a web"
      title="Friendly neighborhood ASCII Spider-Man"
      data-testid="ascii-spiderman-easter-egg"
      className="ascii-spiderman-anchor"
      onPointerEnter={(event) => {
        updatePointer(event)
        hoverStateRef.current.active = true
      }}
      onPointerMove={updatePointer}
      onPointerLeave={() => {
        hoverStateRef.current.active = false
      }}
    >
      <canvas ref={canvasRef} className="ascii-spiderman-canvas" aria-hidden="true" />
    </div>
  )
}
