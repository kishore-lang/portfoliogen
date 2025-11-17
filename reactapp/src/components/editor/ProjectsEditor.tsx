import { PortfolioProfile } from '../../types/portfolio'

type Props = {
  value: PortfolioProfile['projects']
  onChange: (v: PortfolioProfile['projects']) => void
}

export default function ProjectsEditor({ value, onChange }: Props) {
  const addProject = () => onChange([ ...value, { title: '', description: '', tech: [], github: '', live: '', imageUrl: '', buttonText: 'View' } ])
  const removeProject = (i: number) => onChange(value.filter((_,idx)=>idx!==i))
  const setField = (i: number, k: keyof PortfolioProfile['projects'][number], v: any) => onChange(value.map((p,idx)=> idx===i? { ...p, [k]: v } : p))
  const addTech = (i: number) => onChange(value.map((p,idx)=> idx===i? { ...p, tech: [...p.tech, ''] } : p))
  const setTech = (i: number, j: number, v: string) => onChange(value.map((p,idx)=> idx===i? { ...p, tech: p.tech.map((t,k)=> k===j? v : t) } : p))
  const removeTech = (i: number, j: number) => onChange(value.map((p,idx)=> idx===i? { ...p, tech: p.tech.filter((_,k)=>k!==j) } : p))

  return (
    <section className="glass p-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">Projects</h2>
        <button className="btn-secondary" onClick={addProject}>Add Project</button>
      </div>
      <div className="grid gap-4">
        {value.map((p, i)=> (
          <div key={i} className="border border-white/10 rounded-lg p-3 grid gap-3">
            <div className="flex gap-2 items-center">
              <input className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Title" value={p.title} onChange={e=>setField(i,'title',e.target.value)} />
              <button className="btn-secondary" onClick={()=>removeProject(i)}>Remove</button>
            </div>
            <textarea rows={3} className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Description" value={p.description} onChange={e=>setField(i,'description',e.target.value)} />
            <div className="grid md:grid-cols-2 gap-2">
              <input className="px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="GitHub URL" value={p.github||''} onChange={e=>setField(i,'github',e.target.value)} />
              <input className="px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Live URL" value={p.live||''} onChange={e=>setField(i,'live',e.target.value)} />
            </div>
            <input className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Image URL" value={p.imageUrl||''} onChange={e=>setField(i,'imageUrl',e.target.value)} />
            <div>
              <div className="flex items-center justify-between mb-2"><span className="opacity-80">Tech Tags</span><button className="btn-secondary" onClick={()=>addTech(i)}>Add Tag</button></div>
              <div className="grid gap-2">
                {p.tech.map((t,j)=> (
                  <div key={j} className="flex gap-2 items-center">
                    <input className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Tech" value={t} onChange={e=>setTech(i,j,e.target.value)} />
                    <button className="btn-secondary" onClick={()=>removeTech(i,j)}>Delete</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
