import { FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../shared/api'

export default function Signup() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    if (!firstName || !lastName || !email || !password) {
      setError('All fields are required')
      return
    }
    setLoading(true)
    try {
      await api.post('/api/users', { firstName, lastName, email, password })
      // Redirect to login after successful signup
      navigate('/login')
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto max-w-5xl p-6">
      <div className="mx-auto max-w-md glass p-8 shadow-glow">
        <h1 className="text-2xl font-semibold mb-6 bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">Create account</h1>
        <form onSubmit={onSubmit} className="grid gap-4">
          <input
            className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-cyan-400"
            placeholder="First name"
            value={firstName}
            onChange={e => setFirstName(e.target.value)}
          />
          <input
            className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-cyan-400"
            placeholder="Last name"
            value={lastName}
            onChange={e => setLastName(e.target.value)}
          />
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
          <button type="submit" className="btn-primary" disabled={loading}>{loading ? 'Signing up...' : 'Signup'}</button>
        </form>
      </div>
    </main>
  )
}
