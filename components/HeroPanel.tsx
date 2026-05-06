'use client'

import { useEffect, useRef, useState } from 'react'

function pad(n: number) { return n.toString().padStart(2, '0') }

function Sparkline() {
  const [points, setPoints] = useState<number[]>(() =>
    Array.from({ length: 30 }, () => 30 + Math.random() * 40)
  )

  useEffect(() => {
    const id = setInterval(() => {
      setPoints((p) => {
        const next = [...p.slice(1)]
        const last = p[p.length - 1]
        const drift = (Math.random() - 0.5) * 25
        const value = Math.max(15, Math.min(85, last + drift))
        next.push(value)
        return next
      })
    }, 280)
    return () => clearInterval(id)
  }, [])

  const w = 220
  const h = 50
  const step = w / (points.length - 1)
  const path = points.map((v, i) => `${i === 0 ? 'M' : 'L'} ${i * step} ${h - (v / 100) * h}`).join(' ')
  const fillPath = `${path} L ${w} ${h} L 0 ${h} Z`
  const last = points[points.length - 1]

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-12">
      <defs>
        <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={fillPath} fill="url(#spark-fill)" />
      <path d={path} stroke="#f59e0b" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={w} cy={h - (last / 100) * h} r="2.5" fill="#fbbf24">
        <animate attributeName="r" values="2;4;2" dur="1.2s" repeatCount="indefinite" />
      </circle>
      <circle cx={w} cy={h - (last / 100) * h} r="6" fill="#fbbf24" opacity="0.2">
        <animate attributeName="r" values="4;10;4" dur="1.2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.4;0;0.4" dur="1.2s" repeatCount="indefinite" />
      </circle>
    </svg>
  )
}

export default function HeroPanel() {
  const [time, setTime] = useState<{ h: string; m: string; s: string; date: string } | null>(null)
  const [frame, setFrame] = useState(0)

  useEffect(() => {
    const update = () => {
      const d = new Date()
      setTime({
        h: pad(d.getHours()),
        m: pad(d.getMinutes()),
        s: pad(d.getSeconds()),
        date: d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit' }).toUpperCase(),
      })
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const id = setInterval(() => {
      setFrame((f) => (f + 1) % 999999)
    }, 100)
    return () => clearInterval(id)
  }, [])

  if (!time) return null

  return (
    <div className="glass-card rounded-xl p-5 w-[280px] font-mono text-[11px] text-cream-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-cream-200/5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-500 pulse-amber" />
          <span className="text-cream-400 tracking-[0.2em]">SYS_ONLINE</span>
        </div>
        <span className="text-cream-400/60 tabular-nums">f.{frame.toString().padStart(6, '0')}</span>
      </div>

      {/* Live activity sparkline */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <p className="text-[9px] text-cream-400/60 tracking-[0.25em]">BUILD_PULSE</p>
          <p className="text-[10px] text-amber-500 tabular-nums">live</p>
        </div>
        <Sparkline />
      </div>

      {/* Time */}
      <div className="mb-4 pb-4 border-b border-cream-200/5">
        <p className="text-[9px] text-cream-400/60 tracking-[0.25em] mb-1">LOCAL_TIME</p>
        <div className="flex items-baseline gap-1 text-cream-50 text-2xl font-bold tabular-nums">
          <span>{time.h}</span>
          <span className="text-amber-500/60">:</span>
          <span>{time.m}</span>
          <span className="text-amber-500/40 text-sm">:{time.s}</span>
        </div>
        <p className="text-[10px] text-cream-400 tracking-[0.15em] mt-1">{time.date} · CST</p>
      </div>

      {/* Currently */}
      <div className="mb-4">
        <p className="text-[9px] text-cream-400/60 tracking-[0.25em] mb-2">CURRENTLY_BUILDING</p>
        <div className="text-cream-50 leading-relaxed text-[12px]">
          Event-driven services
          <br />
          <span className="text-amber-500/80">@ Fidelity Investments</span>
        </div>
      </div>

      {/* Coordinates */}
      <div className="grid grid-cols-2 gap-3 pb-4 border-b border-cream-200/5">
        <div>
          <p className="text-[9px] text-cream-400/60 tracking-[0.25em] mb-1">LAT</p>
          <p className="text-cream-50 tabular-nums text-[11px]">32.7767°N</p>
        </div>
        <div>
          <p className="text-[9px] text-cream-400/60 tracking-[0.25em] mb-1">LON</p>
          <p className="text-cream-50 tabular-nums text-[11px]">96.7970°W</p>
        </div>
      </div>

      {/* Status */}
      <div className="flex items-center justify-between text-[10px] mt-4">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          <span className="text-cream-200">OPEN_TO_OFFERS</span>
        </div>
        <span className="text-cream-400/60">v2026.1</span>
      </div>
    </div>
  )
}
