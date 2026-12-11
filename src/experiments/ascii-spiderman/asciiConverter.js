import { ASCII_SPIDERMAN_CONFIG } from './config.js'

function hash2d(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123
  return n - Math.floor(n)
}

function classifyComicColor(r, g, b, luma) {
  // Bright white eye lenses & hanging web strand
  if (r > 205 && g > 205 && b > 205) {
    return { color: '#FFFFFF', isHighlight: true }
  }

  // Thick black ink outlines & spider emblem
  if (luma < 48) {
    return { color: '#171717', isHighlight: false }
  }

  // Vivid Spider-Man red suit shading (strong saturation on cream/tan comic paper)
  if (r > 110 && r > g * 1.4 && r > b * 1.4) {
    if (luma > 96) return { color: '#C62828', isHighlight: false }
    return { color: '#8E1616', isHighlight: false }
  }

  // Dark blue / slate suit contrast panels & shadows
  if (luma < 96) {
    return { color: '#145A9C', isHighlight: false }
  }

  return { color: `rgb(${r}, ${g}, ${b})`, isHighlight: false }
}

/**
 * Converts RGBA ImageData sampled from the Spider-Man illustration
 * into colored ASCII glyph descriptors with deterministic assembly & scatter vectors.
 */
export function imageDataToAsciiCells(data, cols, rows, ramp = ASCII_SPIDERMAN_CONFIG.asciiRamp) {
  const cells = []
  const rampLen = ramp.length

  const lumaAt = (cx, cy) => {
    const x = Math.max(0, Math.min(cols - 1, cx))
    const y = Math.max(0, Math.min(rows - 1, cy))
    const idx = (y * cols + x) * 4
    if (data[idx + 3] < 48) return 255
    return 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]
  }

  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < cols; x += 1) {
      const idx = (y * cols + x) * 4
      const r = data[idx]
      const g = data[idx + 1]
      const b = data[idx + 2]
      const a = data[idx + 3]

      if (a < 48) continue

      const luma = 0.299 * r + 0.587 * g + 0.114 * b
      const edgeX = Math.abs(lumaAt(x + 1, y) - lumaAt(x - 1, y))
      const edgeY = Math.abs(lumaAt(x, y + 1) - lumaAt(x, y - 1))
      const edgeBoost = Math.min(1, (edgeX + edgeY) / 220)

      // Dark ink and high-contrast edges get denser characters; web strand stays crisp vertically
      const isWebZone = y < rows * 0.34 && x > cols * 0.42 && x < cols * 0.58
      let char
      if (isWebZone) {
        char = luma > 180 ? '|' : '#'
      } else {
        const darkness = 1 - luma / 255
        const density = Math.min(1, Math.max(0.28, darkness * 0.8 + edgeBoost * 0.52))
        const charIdx = Math.min(rampLen - 1, Math.max(2, Math.floor(density * (rampLen - 1))))
        char = ramp[charIdx]
      }

      const { color, isHighlight } = classifyComicColor(r, g, b, luma)
      const nx = (x + 0.5) / cols
      const ny = (y + 0.5) / rows
      const seed = hash2d(x, y)
      const angle = seed * Math.PI * 2
      const distance = 18 + hash2d(y + 11, x + 7) * 46

      cells.push({
        gx: x,
        gy: y,
        nx,
        ny,
        char,
        color,
        isHighlight,
        scatterX: Math.cos(angle) * distance,
        scatterY: Math.sin(angle) * distance - 12,
        assembleDelay: ny * 0.55 + seed * 0.25,
        flickerPhase: seed * 100,
      })
    }
  }

  return cells
}

/**
 * Loads the isolated Spider-Man asset into an offscreen Canvas to build the ASCII glyph grid.
 */
export function loadAsciiSpidermanGrid(config = ASCII_SPIDERMAN_CONFIG) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    let triedFallback = false

    const handleLoad = () => {
      try {
        const cols = config.cols
        const aspect = img.naturalHeight && img.naturalWidth ? img.naturalHeight / img.naturalWidth : 1.628
        const rows = Math.max(40, Math.round(cols * aspect * 0.72))

        const offscreen = document.createElement('canvas')
        offscreen.width = cols
        offscreen.height = rows
        const ctx = offscreen.getContext('2d', { willReadFrequently: true })
        if (!ctx) {
          reject(new Error('Offscreen 2D canvas context unavailable'))
          return
        }

        ctx.clearRect(0, 0, cols, rows)
        ctx.drawImage(img, 0, 0, cols, rows)
        const { data } = ctx.getImageData(0, 0, cols, rows)
        const cells = imageDataToAsciiCells(data, cols, rows, config.asciiRamp)
        resolve({ cells, cols, rows })
      } catch (err) {
        reject(err)
      }
    }

    img.onload = handleLoad
    img.onerror = () => {
      if (!triedFallback && config.fallbackSrc) {
        triedFallback = true
        img.src = config.fallbackSrc
        return
      }
      reject(new Error('Failed to load ASCII Spider-Man source image'))
    }

    img.src = config.sourceSrc
  })
}
