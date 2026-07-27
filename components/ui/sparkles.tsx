'use client'

import React, { useId } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { Particles, ParticlesProvider, useParticlesProvider } from '@tsparticles/react'
import type { Container, Engine, ISourceOptions } from '@tsparticles/engine'
import { loadSlim } from '@tsparticles/slim'
import { cn } from '@/lib/utils'

// Must be a stable reference: @tsparticles/react's ParticlesProvider
// throws if a different init callback is passed after the engine has
// already started loading anywhere in the app.
const initSparklesEngine = async (engine: Engine) => {
  await loadSlim(engine)
}

type ParticlesProps = {
  id?: string
  className?: string
  background?: string
  particleSize?: number
  minSize?: number
  maxSize?: number
  speed?: number
  particleColor?: string
  particleDensity?: number
}

function SparklesParticles(props: ParticlesProps) {
  const {
    id,
    className,
    background = 'transparent',
    minSize = 1,
    maxSize = 3,
    speed = 4,
    particleColor = '#ffffff',
    particleDensity = 120,
  } = props

  const { loaded } = useParticlesProvider()
  const controls = useAnimation()
  const generatedId = useId()

  const particlesLoaded = async (container?: Container) => {
    if (container) {
      controls.start({
        opacity: 1,
        transition: { duration: 1 },
      })
    }
  }

  const options: ISourceOptions = {
    background: {
      color: { value: background },
    },
    fullScreen: { enable: false, zIndex: 1 },
    fpsLimit: 120,
    interactivity: {
      events: {
        onClick: { enable: true, mode: 'push' },
        onHover: { enable: false, mode: 'connect' },
      },
      modes: {
        push: { quantity: 4 },
      },
    },
    particles: {
      color: { value: particleColor },
      move: {
        enable: true,
        direction: 'none',
        speed: { min: 0.1, max: 1 },
        straight: false,
        outModes: { default: 'out' },
      },
      number: {
        density: { enable: true, width: 400, height: 400 },
        value: particleDensity,
      },
      opacity: {
        value: { min: 0.1, max: 1 },
        animation: {
          enable: true,
          speed,
          startValue: 'random',
          sync: false,
        },
      },
      shape: { type: 'circle' },
      size: {
        value: { min: minSize, max: maxSize },
      },
    },
    detectRetina: true,
  }

  return (
    <motion.div animate={controls} className={cn('opacity-0', className)}>
      {loaded && (
        <Particles
          id={id ?? generatedId}
          className="h-full w-full"
          particlesLoaded={particlesLoaded}
          options={options}
        />
      )}
    </motion.div>
  )
}

export function SparklesCore(props: ParticlesProps) {
  return (
    <ParticlesProvider init={initSparklesEngine}>
      <SparklesParticles {...props} />
    </ParticlesProvider>
  )
}
