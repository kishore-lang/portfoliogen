import { PortfolioProfile } from '../../types/portfolio'

type Props = { data: PortfolioProfile['projects'] }

export default function ProjectsPreview({ data }: Props) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-14 text-slate-100">
      <h2 className="text-2xl font-semibold mb-6 bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.map((p, idx)=> (
          <article key={idx} className="p-4 rounded-xl border border-white/10 bg-white/5">
            {p.imageUrl && <img src={p.imageUrl} alt={p.title} className="w-full h-40 object-cover rounded-lg mb-3 border border-white/10" />}
            <h3 className="font-semibold text-lg">{p.title}</h3>
            <p className="opacity-90 mt-1">{p.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tech.map((t,i)=>(<span key={i} className="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-cyan-400/20 to-fuchsia-500/20 border border-white/10">{t}</span>))}
            </div>
            <div className="mt-4 flex gap-3">
              {p.github && <a className="btn-secondary" href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
              {p.live && <a className="btn-primary" href={p.live} target="_blank" rel="noreferrer">{p.buttonText || 'Live'}</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
