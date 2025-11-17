import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Home as HomeIcon, LogIn, UserPlus, LogOut } from 'lucide-react'

export default function Header() {
  const [authed, setAuthed] = useState<boolean>(!!localStorage.getItem('authUser'))
  const navigate = useNavigate()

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

  return (
    <header className="sticky top-0 z-10 backdrop-blur bg-black/30 border-b border-white/10">
      <div className="mx-auto max-w-5xl px-4 py-3 flex items-center gap-3 text-slate-100">
        <Link to="/home" className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors">
          <HomeIcon size={18} />
          <span className="font-semibold tracking-wide">Home</span>
        </Link>
        <div className="ml-auto flex items-center gap-3">
          {!authed && (
            <>
              <Link to="/login" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/15 border border-white/10 transition">
                <LogIn size={16} />
                <span>Login</span>
              </Link>
              <Link to="/signup" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-black font-semibold hover:from-cyan-300 hover:to-fuchsia-400 transition">
                <UserPlus size={16} />
                <span>Signup</span>
              </Link>
            </>
          )}
          {authed && (
            <button onClick={logout} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/15 border border-white/10 transition">
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
