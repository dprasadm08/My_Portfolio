'use client'

import { useState, useEffect, useRef } from 'react'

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

const nodes = [
  { id: 'client', x: 80, y: 200, w: 120, h: 60, label: 'Clients', sublabel: 'Web · Mobile' },
  { id: 'gateway', x: 270, y: 200, w: 130, h: 60, label: 'API Gateway', sublabel: 'OAuth2 · JWT' },
  { id: 'svc1', x: 470, y: 100, w: 130, h: 55, label: 'Auth Service', sublabel: 'Spring Boot' },
  { id: 'svc2', x: 470, y: 200, w: 130, h: 55, label: 'Core Service', sublabel: 'Java · gRPC' },
  { id: 'svc3', x: 470, y: 300, w: 130, h: 55, label: 'AI Service', sublabel: 'Python · BERT' },
  { id: 'kafka', x: 670, y: 200, w: 110, h: 60, label: 'Kafka', sublabel: 'Event Bus' },
  { id: 'db1', x: 850, y: 100, w: 120, h: 55, label: 'PostgreSQL', sublabel: 'Primary' },
  { id: 'db2', x: 850, y: 200, w: 120, h: 55, label: 'MongoDB', sublabel: 'Documents' },
  { id: 'db3', x: 850, y: 300, w: 120, h: 55, label: 'Hadoop/Hive', sublabel: 'Analytics' },
]

const lines = [
  { from: 'client', to: 'gateway' },
  { from: 'gateway', to: 'svc1' },
  { from: 'gateway', to: 'svc2' },
  { from: 'gateway', to: 'svc3' },
  { from: 'svc1', to: 'kafka' },
  { from: 'svc2', to: 'kafka' },
  { from: 'svc3', to: 'kafka' },
  { from: 'kafka', to: 'db1' },
  { from: 'kafka', to: 'db2' },
  { from: 'kafka', to: 'db3' },
]

function getNode(id: string) {
  return nodes.find(n => n.id === id)!
}

function lineCoords(fromId: string, toId: string) {
  const a = getNode(fromId)
  const b = getNode(toId)
  return {
    x1: a.x + a.w,
    y1: a.y + a.h / 2,
    x2: b.x,
    y2: b.y + b.h / 2,
  }
}

export default function ArchDiagram() {
  const [activeNode, setActiveNode] = useState<string | null>(null)
  const [packetTime, setPacketTime] = useState(0)

  useEffect(() => {
    let raf: number
    let start: number | null = null
    const animate = (ts: number) => {
      if (!start) start = ts
      setPacketTime(((ts - start) / 2500) % 1)
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <section id="whatido" className="py-32 px-6 relative">
      <div className="glow-line mb-20" />
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex items-baseline gap-6 mb-4">
            <span className="font-mono text-xs text-amber-500 tracking-[0.3em]">02</span>
            <p className="text-sm font-mono text-cream-300 tracking-[0.3em] uppercase">Architecture I Build</p>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-cream-50">
            Systems<span className="text-amber-500">.</span>
          </h2>
          <p className="text-cream-300 text-base max-w-xl mb-16">
            Cloud-native, event-driven, secure by design.
          </p>
        </Reveal>

        <Reveal delay={1}>
          <div className="glass-card rounded-2xl p-6 md:p-10 overflow-x-auto">
            <svg viewBox="0 0 1000 400" className="w-full" style={{ minWidth: 800 }}>
              <defs>
                {lines.map((line, i) => {
                  const c = lineCoords(line.from, line.to)
                  return (
                    <path
                      key={`path-${i}`}
                      id={`path-${i}`}
                      d={`M ${c.x1} ${c.y1} Q ${(c.x1 + c.x2) / 2} ${c.y1}, ${(c.x1 + c.x2) / 2} ${(c.y1 + c.y2) / 2} T ${c.x2} ${c.y2}`}
                      fill="none"
                    />
                  )
                })}
              </defs>

              {/* Connection lines */}
              {lines.map((line, i) => {
                const c = lineCoords(line.from, line.to)
                return (
                  <path
                    key={`line-${i}`}
                    d={`M ${c.x1} ${c.y1} Q ${(c.x1 + c.x2) / 2} ${c.y1}, ${(c.x1 + c.x2) / 2} ${(c.y1 + c.y2) / 2} T ${c.x2} ${c.y2}`}
                    className="arch-line"
                  />
                )
              })}

              {/* Animated packets */}
              {lines.map((line, i) => {
                const offset = (packetTime + i * 0.1) % 1
                return (
                  <circle
                    key={`packet-${i}`}
                    r="3"
                    className="packet"
                  >
                    <animateMotion
                      dur="2.5s"
                      repeatCount="indefinite"
                      begin={`${i * 0.25}s`}
                    >
                      <mpath href={`#path-${i}`} />
                    </animateMotion>
                  </circle>
                )
              })}

              {/* Nodes */}
              {nodes.map((node) => (
                <g
                  key={node.id}
                  onMouseEnter={() => setActiveNode(node.id)}
                  onMouseLeave={() => setActiveNode(null)}
                  style={{ cursor: 'none' }}
                  data-hover
                >
                  <rect
                    x={node.x}
                    y={node.y}
                    width={node.w}
                    height={node.h}
                    rx="8"
                    className={`arch-node ${activeNode === node.id ? 'active' : ''}`}
                  />
                  <text
                    x={node.x + node.w / 2}
                    y={node.y + node.h / 2 - 4}
                    textAnchor="middle"
                    fill="#f5f5f0"
                    fontSize="13"
                    fontWeight="600"
                    style={{ pointerEvents: 'none' }}
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x + node.w / 2}
                    y={node.y + node.h / 2 + 12}
                    textAnchor="middle"
                    fill="#a8a29e"
                    fontSize="10"
                    fontFamily="monospace"
                    style={{ pointerEvents: 'none' }}
                  >
                    {node.sublabel}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </Reveal>

        <Reveal delay={2}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {[
              { label: 'Cloud-Native', detail: 'AWS · K8s' },
              { label: 'Event-Driven', detail: 'Kafka · SNS/SQS' },
              { label: 'Secure', detail: 'OAuth2 · JWT' },
              { label: 'Observable', detail: 'CloudWatch' },
            ].map((p) => (
              <div key={p.label} className="glass-card rounded-xl px-5 py-4">
                <p className="text-cream-50 font-semibold text-sm">{p.label}</p>
                <p className="text-cream-400 text-xs font-mono mt-1">{p.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
