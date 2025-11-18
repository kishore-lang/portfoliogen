import { useEffect, useState, FormEvent } from 'react'
import { api } from '../shared/api'
import { useNavigate } from 'react-router-dom'

interface Profile {
  id?: number
  name: string
  headline?: string
  about?: string
}

export default function Dashboard() {
  const navigate = useNavigate()
  const auth = localStorage.getItem('authUser')
  const user = auth ? JSON.parse(auth) : null
  const userId: number | null = user?.id ?? null

  const [profile, setProfile] = useState<Profile>({ name: '', headline: '', about: '' })
  const [loading, setLoading] = useState<boolean>(true)
  const [saving, setSaving] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [saved, setSaved] = useState<boolean>(false)

  useEffect(() => {
    if (!userId) return
    let cancelled = false
    ;(async () => {
      try {
        const res = await api.get(`/api/portfolio/${userId}`)
        // Backend returns stored JSON string. Parse safely.
        const content = typeof res.data === 'string' ? (() => { try { return JSON.parse(res.data) } catch { return {} } })() : res.data
        if (!cancelled && content) setProfile({
          id: content.id,
          name: content.name ?? '',
          headline: content.headline ?? '',
          about: content.about ?? ''
        })
      } catch {}
      finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => { cancelled = true }
  }, [userId])

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setSaved(false)
    if (!profile.name) { setError('Name is required'); return }
    if (!userId) { setError('Not authenticated'); return }
    setSaving(true)
    try {
      const res = await api.put(`/api/portfolio/${userId}/update`, { content: profile })
      // Response is Portfolio entity with contentJson; reflect saved state locally
      setProfile(p => ({ ...p }))
      setSaved(true)
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  if (!userId) return null

  return (
    <main className="mx-auto max-w-5xl p-6">
      <div className="mx-auto max-w-2xl glass p-8 shadow-glow">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">Profile</h1>
          <button className="btn-secondary" onClick={() => navigate('/preview')}>Preview</button>
        </div>

        {loading ? (
          <p className="opacity-80">Loading...</p>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-4">
            <label className="grid gap-2">
              <span className="opacity-80">Name</span>
              <input className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-cyan-400"
                     value={profile.name}
                     onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} />
            </label>

            <label className="grid gap-2">
              <span className="opacity-80">Headline</span>
              <input className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-cyan-400"
                     value={profile.headline}
                     onChange={e => setProfile(p => ({ ...p, headline: e.target.value }))} />
            </label>

            <label className="grid gap-2">
              <span className="opacity-80">About</span>
              <textarea rows={6} className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-fuchsia-400"
                        value={profile.about}
                        onChange={e => setProfile(p => ({ ...p, about: e.target.value }))} />
            </label>

            {error && <span className="text-red-400 text-sm">{error}</span>}
            {saved && <span className="text-emerald-400 text-sm">Saved</span>}

            <div className="flex gap-3">
              <button type="submit" className="btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
              <button type="button" className="btn-secondary" onClick={() => navigate('/preview')}>Open Preview</button>
            </div>
          </form>
        )}
      </div>
    </main>
  )
}
