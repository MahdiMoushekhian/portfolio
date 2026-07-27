'use client'

import { useState } from 'react'
import { CanvasRevealEffect } from '@/components/ui/canvas-reveal-effect'
import { cn } from '@/lib/utils'

export function CardSpotlight({
  children,
  radius = 350,
  color = '#262626',
  className,
  ...props
}: {
  radius?: number
  color?: string
  children: React.ReactNode
} & React.HTMLAttributes<HTMLDivElement>) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent<HTMLDivElement>) {
    const { left, top } = currentTarget.getBoundingClientRect()
    setMousePosition({ x: clientX - left, y: clientY - top })
  }

  const [isHovering, setIsHovering] = useState(false)
  const handleMouseEnter = () => setIsHovering(true)
  const handleMouseLeave = () => setIsHovering(false)

  return (
    <div
      className={cn(
        'group/spotlight p-10 rounded-md relative border border-neutral-800 bg-black',
        className
      )}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      <div
        className="pointer-events-none absolute z-0 -inset-px rounded-md opacity-0 transition duration-300 group-hover/spotlight:opacity-100"
        style={{
          backgroundColor: color,
          maskImage: `radial-gradient(${radius}px circle at ${mousePosition.x}px ${mousePosition.y}px, white, transparent 80%)`,
          WebkitMaskImage: `radial-gradient(${radius}px circle at ${mousePosition.x}px ${mousePosition.y}px, white, transparent 80%)`,
        }}
      >
        {isHovering && (
          <CanvasRevealEffect
            animationSpeed={5}
            containerClassName="bg-transparent absolute inset-0 pointer-events-none"
            colors={[
              [0, 210, 255],
              [237, 177, 255],
            ]}
            dotSize={3}
          />
        )}
      </div>
      {children}
    </div>
  )
}
