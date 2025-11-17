import { PortfolioProfile } from '../../types/portfolio'

type Props = { data: PortfolioProfile['skills'] }

export default function SkillsPreview({ data }: Props) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-14 text-slate-100">
      <h2 className="text-2xl font-semibold mb-6 bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">Skills</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.map((cat, idx)=> (
          <div key={idx} className="p-4 rounded-xl border border-white/10 bg-white/5">
            <div className="font-semibold mb-3">{cat.category}</div>
            <div className="flex flex-wrap gap-2">
              {cat.items.map((it, i)=> (
                <span key={i} className="text-sm px-3 py-1 rounded-full bg-gradient-to-r from-cyan-400/20 to-fuchsia-500/20 border border-white/10">
                  {it}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
