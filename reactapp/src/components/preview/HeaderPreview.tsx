import { HeaderData } from '../../types/portfolio'
import { Home as HomeIcon, Search, User as UserIcon, Zap } from 'lucide-react'

type NavMode = 'scroll' | 'route'
type Props = {
  data: HeaderData
  onNavClick?: (section: string) => void
  navMode?: NavMode
  routeBase?: string
  routeMap?: Partial<Record<'home'|'about'|'skills'|'projects'|'contact', string>>
}

export default function HeaderPreview({ data, onNavClick, navMode = 'scroll', routeBase = '', routeMap }: Props) {
  const openRoute = (key: 'home'|'about'|'skills'|'projects'|'contact') => {
    const path = routeMap?.[key]
    if (!path) return
    const url = routeBase ? `${routeBase}${path}` : path
    window.open(url, '_blank')
  }
  return (
    <header className="sticky top-0 z-10 backdrop-blur bg-black/30 border-b border-white/10">
      <div className="mx-auto max-w-5xl px-4 py-3 flex items-center gap-3 text-slate-100">
        <div className="inline-flex items-center gap-2">
          <HomeIcon size={18} className="text-cyan-300" />
          <span className="font-semibold tracking-wide">{data.title}</span>
          {data.aiReady && (
            <span className="text-xs px-2 py-0.5 rounded-md bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-black font-semibold">AI Ready</span>
          )}
        </div>
        <nav className="ml-6 hidden md:flex items-center gap-4 opacity-90">
          {data.nav.home && (
            <button type="button" className="hover:text-cyan-300 transition" onClick={() => navMode==='route' ? openRoute('home') : onNavClick?.('home')}>
              Home
            </button>
          )}
          {data.nav.about && (
            <button type="button" className="hover:text-cyan-300 transition" onClick={() => navMode==='route' ? openRoute('about') : onNavClick?.('about')}>
              About
            </button>
          )}
          {data.nav.projects && (
            <button type="button" className="hover:text-cyan-300 transition" onClick={() => navMode==='route' ? openRoute('projects') : onNavClick?.('projects')}>
              Projects
            </button>
          )}
          {data.nav.certifications && (
            <button type="button" className="hover:text-cyan-300 transition" onClick={() => navMode==='route' ? openRoute('skills') : onNavClick?.('skills')}>
              Certifications
            </button>
          )}
          {data.nav.contact && (
            <button type="button" className="hover:text-cyan-300 transition" onClick={() => navMode==='route' ? openRoute('contact') : onNavClick?.('contact')}>
              Contact
            </button>
          )}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          {data.showSearch && <Search size={18} className="opacity-90" />}
          {data.showProfile && <UserIcon size={18} className="opacity-90" />}
          <Zap size={18} className="text-fuchsia-400" />
        </div>
      </div>
    </header>
  )
}
