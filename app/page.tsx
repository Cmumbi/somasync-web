
const features = [
  {
    icon: "users",
    title: "Find Study Partners",
    description:
      "Connect with people who share your courses, subjects and learning goals.",
  },
  {
    icon: "calendar",
    title: "Organise Study Sessions",
    description:
      "Plan online study sessions, coordinate schedules and learn together.",
  },
  {
    icon: "trophy",
    title: "Challenges & Streaks",
    description:
      "Build consistent habits, take on learning challenges and celebrate milestones.",
  },
  {
    icon: "chart",
    title: "Track Your Progress",
    description:
      "Set learning goals, monitor your progress and keep moving forward.",
  },
];

function BrandMark() {
  return (
    <svg viewBox="0 0 64 48" className="h-11 w-14" fill="none" aria-hidden="true">
      <circle cx="32" cy="9" r="7" fill="#6336D7" />
      <circle cx="13" cy="18" r="6" fill="#6336D7" />
      <circle cx="51" cy="18" r="6" fill="#6336D7" />
      <path d="M19 34c0-9 5-15 13-15s13 6 13 15v4H19v-4Z" fill="#6336D7" />
      <path d="M1 34c0-7 4-11 11-11 4 0 7 2 9 5-2 3-3 7-3 10H3l-2-4Z" fill="#6336D7" />
      <path d="M63 34c0-7-4-11-11-11-4 0-7 2-9 5 2 3 3 7 3 10h15l2-4Z" fill="#6336D7" />
      <path d="M5 41c14 4 40 4 54 0" stroke="#6336D7" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function FeatureIcon({ type }: { type: string }) {
  const common = {
    width: 42,
    height: 42,
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (type === "users")
    return (
      <svg {...common}>
        <circle cx="24" cy="12" r="6" />
        <circle cx="9" cy="17" r="4.5" />
        <circle cx="39" cy="17" r="4.5" />
        <path d="M12 38v-4c0-7 5-12 12-12s12 5 12 12v4H12Z" />
        <path d="M3 36v-3c0-5 3-9 8-10M45 36v-3c0-5-3-9-8-10" />
      </svg>
    );

  if (type === "calendar")
    return (
      <svg {...common}>
        <rect x="7" y="10" width="34" height="32" rx="5" />
        <path d="M15 5v10M33 5v10M7 19h34" />
        <path d="M16 27h4M28 27h4M16 34h4M28 34h4" />
      </svg>
    );

  if (type === "trophy")
    return (
      <svg {...common}>
        <path d="M15 7h18v10c0 8-4 13-9 13s-9-5-9-13V7Z" />
        <path d="M15 12H7v4c0 7 4 10 11 10M33 12h8v4c0 7-4 10-11 10M24 30v8M15 42h18M19 38h10" />
      </svg>
    );

  return (
    <svg {...common}>
      <path d="M7 41V26M19 41V17M31 41V23M43 41V7" />
      <path d="m7 17 12-7 12 6L43 5" />
      <path d="M5 42h40" />
    </svg>
  );
}

function GraduationIllustration() {
  return (
    <svg viewBox="0 0 360 190" className="w-full max-w-sm" fill="none" aria-label="Graduation cap and books illustration">
      <path d="M10 160c65-60 116-55 174-25s102 18 166-35v90H10v-30Z" fill="#332A79" opacity=".65" />
      <path d="m92 113 110-37 110 37-110 39-110-39Z" fill="#9874FF" />
      <path d="m92 113 110 39v17l-110-39v-17Z" fill="#6845D7" />
      <path d="m312 113-110 39v17l110-39v-17Z" fill="#4A30A8" />
      <path d="m202 76 110 37-110 39-110-39 110-37Z" fill="#A98BFF" />
      <path d="m145 142 114-1 27 19-117 5-24-23Z" fill="#DCD4FF" />
      <path d="m169 165 117-5-10 17-111 5-9-17Z" fill="#A995EF" />
      <path d="M202 76V53" stroke="#D9CCFF" strokeWidth="4" strokeLinecap="round" />
      <path d="M202 53c0-9 10-12 10-2" stroke="#D9CCFF" strokeWidth="3" />
      <path d="M42 60h28M56 46v28M318 47l10-10M325 62l17-5" stroke="#B8A5FF" strokeWidth="3" strokeLinecap="round" />
      <path d="m49 113 8 3M65 96l4 8M305 27l3 7" stroke="#F8E9B0" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#111936]">
      {/* Navigation */}
      <header className="relative z-20 bg-[#F8F7FF]">
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 md:px-10 lg:px-12">
          <a href="/" className="flex items-center gap-3" aria-label="SomaSync home">
            <BrandMark />
            <span className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              SomaSync
            </span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-[#252B46] lg:flex">
            <a href="#discover" className="transition hover:text-[#6336D7]">Discover</a>
            <a href="#study-groups" className="transition hover:text-[#6336D7]">Study Groups</a>
            <a href="#features" className="transition hover:text-[#6336D7]">Resources</a>
            <a href="#about" className="transition hover:text-[#6336D7]">About</a>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a href="/login" className="rounded-full border border-[#7659D6] px-4 py-2 text-sm font-semibold text-[#5633BF] transition hover:bg-[#F0ECFF] sm:px-5">
              Log In
            </a>
            <a href="/register" className="rounded-full bg-[#5931CB] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-purple-200 transition hover:bg-[#4723B5] sm:px-5">
              Get Started
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section id="discover" className="relative bg-[#F8F7FF]">
        <div className="pointer-events-none absolute right-[10%] top-4 h-72 w-72 rounded-full bg-[#DCD8FF] opacity-60 blur-3xl" />
        <div className="pointer-events-none absolute right-[28%] top-28 h-64 w-64 rounded-full bg-[#D7E0FF] opacity-70 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1440px] items-center gap-8 px-6 pb-14 pt-14 md:px-10 lg:grid-cols-[0.95fr_1.05fr] lg:px-12 lg:pb-16 lg:pt-10">
          <div className="relative z-10">
            <h1 className="text-5xl font-extrabold leading-[1.05] tracking-[-0.045em] sm:text-6xl lg:text-[76px]">
              Study Smarter.
              <span className="block text-[#6033D1]">Together.</span>
            </h1>

            <p className="mt-7 max-w-[510px] text-lg leading-[1.55] text-[#27304C] sm:text-xl">
              <strong className="font-bold text-[#111936]">SomaSync</strong> connects ambitious learners with like-minded peers and study partners, so you can stay accountable, make progress and achieve more, together.
            </p>

            <div className="mt-7 flex flex-wrap gap-4">
              <a href="/register" className="rounded-full bg-[#5931CB] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-0.5 hover:bg-[#4723B5]">
                Join the Community <span className="ml-2">→</span>
              </a>
              <a href="#features" className="rounded-full border border-[#7659D6] bg-white px-7 py-3.5 text-sm font-semibold text-[#5633BF] transition hover:bg-[#F0ECFF]">
                Explore Features
              </a>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <div className="flex -space-x-3">
                {["#D6B09A", "#A9C5BB", "#E5C6B1", "#B9A7D5", "#D8B7A0"].map((color, index) => (
                  <div key={index} className="flex h-9 w-9 items-center justify-center rounded-full border-[2px] border-white text-xs font-bold text-[#34304D]" style={{ backgroundColor: color }}>
                    {["S", "A", "J", "M", "K"][index]}
                  </div>
                ))}
              </div>
              <p className="text-sm text-[#343B57]">
                <strong className="font-bold text-[#111936]">A community built around learning.</strong>
                <span className="hidden sm:inline"> Find your people and get in sync.</span>
              </p>
            </div>
          </div>

          {/* Collaborative learner image */}
          <div className="relative min-h-[350px] sm:min-h-[450px] lg:min-h-[510px]">
            <div className="absolute right-5 top-0 h-64 w-64 rounded-full bg-[#D7D2FF] opacity-70 blur-[1px] sm:h-80 sm:w-80" />
            <div className="absolute right-0 top-14 h-64 w-64 rounded-full bg-[#D8E1FF] opacity-80 blur-[1px] sm:h-80 sm:w-80" />
            <div className="absolute right-0 top-8 z-10 h-[95%] w-full overflow-hidden rounded-[48%_0_0_0] sm:rounded-[48%_40%_0_0]">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85"
                alt="Students collaborating around a laptop"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="absolute bottom-0 left-0 z-10 rounded-2xl border border-white/80 bg-white/95 p-4 shadow-xl sm:bottom-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#7565B9]">Better together</p>
              <p className="mt-1 font-bold text-[#171D3A]">Find your study people ✨</p>
            </div>
            <span className="absolute right-6 top-5 z-20 text-4xl font-bold text-[#6033D1]">〃</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-white px-6 py-14 md:px-10 lg:px-12 lg:py-16">
        <div className="mx-auto max-w-[1440px]">
          <div className="text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#6033D1]">
              Why SomaSync?
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Built for Collaborative Learning
            </h2>
          </div>

          <div id="study-groups" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <article key={feature.title} className="flex min-h-[190px] flex-col items-center rounded-xl border border-[#F0ECFF] bg-[#F1EEFF] px-5 py-6 text-center transition hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-100">
                <div className="text-[#6033D1]">
                  <FeatureIcon type={feature.icon} />
                </div>
                <h3 className="mt-4 text-lg font-bold tracking-tight text-[#151B37]">
                  {feature.title}
                </h3>
                <p className="mt-2 max-w-[240px] text-sm leading-6 text-[#303650]">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section id="about" className="px-5 pb-10 pt-2 md:px-8">
        <div className="relative mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-8 overflow-hidden rounded-[24px] bg-[#101936] px-7 py-12 sm:px-10 md:flex-row md:px-12 lg:px-14 lg:py-10">
          <div className="absolute -bottom-32 right-[20%] h-72 w-72 rounded-full bg-[#4732A2] opacity-40 blur-3xl" />
          <div className="absolute -right-10 top-10 h-64 w-64 rounded-full bg-[#3C2D86] opacity-30 blur-3xl" />

          <div className="relative z-10 max-w-[600px]">
            <p className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Your Learning Journey.
              <br />
              Powered by Community.
            </p>
            <p className="mt-4 max-w-lg text-base leading-7 text-[#E1E2F0]">
              Join SomaSync and become part of a community that learns, grows and achieves together.
            </p>
            <a href="/register" className="mt-6 inline-flex rounded-full bg-[#6336D7] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/20 transition hover:bg-[#7650E8]">
              Get Started Free <span className="ml-2">→</span>
            </a>
          </div>

          <div className="relative z-10 w-full max-w-[340px]">
            <GraduationIllustration />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#EEEAF8] bg-white px-6 py-7 md:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <BrandMark />
            <span className="text-xl font-extrabold">SomaSync</span>
          </div>
          <p className="text-center text-sm text-[#69718A]">
            Learn together. Stay accountable. © 2026 SomaSync.
          </p>
        </div>
      </footer>
    </main>
  );
}
