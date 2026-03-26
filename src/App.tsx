function App() {
  const useCases = [
    {
      title: 'Blog content',
      description:
        'Generate SEO-ready outlines, long-form drafts, and polished rewrites without losing your brand voice.',
    },
    {
      title: 'Ad creative',
      description:
        'Produce high-velocity headlines, paid social hooks, and conversion-focused variations in seconds.',
    },
    {
      title: 'Email campaigns',
      description:
        'Write launch emails, nurture flows, and outbound sequences that stay clear, personal, and on-message.',
    },
  ]

  const proof = [
    'Trusted by 12,000+ marketers and founders',
    '4.9/5 average rating from growth teams',
    'Over 40 million words generated last month',
  ]

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-6 sm:px-8 lg:px-10">
        <header className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-5 py-4 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-400/15 text-sm font-semibold text-cyan-300">
              IW
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.28em] text-white/65 uppercase">
                Inkwise AI
              </p>
              <p className="text-sm text-white/45">Writing assistant for growth teams</p>
            </div>
          </div>
          <nav className="hidden items-center gap-8 text-sm text-white/65 md:flex">
            <a href="#demo" className="transition hover:text-white">Demo</a>
            <a href="#use-cases" className="transition hover:text-white">Use cases</a>
            <a href="#cta" className="transition hover:text-white">Get started</a>
          </nav>
        </header>

        <section className="grid gap-14 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-200">
              AI SaaS for content teams and founders
            </span>
            <h1 className="mt-8 text-5xl font-semibold tracking-tight text-balance text-white sm:text-6xl">
              Write content 10x faster without sacrificing clarity or brand voice.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Inkwise turns rough prompts into launch-ready blog posts, emails,
              and ad copy so teams can move from blank page to published asset in minutes.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#cta"
                className="inline-flex items-center justify-center rounded-full bg-cyan-300 px-6 py-3 text-base font-semibold text-slate-950 transition hover:scale-[1.02] hover:bg-cyan-200"
              >
                Start free trial
              </a>
              <a
                href="#demo"
                className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/5 px-6 py-3 text-base font-semibold text-white transition hover:border-white/20 hover:bg-white/8"
              >
                Watch the product demo
              </a>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {proof.map((item) => (
                <div
                  key={item}
                  className="rounded-3xl border border-white/10 bg-white/5 p-4"
                >
                  <p className="text-sm leading-6 text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="demo" className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-cyan-400/12 blur-3xl" />
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur">
              <div className="flex items-center justify-between border-b border-white/8 px-6 py-4">
                <div>
                  <p className="text-sm text-white/45">Interactive demo</p>
                  <h2 className="mt-1 text-xl font-semibold text-white">
                    Generate a campaign in one pass
                  </h2>
                </div>
                <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-sm text-emerald-300">
                  Live preview
                </span>
              </div>

              <div className="grid gap-4 p-6 lg:grid-cols-[0.95fr_1.05fr]">
                <div className="rounded-[1.5rem] border border-white/8 bg-slate-950/70 p-5">
                  <p className="text-xs font-semibold tracking-[0.28em] text-white/40 uppercase">
                    Prompt
                  </p>
                  <div className="mt-4 rounded-3xl border border-white/8 bg-white/5 p-4 text-sm leading-7 text-slate-300">
                    Write a launch email for a new AI writing tool aimed at startup
                    marketers. Tone: confident, modern, concise. Include subject
                    line, preview text, and a CTA.
                  </div>

                  <div className="mt-5 space-y-3">
                    {['Brand voice matched', 'CTA optimized', 'Subject line scored 92/100'].map(
                      (item) => (
                        <div
                          key={item}
                          className="flex items-center justify-between rounded-2xl bg-white/5 px-3 py-2"
                        >
                          <span className="text-sm text-white/75">{item}</span>
                          <span className="h-2.5 w-2.5 rounded-full bg-cyan-300" />
                        </div>
                      ),
                    )}
                  </div>
                </div>

                <div className="rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold tracking-[0.28em] text-white/40 uppercase">
                      Output
                    </p>
                    <span className="text-sm text-cyan-200">Ready in 7 seconds</span>
                  </div>

                  <div className="mt-4 space-y-5">
                    <div className="rounded-3xl bg-white/5 p-4">
                      <p className="text-xs text-white/40">Subject line</p>
                      <p className="mt-2 text-lg font-semibold text-white">
                        Write better campaigns in a fraction of the time
                      </p>
                    </div>
                    <div className="rounded-3xl bg-white/5 p-4">
                      <p className="text-xs text-white/40">Preview text</p>
                      <p className="mt-2 text-sm leading-7 text-slate-300">
                        Meet the AI assistant that helps your team turn raw ideas
                        into launch-ready copy for email, ads, and content.
                      </p>
                    </div>
                    <div className="rounded-3xl bg-gradient-to-br from-cyan-300/16 to-transparent p-4 ring-1 ring-inset ring-cyan-300/15">
                      <p className="text-xs text-white/40">Email body</p>
                      <p className="mt-2 text-sm leading-7 text-slate-200">
                        Your next campaign should not take hours to draft. Inkwise
                        helps marketers generate sharper messaging, refine tone,
                        and ship conversion-focused copy faster.
                      </p>
                      <button className="mt-4 rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950">
                        Generate another version
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="use-cases"
          className="rounded-[2rem] border border-white/10 bg-white/[0.03] px-6 py-14 sm:px-8 lg:px-10"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-[0.28em] text-cyan-200 uppercase">
              Use cases
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white">
              One product, multiple writing workflows.
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-300">
              Built for the channels teams need to ship every week, not generic text generation.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {useCases.map((item, index) => (
              <article
                key={item.title}
                className="rounded-[1.75rem] border border-white/8 bg-slate-950/70 p-6 transition hover:-translate-y-1"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300/12 text-cyan-200">
                  0{index + 1}
                </div>
                <h3 className="mt-6 text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-8 py-20 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold tracking-[0.28em] text-cyan-200 uppercase">
              Social proof
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white">
              Teams rely on it to turn demand into pipeline.
            </h2>
            <p className="mt-4 max-w-lg text-lg leading-8 text-slate-300">
              The product is positioned for conversion: speed, consistency, and clear output quality.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                quote:
                  'We replaced hours of copy drafting every week. Our content team now ships with far less review friction.',
                author: 'Lina Torres',
                role: 'Content Lead, Metrico',
              },
              {
                quote:
                  'Ad testing became much easier because we can generate solid variants immediately instead of starting from scratch.',
                author: 'Jon Park',
                role: 'Growth Manager, Sparklane',
              },
              {
                quote:
                  'The output feels product-ready. We use it for campaign ideation and final polishing.',
                author: 'Rita Bose',
                role: 'Founder, Draftloop',
              },
              {
                quote:
                  'This is the first AI writing tool our marketing and sales teams both adopted without training headaches.',
                author: 'Owen Shaw',
                role: 'VP Revenue, Clearroute',
              },
            ].map((item) => (
              <blockquote
                key={item.author}
                className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6"
              >
                <p className="text-lg leading-8 text-white/90">“{item.quote}”</p>
                <footer className="mt-6">
                  <p className="font-semibold text-white">{item.author}</p>
                  <p className="text-sm text-white/50">{item.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section
          id="cta"
          className="rounded-[2rem] border border-cyan-300/20 bg-gradient-to-br from-cyan-300/12 via-white/5 to-transparent px-6 py-14 sm:px-8 lg:px-10"
        >
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-[0.28em] text-cyan-200 uppercase">
                Call to action
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white">
                Turn your next blank page into published content faster.
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-300">
                Start with one campaign, one post, or one email sequence and let the product prove its value quickly.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-full bg-cyan-300 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-cyan-200"
              >
                Start writing free
              </a>
              <a
                href="#demo"
                className="inline-flex items-center justify-center rounded-full border border-white/12 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/6"
              >
                View demo again
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default App
