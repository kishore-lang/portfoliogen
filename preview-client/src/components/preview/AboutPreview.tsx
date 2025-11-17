import { PortfolioProfile } from '../../types/portfolio'

type Props = { data: PortfolioProfile['about'] }

export default function AboutPreview({ data }: Props) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-14 text-slate-100">
      <h2 className="text-2xl font-semibold mb-6 bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">About Me</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 blur opacity-40" />
            <img src={data.photoUrl || 'https://via.placeholder.com/200'} alt="profile" className="relative w-40 h-40 rounded-full object-cover border border-white/20" />
          </div>
        </div>
        <div className="md:col-span-2">
          <p className="opacity-90 leading-7 whitespace-pre-wrap">{data.summary}</p>
          <div className="mt-6 space-y-4">
            {data.timeline.map((t, i) => (
              <div key={i} className="relative pl-6">
                <div className="absolute left-0 top-2 w-3 h-3 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500" />
                <div className="text-sm opacity-80">{t.year}</div>
                <div className="font-semibold">{t.title}</div>
                <div className="opacity-80">{t.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
