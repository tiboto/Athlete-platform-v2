export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">

      {/* ── NAV ── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold tracking-tight text-gray-900">
            Courtside Pro
          </span>
          <nav className="flex items-center gap-6">
            <a
              href="#"
              className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
            >
              Sign in
            </a>
            <a
              href="#"
              className="text-sm font-medium bg-[#1D9E75] text-white px-4 py-2 rounded-lg hover:bg-[#178a63] transition-colors"
            >
              Get started
            </a>
          </nav>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="pt-40 pb-28 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-gray-900">
            Master oneself.<br />
            Master the opponent.<br />
            Master the game.
          </h1>
          <p className="mt-8 text-lg sm:text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto">
            The tennis coaching platform built on a proven framework for athlete
            development. Track progress, manage load, and guide athletes to their
            goals — all in one place.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#"
              className="w-full sm:w-auto text-center text-base font-semibold bg-[#1D9E75] text-white px-8 py-4 rounded-xl hover:bg-[#178a63] transition-colors shadow-sm"
            >
              Sign up as coach
            </a>
            <a
              href="#"
              className="w-full sm:w-auto text-center text-base font-semibold border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-xl hover:border-gray-400 hover:text-gray-900 transition-colors"
            >
              Sign up as athlete
            </a>
          </div>
        </div>
      </section>

      {/* ── 3M FRAMEWORK ── */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#1D9E75] mb-3">
              The Framework
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              The 3M Philosophy
            </h2>
            <p className="mt-4 text-gray-500 text-lg max-w-xl mx-auto">
              Every great tennis player masters three interconnected domains.
              Courtside Pro is built around all three.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Master Oneself */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
              <div className="w-3 h-3 rounded-full bg-purple-500 mb-6" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Master Oneself
              </h3>
              <p className="text-gray-500 leading-relaxed">
                Mental fortitude, self-belief, self-discipline, and
                self-awareness. The foundation that every other improvement is
                built on.
              </p>
            </div>

            {/* Master The Opponent */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
              <div className="w-3 h-3 rounded-full bg-amber-400 mb-6" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Master The Opponent
              </h3>
              <p className="text-gray-500 leading-relaxed">
                Analytical skills, anticipation, and perceptiveness. Understanding
                your opponent as deeply as you understand yourself.
              </p>
            </div>

            {/* Master The Game */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
              <div className="w-3 h-3 rounded-full bg-[#1D9E75] mb-6" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Master The Game
              </h3>
              <p className="text-gray-500 leading-relaxed">
                Technique, strategy, and physical conditioning. The visible craft
                that emerges when the first two are in place.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHO IT'S FOR ── */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#1D9E75] mb-3">
              Who It&apos;s For
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Built for every serious player
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Junior athletes */}
            <div className="rounded-2xl p-8 bg-gray-50 border border-gray-100">
              <div className="text-3xl mb-5">🎾</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Junior Performance Athletes
              </h3>
              <p className="text-gray-500 leading-relaxed text-sm">
                Structured roadmaps, parent visibility, and progress tracking that
                keeps young athletes accountable and motivated.
              </p>
            </div>

            {/* Adult athletes */}
            <div className="rounded-2xl p-8 bg-gray-50 border border-gray-100">
              <div className="text-3xl mb-5">🏆</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Adult Performance Athletes
              </h3>
              <p className="text-gray-500 leading-relaxed text-sm">
                Clear goals, accountability frameworks, and self-awareness tools
                for players who compete seriously.
              </p>
            </div>

            {/* Busy professionals */}
            <div className="rounded-2xl p-8 bg-gray-50 border border-gray-100">
              <div className="text-3xl mb-5">⏱️</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Busy Professionals
              </h3>
              <p className="text-gray-500 leading-relaxed text-sm">
                Load management, injury prevention, and smart weekly planning that
                fits tennis into a full life — without sacrificing progress.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOUNDER ── */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#1D9E75] mb-3">
            The Story
          </p>
          <h2 className="text-3xl font-bold text-gray-900 mb-6 tracking-tight">
            Built by a coach, for coaches
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            Built by a tennis coach with a health science background, Courtside
            Pro encodes a proven coaching philosophy into a platform any coach or
            athlete can use.
          </p>
          <p className="mt-6 text-gray-700 font-medium">
            Founded by Kammy —{" "}
            <a
              href="https://instagram.com/rallywithkammy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1D9E75] hover:underline"
            >
              @rallywithkammy
            </a>
          </p>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-28 px-6 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">
            Ready to take your tennis to the next level?
          </h2>
          <p className="mt-6 text-gray-500 text-lg">
            Join coaches and athletes already using the 3M framework.
          </p>
          <div className="mt-10">
            <a
              href="#"
              className="inline-block text-base font-semibold bg-[#1D9E75] text-white px-10 py-4 rounded-xl hover:bg-[#178a63] transition-colors shadow-sm"
            >
              Get started free
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-gray-100 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <span>© 2026 Courtside Pro</span>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-gray-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Contact</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
