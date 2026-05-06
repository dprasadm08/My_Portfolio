'use client'

import { useRef, useEffect, useState } from 'react'

const rings = [
  {
    radius: 90,
    speed: 40,
    color: '#4f46e5',
    items: [
      { label: 'AWS', angle: 0 },
      { label: 'Java', angle: 90 },
      { label: 'Docker', angle: 180 },
      { label: 'Kafka', angle: 270 },
    ],
  },
  {
    radius: 150,
    speed: -55,
    color: '#7c3aed',
    items: [
      { label: 'Spring Boot', angle: 30 },
      { label: 'Kubernetes', angle: 100 },
      { label: 'Python', angle: 170 },
      { label: 'Terraform', angle: 240 },
      { label: 'MongoDB', angle: 310 },
    ],
  },
  {
    radius: 210,
    speed: 70,
    color: '#06b6d4',
    items: [
      { label: 'SageMaker', angle: 15 },
      { label: 'REST APIs', angle: 75 },
      { label: 'Hadoop', angle: 135 },
      { label: 'LangChain', angle: 195 },
      { label: 'Jenkins', angle: 255 },
      { label: 'Microservices', angle: 315 },
    ],
  },
]

export default function SkillsOrbit() {
  const [hovered, setHovered] = useState<string | null>(null)
  const [time, setTime] = useState(0)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    let start: number | null = null
    const animate = (ts: number) => {
      if (!start) start = ts
      setTime((ts - start) / 1000)
      rafRef.current = requestAnimationFrame(animate)
    }
    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  return (
    <div className="relative w-full aspect-square max-w-[500px] mx-auto">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
          <span className="text-white font-bold text-sm">CORE</span>
        </div>
      </div>

      <svg viewBox="-250 -250 500 500" className="w-full h-full">
        {rings.map((ring, ri) => (
          <g key={ri}>
            <circle cx="0" cy="0" r={ring.radius} stroke={ring.color} strokeWidth="0.5" fill="none" opacity="0.15" strokeDasharray="4 8" />

            {ring.items.map((item, ii) => {
              const angle = ((item.angle + (time * 360) / ring.speed) * Math.PI) / 180
              const x = Math.cos(angle) * ring.radius
              const y = Math.sin(angle) * ring.radius
              const isHovered = hovered === item.label

              return (
                <g key={ii}>
                  <line x1="0" y1="0" x2={x} y2={y} stroke={ring.color} strokeWidth="0.3" opacity="0.08" />
                  <circle
                    cx={x}
                    cy={y}
                    r={isHovered ? 32 : 24}
                    fill={isHovered ? `${ring.color}22` : `${ring.color}08`}
                    stroke={ring.color}
                    strokeWidth={isHovered ? 1.5 : 0.8}
                    style={{ transition: 'all 0.3s ease', cursor: 'none' }}
                    onMouseEnter={() => setHovered(item.label)}
                    onMouseLeave={() => setHovered(null)}
                    data-hover
                  />
                  <text
                    x={x}
                    y={y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill={isHovered ? '#fff' : '#94a3b8'}
                    fontSize={isHovered ? '11' : '9'}
                    fontWeight={isHovered ? 'bold' : 'normal'}
                    style={{ transition: 'all 0.3s ease', pointerEvents: 'none' }}
                  >
                    {item.label}
                  </text>
                </g>
              )
            })}
          </g>
        ))}
      </svg>
    </div>
  )
}
