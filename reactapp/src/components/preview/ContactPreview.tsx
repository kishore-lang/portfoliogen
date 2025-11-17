import { PortfolioProfile } from '../../types/portfolio'
import { Github, Linkedin, Phone, Instagram, Mail } from 'lucide-react'

type Props = { data: PortfolioProfile['contact'] }

export default function ContactPreview({ data }: Props) {
  const items = [
    { icon: Github, label: 'GitHub', value: data.github, href: data.github },
    { icon: Linkedin, label: 'LinkedIn', value: data.linkedin, href: data.linkedin },
    { icon: Phone, label: 'Phone', value: data.phone, href: data.phone ? `tel:${data.phone}` : undefined },
    { icon: Instagram, label: 'Instagram', value: data.instagram, href: data.instagram },
    { icon: Mail, label: 'Email', value: data.email, href: data.email ? `mailto:${data.email}` : undefined },
  ]
  return (
    <section className="mx-auto max-w-5xl px-4 py-14 text-slate-100">
      <h2 className="text-2xl font-semibold mb-6 bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">Contact</h2>
      <p className="opacity-90 mb-6">{data.message}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {items.filter(i=>i.value).map((it, idx)=> (
          <a key={idx} href={it.href} target={it.href?.startsWith('http')? '_blank': undefined} rel="noreferrer" className="p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition">
            <div className="flex items-center gap-3">
              <it.icon size={18} className="text-cyan-300" />
              <div className="flex flex-col">
                <span className="text-sm opacity-80">{it.label}</span>
                <span className="font-medium break-all">{it.value}</span>
              </div>
            </div>
          </a>
        ))}
      </div>
      {data.ctaText && (
        <div className="mt-6">
          <a className="btn-primary" href={data.email? `mailto:${data.email}` : '#'}>{data.ctaText}</a>
        </div>
      )}
    </section>
  )
}
