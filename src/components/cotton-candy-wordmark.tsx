import { useEffect, useRef } from 'react'

type MaskPoint = { x: number; y: number; letter: number }
type CandyPuff = {
  x: number
  y: number
  fromX: number
  fromY: number
  sprite: number
  scale: number
  rotation: number
  phase: number
  born: number
  cell: string
  letter: number
}

// Keep independent puff allowances across the full wordmark so the hover
// effect stays even from the first letter through the final letter.
const STROKE_REGION_COUNT = 10
const COLORS = ['#FFD6E8', '#FFB3D4', '#FF8FC0', '#E8D4FF', '#FFFFFF']

function createTuftSprites() {
  return Array.from({ length: 8 }, (_, spriteIndex) => {
    const canvas = document.createElement('canvas')
    canvas.width = 128
    canvas.height = 96
    const ctx = canvas.getContext('2d')!
    const fiberCanvas = document.createElement('canvas')
    fiberCanvas.width = canvas.width
    fiberCanvas.height = canvas.height
    const fiberCtx = fiberCanvas.getContext('2d')!
    let seed = 811 + spriteIndex * 947
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0
      return seed / 4294967296
    }

    ctx.save()
    ctx.globalAlpha = 0.22
    ctx.fillStyle = '#b92772'
    ctx.beginPath()
    ctx.ellipse(65, 75, 37, 10, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    const puffGradient = ctx.createLinearGradient(28, 20, 78, 82)
    puffGradient.addColorStop(0, '#fff8fc')
    puffGradient.addColorStop(0.22, '#FFD6E8')
    puffGradient.addColorStop(0.58, '#FFB3D4')
    puffGradient.addColorStop(0.86, '#FF8FC0')
    puffGradient.addColorStop(1, '#d9569b')
    ctx.fillStyle = puffGradient
    ctx.beginPath()
    const wobble = (amount: number) => amount + (random() - 0.5) * 8
    ctx.moveTo(wobble(24), wobble(62))
    ctx.bezierCurveTo(wobble(8), wobble(58), wobble(12), wobble(39), wobble(27), wobble(35))
    ctx.bezierCurveTo(wobble(24), wobble(17), wobble(44), wobble(12), wobble(54), wobble(28))
    ctx.bezierCurveTo(wobble(62), wobble(5), wobble(86), wobble(17), wobble(83), wobble(34))
    ctx.bezierCurveTo(wobble(107), wobble(34), wobble(112), wobble(57), wobble(93), wobble(65))
    ctx.bezierCurveTo(wobble(83), wobble(83), wobble(40), wobble(83), wobble(24), wobble(62))
    ctx.closePath()
    ctx.fill()

    const lobes = [
      [34, 46, 22, 22], [52, 34, 22, 20], [74, 39, 21, 22],
      [88, 51, 16, 17], [52, 59, 25, 19], [75, 60, 23, 19],
    ]
    for (const [x, y, rx, ry] of lobes) {
      const grad = ctx.createRadialGradient(x - rx * 0.3, y - ry * 0.4, 1, x, y, Math.max(rx, ry))
      grad.addColorStop(0, 'rgba(255,255,255,.7)')
      grad.addColorStop(0.42, 'rgba(255,214,232,.62)')
      grad.addColorStop(0.8, 'rgba(255,143,192,.45)')
      grad.addColorStop(1, 'rgba(232,212,255,.12)')
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.ellipse(x + (random() - .5) * 4, y + (random() - .5) * 4, rx, ry, (random() - .5) * .3, 0, Math.PI * 2)
      ctx.fill()
    }

    // Fine spun-sugar fibres curl around the irregular puff edge.
    for (let fibre = 0; fibre < 150; fibre++) {
      const angle = random() * Math.PI * 2
      const radius = 27 + random() * 18
      const sx = 62 + Math.cos(angle) * radius
      const sy = 49 + Math.sin(angle) * radius * 0.58
      const length = 2 + random() * 9
      const bend = (random() - .5) * 13
      const ex = sx + Math.cos(angle) * length
      const ey = sy + Math.sin(angle) * length * .72
      fiberCtx.beginPath()
      fiberCtx.moveTo(sx, sy)
      fiberCtx.quadraticCurveTo(sx + Math.cos(angle + bend) * length * .7, sy + Math.sin(angle + bend) * length * .7, ex, ey)
      fiberCtx.strokeStyle = COLORS[Math.floor(random() * COLORS.length)]
      fiberCtx.globalAlpha = 0.22 + random() * 0.55
      fiberCtx.lineWidth = 0.35 + random() * 0.65
      fiberCtx.lineCap = 'round'
      fiberCtx.stroke()
    }

    for (let curl = 0; curl < 26; curl++) {
      const x = 29 + random() * 65
      const y = 25 + random() * 43
      const length = 4 + random() * 8
      const side = random() > .5 ? 1 : -1
      fiberCtx.beginPath()
      fiberCtx.moveTo(x, y)
      fiberCtx.bezierCurveTo(x + side * length, y - length, x - side * length, y - length * .35, x + side * 1.5, y + 1)
      fiberCtx.strokeStyle = random() > .5 ? 'rgba(255,255,255,.7)' : 'rgba(232,212,255,.72)'
      fiberCtx.globalAlpha = 0.28 + random() * .45
      fiberCtx.lineWidth = .45 + random() * .5
      fiberCtx.lineCap = 'round'
      fiberCtx.stroke()
    }

    ctx.globalAlpha = 1
    const topGlow = ctx.createRadialGradient(47, 31, 1, 50, 40, 26)
    topGlow.addColorStop(0, 'rgba(255,255,255,.62)')
    topGlow.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = topGlow
    ctx.beginPath()
    ctx.ellipse(49, 38, 25, 17, -.35, 0, Math.PI * 2)
    ctx.fill()
    return { body: canvas, fibers: fiberCanvas }
  })
}

export function CottonCandyWordmark() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const wordmarkRef = useRef<HTMLSpanElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const wrapper = wrapperRef.current
    const wordmark = wordmarkRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d', { alpha: true, desynchronized: true })
    if (!wrapper || !wordmark || !canvas || !ctx) return

    const maskCanvas = document.createElement('canvas')
    const maskCtx = maskCanvas.getContext('2d', { willReadFrequently: true })
    if (!maskCtx) return
    const sprites = createTuftSprites()
    const pointsByLetter: MaskPoint[][] = Array.from({ length: STROKE_REGION_COUNT }, () => [])
    const puffs: CandyPuff[] = []
    const MAX_PUFFS_PER_LETTER = 70
    const CANVAS_PAD = 18
    const occupied = new Set<string>()
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let fontReady = false
    let width = 0
    let height = 0
    let ratio = 1
    let visible = true
    let pointerInside = false
    let meltStarted = 0
    let raf = 0
    let destroyed = false

    const rebuildMask = () => {
      if (!fontReady) return
      const outerWidth = wrapper.getBoundingClientRect().width
      if (!outerWidth) return
      const text = wordmark.textContent?.trim() || 'FLOSS MAHAL'
      maskCtx.font = '900 100px "Nunito", sans-serif'
      const measuredTextWidth = maskCtx.measureText(text).width
      const targetTextWidth = outerWidth * .9 * 1.12
      const safeTextWidth = Math.min(targetTextWidth, outerWidth + CANVAS_PAD * 2 - 4)
      const fontSize = Math.min(166, Math.max(18, safeTextWidth * 100 / measuredTextWidth))
      wordmark.style.fontSize = `${fontSize}px`

      const wrapperRect = wrapper.getBoundingClientRect()
      width = wrapperRect.width + CANVAS_PAD * 2
      height = wrapperRect.height + CANVAS_PAD * 2
      if (!wrapperRect.width || !wrapperRect.height) return
      ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      canvas.style.left = `${-CANVAS_PAD}px`
      canvas.style.top = `${-CANVAS_PAD}px`
      maskCanvas.width = canvas.width
      maskCanvas.height = canvas.height
      maskCtx.setTransform(ratio, 0, 0, ratio, 0, 0)
      maskCtx.clearRect(0, 0, width, height)
      const fontStyle = getComputedStyle(wordmark)
      maskCtx.font = `${fontStyle.fontWeight} ${fontStyle.fontSize} ${fontStyle.fontFamily}`
      maskCtx.textAlign = 'center'
      maskCtx.textBaseline = 'middle'
      maskCtx.fillStyle = '#000'
      maskCtx.fillText(text, width / 2, height / 2, width)
      const pixels = maskCtx.getImageData(0, 0, maskCanvas.width, maskCanvas.height)
      let maxAlpha = 1
      for (let i = 3; i < pixels.data.length; i += 4) maxAlpha = Math.max(maxAlpha, pixels.data[i])
      for (let i = 3; i < pixels.data.length; i += 4) {
        const alpha = pixels.data[i]
        pixels.data[i] = alpha < 1 ? 0 : Math.min(255, Math.round((alpha / maxAlpha) * 255))
      }
      maskCtx.putImageData(pixels, 0, 0)

      for (const points of pointsByLetter) points.length = 0
      // Keep samples dense enough to cover bold strokes without flooding the counters.
      const sampleStep = Math.max(3, Math.round(4 * ratio))
      const centerInset = Math.max(1, Math.round(Math.min(3, fontSize * .035) * ratio))
      const insetOffsets = [
        [-centerInset, 0], [centerInset, 0], [0, -centerInset], [0, centerInset],
        [-centerInset, -centerInset], [centerInset, -centerInset],
        [-centerInset, centerInset], [centerInset, centerInset],
      ]
      for (let py = 0; py < maskCanvas.height; py += sampleStep) {
        for (let px = 0; px < maskCanvas.width; px += sampleStep) {
          if (pixels.data[(py * maskCanvas.width + px) * 4 + 3] < 85) continue
          if (insetOffsets.some(([dx, dy]) => {
            const sx = px + dx
            const sy = py + dy
            return sx < 0 || sy < 0 || sx >= maskCanvas.width || sy >= maskCanvas.height || pixels.data[(sy * maskCanvas.width + sx) * 4 + 3] < 85
          })) continue
          const x = px / ratio
          const y = py / ratio
          const normalizedX = x / width
          const letter = Math.min(pointsByLetter.length - 1, Math.floor(normalizedX * STROKE_REGION_COUNT))
          pointsByLetter[letter].push({ x, y, letter })
        }
      }
      puffs.length = 0
      occupied.clear()
      ctx.clearRect(0, 0, width, height)
    }

    const startFrame = () => {
      if (!raf && visible && !destroyed) raf = requestAnimationFrame(drawFrame)
    }

    const drawFrame = (now: number) => {
      raf = 0
      if (destroyed || !visible || !width || !height) return
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      ctx.clearRect(0, 0, width, height)
      const melting = !pointerInside && meltStarted > 0
      const melt = melting ? Math.max(0, 1 - (now - meltStarted) / 1500) : 1
      const tuftDraws: Array<{ puff: CandyPuff; x: number; y: number; rotation: number; drawWidth: number; drawHeight: number; alpha: number; puffScale: number }> = []
      for (let index = 0; index < puffs.length; index++) {
        const puff = puffs[index]
        const progress = reducedMotion ? 1 : Math.min(1, (now - puff.born) / 420)
        const eased = 1 - Math.pow(1 - progress, 3)
        const swirl = reducedMotion ? 0 : Math.sin(progress * Math.PI * 2 + puff.phase) * (1 - eased) * 7
        const x = puff.fromX + (puff.x - puff.fromX) * eased + swirl
        const y = puff.fromY + (puff.y - puff.fromY) * eased - swirl * .45
        const breath = reducedMotion ? 1 : 1 + Math.sin(now / 770 + puff.phase) * .035
        const dissolve = melting ? .65 + melt * .35 : 1
        const puffScale = puff.scale * (.18 + eased * .82) * breath * dissolve
        const alpha = eased * melt
        const rotation = puff.rotation + (reducedMotion ? 0 : Math.sin(now / 1100 + puff.phase) * .025)
        ctx.save()
        ctx.translate(x, y)
        ctx.rotate(rotation)
        ctx.globalAlpha = alpha
        const sprite = sprites[puff.sprite]
        const drawWidth = 36 * puffScale
        const drawHeight = drawWidth * (sprite.body.height / sprite.body.width)
        ctx.drawImage(sprite.body, -drawWidth / 2, -drawHeight / 2, drawWidth, drawHeight)
        ctx.restore()
        tuftDraws.push({ puff, x, y, rotation, drawWidth, drawHeight, alpha, puffScale })
      }
      ctx.globalCompositeOperation = 'destination-in'
      ctx.globalAlpha = 1
      ctx.drawImage(maskCanvas, 0, 0, maskCanvas.width, maskCanvas.height, 0, 0, width, height)
      ctx.globalCompositeOperation = 'source-over'
      for (const tuft of tuftDraws) {
        const { puff, x, y, rotation, drawWidth, drawHeight, alpha, puffScale } = tuft
        ctx.save()
        ctx.translate(x, y)
        ctx.rotate(rotation)
        ctx.globalAlpha = alpha
        ctx.drawImage(sprites[puff.sprite].fibers, -drawWidth / 2, -drawHeight / 2, drawWidth, drawHeight)
        if (!reducedMotion && puffScale > .72) {
          const sparkle = (Math.sin(now / 210 + puff.phase * 4) + 1) * .5
          if (sparkle > .9) {
            ctx.globalAlpha = (sparkle - .9) * 9 * alpha
            ctx.strokeStyle = '#fff'
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(-2, -drawHeight * .22)
            ctx.lineTo(2, -drawHeight * .22)
            ctx.moveTo(0, -drawHeight * .22 - 2)
            ctx.lineTo(0, -drawHeight * .22 + 2)
            ctx.stroke()
          }
        }
        ctx.restore()
      }
      if (melting && melt <= 0) {
        puffs.length = 0
        occupied.clear()
        meltStarted = 0
        ctx.clearRect(0, 0, width, height)
      }
      const stillForming = !reducedMotion && puffs.some(puff => now - puff.born < 420)
      if (visible && puffs.length && (stillForming || melting)) raf = requestAnimationFrame(drawFrame)
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (!width || !height) return
      const rect = wrapper.getBoundingClientRect()
      const x = event.clientX - rect.left + CANVAS_PAD
      const y = event.clientY - rect.top + CANVAS_PAD
      if (x < CANVAS_PAD || x > width - CANVAS_PAD || y < CANVAS_PAD || y > height - CANVAS_PAD) return
      pointerInside = true
      meltStarted = 0
      const radius = Math.min(90, Math.max(60, width * .065))
      const minX = Math.max(0, x - radius) / width
      const maxX = Math.min(width, x + radius) / width
      const candidates: MaskPoint[] = []
      for (let letter = 0; letter < pointsByLetter.length; letter++) {
        const regionStart = letter / STROKE_REGION_COUNT
        const regionEnd = (letter + 1) / STROKE_REGION_COUNT
        if (regionEnd < minX || regionStart > maxX) continue
        for (const point of pointsByLetter[letter]) {
          const dx = point.x - x
          const dy = point.y - y
          if (dx * dx + dy * dy > radius * radius) continue
          const cell = `${letter}:${Math.round(point.x / 15)}:${Math.round(point.y / 13)}`
          if (!occupied.has(cell)) candidates.push(point)
        }
      }
      // Each letter owns its own budget so a long sweep cannot spend the whole
      // particle allowance on the first few letters.
      const letterCounts = new Array(pointsByLetter.length).fill(0)
      for (const puff of puffs) letterCounts[puff.letter]++
      for (let count = 0; count < 12 && candidates.length; count++) {
        const choice = Math.floor(Math.random() * candidates.length)
        const point = candidates.splice(choice, 1)[0]
        const cell = `${point.letter}:${Math.round(point.x / 15)}:${Math.round(point.y / 13)}`
        if (occupied.has(cell) || letterCounts[point.letter] >= MAX_PUFFS_PER_LETTER) continue
        occupied.add(cell)
        letterCounts[point.letter]++
        puffs.push({
          x: point.x,
          y: point.y,
          fromX: x,
          fromY: y,
          sprite: Math.floor(Math.random() * sprites.length),
          scale: .92 + Math.random() * .22,
          rotation: (Math.random() - .5) * .55,
          phase: Math.random() * Math.PI * 2,
          born: performance.now(),
          cell,
          letter: point.letter,
        })
      }
      startFrame()
    }

    const handlePointerLeave = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      pointerInside = false
      meltStarted = performance.now()
      startFrame()
    }
    const handlePointerUp = (event: PointerEvent) => {
      if (event.pointerType !== 'touch') return
      pointerInside = false
      meltStarted = performance.now()
      startFrame()
    }
    const handleVisibility = () => {
      visible = document.visibilityState === 'visible'
      if (!visible && raf) {
        cancelAnimationFrame(raf)
        raf = 0
      } else if (visible && puffs.length) startFrame()
    }

    const prepare = async () => {
      await document.fonts.load('900 100px "Nunito"').catch(() => [])
      if (destroyed) return
      fontReady = true
      rebuildMask()
    }
    void prepare()

    const resizeObserver = new ResizeObserver(rebuildMask)
    resizeObserver.observe(wrapper)
    window.addEventListener('resize', rebuildMask)
    wrapper.addEventListener('pointermove', handlePointerMove, { passive: true })
    wrapper.addEventListener('pointerdown', handlePointerMove, { passive: true })
    wrapper.addEventListener('pointerleave', handlePointerLeave, { passive: true })
    wrapper.addEventListener('pointerup', handlePointerUp, { passive: true })
    wrapper.addEventListener('pointercancel', handlePointerUp, { passive: true })
    document.addEventListener('visibilitychange', handleVisibility)
    const intersection = new IntersectionObserver(entries => {
      visible = entries[0]?.isIntersecting ?? false
      if (!visible && raf) {
        cancelAnimationFrame(raf)
        raf = 0
      } else if (visible && puffs.length) startFrame()
    })
    intersection.observe(wrapper)

    return () => {
      destroyed = true
      if (raf) cancelAnimationFrame(raf)
      resizeObserver.disconnect()
      intersection.disconnect()
      window.removeEventListener('resize', rebuildMask)
      wrapper.removeEventListener('pointermove', handlePointerMove)
      wrapper.removeEventListener('pointerdown', handlePointerMove)
      wrapper.removeEventListener('pointerleave', handlePointerLeave)
      wrapper.removeEventListener('pointerup', handlePointerUp)
      wrapper.removeEventListener('pointercancel', handlePointerUp)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  return (
    <div ref={wrapperRef} className="footer-cotton-wordmark relative mx-auto flex w-[min(1280px,calc(100%-32px))] items-center justify-center px-3 py-5">
      <span ref={wordmarkRef} className="block w-full whitespace-nowrap text-center font-black leading-none" style={{ color: '#F7DCE9', fontFamily: 'Nunito, sans-serif', fontSize: 'clamp(18px, 10.5vw, 166px)', fontWeight: 900 }}>FLOSS MAHAL</span>
      <canvas ref={canvasRef} className="footer-cotton-canvas" aria-hidden="true" />
    </div>
  )
}
