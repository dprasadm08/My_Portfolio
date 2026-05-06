'use client'

import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined' && 'ontouchstart' in window) return

    let mouseX = -100, mouseY = -100
    let dotX = -100, dotY = -100
    let ringX = -100, ringY = -100

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX; mouseY = e.clientY
      if (!visible) setVisible(true)
    }
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      if (t.closest('a, button, [data-hover]')) setHovering(true)
    }
    const onOut = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      if (t.closest('a, button, [data-hover]')) setHovering(false)
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)

    let raf: number
    const animate = () => {
      dotX += (mouseX - dotX) * 0.25
      dotY += (mouseY - dotY) * 0.25
      ringX += (mouseX - ringX) * 0.1
      ringY += (mouseY - ringY) * 0.1
      if (dotRef.current) dotRef.current.style.transform = `translate(${dotX - 6}px, ${dotY - 6}px)`
      if (ringRef.current) ringRef.current.style.transform = `translate(${ringX - 20}px, ${ringY - 20}px)`
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      cancelAnimationFrame(raf)
    }
  }, [visible])

  if (typeof window !== 'undefined' && 'ontouchstart' in window) return null

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          width: hovering ? 40 : 12,
          height: hovering ? 40 : 12,
          borderRadius: '50%',
          background: hovering ? 'transparent' : '#f59e0b',
          border: hovering ? '1.5px solid #f59e0b' : 'none',
          opacity: visible ? 1 : 0,
          transition: 'width 0.25s ease, height 0.25s ease, opacity 0.3s ease, background 0.25s ease, border 0.25s ease',
          mixBlendMode: hovering ? 'normal' : 'difference',
        }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          border: '1px solid rgba(245, 158, 11, 0.3)',
          opacity: visible && !hovering ? 0.4 : 0,
          transition: 'opacity 0.3s ease',
        }}
      />
    </>
  )
}
