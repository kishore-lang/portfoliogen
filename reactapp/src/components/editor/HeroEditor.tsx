import { HeroData } from '../../types/portfolio'

type Props = {
  value: HeroData
  onChange: (v: HeroData) => void
}

export default function HeroEditor({ value, onChange }: Props) {
  const set = (patch: Partial<HeroData>) => onChange({ ...value, ...patch })
  return (
    <section className="glass p-4">
      <h2 className="text-lg font-semibold mb-3 bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">Hero</h2>
      <div className="grid gap-3">
        <input className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Full name" value={value.fullName} onChange={e=>set({fullName:e.target.value})} />
        <input className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Subheading" value={value.subheading} onChange={e=>set({subheading:e.target.value})} />
        <input className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Role / Headline" value={value.role} onChange={e=>set({role:e.target.value})} />
        <textarea rows={4} className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Description" value={value.description} onChange={e=>set({description:e.target.value})} />
        <div className="grid grid-cols-2 gap-3">
          <input className="px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Resume URL" value={value.resumeUrl||''} onChange={e=>set({resumeUrl:e.target.value})} />
          <input className="px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Projects URL" value={value.projectsUrl||''} onChange={e=>set({projectsUrl:e.target.value})} />
        </div>
        <input className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Hero image URL" value={value.imageUrl||''} onChange={e=>set({imageUrl:e.target.value})} />
      </div>
    </section>
  )
}
