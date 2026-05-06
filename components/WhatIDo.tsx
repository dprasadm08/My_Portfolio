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

function CloudIcon() {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
      <defs>
        <linearGradient id="cg1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="50" stroke="url(#cg1)" strokeWidth="1" fill="none" opacity="0.3">
        <animate attributeName="r" values="48;52;48" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx="60" cy="60" r="35" stroke="#4f46e5" strokeWidth="0.5" fill="none" opacity="0.2">
        <animate attributeName="r" values="33;37;33" dur="3s" repeatCount="indefinite" />
      </circle>
      <path d="M40 65c0-11 9-20 20-20s20 9 20 20" stroke="url(#cg1)" strokeWidth="2" fill="none" strokeLinecap="round">
        <animate attributeName="stroke-dashoffset" from="100" to="0" dur="2s" fill="freeze" />
        <animate attributeName="stroke-dasharray" from="0 100" to="100 0" dur="2s" fill="freeze" />
      </path>
      <circle cx="45" cy="50" r="12" stroke="#06b6d4" strokeWidth="1.5" fill="rgba(6,182,212,0.05)">
        <animate attributeName="cy" values="50;47;50" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="65" cy="45" r="15" stroke="#4f46e5" strokeWidth="1.5" fill="rgba(79,70,229,0.05)">
        <animate attributeName="cy" values="45;42;45" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx="78" cy="55" r="10" stroke="#7c3aed" strokeWidth="1.5" fill="rgba(124,58,237,0.05)">
        <animate attributeName="cy" values="55;52;55" dur="3.5s" repeatCount="indefinite" />
      </circle>
      <line x1="50" y1="80" x2="50" y2="95" stroke="#4f46e5" strokeWidth="0.5" opacity="0.3">
        <animate attributeName="opacity" values="0.1;0.5;0.1" dur="2s" repeatCount="indefinite" />
      </line>
      <line x1="60" y1="80" x2="60" y2="100" stroke="#7c3aed" strokeWidth="0.5" opacity="0.3">
        <animate attributeName="opacity" values="0.1;0.5;0.1" dur="2.5s" repeatCount="indefinite" />
      </line>
      <line x1="70" y1="80" x2="70" y2="92" stroke="#06b6d4" strokeWidth="0.5" opacity="0.3">
        <animate attributeName="opacity" values="0.1;0.5;0.1" dur="1.8s" repeatCount="indefinite" />
      </line>
      <rect x="43" y="95" width="14" height="8" rx="2" stroke="#4f46e5" strokeWidth="0.8" fill="rgba(79,70,229,0.1)">
        <animate attributeName="opacity" values="0.3;0.8;0.3" dur="3s" repeatCount="indefinite" />
      </rect>
      <rect x="53" y="98" width="14" height="8" rx="2" stroke="#7c3aed" strokeWidth="0.8" fill="rgba(124,58,237,0.1)">
        <animate attributeName="opacity" values="0.3;0.8;0.3" dur="3.5s" repeatCount="indefinite" />
      </rect>
      <rect x="63" y="92" width="14" height="8" rx="2" stroke="#06b6d4" strokeWidth="0.8" fill="rgba(6,182,212,0.1)">
        <animate attributeName="opacity" values="0.3;0.8;0.3" dur="2.8s" repeatCount="indefinite" />
      </rect>
    </svg>
  )
}

function MicroservicesIcon() {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
      <defs>
        <linearGradient id="mg1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#ec4899" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      {[{ cx: 60, cy: 30 }, { cx: 30, cy: 60 }, { cx: 90, cy: 60 }, { cx: 40, cy: 90 }, { cx: 80, cy: 90 }].map((p, i) => (
        <g key={i}>
          <circle cx={p.cx} cy={p.cy} r="12" stroke="url(#mg1)" strokeWidth="1.5" fill={`rgba(124,58,237,${0.05 + i * 0.02})`}>
            <animate attributeName="r" values="11;13;11" dur={`${3 + i * 0.5}s`} repeatCount="indefinite" />
          </circle>
          <circle cx={p.cx} cy={p.cy} r="4" fill="#7c3aed" opacity="0.4">
            <animate attributeName="opacity" values="0.2;0.6;0.2" dur={`${2 + i * 0.3}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}
      <line x1="60" y1="42" x2="35" y2="52" stroke="#7c3aed" strokeWidth="0.8" opacity="0.3">
        <animate attributeName="opacity" values="0.1;0.5;0.1" dur="2s" repeatCount="indefinite" />
      </line>
      <line x1="60" y1="42" x2="85" y2="52" stroke="#ec4899" strokeWidth="0.8" opacity="0.3">
        <animate attributeName="opacity" values="0.1;0.5;0.1" dur="2.3s" repeatCount="indefinite" />
      </line>
      <line x1="35" y1="70" x2="45" y2="82" stroke="#7c3aed" strokeWidth="0.8" opacity="0.3">
        <animate attributeName="opacity" values="0.1;0.5;0.1" dur="1.8s" repeatCount="indefinite" />
      </line>
      <line x1="85" y1="70" x2="75" y2="82" stroke="#ec4899" strokeWidth="0.8" opacity="0.3">
        <animate attributeName="opacity" values="0.1;0.5;0.1" dur="2.5s" repeatCount="indefinite" />
      </line>
      <line x1="48" y1="88" x2="72" y2="88" stroke="#7c3aed" strokeWidth="0.8" opacity="0.3">
        <animate attributeName="opacity" values="0.1;0.5;0.1" dur="2.1s" repeatCount="indefinite" />
      </line>
      <circle cx="60" cy="60" r="38" stroke="#7c3aed" strokeWidth="0.3" strokeDasharray="4 4" fill="none" opacity="0.15">
        <animateTransform attributeName="transform" type="rotate" from="0 60 60" to="360 60 60" dur="30s" repeatCount="indefinite" />
      </circle>
    </svg>
  )
}

function AIIcon() {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
      <defs>
        <linearGradient id="ag1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      {[20, 35, 50, 65, 80].map((x, i) => (
        <g key={i}>
          {[30, 50, 70, 90].map((y, j) => (
            <circle key={j} cx={x} cy={y} r="3" fill="#06b6d4" opacity={0.1 + (i + j) * 0.04}>
              <animate attributeName="opacity" values={`${0.1 + j * 0.05};${0.5 + j * 0.1};${0.1 + j * 0.05}`} dur={`${2 + i * 0.3}s`} repeatCount="indefinite" />
              <animate attributeName="r" values="2;4;2" dur={`${3 + j * 0.4}s`} repeatCount="indefinite" />
            </circle>
          ))}
        </g>
      ))}
      {[20, 35, 50, 65, 80].map((x, i) => (
        i < 4 ? [30, 50, 70].map((y, j) => (
          <line key={`${i}-${j}`} x1={x} y1={y} x2={x + 15} y2={y + 20} stroke="url(#ag1)" strokeWidth="0.5" opacity="0.2">
            <animate attributeName="opacity" values="0.05;0.3;0.05" dur={`${2.5 + i * 0.2}s`} repeatCount="indefinite" />
          </line>
        )) : null
      ))}
      <circle cx="60" cy="60" r="45" stroke="#06b6d4" strokeWidth="0.5" strokeDasharray="2 6" fill="none" opacity="0.15">
        <animateTransform attributeName="transform" type="rotate" from="0 60 60" to="-360 60 60" dur="25s" repeatCount="indefinite" />
      </circle>
      <path d="M30 100 Q60 85 90 100" stroke="#10b981" strokeWidth="1" fill="none" opacity="0.3">
        <animate attributeName="d" values="M30 100 Q60 85 90 100;M30 100 Q60 95 90 100;M30 100 Q60 85 90 100" dur="4s" repeatCount="indefinite" />
      </path>
    </svg>
  )
}

function DevOpsIcon() {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
      <defs>
        <linearGradient id="dg1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#ef4444" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <path d="M60 20 A40 40 0 0 1 100 60" stroke="url(#dg1)" strokeWidth="2" fill="none" strokeLinecap="round">
        <animate attributeName="stroke-dashoffset" from="200" to="0" dur="3s" repeatCount="indefinite" />
        <animate attributeName="stroke-dasharray" values="0 200;60 140;0 200" dur="3s" repeatCount="indefinite" />
      </path>
      <path d="M100 60 A40 40 0 0 1 60 100" stroke="#f59e0b" strokeWidth="2" fill="none" strokeLinecap="round">
        <animate attributeName="stroke-dashoffset" from="200" to="0" dur="3s" begin="0.5s" repeatCount="indefinite" />
        <animate attributeName="stroke-dasharray" values="0 200;60 140;0 200" dur="3s" begin="0.5s" repeatCount="indefinite" />
      </path>
      <path d="M60 100 A40 40 0 0 1 20 60" stroke="#ef4444" strokeWidth="2" fill="none" strokeLinecap="round">
        <animate attributeName="stroke-dashoffset" from="200" to="0" dur="3s" begin="1s" repeatCount="indefinite" />
        <animate attributeName="stroke-dasharray" values="0 200;60 140;0 200" dur="3s" begin="1s" repeatCount="indefinite" />
      </path>
      <path d="M20 60 A40 40 0 0 1 60 20" stroke="#f59e0b" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6">
        <animate attributeName="stroke-dashoffset" from="200" to="0" dur="3s" begin="1.5s" repeatCount="indefinite" />
        <animate attributeName="stroke-dasharray" values="0 200;60 140;0 200" dur="3s" begin="1.5s" repeatCount="indefinite" />
      </path>
      <circle cx="60" cy="20" r="6" stroke="#f59e0b" strokeWidth="1" fill="rgba(245,158,11,0.1)">
        <animate attributeName="r" values="5;7;5" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="100" cy="60" r="6" stroke="#ef4444" strokeWidth="1" fill="rgba(239,68,68,0.1)">
        <animate attributeName="r" values="5;7;5" dur="2.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="60" cy="100" r="6" stroke="#f59e0b" strokeWidth="1" fill="rgba(245,158,11,0.1)">
        <animate attributeName="r" values="5;7;5" dur="2.2s" repeatCount="indefinite" />
      </circle>
      <circle cx="20" cy="60" r="6" stroke="#ef4444" strokeWidth="1" fill="rgba(239,68,68,0.1)">
        <animate attributeName="r" values="5;7;5" dur="2.8s" repeatCount="indefinite" />
      </circle>
      <text x="57" y="23" fill="#f59e0b" fontSize="7" textAnchor="middle" opacity="0.7">B</text>
      <text x="97" y="63" fill="#ef4444" fontSize="7" textAnchor="middle" opacity="0.7">T</text>
      <text x="57" y="103" fill="#f59e0b" fontSize="7" textAnchor="middle" opacity="0.7">D</text>
      <text x="17" y="63" fill="#ef4444" fontSize="7" textAnchor="middle" opacity="0.7">M</text>
      <animateTransform attributeName="transform" type="rotate" from="0 60 60" to="360 60 60" dur="20s" repeatCount="indefinite" />
    </svg>
  )
}

const services = [
  { title: 'Cloud Architecture', icon: <CloudIcon />, gradient: 'from-indigo-500/10 to-cyan-500/10', border: 'hover:border-cyan-500/30' },
  { title: 'Distributed Systems', icon: <MicroservicesIcon />, gradient: 'from-purple-500/10 to-pink-500/10', border: 'hover:border-purple-500/30' },
  { title: 'AI & ML Integration', icon: <AIIcon />, gradient: 'from-cyan-500/10 to-emerald-500/10', border: 'hover:border-emerald-500/30' },
  { title: 'DevOps & CI/CD', icon: <DevOpsIcon />, gradient: 'from-amber-500/10 to-red-500/10', border: 'hover:border-amber-500/30' },
]

export default function WhatIDo() {
  return (
    <section id="whatido" className="py-32 px-6 relative">
      <div className="glow-line mb-20" />
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="text-sm font-mono text-purple-400 mb-3 tracking-[0.3em] uppercase text-center">Specializations</p>
          <h2 className="text-4xl md:text-6xl font-bold mb-20 text-center">
            What I Do<span className="text-purple-500">.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={Math.min(i + 1, 4)}>
              <div className={`group glass-card rounded-2xl p-8 bg-gradient-to-br ${s.gradient} ${s.border} cursor-default`}>
                <div className="w-32 h-32 mx-auto mb-6 opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
                  {s.icon}
                </div>
                <h3 className="text-xl font-bold text-white text-center group-hover:text-gradient transition-all duration-300">
                  {s.title}
                </h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
