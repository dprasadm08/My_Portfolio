'use client'

import { useEffect, useState } from 'react'

const sections = [
  { id: 'hero', num: '01', label: 'Intro' },
  { id: 'whatido', num: '02', label: 'Systems' },
  { id: 'projects', num: '03', label: 'Projects' },
  { id: 'skills', num: '04', label: 'Skills' },
  { id: 'experience', num: '05', label: 'Journey' },
  { id: 'contact', num: '06', label: 'Contact' },
]

export default function ScrollProgress() {
  const [active, setActive] = useState('hero')

  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight / 2
      let current = 'hero'
      for (const s of sections) {
        const el = document.getElementById(s.id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= mid) current = s.id
      }
      setActive(current)
    }
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="scroll-progress">
      {sections.map((s) => (
        <button
          key={s.id}
          onClick={() => scrollTo(s.id)}
          className={`scroll-progress-item ${active === s.id ? 'active' : ''}`}
          data-hover
        >
          <span className="scroll-progress-num">{s.num}</span>
          <span className="scroll-progress-bar" />
          <span className="scroll-progress-label">{s.label}</span>
        </button>
      ))}
    </div>
  )
}
