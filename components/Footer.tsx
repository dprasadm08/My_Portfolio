import { siteConfig } from '@/config/site'

export default function Footer() {
  return (
    <footer className="relative border-t border-cream-200/5 py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-cream-400 font-mono">
          <span className="text-amber-500">©</span> {new Date().getFullYear()} {siteConfig.name}
        </p>
        <div className="flex gap-6">
          <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer" className="text-cream-400 hover:text-amber-400 transition-colors text-xs font-mono" data-hover>
            GitHub
          </a>
          <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-cream-400 hover:text-amber-400 transition-colors text-xs font-mono" data-hover>
            LinkedIn
          </a>
          <a href={`mailto:${siteConfig.email}`} className="text-cream-400 hover:text-amber-400 transition-colors text-xs font-mono" data-hover>
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
