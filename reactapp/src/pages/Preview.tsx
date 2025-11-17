import { useEffect, useRef, useState } from 'react'
import { api } from '../shared/api'
import { defaultPortfolio, PortfolioProfile } from '../types/portfolio'
import HeaderPreview from '../components/preview/HeaderPreview'
import HeroPreview from '../components/preview/HeroPreview'
import AboutPreview from '../components/preview/AboutPreview'
import SkillsPreview from '../components/preview/SkillsPreview'
import ProjectsPreview from '../components/preview/ProjectsPreview'
import ContactPreview from '../components/preview/ContactPreview'

export default function Preview() {
  const auth = localStorage.getItem('authUser')
  const user = auth ? JSON.parse(auth) : null
  const userId: number | null = user?.id ?? null

  const [data, setData] = useState<PortfolioProfile | null>(null)
  const [error, setError] = useState('')
  const scrollRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!userId) return
    let cancelled = false

    ;(async () => {
      try {
        const res = await api.get(`/api/portfolio/${userId}`)
        const content =
          typeof res.data === 'string' ? JSON.parse(res.data) : res.data

        if (!cancelled) setData({ ...defaultPortfolio, ...content })
      } catch (e) {
        if (!cancelled)
          setError('Preview not available. Save your profile first.')
      }
    })()

    return () => {
      cancelled = true
    }
  }, [userId])

  if (!userId) return null
  if (error)
    return (
      <main className="mx-auto max-w-5xl p-6">
        <div className="glass p-6 text-red-300">{error}</div>
      </main>
    )
  if (!data)
    return (
      <main className="mx-auto max-w-5xl p-6">
        <div className="glass p-6">Loading...</div>
      </main>
    )

  // ---- FIXED NAVIGATION ----
  const handleNav = (section: string) => {
    const root = scrollRef.current
    if (!root) return

    const el = root.querySelector(`#${section}-section`)
    if (!(el instanceof HTMLElement)) return

    // Scroll into view, then apply header offset
    el.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })

    // Offset for fixed header (56px)
    setTimeout(() => {
      root.scrollBy({
        top: -56,
        behavior: 'smooth',
      })
    }, 200)
  }

  return (
    <main className="mx-auto max-w-full">
      {/* ❗ Removed overflow-hidden to prevent broken bounding boxes */}
      <div className="glass p-0">
        <div className="max-h-[70vh] overflow-auto" ref={scrollRef}>
          <HeaderPreview
            data={data.header}
            navMode="scroll"
            onNavClick={handleNav}
          />

          <section id="home-section" className="scroll-mt-16">
            <HeroPreview data={data.hero} />
          </section>

          <section id="about-section" className="scroll-mt-16">
            <AboutPreview data={data.about} />
          </section>

          <section id="skills-section" className="scroll-mt-16">
            <SkillsPreview data={data.skills} />
          </section>

          <section id="projects-section" className="scroll-mt-16">
            <ProjectsPreview data={data.projects} />
          </section>

          <section id="contact-section" className="scroll-mt-16">
            <ContactPreview data={data.contact} />
          </section>
        </div>
      </div>
    </main>
  )
}
