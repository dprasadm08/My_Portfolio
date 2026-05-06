'use client'

import { useEffect, useRef, useState } from 'react'

const CHARS = '!<>-_\\/[]{}—=+*^?#$%&@'

interface Props {
  texts: string[]
  className?: string
  interval?: number
  frameRate?: number   // ms between frames
  totalFrames?: number // frames to fully reveal
}

export default function TextScramble({
  texts,
  className = '',
  interval = 3500,
  frameRate = 30,
  totalFrames = 50,
}: Props) {
  const [display, setDisplay] = useState('')
  const [revealedCount, setRevealedCount] = useState(0)
  const idxRef = useRef(0)
  const frameRef = useRef(0)

  useEffect(() => {
    let frameTimer: ReturnType<typeof setInterval> | null = null
    let cycleTimer: ReturnType<typeof setTimeout> | null = null
    let active = true

    const randomChar = () => CHARS[Math.floor(Math.random() * CHARS.length)]

    const reveal = (target: string, onDone?: () => void) => {
      frameRef.current = 0
      const length = target.length

      if (frameTimer) clearInterval(frameTimer)
      frameTimer = setInterval(() => {
        if (!active) return
        const frame = frameRef.current
        const revealed = Math.floor((frame / totalFrames) * length)
        setRevealedCount(revealed)

        let out = ''
        for (let i = 0; i < length; i++) {
          if (i < revealed) {
            out += target[i]
          } else if (target[i] === ' ') {
            out += ' '
          } else {
            out += randomChar()
          }
        }
        setDisplay(out)

        frameRef.current++
        if (frame >= totalFrames) {
          if (frameTimer) clearInterval(frameTimer)
          setDisplay(target)
          setRevealedCount(length)
          onDone?.()
        }
      }, frameRate)
    }

    const cycle = () => {
      idxRef.current = (idxRef.current + 1) % texts.length
      reveal(texts[idxRef.current], () => {
        cycleTimer = setTimeout(cycle, interval)
      })
    }

    reveal(texts[0], () => {
      cycleTimer = setTimeout(cycle, interval)
    })

    return () => {
      active = false
      if (frameTimer) clearInterval(frameTimer)
      if (cycleTimer) clearTimeout(cycleTimer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Highlight the unrevealed portion in amber
  const target = display
  const locked = target.slice(0, revealedCount)
  const scrambling = target.slice(revealedCount)

  return (
    <span className={className}>
      <span>{locked}</span>
      <span className="text-amber-500/70">{scrambling}</span>
    </span>
  )
}
