import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../shared/api'

const highlights = [
  'Cinematic preview updates in seconds',
  'Guided sections that auto-save to your portfolio',
  'Private login until you publish a preview'
]

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [showReset, setShowReset] = useState(false)
  const [resetEmail, setResetEmail] = useState('')
  const [resetToken, setResetToken] = useState('')
  const [resetPassword, setResetPassword] = useState('')
  const [resetMessage, setResetMessage] = useState('')
  const navigate = useNavigate()

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    if (!email || !password) {
      setError('Email and password are required')
      return
    }
    try {
      const res = await api.post('/api/auth/login', { email, password })
      localStorage.setItem('authUser', JSON.stringify(res.data))
      window.dispatchEvent(new Event('storage'))
      navigate('/home')
    } catch (err: any) {
      if (err?.response?.status === 401) setError('Invalid credentials')
      else setError('Login failed')
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-950 to-black">
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-4 py-12">
        <div className="relative grid gap-10 rounded-[32px] border border-white/10 bg-white/5 p-10 shadow-[0_40px_80px_rgba(2,6,23,0.7)] backdrop-blur-xl lg:grid-cols-[1.2fr,1fr]">
          <section className="space-y-4">
            <p className="text-xs uppercase tracking-[0.5em] text-cyan-300">Member Login</p>
            <h1 className="text-3xl font-semibold text-white sm:text-4xl">
              Enter your workspace
            </h1>
            <p className="text-sm text-white/70">
              Continue editing a living portfolio. Auto-save and instant preview keep all changes in sync.
            </p>
            <form onSubmit={onSubmit} className="space-y-4">
              <label className="block text-xs uppercase tracking-[0.4em] text-white/70">Email</label>
              <input
                className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30"
                placeholder="you@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
              <label className="block text-xs uppercase tracking-[0.4em] text-white/70">Password</label>
              <input
                type="password"
                className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-400/30"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              {error && <p className="text-sm text-rose-400">{error}</p>}
              <button
                type="submit"
                className="w-full rounded-2xl bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-4 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-slate-950 shadow-2xl shadow-cyan-500/40 transition hover:brightness-110"
              >
                Login
              </button>
              <div className="flex justify-between text-xs uppercase tracking-[0.4em] text-white/60">
                <Link className="hover:text-white" to="/signup">Sign up</Link>
                <button
                  type="button"
                  onClick={() => setShowReset(prev => !prev)}
                  className="hover:text-white"
                >
                  Forgot password?
                </button>
              </div>
              {showReset && (
                <div className="space-y-3 rounded-2xl border border-white/10 bg-black/40 p-4 text-white/80">
                  <p className="text-[0.6rem] uppercase tracking-[0.4em] text-cyan-300">reset password</p>
                  <label className="text-[0.6rem] uppercase tracking-[0.3em] text-white/60">Email</label>
                  <input
                    type="email"
                    className="w-full rounded-xl border border-white/20 bg-slate-900/70 px-3 py-2 text-xs text-white"
                    placeholder="you@email.com"
                    value={resetEmail}
                    onChange={e => setResetEmail(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      setResetMessage('')
                      if (!resetEmail) {
                        setResetMessage('Please enter your email to receive a token.')
                        return
                      }
                      try {
                        const res = await api.post('/api/auth/reset-request', { email: resetEmail })
                        setResetMessage(res.data.token ? `Token: ${res.data.token}` : res.data.message)
                        if (res.data.token) setResetToken(res.data.token)
                      } catch (err: any) {
                        setResetMessage(err?.response?.data?.message || 'Unable to send reset token')
                      }
                    }}
                    className="w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-3 py-2 text-[0.6rem] font-semibold uppercase tracking-[0.4em] text-slate-950"
                  >
                    Send token
                  </button>
                  <label className="text-[0.6rem] uppercase tracking-[0.3em] text-white/60">Token</label>
                  <input
                    className="w-full rounded-xl border border-white/20 bg-slate-900/70 px-3 py-2 text-xs text-white"
                    placeholder="paste token"
                    value={resetToken}
                    onChange={e => setResetToken(e.target.value)}
                  />
                  <label className="text-[0.6rem] uppercase tracking-[0.3em] text-white/60">New password</label>
                  <input
                    type="password"
                    className="w-full rounded-xl border border-white/20 bg-slate-900/70 px-3 py-2 text-xs text-white"
                    placeholder="••••••••"
                    value={resetPassword}
                    onChange={e => setResetPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      setResetMessage('')
                      if (!resetToken || !resetPassword) {
                        setResetMessage('Token and new password are required.')
                        return
                      }
                      if (resetPassword.length < 6) {
                        setResetMessage('Password must be at least 6 characters.')
                        return
                      }
                      try {
                        const res = await api.post('/api/auth/reset', { token: resetToken, password: resetPassword })
                        setResetMessage(res.data.message)
                      } catch (err: any) {
                        setResetMessage(err?.response?.data?.message || 'Unable to reset password')
                      }
                    }}
                    className="w-full rounded-2xl bg-gradient-to-r from-fuchsia-500 to-purple-500 px-3 py-2 text-[0.6rem] font-semibold uppercase tracking-[0.4em] text-slate-950"
                  >
                    Reset password
                  </button>
                  {resetMessage && <p className="text-[0.6rem] text-emerald-400">{resetMessage}</p>}
                </div>
              )}
            </form>
          </section>
          <section className="space-y-6 border-l border-white/10 pl-6 text-sm text-white/80">
            <p className="text-xs uppercase tracking-[0.4em] text-cyan-300">The Glow advantage</p>
            <ul className="space-y-3">
              {highlights.map(item => (
                <li key={item} className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-cyan-300" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-white/50">
              Secure data persists in your H2 instance. Use the preview link to share early looks without deploying yet.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
