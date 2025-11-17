import { FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../shared/api'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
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
      // Notify listeners (Header) about auth change in this tab
      window.dispatchEvent(new Event('storage'))
      navigate('/home')
    } catch (err: any) {
      if (err?.response?.status === 401) setError('Invalid credentials')
      else setError('Login failed')
    }
  }

  return (
    <main className="mx-auto max-w-5xl p-6">
      <div className="mx-auto max-w-md glass p-8 shadow-glow">
        <h1 className="text-2xl font-semibold mb-6 bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">
          Welcome back
        </h1>
        <form onSubmit={onSubmit} className="grid gap-4">
          <input
            className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-cyan-400"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <input
            className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-fuchsia-400"
            placeholder="Password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          {error && <span className="text-red-400 text-sm">{error}</span>}
          <button type="submit" className="btn-primary">Login</button>
        </form>
      </div>
    </main>
  )
}
