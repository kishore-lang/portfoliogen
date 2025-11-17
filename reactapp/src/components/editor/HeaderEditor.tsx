import { HeaderData } from '../../types/portfolio'

type Props = {
  value: HeaderData
  onChange: (v: HeaderData) => void
}

export default function HeaderEditor({ value, onChange }: Props) {
  const set = (patch: Partial<HeaderData>) => onChange({ ...value, ...patch })
  const setNav = (k: keyof HeaderData['nav'], v: boolean) => onChange({ ...value, nav: { ...value.nav, [k]: v } })

  return (
    <section className="glass p-4">
      <h2 className="text-lg font-semibold mb-3 bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">Header</h2>
      <div className="grid gap-3">
        <input className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Portfolio title" value={value.title} onChange={e=>set({title:e.target.value})} />
        <div className="flex items-center gap-2">
          <input id="aiready" type="checkbox" checked={value.aiReady} onChange={e=>set({aiReady:e.target.checked})} />
          <label htmlFor="aiready">Show AI Ready Tag</label>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {(['home','about','projects','certifications','contact'] as const).map(k=> (
            <label key={k} className="inline-flex items-center gap-2">
              <input type="checkbox" checked={value.nav[k]} onChange={e=>setNav(k, e.target.checked)} />
              <span className="capitalize">{k}</span>
            </label>
          ))}
        </div>
        <div className="flex gap-4">
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" checked={value.showSearch} onChange={e=>set({showSearch:e.target.checked})} />
            <span>Search Icon</span>
          </label>
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" checked={value.showProfile} onChange={e=>set({showProfile:e.target.checked})} />
            <span>Profile Icon</span>
          </label>
        </div>
        <div className="flex items-center gap-3">
          <span>Theme</span>
          <select className="px-3 py-2 bg-white/5 border border-white/10 rounded-md" value={value.theme} onChange={e=>set({theme: e.target.value as any})}>
            <option value="dark">Dark</option>
            <option value="light">Light</option>
          </select>
          <input className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Logo URL" value={value.logoUrl || ''} onChange={e=>set({logoUrl:e.target.value})} />
        </div>
      </div>
    </section>
  )
}
