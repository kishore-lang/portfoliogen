import { useEffect, useMemo, useRef, useState } from 'react'
import { api } from '../shared/api'
import { defaultPortfolio, PortfolioProfile } from '../types/portfolio'
import HeaderEditor from '../components/editor/HeaderEditor'
import HeroEditor from '../components/editor/HeroEditor'
import AboutEditor from '../components/editor/AboutEditor'
import SkillsEditor from '../components/editor/SkillsEditor'
import ProjectsEditor from '../components/editor/ProjectsEditor'
import ContactEditor from '../components/editor/ContactEditor'
import HeaderPreview from '../components/preview/HeaderPreview'
import HeroPreview from '../components/preview/HeroPreview'
import AboutPreview from '../components/preview/AboutPreview'
import SkillsPreview from '../components/preview/SkillsPreview'
import ProjectsPreview from '../components/preview/ProjectsPreview'
import ContactPreview from '../components/preview/ContactPreview'
import { motion, AnimatePresence } from 'framer-motion'

export default function PortfolioEditor() {
  const auth = localStorage.getItem('authUser')
  const user = auth ? JSON.parse(auth) : null
  const userId: number | null = user?.id ?? null

  const [data, setData] = useState<PortfolioProfile>(defaultPortfolio)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const autosaveTimer = useRef<number | null>(null)

  // THIS is the real scroll container
  const previewScrollRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    let cancelled = false
    if (!userId) return

    ;(async () => {
      try {
        const res = await api.get(`/api/portfolio/${userId}`)
        if (!cancelled && res?.data) {
          const content =
            typeof res.data === 'string' ? JSON.parse(res.data) : res.data
          setData({ ...defaultPortfolio, ...content })
        }
      } catch {
        // no portfolio found, load defaults
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()

    return () => {
      cancelled = true
    }
  }, [userId])

  const onSave = async () => {
    if (!userId) return
    setSaving(true)
    setSaved(false)
    setError('')
    try {
      await api.post('/api/portfolio/save', { userId, content: data })
      setSaved(true)
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Save failed')
    } finally {
      setSaving(false)
      setTimeout(() => setSaved(false), 1500)
    }
  }

  useEffect(() => {
    if (!userId || loading) return

    if (autosaveTimer.current) window.clearTimeout(autosaveTimer.current)
    autosaveTimer.current = window.setTimeout(() => {
      api.post('/api/portfolio/save', { userId, content: data }).catch(() => {})
    }, 600)

    return () => {
      if (autosaveTimer.current) window.clearTimeout(autosaveTimer.current)
    }
  }, [data, userId, loading])

  const preview = useMemo(() => data, [data])

  if (!userId) return null

  // ----------------------------------
  // FINAL FIX: PERFECT NAVIGATION
  // ----------------------------------
  const handleNav = (section: string) => {
    const root = previewScrollRef.current
    if (!root) return

    const el = root.querySelector(`#${section}-section`)
    if (!el) return

    // Offset for sticky header
    const headerOffset = 56

    const top = (el as HTMLElement).offsetTop - headerOffset

    root.scrollTo({
      top: top < 0 ? 0 : top,
      behavior: 'smooth',
    })
  }

  return (
    <main className="mx-auto max-w-[1200px] p-4 md:p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* LEFT: EDITORS */}
        <div className="space-y-4 overflow-auto max-h-[80vh] pr-1">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">
              Portfolio Editor
            </h1>

            <div className="flex gap-2">
              <button
                className="btn-secondary"
                onClick={() =>
                  userId &&
                  window.open(`http://localhost:6006/preview/${userId}`, '_blank')
                }
              >
                Open Public Preview
              </button>

              <button className="btn-secondary" onClick={onSave} disabled={saving}>
                {saving ? 'Saving...' : 'Save'}
              </button>

              {saved && (
                <span className="text-emerald-400 text-sm self-center">Saved</span>
              )}
            </div>
          </div>

          {loading ? (
            <p className="opacity-80">Loading...</p>
          ) : (
            <div className="space-y-4">
              <HeaderEditor
                value={data.header}
                onChange={v => setData(d => ({ ...d, header: v }))}
              />
              <HeroEditor
                value={data.hero}
                onChange={v => setData(d => ({ ...d, hero: v }))}
              />
              <AboutEditor
                value={data.about}
                onChange={v => setData(d => ({ ...d, about: v }))}
              />
              <SkillsEditor
                value={data.skills}
                onChange={v => setData(d => ({ ...d, skills: v }))}
              />
              <ProjectsEditor
                value={data.projects}
                onChange={v => setData(d => ({ ...d, projects: v }))}
              />
              <ContactEditor
                value={data.contact}
                onChange={v => setData(d => ({ ...d, contact: v }))}
              />
            </div>
          )}
        </div>

        {/* RIGHT: LIVE PREVIEW */}
        <div className="glass p-0 overflow-hidden">
          {/* STATIC SCROLL WRAPPER (very important) */}
          <div className="max-h-[80vh] overflow-auto" ref={previewScrollRef}>
            <AnimatePresence mode="wait">
              {/* Animate ONLY content, NOT scroll area */}
              <motion.div
                key={JSON.stringify(preview)}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <HeaderPreview
                  data={preview.header}
                  navMode="scroll"
                  onNavClick={handleNav}
                />

                <section id="home-section" className="scroll-mt-16">
                  <HeroPreview data={preview.hero} />
                </section>
                <section id="about-section" className="scroll-mt-16">
                  <AboutPreview data={preview.about} />
                </section>
                <section id="skills-section" className="scroll-mt-16">
                  <SkillsPreview data={preview.skills} />
                </section>
                <section id="projects-section" className="scroll-mt-16">
                  <ProjectsPreview data={preview.projects} />
                </section>
                <section id="contact-section" className="scroll-mt-16">
                  <ContactPreview data={preview.contact} />
                </section>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </main>
  )
}
