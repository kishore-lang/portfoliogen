import { PortfolioProfile } from '../../types/portfolio'

type Props = {
  value: PortfolioProfile['contact']
  onChange: (v: PortfolioProfile['contact']) => void
}

export default function ContactEditor({ value, onChange }: Props) {
  const set = (k: keyof typeof value, v: string) => onChange({ ...value, [k]: v })
  return (
    <section className="glass p-4">
      <h2 className="text-lg font-semibold mb-3 bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">Contact</h2>
      <div className="grid md:grid-cols-2 gap-3">
        <input className="px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="GitHub" value={value.github||''} onChange={e=>set('github', e.target.value)} />
        <input className="px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="LinkedIn" value={value.linkedin||''} onChange={e=>set('linkedin', e.target.value)} />
        <input className="px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Phone" value={value.phone||''} onChange={e=>set('phone', e.target.value)} />
        <input className="px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Instagram" value={value.instagram||''} onChange={e=>set('instagram', e.target.value)} />
        <input className="px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Email" value={value.email||''} onChange={e=>set('email', e.target.value)} />
        <input className="px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="CTA Text (e.g., Get in Touch)" value={value.ctaText||''} onChange={e=>set('ctaText', e.target.value)} />
      </div>
      <textarea rows={3} className="mt-3 w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Custom message" value={value.message||''} onChange={e=>set('message', e.target.value)} />
    </section>
  )
}
