
const features = [
  {
    number: "01",
    icon: "⌕",
    title: "Find your study people",
    description:
      "Discover people pursuing the same course, certification or learning goal. Start with exact matches or explore related interests.",
  },
  {
    number: "02",
    icon: "◎",
    title: "Stay connected",
    description:
      "Build meaningful study connections, exchange ideas and organise online study sessions together.",
  },
  {
    number: "03",
    icon: "↗",
    title: "Make progress together",
    description:
      "Set goals, take on learning challenges, build consistent study habits and celebrate milestones.",
  },
];

const steps = [
  ["01", "Set your learning goal", "Tell us what you're studying and what you want to achieve."],
  ["02", "Discover your people", "Find exact and related study partners who share your interests."],
  ["03", "Learn and stay accountable", "Connect online, track your progress and achieve more together."],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FAFAFE] text-[#17213D]">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#E9EAF2] bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <a href="#" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6654D9] text-xl font-bold text-white">
              S
            </span>
            <span className="text-2xl font-extrabold tracking-tight">
              Soma<span className="text-[#6654D9]">Sync</span>
            </span>
          </a>

          <div className="hidden items-center gap-9 text-sm font-medium text-[#606982] md:flex">
            <a href="#how-it-works" className="transition hover:text-[#6654D9]">How it works</a>
            <a href="#features" className="transition hover:text-[#6654D9]">Features</a>
            <a href="#about" className="transition hover:text-[#6654D9]">About us</a>
          </div>

          <div className="flex items-center gap-3">
            <a href="/login" className="hidden text-sm font-semibold text-[#343D59] hover:text-[#6654D9] sm:inline">
              Log in
            </a>
            <a href="/register" className="rounded-xl bg-[#6654D9] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#5140C0]">
              Get started
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="absolute -right-40 -top-24 h-[450px] w-[450px] rounded-full bg-[#EAE6FF] opacity-70 blur-3xl" />
        <div className="absolute -left-40 top-64 h-80 w-80 rounded-full bg-[#E1F5F1] opacity-70 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-28">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#E2DDFB] bg-white px-4 py-2 text-sm font-semibold text-[#6654D9]">
              <span className="h-2 w-2 rounded-full bg-[#31B99B]" />
              Your learning journey, together
            </div>

            <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.12] tracking-tight text-[#17213D] sm:text-6xl lg:text-[68px]">
              You don't have to
              <span className="block text-[#6654D9]">study alone.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-[#606982]">
              Find people who share your learning goals. Connect, study
              together online and keep each other accountable every step
              of the way.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a href="/register" className="rounded-xl bg-[#6654D9] px-7 py-4 text-center font-semibold text-white shadow-lg shadow-[#6654D9]/20 transition hover:-translate-y-0.5 hover:bg-[#5140C0]">
                Find your study partner <span className="ml-2">→</span>
              </a>
              <a href="#how-it-works" className="rounded-xl border border-[#DCDDEC] bg-white px-7 py-4 text-center font-semibold text-[#303A58] transition hover:border-[#6654D9] hover:text-[#6654D9]">
                See how it works
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-[#69728A]">
              <span>✓ Learn at your own pace</span>
              <span>✓ Find your learning community</span>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-5 rounded-[36px] bg-gradient-to-br from-[#E7E1FF] to-[#DDF4EF] blur-xl" />
            <div className="relative rounded-[28px] border border-white bg-white p-6 shadow-2xl shadow-[#34305F]/10 sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[#8790A6]">YOUR STUDY SPACE</p>
                  <h2 className="mt-1 text-xl font-bold">Learning together</h2>
                </div>
                <span className="rounded-full bg-[#E8F8F3] px-3 py-1.5 text-xs font-bold text-[#16866F]">
                  Stay consistent
                </span>
              </div>

              <div className="mt-7 rounded-2xl bg-[#F4F1FF] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#7766CB]">Your learning goal</p>
                <h3 className="mt-2 text-xl font-bold">Master Data Analytics</h3>
                <p className="mt-1 text-sm text-[#707994]">A little progress every day adds up.</p>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#DFD9F9]">
                  <div className="h-full w-[65%] rounded-full bg-[#7562DC]" />
                </div>
                <div className="mt-2 flex justify-between text-xs font-semibold text-[#6654D9]">
                  <span>Keep going!</span>
                  <span>65%</span>
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold">People on a similar journey</h3>
                  <span className="text-xs font-semibold text-[#6654D9]">Discover →</span>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="flex items-center gap-3 rounded-xl border border-[#ECECF3] p-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E8E4FF] font-bold text-[#6654D9]">A</div>
                    <div className="flex-1">
                      <p className="font-semibold">Alex M.</p>
                      <p className="text-xs text-[#7B8499]">Data Analytics · Exact match</p>
                    </div>
                    <span className="rounded-lg bg-[#F0EDFF] px-3 py-2 text-xs font-bold text-[#6654D9]">Connect</span>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-[#ECECF3] p-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#DFF4EF] font-bold text-[#16866F]">J</div>
                    <div className="flex-1">
                      <p className="font-semibold">Jamie K.</p>
                      <p className="text-xs text-[#7B8499]">Business Intelligence · Related</p>
                    </div>
                    <span className="rounded-lg bg-[#F0EDFF] px-3 py-2 text-xs font-bold text-[#6654D9]">Connect</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-[#F0FAF7] p-4 text-center">
                <p className="text-sm font-semibold text-[#16866F]">
                  Learn together. Stay accountable. ✨
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#6654D9]">The SomaSync experience</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              More than studying. It's growing together.
            </h2>
            <p className="mt-5 leading-7 text-[#69728A]">
              The right people, a little accountability and a reason to keep showing up.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.number} className="rounded-2xl border border-[#ECECF3] bg-[#FCFCFF] p-8 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-[#34305F]/5">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0EDFF] text-3xl font-bold text-[#6654D9]">
                  {feature.icon}
                </div>
                <p className="mt-7 text-xs font-bold tracking-widest text-[#9AA1B3]">{feature.number}</p>
                <h3 className="mt-2 text-xl font-bold">{feature.title}</h3>
                <p className="mt-4 leading-7 text-[#69728A]">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-[#F3F2FC] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#6654D9]">Simple by design</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Your journey starts with a goal.
            </h2>
            <p className="mt-5 leading-7 text-[#69728A]">
              Whether you're preparing for an exam, learning a language or pursuing a certification, there's a place for your goal at SomaSync.
            </p>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {steps.map(([number, title, description]) => (
              <div key={number} className="relative">
                <span className="text-5xl font-extrabold text-[#D3CDF5]">{number}</span>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-3 leading-7 text-[#69728A]">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / CTA */}
      <section id="about" className="bg-white px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-5xl rounded-[30px] bg-[#242044] px-7 py-16 text-center sm:px-14">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#BDB2FF]">Your next chapter starts here</p>
          <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-extrabold leading-tight text-white sm:text-5xl">
            Big goals feel better when you don't pursue them alone.
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-7 text-[#D2D0E2]">
            Find your people, build consistency and make your learning goals happen.
          </p>
          <a href="/register" className="mt-9 inline-flex rounded-xl bg-white px-8 py-4 font-bold text-[#5140C0] transition hover:bg-[#F0EDFF]">
            Join SomaSync <span className="ml-2">→</span>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E9EAF2] bg-[#FAFAFE]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-6 py-9 text-sm text-[#778097] sm:flex-row sm:items-center lg:px-10">
          <div className="font-bold text-[#26304B]">
            Soma<span className="text-[#6654D9]">Sync</span>
            <span className="ml-3 font-normal text-[#8790A6]">Learn together. Stay accountable.</span>
          </div>
          <p>© {new Date().getFullYear()} SomaSync. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
