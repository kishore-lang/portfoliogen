import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../shared/api'
import { defaultPortfolio, PortfolioProfile } from '../types/portfolio'
import HeaderPreview from '../components/preview/HeaderPreview'
import HeroPreview from '../components/preview/HeroPreview'
import AboutPreview from '../components/preview/AboutPreview'
import SkillsPreview from '../components/preview/SkillsPreview'
import ProjectsPreview from '../components/preview/ProjectsPreview'
import ContactPreview from '../components/preview/ContactPreview'

export default function PublicPreview() {
  const { userId } = useParams()
  const [data, setData] = useState<PortfolioProfile | null>(null)
  const [error, setError] = useState('')
  const scrollRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    let cancelled = false
    if (!userId) return
    ;(async () => {
      try {
        const res = await api.get(`/api/portfolio/${userId}`)
        const content = typeof res.data === 'string' ? JSON.parse(res.data) : res.data
        if (!cancelled) setData({ ...defaultPortfolio, ...content })
      } catch (e: any) {
        if (!cancelled) setError('Preview not found')
      }
    })()
    return () => { cancelled = true }
  }, [userId])

  if (error) return <main className="mx-auto max-w-5xl p-6"><div className="glass p-6 text-red-300">{error}</div></main>
  if (!data) return <main className="mx-auto max-w-5xl p-6"><div className="glass p-6">Loading...</div></main>

  const handleNav = (section: string) => {
    const root = scrollRef.current
    if (!root) return
    const el = root.querySelector(`#${section}-section`)
    if (el instanceof HTMLElement) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main className="mx-auto max-w-full">
      <div className="max-h-screen overflow-auto" ref={scrollRef}>
        <HeaderPreview data={data.header} onNavClick={handleNav} />
        <section id="home-section">
          <HeroPreview data={data.hero} />
        </section>
        <section id="about-section">
          <AboutPreview data={data.about} />
        </section>
        <section id="skills-section">
          <SkillsPreview data={data.skills} />
        </section>
        <section id="projects-section">
          <ProjectsPreview data={data.projects} />
        </section>
        <section id="contact-section">
          <ContactPreview data={data.contact} />
        </section>
      </div>
    </main>
  )
}
