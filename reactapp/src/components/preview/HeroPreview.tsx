import { HeroData } from '../../types/portfolio'

type Props = { data: HeroData }

export default function HeroPreview({ data }: Props) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute top-10 -right-10 w-72 h-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
      </div>
      <div className="mx-auto max-w-5xl px-4 py-16 text-slate-100">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">
          {data.fullName}
        </h1>
        <p className="mt-2 text-sm opacity-80">{data.subheading}</p>
        <p className="mt-4 text-lg md:max-w-3xl opacity-90">{data.role} — {data.description}</p>
        <div className="mt-6 flex gap-3">
          {data.resumeUrl && <a href={data.resumeUrl} className="btn-primary" target="_blank" rel="noreferrer">Download Resume</a>}
          {data.projectsUrl && <a href={data.projectsUrl} className="btn-secondary" target="_blank" rel="noreferrer">View Projects</a>}
        </div>
      </div>
    </section>
  )
}
