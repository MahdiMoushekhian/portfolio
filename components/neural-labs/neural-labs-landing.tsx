'use client'

import { useEffect, useRef } from 'react'
import { ShaderBackground } from '@/components/neural-labs/shader-background'
import { CardSpotlight } from '@/components/ui/card-spotlight'

const STACK_ITEMS = [
  { icon: 'terminal', label: 'Python' },
  { icon: 'layers', label: 'PyTorch' },
  { icon: 'analytics', label: 'TensorFlow' },
  { icon: 'database', label: 'SQL' },
  { icon: 'memory', label: 'Scikit-learn' },
  { icon: 'deployed_code', label: 'Docker' },
  { icon: 'account_tree', label: 'Git' },
]

function StackTrack() {
  return (
    <div className="flex gap-24 items-center">
      {STACK_ITEMS.map((item) => (
        <div
          key={item.label}
          className="flex flex-col items-center group cursor-pointer transition-all hover:scale-110"
        >
          <div className="w-16 h-16 flex items-center justify-center mb-2 group-hover:drop-shadow-[0_0_10px_#47d6ff]">
            <span className="material-symbols-outlined text-5xl text-primary-fixed">
              {item.icon}
            </span>
          </div>
          <span className="font-data-mono text-xs uppercase tracking-widest opacity-60">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  )
}

export function NeuralLabsLanding() {
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cursor = cursorRef.current

    const handleMouseMove = (e: MouseEvent) => {
      if (cursor) {
        cursor.style.left = e.clientX + 'px'
        cursor.style.top = e.clientY + 'px'
      }
    }
    document.addEventListener('mousemove', handleMouseMove)

    const handleEnter = () => cursor?.classList.add('cursor-hover')
    const handleLeave = () => cursor?.classList.remove('cursor-hover')
    const hoverTargets = document.querySelectorAll('a, button, .tilt-card, .group')
    hoverTargets.forEach((el) => {
      el.addEventListener('mouseenter', handleEnter)
      el.addEventListener('mouseleave', handleLeave)
    })

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('active')
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )
    const revealEls = document.querySelectorAll('.reveal')
    revealEls.forEach((el) => revealObserver.observe(el))

    const tiltCards = document.querySelectorAll<HTMLElement>('.tilt-card')
    const tiltHandlers = new Map<
      HTMLElement,
      { move: (e: MouseEvent) => void; leave: () => void }
    >()
    tiltCards.forEach((card) => {
      const move = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        const centerX = rect.width / 2
        const centerY = rect.height / 2
        const rotateX = (y - centerY) / 20
        const rotateY = (centerX - x) / 20
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`
      }
      const leave = () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)'
      }
      card.addEventListener('mousemove', move)
      card.addEventListener('mouseleave', leave)
      tiltHandlers.set(card, { move, leave })
    })

    const anchors = document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')
    const handleAnchorClick = function (this: HTMLAnchorElement, e: Event) {
      const id = this.getAttribute('href')
      if (!id || id === '#') return
      const target = document.querySelector(id)
      if (!target) return
      e.preventDefault()
      target.scrollIntoView({ behavior: 'smooth' })
    }
    anchors.forEach((a) => a.addEventListener('click', handleAnchorClick))

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      hoverTargets.forEach((el) => {
        el.removeEventListener('mouseenter', handleEnter)
        el.removeEventListener('mouseleave', handleLeave)
      })
      revealObserver.disconnect()
      tiltCards.forEach((card) => {
        const handlers = tiltHandlers.get(card)
        if (handlers) {
          card.removeEventListener('mousemove', handlers.move)
          card.removeEventListener('mouseleave', handlers.leave)
        }
      })
      anchors.forEach((a) => a.removeEventListener('click', handleAnchorClick))
    }
  }, [])

  return (
    <div className="font-body-md text-body-md overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container">
      <div ref={cursorRef} className="custom-cursor" />

      <ShaderBackground />
      <div className="fixed inset-0 w-full h-full blueprint-grid -z-10 opacity-30" />

      {/* Top Navigation Bar */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 rounded-full px-8 py-4 w-[90%] max-w-5xl z-50 flex justify-between items-center bg-white/10 backdrop-blur-lg border border-white/20 shadow-[0_0_40px_rgba(71,214,255,0.15)] transition-all duration-300">
        <div className="font-headline-lg-mobile text-headline-lg-mobile font-bold text-primary-fixed">
          NEURAL_LABS
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a
            className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-bold border-b-2 border-primary pb-1 transition-all"
            href="#home"
          >
            Home
          </a>
          <a
            className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors"
            href="#about"
          >
            About
          </a>
          <a
            className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors"
            href="#projects"
          >
            Projects
          </a>
          <a
            className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors"
            href="#stack"
          >
            Stack
          </a>
          <a
            className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors"
            href="#contact"
          >
            Contact
          </a>
        </div>
        <button className="bg-primary text-on-primary px-6 py-2 rounded-full font-label-sm uppercase tracking-widest hover:scale-105 transition-all active:scale-95">
          Resume
        </button>
      </nav>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-margin-desktop">
        {/* Hero Section */}
        <section
          className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-gutter pt-32 mb-section-gap"
          id="home"
        >
          <div className="w-full md:w-1/2 flex justify-center reveal">
            <div className="relative group">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/40 transition-all duration-700" />
              <div className="relative w-64 h-64 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-primary/30 p-2 floating">
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/50 animate-[spin_20s_linear_infinite]" />
                <img
                  alt="Profile image of Neural Labs founder"
                  className="w-full h-full object-cover rounded-full"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkiYHEJqcvpwWToToxZVN03evdGmre1OlqtSCVrKOy1TWQDQAv-qcLQaIc2A2B-WhJcJWrXlKD8LkNJuoD4QO08yKoz0HOqvMPITzZcL3xdwluOt7FvM0-2654t1xxzDu5HmDfdZDy_7Lnhn0pOFVIDJP08IQPl-8uI8hYCuDdh9Dg2vp2DMnTeJr1kC0IIckAWV9YN24G6cj63yrhezuyNo-dzOcL-yLmMFKs1_aubXfoUogNg3eePiQSh5Qx72tdhwCphAmMuug"
                />
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2 text-center md:text-left reveal" style={{ transitionDelay: '200ms' }}>
            <h2 className="font-data-mono text-data-mono text-primary mb-4 tracking-[0.3em] uppercase">
              Status: Online | Advanced Intel
            </h2>
            <h1 className="font-headline-xl text-headline-xl mb-6 leading-none">
              <span className="block">NEURAL</span>
              <span className="text-primary-container glitch-text">INTELLIGENCE</span>
            </h1>
            <p className="font-headline-lg text-headline-lg text-on-surface-variant opacity-80 mb-8">
              DATA SCIENTIST | ML ENGINEER
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <button className="bg-primary text-on-primary px-8 py-4 rounded-full font-label-sm uppercase tracking-widest hover:scale-105 transition-all shadow-[0_0_20px_rgba(71,214,255,0.4)]">
                Initiate Contact
              </button>
              <button className="border border-outline px-8 py-4 rounded-full font-label-sm uppercase tracking-widest hover:bg-white/10 transition-all">
                Explore Projects
              </button>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="mb-section-gap" id="about">
          <h2 className="font-headline-lg text-headline-lg mb-16 text-center reveal">
            SYSTEM_PROFILE
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            <CardSpotlight className="reveal h-full" style={{ transitionDelay: '100ms' }}>
              <div className="relative z-20 mb-6 text-primary">
                <span className="material-symbols-outlined text-5xl">school</span>
              </div>
              <h3 className="relative z-20 font-headline-lg text-2xl mb-4 text-white">Education</h3>
              <p className="relative z-20 text-neutral-300 leading-relaxed">
                M.S. in Machine Learning from Stanford University. Focused on deep neural networks and
                cognitive computational modeling. High-fidelity research in transformer architectures.
              </p>
            </CardSpotlight>
            <CardSpotlight className="reveal h-full" style={{ transitionDelay: '300ms' }}>
              <div className="relative z-20 mb-6 text-primary">
                <span className="material-symbols-outlined text-5xl">psychology</span>
              </div>
              <h3 className="relative z-20 font-headline-lg text-2xl mb-4 text-white">Interests</h3>
              <p className="relative z-20 text-neutral-300 leading-relaxed">
                Passionate about Generative AI, Large Language Models, and Reinforcement Learning.
                Obsessed with the intersection of human psychology and artificial consciousness.
              </p>
            </CardSpotlight>
            <CardSpotlight className="reveal h-full" style={{ transitionDelay: '500ms' }}>
              <div className="relative z-20 mb-6 text-primary">
                <span className="material-symbols-outlined text-5xl">rocket_launch</span>
              </div>
              <h3 className="relative z-20 font-headline-lg text-2xl mb-4 text-white">Goals</h3>
              <p className="relative z-20 text-neutral-300 leading-relaxed">
                Architecting the next generation of autonomous systems that bridge the gap between data
                and intuition. Aiming for AGI alignment and ethical deployment of intelligent agents.
              </p>
            </CardSpotlight>
          </div>
        </section>

        {/* Projects Section */}
        <section className="mb-section-gap" id="projects">
          <h2 className="font-headline-lg text-headline-lg mb-16 text-center reveal">CORE_PROJECTS</h2>
          <div className="grid grid-cols-1 gap-16">
            {/* Project 1 */}
            <div className="tilt-card glass-card p-2 rounded-lg reveal overflow-hidden group">
              <div className="flex flex-col lg:flex-row">
                <div className="lg:w-2/5 h-64 lg:h-auto relative">
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/10 transition-all duration-500 z-10" />
                  <img
                    className="w-full h-full object-cover"
                    alt="A cinematic, high-contrast visualization of a deep learning neural network structure with glowing nodes and cyan data streams. The aesthetic is dark and futuristic with a glass-morphism feel, featuring vibrant blue and purple accents against a deep black background."
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9GepfqD4XZ5szg9EV9ejy8kOeJTxN_eiqfPx63ATKNTFtP-7swurxA6elO_xuqI324d-vDX0m455NTEd3CXN8lD4Ep59jTPI5yPStoExSL8ZwaopJZeylUaqpijynViFhIWKjYRzbH2z0QYHZw391aff80xzpvLelmS-H944s-8RIDcvJEYhz0eNaRhlEY5nQFWcjdmqFW3nLe5f8Ve1DqY8h5rYBPc8f_rcGP29oqkNVJClQ-MKW6P9asje6YUqrXR9l6uNEq_c"
                  />
                </div>
                <div className="p-10 lg:w-3/5">
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="bg-primary/10 text-primary font-label-sm text-xs px-3 py-1 rounded-full border border-primary/20">
                      PyTorch
                    </span>
                    <span className="bg-primary/10 text-primary font-label-sm text-xs px-3 py-1 rounded-full border border-primary/20">
                      Computer Vision
                    </span>
                    <span className="bg-primary/10 text-primary font-label-sm text-xs px-3 py-1 rounded-full border border-primary/20">
                      CUDA
                    </span>
                  </div>
                  <h3 className="font-headline-lg text-3xl mb-4">Deep Learning Vision</h3>
                  <p className="text-on-surface-variant mb-8 text-lg">
                    Real-time object detection and segmentation framework utilizing custom
                    YOLOX-inspired architectures for high-speed industrial robotics. Optimized for edge
                    deployment with TensorRT.
                  </p>
                  <a className="inline-flex items-center gap-2 text-primary hover:gap-4 transition-all" href="#">
                    <span className="font-label-sm uppercase tracking-widest">View Repository</span>
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="tilt-card glass-card p-2 rounded-lg reveal overflow-hidden group">
              <div className="flex flex-col lg:flex-row-reverse">
                <div className="lg:w-2/5 h-64 lg:h-auto relative">
                  <div className="absolute inset-0 bg-secondary/20 group-hover:bg-secondary/10 transition-all duration-500 z-10" />
                  <img
                    className="w-full h-full object-cover"
                    alt="A futuristic dashboard interface showing complex 3D data visualizations and predictive graphs. The lighting is low-key with neon purple and magenta glows, reflecting on dark glass surfaces. High-end data analytics and advanced intelligence theme."
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDADnnczFpPaZGzoj6W1_Da1SW1Zsnhme6LOIAbkdSEQTj2S1V9hw6HIFAZN2L0oiEJ00qNe921dIESwCTXTtPiE-Pi5X8NoLy6GwVqeVAJT5yyMu_g5nNz6uIAXjmaCbGN1s7kgXK7dDYPIKlyR25OECaV5PA_bVYpnBo6OYQk2yYfqJIaDcAyAIoHW_zDA56c6O74iQfOaV3_xk27Cc1g4xqFLIG9Ru5eRax98Yll9R8IBEzFGInOsLnUBdtQuNySDTqQH_Q5YSg"
                  />
                </div>
                <div className="p-10 lg:w-3/5 text-right lg:text-left">
                  <div className="flex flex-wrap gap-2 mb-6 justify-end lg:justify-start">
                    <span className="bg-secondary/10 text-secondary font-label-sm text-xs px-3 py-1 rounded-full border border-secondary/20">
                      Scikit-learn
                    </span>
                    <span className="bg-secondary/10 text-secondary font-label-sm text-xs px-3 py-1 rounded-full border border-secondary/20">
                      Pandas
                    </span>
                    <span className="bg-secondary/10 text-secondary font-label-sm text-xs px-3 py-1 rounded-full border border-secondary/20">
                      AWS Lambda
                    </span>
                  </div>
                  <h3 className="font-headline-lg text-3xl mb-4">Predictive Analytics Engine</h3>
                  <p className="text-on-surface-variant mb-8 text-lg">
                    Scalable time-series forecasting engine for global logistics. Reduced delivery
                    variances by 22% using a hybrid LSTM-Prophet approach integrated into a serverless
                    cloud infrastructure.
                  </p>
                  <a className="inline-flex items-center gap-2 text-secondary hover:gap-4 transition-all" href="#">
                    <span className="font-label-sm uppercase tracking-widest">View Repository</span>
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="tilt-card glass-card p-2 rounded-lg reveal overflow-hidden group">
              <div className="flex flex-col lg:flex-row">
                <div className="lg:w-2/5 h-64 lg:h-auto relative">
                  <div className="absolute inset-0 bg-tertiary/20 group-hover:bg-tertiary/10 transition-all duration-500 z-10" />
                  <img
                    className="w-full h-full object-cover"
                    alt="Abstract representation of autonomous intelligence agents as glowing orbs of light connected by golden threads in a digital void. Cyber-circuitry patterns emerge from the darkness. Premium, high-tech, futuristic aesthetic."
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgnzjzkPlyeWGMC_BgHZuyq7llUw8y9gyMcA40jGHenZF4WoMKGK9NG2eC3G1QnKzmdPKvTwwRHjEXBmpuR3u9htPXvIYAfllfy4R_35AlOnQeBRB7IyXig21eZApeyboA2n4INcjcGF-IQrO3DHHZ6UwdnDDXFToT8IYIDbgFWPXFkgEEHnKLFpCdxETNBPwuznabbQJoDI3DhM871A9f9ZmchKLw4csKrpVQDFpDALlLNkfAstTFddmYmRl-wp42gDXameTEPvE"
                  />
                </div>
                <div className="p-10 lg:w-3/5">
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="bg-tertiary/10 text-tertiary font-label-sm text-xs px-3 py-1 rounded-full border border-tertiary/20">
                      OpenAI Gym
                    </span>
                    <span className="bg-tertiary/10 text-tertiary font-label-sm text-xs px-3 py-1 rounded-full border border-tertiary/20">
                      Ray RLib
                    </span>
                    <span className="bg-tertiary/10 text-tertiary font-label-sm text-xs px-3 py-1 rounded-full border border-tertiary/20">
                      Docker
                    </span>
                  </div>
                  <h3 className="font-headline-lg text-3xl mb-4">Autonomous Agent Framework</h3>
                  <p className="text-on-surface-variant mb-8 text-lg">
                    Multi-agent reinforcement learning (MARL) environment for swarm robotics. Developed
                    custom reward shaping algorithms to achieve emergent cooperative behavior in
                    simulated complex terrains.
                  </p>
                  <a className="inline-flex items-center gap-2 text-tertiary hover:gap-4 transition-all" href="#">
                    <span className="font-label-sm uppercase tracking-widest">View Repository</span>
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Stack Section */}
        <section className="mb-section-gap" id="stack">
          <h2 className="font-headline-lg text-headline-lg mb-16 text-center reveal">
            TECHNOLOGY_STACK
          </h2>
          <div className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] overflow-hidden py-10 bg-white/5 backdrop-blur-sm border-y border-white/10">
            <div className="marquee-content gap-24 items-center px-12">
              <StackTrack />
              <StackTrack />
            </div>
          </div>
        </section>

        {/* Resume Section */}
        <section className="mb-section-gap flex justify-center reveal">
          <button className="relative group p-[2px] rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95">
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary-container animate-[spin_4s_linear_infinite] group-hover:animate-[spin_2s_linear_infinite]" />
            <div className="relative bg-background px-12 py-6 rounded-full flex items-center gap-4">
              <span className="font-headline-lg text-2xl uppercase tracking-[0.2em]">
                Download Resume
              </span>
              <span
                className="material-symbols-outlined text-3xl text-primary"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                download
              </span>
            </div>
          </button>
        </section>

        {/* Contact Section */}
        <section className="pb-section-gap reveal" id="contact">
          <h2 className="font-headline-lg text-headline-lg mb-16 text-center">CONNECT_NODES</h2>
          <div className="flex justify-center gap-12 md:gap-24">
            <a className="group text-center" href="#">
              <div className="w-20 h-20 md:w-24 md:h-24 glass-card rounded-2xl flex items-center justify-center mb-4 group-hover:border-primary group-hover:shadow-[0_0_30px_rgba(71,214,255,0.4)] transition-all duration-300">
                <span className="material-symbols-outlined text-5xl opacity-60 group-hover:opacity-100 group-hover:text-primary">
                  code
                </span>
              </div>
              <span className="font-data-mono text-xs opacity-50 uppercase tracking-widest">GitHub</span>
            </a>
            <a className="group text-center" href="#">
              <div className="w-20 h-20 md:w-24 md:h-24 glass-card rounded-2xl flex items-center justify-center mb-4 group-hover:border-primary group-hover:shadow-[0_0_30px_rgba(71,214,255,0.4)] transition-all duration-300">
                <span className="material-symbols-outlined text-5xl opacity-60 group-hover:opacity-100 group-hover:text-primary">
                  link
                </span>
              </div>
              <span className="font-data-mono text-xs opacity-50 uppercase tracking-widest">LinkedIn</span>
            </a>
            <a className="group text-center" href="#">
              <div className="w-20 h-20 md:w-24 md:h-24 glass-card rounded-2xl flex items-center justify-center mb-4 group-hover:border-primary group-hover:shadow-[0_0_30px_rgba(71,214,255,0.4)] transition-all duration-300">
                <span className="material-symbols-outlined text-5xl opacity-60 group-hover:opacity-100 group-hover:text-primary">
                  forum
                </span>
              </div>
              <span className="font-data-mono text-xs opacity-50 uppercase tracking-widest">Discord</span>
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-20 px-6 md:px-margin-desktop bg-surface-container-lowest border-t border-outline-variant/30 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-gutter">
          <div className="font-headline-lg text-headline-lg font-black text-on-surface">
            NEURAL_LABS
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant text-center md:text-left">
            © 2024 NEURAL_LABS. ADVANCED INTELLIGENCE SYSTEMS.
          </p>
          <div className="flex gap-8">
            <a className="text-on-surface-variant hover:text-primary-fixed transition-all active:opacity-80" href="#">
              GitHub
            </a>
            <a className="text-on-surface-variant hover:text-primary-fixed transition-all active:opacity-80" href="#">
              LinkedIn
            </a>
            <a className="text-on-surface-variant hover:text-primary-fixed transition-all active:opacity-80" href="#">
              Discord
            </a>
            <a className="text-on-surface-variant hover:text-primary-fixed transition-all active:opacity-80" href="#">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
