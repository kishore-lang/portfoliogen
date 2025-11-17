import { PortfolioProfile } from '../../types/portfolio'

type Props = {
  value: PortfolioProfile['skills']
  onChange: (v: PortfolioProfile['skills']) => void
}

export default function SkillsEditor({ value, onChange }: Props) {
  const addCategory = () => onChange([ ...value, { category: '', items: [] } ])
  const removeCategory = (i: number) => onChange(value.filter((_,idx)=>idx!==i))
  const setCategory = (i: number, v: string) => onChange(value.map((c,idx)=> idx===i? { ...c, category: v } : c))
  const addItem = (i: number) => onChange(value.map((c,idx)=> idx===i? { ...c, items: [...c.items, ''] } : c))
  const setItem = (i: number, j: number, v: string) => onChange(value.map((c,idx)=> idx===i? { ...c, items: c.items.map((it,k)=> k===j? v : it) } : c))
  const removeItem = (i: number, j: number) => onChange(value.map((c,idx)=> idx===i? { ...c, items: c.items.filter((_,k)=>k!==j) } : c))

  return (
    <section className="glass p-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">Skills</h2>
        <button className="btn-secondary" onClick={addCategory}>Add Category</button>
      </div>
      <div className="grid gap-4">
        {value.map((cat, i)=> (
          <div key={i} className="border border-white/10 rounded-lg p-3">
            <div className="flex gap-2 items-center">
              <input className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Category (e.g., Frontend)" value={cat.category} onChange={e=>setCategory(i, e.target.value)} />
              <button className="btn-secondary" onClick={()=>removeCategory(i)}>Remove</button>
            </div>
            <div className="mt-3 grid gap-2">
              {cat.items.map((it, j)=> (
                <div key={j} className="flex gap-2 items-center">
                  <input className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10" placeholder="Skill item" value={it} onChange={e=>setItem(i,j,e.target.value)} />
                  <button className="btn-secondary" onClick={()=>removeItem(i,j)}>Delete</button>
                </div>
              ))}
              <button className="btn-secondary" onClick={()=>addItem(i)}>Add Skill</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
