'use client'

import { useState, useEffect } from 'react'

const navItems = [
  { name: 'Systems', href: '#whatido' },
  { name: 'Work', href: '#projects' },
  { name: 'Stack', href: '#skills' },
  { name: 'Contact', href: '#contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'glass py-3' : 'bg-transparent py-5'}`}
      style={{ animation: 'heroFadeUp 0.8s ease-out 0.1s both' }}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <button onClick={() => scrollTo('#hero')} className="relative group flex items-center gap-2" data-hover>
          <span className="text-amber-500 font-mono text-xs tracking-[0.2em]">/</span>
          <span className="text-cream-50 font-bold text-lg">DPM</span>
        </button>

        <ul className="hidden md:flex items-center gap-10">
          {navItems.map((item, i) => (
            <li key={item.name}>
              <button
                onClick={() => scrollTo(item.href)}
                className="relative text-sm text-cream-300 hover:text-amber-400 transition-colors duration-300 group font-mono"
                data-hover
              >
                <span className="text-amber-500/50 mr-1.5 text-xs">0{i + 1}.</span>
                {item.name}
              </button>
            </li>
          ))}
        </ul>

        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden flex flex-col gap-1.5 p-2" data-hover>
          <span className={`w-6 h-0.5 bg-cream-50 block transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-[4px]' : ''}`} />
          <span className={`w-6 h-0.5 bg-cream-50 block transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`w-6 h-0.5 bg-cream-50 block transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-[4px]' : ''}`} />
        </button>
      </nav>

      {mobileOpen && (
        <div className="md:hidden glass border-t border-cream-200/5">
          <ul className="px-6 py-4 space-y-4">
            {navItems.map((item) => (
              <li key={item.name}>
                <button onClick={() => scrollTo(item.href)} className="text-cream-200 hover:text-amber-400 transition-colors w-full text-left">
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
