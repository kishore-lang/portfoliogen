import { PortfolioProfile } from '../../types/portfolio'

type Props = {
  value: PortfolioProfile['about']
  onChange: (v: PortfolioProfile['about']) => void
}

export default function AboutEditor({ value, onChange }: Props) {
  const set = (patch: Partial<PortfolioProfile['about']>) => onChange({ ...value, ...patch })
  const addTimeline = () => onChange({ ...value, timeline: [...value.timeline, { year: '', title: '', description: '' }] })
  const updateTimeline = (idx: number, key: 'year'|'title'|'description', v: string) => {
    const tl = value.timeline.map((t,i)=> i===idx? { ...t, [key]: v } : t)
    onChange({ ...value, timeline: tl })
  }
  const removeTimeline = (idx: number) => onChange({ ...value, timeline: value.timeline.filter((_,i)=>i!==idx) })

  return (
    <section className="glass p-4">
      <h2 className="text-lg font-semibold mb-3 bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">About</h2>
      <div className="grid gap-3">
        <input className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Profile photo URL" value={value.photoUrl||''} onChange={e=>set({photoUrl:e.target.value})} />
        <textarea rows={5} className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Short summary" value={value.summary} onChange={e=>set({summary:e.target.value})} />
        <div className="flex items-center justify-between"><span className="opacity-80">Timeline</span><button className="btn-secondary" onClick={addTimeline}>Add</button></div>
        <div className="grid gap-3">
          {value.timeline.map((t, idx)=> (
            <div key={idx} className="grid md:grid-cols-3 gap-2">
              <input className="px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Year" value={t.year} onChange={e=>updateTimeline(idx,'year',e.target.value)} />
              <input className="px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Title" value={t.title} onChange={e=>updateTimeline(idx,'title',e.target.value)} />
              <div className="flex gap-2">
                <input className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Description" value={t.description} onChange={e=>updateTimeline(idx,'description',e.target.value)} />
                <button className="btn-secondary" onClick={()=>removeTimeline(idx)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
