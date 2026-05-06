'use client'

import { useRef, useEffect } from 'react'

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

interface Tech {
  name: string
  years: number
  level: number // 1-5
  category: string
}

// Hero techs (large cells)
const heroTechs: Tech[] = [
  { name: 'Java', years: 6, level: 5, category: 'Language' },
  { name: 'AWS', years: 5, level: 5, category: 'Cloud' },
  { name: 'Kubernetes', years: 4, level: 4, category: 'Infra' },
]

// Mid-tier (medium cells)
const midTechs: Tech[] = [
  { name: 'Spring Boot', years: 6, level: 5, category: 'Framework' },
  { name: 'Python', years: 4, level: 4, category: 'Language' },
  { name: 'Docker', years: 5, level: 5, category: 'Infra' },
  { name: 'Kafka', years: 4, level: 4, category: 'Stream' },
  { name: 'Terraform', years: 3, level: 4, category: 'IaC' },
  { name: 'PostgreSQL', years: 5, level: 4, category: 'Data' },
]

// Supporting (small chips)
const supportingTechs = [
  'MongoDB', 'Hadoop', 'Hive', 'Storm', 'Jenkins', 'GitHub Actions',
  'GitLab CI', 'OAuth2', 'JWT', 'gRPC', 'REST', 'WebSocket',
  'SageMaker', 'BERT', 'LangChain', 'OpenAI', 'TypeScript', 'Microservices',
]

function ProficiencyBar({ level }: { level: number }) {
  return (
    <div className="flex gap-1 mt-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className="h-1 flex-1 rounded-full"
          style={{
            background: i < level ? '#f59e0b' : 'rgba(255, 250, 240, 0.08)',
            transition: `all 0.4s ease ${i * 0.08}s`,
          }}
        />
      ))}
    </div>
  )
}

function HeroCell({ tech }: { tech: Tech }) {
  return (
    <div className="group relative glass-card rounded-2xl p-6 h-full overflow-hidden cursor-none" data-hover>
      <div
        className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: 'radial-gradient(circle, rgba(245, 158, 11, 0.15), transparent 70%)' }}
      />
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <span className="font-mono text-[10px] text-cream-400 tracking-[0.2em] uppercase">{tech.category}</span>
          <span className="font-mono text-xs text-amber-500">{tech.years}y</span>
        </div>
        <h3 className="text-2xl font-bold text-cream-50 mb-1 group-hover:text-amber-400 transition-colors duration-300">
          {tech.name}
        </h3>
        <ProficiencyBar level={tech.level} />
      </div>
    </div>
  )
}

function MidCell({ tech }: { tech: Tech }) {
  return (
    <div className="group relative glass-card rounded-xl p-5 h-full cursor-none" data-hover>
      <div className="flex items-start justify-between mb-2">
        <span className="font-mono text-[9px] text-cream-400 tracking-[0.2em] uppercase">{tech.category}</span>
        <span className="font-mono text-[10px] text-amber-500/70">{tech.years}y</span>
      </div>
      <h4 className="text-base font-semibold text-cream-50 group-hover:text-amber-400 transition-colors duration-300">
        {tech.name}
      </h4>
      <ProficiencyBar level={tech.level} />
    </div>
  )
}

export default function TechStack() {
  return (
    <section id="skills" className="py-32 px-6 relative">
      <div className="glow-line mb-20" />
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex items-baseline gap-6 mb-4">
            <span className="font-mono text-xs text-amber-500 tracking-[0.3em]">04</span>
            <p className="text-sm font-mono text-cream-300 tracking-[0.3em] uppercase">Toolbox</p>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-cream-50 mb-4">
            Stack<span className="text-amber-500">.</span>
          </h2>
          <p className="text-cream-300 text-base max-w-xl mb-16">
            Battle-tested across production systems.
          </p>
        </Reveal>

        {/* Hero tier — 3 large cells */}
        <Reveal delay={1}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            {heroTechs.map((tech) => (
              <HeroCell key={tech.name} tech={tech} />
            ))}
          </div>
        </Reveal>

        {/* Mid tier — 6 medium cells */}
        <Reveal delay={2}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
            {midTechs.map((tech) => (
              <MidCell key={tech.name} tech={tech} />
            ))}
          </div>
        </Reveal>

        {/* Supporting — chips */}
        <Reveal delay={3}>
          <div className="border-t border-cream-200/5 pt-8">
            <p className="font-mono text-xs text-cream-400 tracking-[0.2em] uppercase mb-5">
              <span className="text-amber-500/60">+</span> Also Working With
            </p>
            <div className="flex flex-wrap gap-2">
              {supportingTechs.map((tech, i) => (
                <span
                  key={tech}
                  className="skill-orb"
                  data-hover
                  style={{
                    animation: `heroFadeUp 0.5s ease-out ${i * 0.04}s both`,
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Stats footer */}
        <Reveal delay={4}>
          <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-cream-200/5">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-cream-50 stat-number">25<span className="text-amber-500">+</span></div>
              <p className="text-xs text-cream-400 font-mono tracking-[0.15em] uppercase mt-1">Technologies</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-cream-50 stat-number">4<span className="text-amber-500">+</span></div>
              <p className="text-xs text-cream-400 font-mono tracking-[0.15em] uppercase mt-1">Cloud Providers</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-cream-50 stat-number">100<span className="text-amber-500">%</span></div>
              <p className="text-xs text-cream-400 font-mono tracking-[0.15em] uppercase mt-1">Production-Ready</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
