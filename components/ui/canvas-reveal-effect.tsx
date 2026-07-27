'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

interface CanvasRevealEffectProps {
  animationSpeed?: number
  opacities?: number[]
  colors?: number[][]
  containerClassName?: string
  dotSize?: number
  showGradient?: boolean
}

export function CanvasRevealEffect({
  animationSpeed = 5,
  opacities = [0.3, 0.3, 0.3, 0.5, 0.5, 0.5, 0.8, 0.8, 0.8, 1],
  colors = [[0, 255, 255]],
  containerClassName,
  dotSize = 3,
  showGradient = true,
}: CanvasRevealEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const totalSize = dotSize * 4

    function resize() {
      if (!canvas) return
      const parent = canvas.parentElement
      const w = parent?.clientWidth ?? canvas.clientWidth
      const h = parent?.clientHeight ?? canvas.clientHeight
      const dpr = window.devicePixelRatio || 1
      canvas.width = w * dpr
      canvas.height = h * dpr
    }
    resize()

    let resizeObserver: ResizeObserver | undefined
    if (canvas.parentElement && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(resize)
      resizeObserver.observe(canvas.parentElement)
    }

    function random(x: number, y: number) {
      const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453
      return s - Math.floor(s)
    }

    let rafId = 0
    const start = performance.now()

    function render(now: number) {
      if (!ctx || !canvas) return
      const dpr = window.devicePixelRatio || 1
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const t = ((now - start) / 1000) * animationSpeed

      const cols = Math.ceil(canvas.width / (totalSize * dpr))
      const rows = Math.ceil(canvas.height / (totalSize * dpr))
      const freq = 5

      for (let cx = 0; cx < cols; cx++) {
        for (let cy = 0; cy < rows; cy++) {
          const showOffset = random(cx, cy)
          const rand = random(cx * Math.floor(t / freq + showOffset + freq), cy)
          const opacityIndex = Math.min(
            Math.floor(rand * opacities.length),
            opacities.length - 1
          )
          const opacity = opacities[opacityIndex]
          const colorIndex = Math.min(Math.floor(showOffset * colors.length), colors.length - 1)
          const [r, g, b] = colors[colorIndex]

          const x = cx * totalSize * dpr
          const y = cy * totalSize * dpr
          const size = (dotSize * dpr) / 2

          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${opacity})`
          ctx.beginPath()
          ctx.arc(x + size, y + size, size, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      rafId = requestAnimationFrame(render)
    }
    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      resizeObserver?.disconnect()
    }
  }, [animationSpeed, colors, dotSize, opacities])

  return (
    <div className={cn('h-full relative w-full', containerClassName)}>
      <canvas ref={canvasRef} className="h-full w-full" />
      {showGradient && <div className="absolute inset-0 bg-gradient-to-t from-black to-[84%]" />}
    </div>
  )
}
