'use client'

import { useRef, useEffect, useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CustomCursor from '@/components/CustomCursor'
import Aurora from '@/components/Aurora'
import TextScramble from '@/components/TextScramble'
import TechStack from '@/components/TechStack'
import HeroPanel from '@/components/HeroPanel'
import HeroConstellation from '@/components/HeroConstellation'
import ArchDiagram from '@/components/ArchDiagram'
import TechMarquee from '@/components/TechMarquee'
import ScrollProgress from '@/components/ScrollProgress'
import { projectVisuals } from '@/components/ProjectVisuals'
import { siteConfig } from '@/config/site'
import { projects } from '@/data/projects'
import { experiences } from '@/data/experience'

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); observer.unobserve(el) } },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return ref
}

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useReveal()
  return <div ref={ref} className={`reveal ${delay > 0 ? `reveal-delay-${delay}` : ''} ${className}`}>{children}</div>
}

function TiltCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const handleMouse = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    if (ref.current) ref.current.style.transform = `perspective(1000px) rotateX(${y * -8}deg) rotateY(${x * 8}deg) translateY(-6px)`
  }
  const handleLeave = () => { if (ref.current) ref.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)' }
  return <div ref={ref} onMouseMove={handleMouse} onMouseLeave={handleLeave} style={{ transition: 'transform 0.2s ease-out' }} className={className}>{children}</div>
}

function CountUp({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting && !started) { setStarted(true); observer.unobserve(el) } }, { threshold: 0.5 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [started])
  useEffect(() => {
    if (!started) return
    let s = 0
    const dur = 2000
    const step = (ts: number) => { if (!s) s = ts; const p = Math.min((ts - s) / dur, 1); setCount(Math.floor((1 - Math.pow(1 - p, 3)) * target)); if (p < 1) requestAnimationFrame(step) }
    requestAnimationFrame(step)
  }, [started, target])
  return <span ref={ref}>{count}{suffix}</span>
}

function MagneticButton({ children, href, className = '' }: { children: React.ReactNode; href?: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const handleMouse = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const x = (e.clientX - rect.left - rect.width / 2) * 0.35
    const y = (e.clientY - rect.top - rect.height / 2) * 0.35
    if (ref.current) ref.current.style.transform = `translate(${x}px, ${y}px)`
  }
  const handleLeave = () => { if (ref.current) ref.current.style.transform = 'translate(0, 0)' }
  return (
    <div ref={ref} onMouseMove={handleMouse} onMouseLeave={handleLeave} className="magnetic-btn">
      {href ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} className={className} data-hover>{children}</a> : <div className={className} data-hover>{children}</div>}
    </div>
  )
}

function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current) { ref.current.style.left = e.clientX + 'px'; ref.current.style.top = e.clientY + 'px' } }
    window.addEventListener('mousemove', h)
    return () => window.removeEventListener('mousemove', h)
  }, [])
  return <div ref={ref} className="cursor-glow" />
}

function HeroSection() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLHeadingElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let mouseX = 0, mouseY = 0
    let nameX = 0, nameY = 0, bdX = 0, bdY = 0
    let raf = 0

    const onMove = (e: MouseEvent) => {
      const wrap = wrapRef.current
      if (!wrap) return
      const rect = wrap.getBoundingClientRect()
      mouseX = (e.clientX - rect.left) / rect.width - 0.5
      mouseY = (e.clientY - rect.top) / rect.height - 0.5
    }

    const animate = () => {
      // Smooth lerp toward target
      nameX += (mouseX * 18 - nameX) * 0.08
      nameY += (mouseY * 12 - nameY) * 0.08
      bdX += (mouseX * -30 - bdX) * 0.05
      bdY += (mouseY * -20 - bdY) * 0.05

      if (nameRef.current) {
        nameRef.current.style.transform = `translate3d(${nameX}px, ${nameY}px, 0)`
      }
      if (backdropRef.current) {
        backdropRef.current.style.transform = `translate3d(${bdX}px, ${bdY}px, 0)`
      }
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)
    window.addEventListener('mousemove', onMove)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <section
      id="hero"
      ref={wrapRef}
      className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden"
    >
      {/* Constellation network background */}
      <HeroConstellation />

      {/* Massive backdrop typography */}
      <div
        ref={backdropRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        style={{ willChange: 'transform' }}
      >
        <span
          className="font-bold leading-none whitespace-nowrap"
          style={{
            fontSize: 'clamp(20rem, 45vw, 50rem)',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(245, 158, 11, 0.05)',
            letterSpacing: '-0.05em',
          }}
        >
          BUILDING.
        </span>
      </div>

      {/* Crosshair corners */}
      <div className="absolute top-24 left-6 hidden lg:block">
        <div className="w-3 h-3 border-l border-t border-amber-500/40" />
      </div>
      <div className="absolute top-24 right-6 hidden lg:block">
        <div className="w-3 h-3 border-r border-t border-amber-500/40 ml-auto" />
      </div>
      <div className="absolute bottom-6 left-6 hidden lg:block">
        <div className="w-3 h-3 border-l border-b border-amber-500/40" />
      </div>
      <div className="absolute bottom-6 right-6 hidden lg:block">
        <div className="w-3 h-3 border-r border-b border-amber-500/40 ml-auto" />
      </div>

      {/* Vertical metadata left */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden xl:block">
        <div
          className="font-mono text-[10px] text-cream-400 tracking-[0.4em]"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          PORTFOLIO · 2026 · DPM
        </div>
      </div>

      {/* Floating panel right */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:block hero-delay-5 z-10">
        <HeroPanel />
      </div>

      {/* Center content */}
      <div className="relative max-w-5xl mx-auto text-center z-10">
        <p className="hero-delay-1 text-xs md:text-sm font-mono text-amber-500 mb-8 tracking-[0.4em] uppercase flex items-center justify-center gap-3 min-h-[1.5em]">
          <span className="opacity-60">/</span>
          <TextScramble
            texts={[
              'Senior Software Engineer',
              'Cloud Architect',
              'Distributed Systems',
              'AI Integration Engineer',
              'Backend Specialist',
            ]}
            interval={3500}
          />
          <span className="opacity-60">/</span>
        </p>

        <h1
          ref={nameRef}
          className="hero-delay-2 text-7xl md:text-8xl lg:text-[10rem] font-bold tracking-tight mb-6 leading-[0.85] text-cream-50"
          style={{ willChange: 'transform' }}
        >
          D Prasad <span className="text-stroke hero-glow">M</span>
        </h1>

        <p className="hero-delay-3 text-base md:text-lg text-cream-300 max-w-xl mx-auto mb-14 leading-relaxed">
          I build cloud-native, distributed systems
          <br className="hidden md:block" />
          {' '}that scale to millions.
        </p>

        <div className="hero-delay-4 flex flex-wrap gap-4 justify-center items-center">
          <MagneticButton
            href="#whatido"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-amber-500 text-ink-950 font-semibold hover:bg-amber-400 transition-all duration-300"
          >
            See How I Build
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </MagneticButton>
          <MagneticButton
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-cream-200/15 text-cream-200 hover:border-amber-500/50 hover:text-amber-400 transition-all duration-300"
          >
            Get in Touch
          </MagneticButton>
        </div>
      </div>

      {/* Bottom command bar */}
      <div className="hero-delay-5 absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-8 text-cream-400 text-[10px] font-mono uppercase tracking-[0.25em] z-10">
        <div className="flex items-center gap-2">
          <span className="w-1 h-1 rounded-full bg-amber-500 pulse-amber" />
          <span>Scroll</span>
        </div>
        <div className="w-px h-4 bg-cream-200/15" />
        <div className="hidden md:block">06+ YRS</div>
        <div className="w-px h-4 bg-cream-200/15 hidden md:block" />
        <div className="hidden md:block">DALLAS · TX</div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 hero-delay-5 z-10">
        <div className="scroll-indicator w-5 h-9 rounded-full border border-cream-200/15 flex items-start justify-center p-1 mx-auto">
          <div className="w-0.5 h-1.5 rounded-full bg-amber-500" />
        </div>
      </div>
    </section>
  )
}

function ChapterHeader({ num, label, title }: { num: string; label: string; title: React.ReactNode }) {
  return (
    <Reveal>
      <div className="flex items-baseline gap-6 mb-4">
        <span className="font-mono text-xs text-amber-500 tracking-[0.3em]">{num}</span>
        <p className="text-sm font-mono text-cream-300 tracking-[0.3em] uppercase">{label}</p>
      </div>
      <h2 className="text-4xl md:text-6xl font-bold text-cream-50 mb-16">
        {title}<span className="text-amber-500">.</span>
      </h2>
    </Reveal>
  )
}

export default function Home() {
  const Visuals = projectVisuals

  return (
    <>
      <CustomCursor />
      <Aurora />
      <CursorGlow />
      <Header />
      <ScrollProgress />

      <main className="relative z-10">
        {/* ═══════════ HERO ═══════════ */}
        <HeroSection />


        {/* ═══════════ TECH MARQUEE ═══════════ */}
        <TechMarquee />

        {/* ═══════════ STATS ═══════════ */}
        <section className="py-24 px-6 relative">
          <div className="max-w-6xl mx-auto">
            <Reveal>
              <div className="flex items-baseline gap-6 mb-4">
                <span className="font-mono text-xs text-amber-500 tracking-[0.3em]">01</span>
                <p className="text-sm font-mono text-cream-300 tracking-[0.3em] uppercase">Impact</p>
              </div>
            </Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              {[
                { value: 6, suffix: '+', label: 'Years' },
                { value: 40, suffix: '%', label: 'Faster APIs' },
                { value: 99, suffix: '.9%', label: 'Uptime' },
                { value: 30, suffix: '%', label: 'Faster Scale' },
              ].map((stat, i) => (
                <Reveal key={stat.label} delay={i}>
                  <div className="border-l border-cream-200/10 pl-6 group hover:border-amber-500/50 transition-colors duration-300">
                    <div className="text-5xl md:text-7xl font-bold stat-number mb-2 group-hover:text-amber-grad transition-all duration-300">
                      <CountUp target={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="text-xs text-cream-400 uppercase tracking-[0.25em]">{stat.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ ARCHITECTURE DIAGRAM ═══════════ */}
        <ArchDiagram />

        {/* ═══════════ PROJECTS ═══════════ */}
        <section id="projects" className="py-32 px-6 relative">
          <div className="glow-line mb-20" />
          <div className="max-w-6xl mx-auto">
            <ChapterHeader num="03" label="Selected Work" title="Projects" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.map((project, i) => {
                const Viz = Visuals[i] || Visuals[0]
                return (
                  <Reveal key={project.id} delay={Math.min(i + 1, 4)}>
                    <TiltCard className="project-card group h-full">
                      <div className="relative h-56 overflow-hidden bg-ink-900 border-b border-cream-200/5">
                        <div className="absolute inset-0 p-8 flex items-center justify-center">
                          <Viz />
                        </div>
                        <div className="absolute top-4 right-4 font-mono text-xs text-cream-400 tracking-wider">
                          {String(i + 1).padStart(2, '0')}
                        </div>
                      </div>
                      <div className="p-7 relative">
                        <h3 className="text-xl font-bold text-cream-50 mb-4 group-hover:text-amber-400 transition-colors duration-300">
                          {project.title}
                        </h3>
                        <div className="flex flex-wrap gap-2 mb-5">
                          {project.tags.slice(0, 5).map((tag) => (
                            <span key={tag} className="text-xs px-3 py-1 rounded-full bg-cream-200/3 text-cream-300 border border-cream-200/8 group-hover:border-amber-500/20 transition-colors duration-300">
                              {tag}
                            </span>
                          ))}
                        </div>
                        {project.githubLink && (
                          <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-cream-400 hover:text-amber-400 transition-colors" data-hover>
                            View on GitHub
                            <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          </a>
                        )}
                      </div>
                    </TiltCard>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* ═══════════ TECH STACK ═══════════ */}
        <TechStack />

        {/* ═══════════ EXPERIENCE ═══════════ */}
        <section id="experience" className="py-32 px-6 relative">
          <div className="glow-line mb-20" />
          <div className="max-w-4xl mx-auto">
            <ChapterHeader num="05" label="Journey" title="Experience" />

            <div className="relative">
              <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-amber-500/40 via-amber-500/20 to-transparent" />

              {experiences.map((exp, i) => (
                <Reveal key={exp.id} delay={i + 1}>
                  <div className="relative pl-8 md:pl-20 pb-16 last:pb-0">
                    <div className="timeline-dot md:left-8" />
                    <div className="glass-card rounded-2xl p-8">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-cream-50">{exp.position}</h3>
                          <p className="text-amber-400 font-medium">{exp.company}</p>
                        </div>
                        <p className="text-sm text-cream-400 font-mono mt-2 md:mt-0">{exp.duration}</p>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-4">
                        {exp.technologies.slice(0, 8).map((tech) => (
                          <span key={tech} className="text-xs px-3 py-1 rounded-full bg-cream-200/3 text-cream-300 border border-cream-200/8">{tech}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}

              <Reveal delay={3}>
                <div className="relative pl-8 md:pl-20">
                  <div className="timeline-dot md:left-8" />
                  <div className="glass-card rounded-2xl p-8">
                    <h3 className="text-xl font-bold text-cream-50">M.S. Computer Science</h3>
                    <p className="text-amber-400 font-medium">Webster University</p>
                    <p className="text-sm text-cream-400 font-mono mt-2">Graduated Oct 2024</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ═══════════ CONTACT ═══════════ */}
        <section id="contact" className="py-32 px-6 relative">
          <div className="glow-line mb-20" />
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <div className="flex items-baseline gap-6 mb-4 justify-center">
                <span className="font-mono text-xs text-amber-500 tracking-[0.3em]">06</span>
                <p className="text-sm font-mono text-cream-300 tracking-[0.3em] uppercase">Contact</p>
              </div>
              <h2 className="text-5xl md:text-7xl font-bold mb-8 text-cream-50">
                Let&apos;s build
                <br />
                <span className="text-amber-grad hero-glow">something real</span>
                <span className="text-amber-500">.</span>
              </h2>
              <p className="text-base text-cream-300 mb-14 max-w-xl mx-auto">
                Open to opportunities and collaborations.
              </p>
            </Reveal>
            <Reveal delay={1}>
              <div className="flex flex-col sm:flex-row gap-5 justify-center mb-16">
                <MagneticButton href={`mailto:${siteConfig.email}`} className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-full bg-amber-500 text-ink-950 font-semibold text-lg hover:bg-amber-400 transition-all duration-300">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  {siteConfig.email}
                </MagneticButton>
              </div>
            </Reveal>
            <Reveal delay={2}>
              <div className="flex gap-6 justify-center">
                <MagneticButton href={siteConfig.social.github} className="w-14 h-14 rounded-full border border-cream-200/15 flex items-center justify-center text-cream-300 hover:text-amber-400 hover:border-amber-500/50 transition-all duration-300">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                </MagneticButton>
                <MagneticButton href={siteConfig.social.linkedin} className="w-14 h-14 rounded-full border border-cream-200/15 flex items-center justify-center text-cream-300 hover:text-amber-400 hover:border-amber-500/50 transition-all duration-300">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </MagneticButton>
              </div>
            </Reveal>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}
