import HeroBackground from '../components/HeroBackground'

export default function Home() {
  const userJson = localStorage.getItem('authUser')
  const firstName = userJson ? JSON.parse(userJson)?.firstName ?? '' : ''
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <HeroBackground />
      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col gap-8 px-4 py-16 lg:flex-row lg:items-center">
        <div className="max-w-2xl space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Portfolio builder</p>
          <h1 className="text-4xl font-semibold leading-tight text-white/90 sm:text-5xl">
            Craft a modern personal story faster with guided sections, realtime save, and cinematic previews.
          </h1>
          <p className="text-lg text-white/70">
            Glow helps you collect your experiences, spin up a portfolio, and publish a living preview—without juggling multiple tools.
            Edit once, deploy instantly, and impress every visitor with a sleek layout.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/portfolio-editor"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-slate-950 shadow-2xl shadow-cyan-400/40 transition hover:brightness-110"
            >
              Open Editor
            </a>
            <a
              href={userJson ? `/preview/${JSON.parse(userJson).id}` : '/login'}
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white/70 transition hover:border-white/60 hover:text-white"
            >
              {userJson ? 'View Preview' : 'Login to Preview'}
            </a>
          </div>
          {firstName && <p className="text-sm text-cyan-200">Welcome back, {firstName}.</p>}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { title: 'Live canvas', body: 'Edit sections, watch them auto-save, and keep the preview in sync.' },
            { title: 'Smart sections', body: 'Organize work, skills, and contact info with ready-made components.' },
            { title: 'Secure auth', body: 'Password-based login keeps your profile data private until you publish.' },
            { title: 'Instant preview', body: 'Share a public page hosted locally during development for stakeholder feedback.' }
          ].map(section => (
            <article key={section.title} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
              <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">{section.title}</h3>
              <p className="mt-2 text-sm text-white/70">{section.body}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
