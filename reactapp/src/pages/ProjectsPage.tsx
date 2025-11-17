import { useEffect, useMemo, useState } from 'react'
import { api } from '../shared/api'
import { defaultPortfolio, PortfolioProfile } from '../types/portfolio'
import HeaderPreview from '../components/preview/HeaderPreview'
import ProjectsPreview from '../components/preview/ProjectsPreview'
import ProjectsEditor from '../components/editor/ProjectsEditor'
import { AnimatePresence, motion } from 'framer-motion'

export default function ProjectsPage() {
  const auth = localStorage.getItem('authUser')
  const user = auth ? JSON.parse(auth) : null
  const userId: number | null = user?.id ?? null
  const [data, setData] = useState<PortfolioProfile>(defaultPortfolio)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    let cancelled = false
    if (!userId) return
    ;(async () => {
      try {
        const res = await api.get(`/api/portfolio/${userId}`)
        const content = typeof res.data === 'string' ? JSON.parse(res.data) : res.data
        if (!cancelled) setData({ ...defaultPortfolio, ...content })
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => { cancelled = true }
  }, [userId])

  const onSave = async () => {
    if (!userId) return
    setSaving(true)
    setSaved(false)
    try {
      await api.post('/api/portfolio/save', { userId, content: data })
      setSaved(true)
    } finally {
      setSaving(false)
      setTimeout(()=>setSaved(false), 1500)
    }
  }

  const preview = useMemo(()=>data, [data])
  if (!userId) return null

  return (
    <main className="mx-auto max-w-[1200px] p-4 md:p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-4 overflow-auto max-h-[80vh] pr-1">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">Projects Editor</h1>
            <div className="flex gap-2">
              <button className="btn-secondary" onClick={onSave} disabled={saving}>{saving? 'Saving...' : 'Save'}</button>
              {saved && <span className="text-emerald-400 text-sm self-center">Saved</span>}
            </div>
          </div>
          {loading? <p className="opacity-80">Loading...</p> : (
            <ProjectsEditor value={data.projects} onChange={v=>setData(d=>({...d, projects: v}))} />
          )}
        </div>

        <div className="glass p-0 overflow-hidden">
          <AnimatePresence mode="popLayout">
            <motion.div key={JSON.stringify(preview.projects)} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:0.2}}>
              <HeaderPreview data={preview.header} />
              <ProjectsPreview data={preview.projects} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </main>
  )
}
