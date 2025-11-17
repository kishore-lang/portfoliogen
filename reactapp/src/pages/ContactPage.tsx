import { useEffect, useState } from 'react'
import { api } from '../shared/api'
import { defaultPortfolio, PortfolioProfile } from '../types/portfolio'
import HeaderPreview from '../components/preview/HeaderPreview'
import ContactPreview from '../components/preview/ContactPreview'

export default function ContactPage() {
  const auth = localStorage.getItem('authUser')
  const user = auth ? JSON.parse(auth) : null
  const userId: number | null = user?.id ?? null
  const [data, setData] = useState<PortfolioProfile | null>(null)

  useEffect(() => {
    let cancelled = false
    if (!userId) return
    ;(async () => {
      try {
        const res = await api.get(`/api/portfolio/${userId}`)
        const content = typeof res.data === 'string' ? JSON.parse(res.data) : res.data
        if (!cancelled) setData({ ...defaultPortfolio, ...content })
      } catch {
        if (!cancelled) setData(defaultPortfolio)
      }
    })()
    return () => { cancelled = true }
  }, [userId])

  if (!data) return null

  return (
    <main className="mx-auto max-w-full">
      <HeaderPreview data={data.header} />
      <ContactPreview data={data.contact} />
    </main>
  )
}
