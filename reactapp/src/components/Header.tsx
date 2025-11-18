import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import { Home as HomeIcon, LogIn, UserPlus, LogOut, Sparkles } from 'lucide-react'

export default function Header() {
  const [authed, setAuthed] = useState<boolean>(!!localStorage.getItem('authUser'))
  const navigate = useNavigate()
  const user = useMemo(() => {
    const json = localStorage.getItem('authUser')
    return json ? JSON.parse(json) : null
  }, [authed])

  useEffect(() => {
    const onStorage = () => setAuthed(!!localStorage.getItem('authUser'))
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const logout = () => {
    localStorage.removeItem('authUser')
    setAuthed(false)
    navigate('/login')
  }

  const navLinks = [
    { label: 'Home', to: '/home' },
    { label: 'Editor', to: '/portfolio-editor' },
    { label: 'Preview', to: user ? `/preview/${user?.id}` : '/login' }
  ]

  return (
    <header className="sticky top-0 z-20 bg-slate-950/80 backdrop-blur-md border-b border-white/10 shadow-xl">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3 text-white">
        <Link to="/home" className="flex items-center gap-2 text-lg font-semibold tracking-[0.2em] uppercase text-cyan-300">
          <Sparkles size={20} />
          Glow
        </Link>

        <nav className="hidden flex-1 items-center gap-4 text-sm font-semibold tracking-[0.3em] uppercase md:flex">
          {navLinks.map(link => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) =>
                `relative px-3 py-1 transition-colors ${
                  isActive ? 'text-cyan-300' : 'text-white/60 hover:text-white'
                }`
              }
            >
              {link.label}
              <span
                className="absolute left-0 bottom-0 h-[2px] w-full origin-left bg-gradient-to-r from-cyan-400 to-fuchsia-500 transition-all"
                aria-hidden
                style={{ transform: 'scaleX(0)' }}
              />
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {!authed && (
            <>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-sm font-semibold uppercase tracking-[0.2em] text-white/70 transition hover:border-white/40 hover:text-white"
              >
                <LogIn size={16} />
                Login
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-4 py-1.5 text-sm font-semibold uppercase tracking-[0.2em] text-slate-950 transition hover:from-cyan-300 hover:to-fuchsia-400"
              >
                <UserPlus size={16} />
                Create
              </Link>
            </>
          )}
          {authed && (
            <button
              onClick={logout}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-sm font-semibold uppercase tracking-[0.2em] text-white/70 transition hover:border-white/40 hover:text-white"
            >
              <LogOut size={16} />
              Logout
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
