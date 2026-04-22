/* eslint-disable @next/next/no-img-element */
const ACCENT = "#1D9E75";

const IMG = {
  hero: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=2400&q=85",
  framework:
    "https://images.unsplash.com/photo-1530915365347-e35b749a0381?auto=format&fit=crop&w=1600&q=85",
  junior:
    "https://images.unsplash.com/photo-1714657408180-5048727a2fdb?auto=format&fit=crop&w=1200&q=85",
  adult:
    "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=1200&q=85",
  pro: "https://images.unsplash.com/photo-1767627042725-865125616a98?auto=format&fit=crop&w=1200&q=85",
  founder:
    "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1600&q=85",
  cta: "https://images.unsplash.com/photo-1595435742656-5272d0b3fa82?auto=format&fit=crop&w=2400&q=85",
};

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#fafaf7] text-[#0a0a0a]">
      {/* Nav */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-black/5 bg-[#fafaf7]/70 backdrop-blur-xl">
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 sm:px-10">
          <a
            href="#"
            className="text-[13px] font-medium uppercase tracking-[0.2em] text-[#0a0a0a]"
          >
            Courtside<span style={{ color: ACCENT }}>.</span>Pro
          </a>
          <div className="flex items-center gap-1 sm:gap-2">
            <a
              href="#"
              className="rounded-full px-4 py-2 text-sm font-medium text-[#0a0a0a]/70 transition hover:text-[#0a0a0a]"
            >
              Sign in
            </a>
            <a
              href="#"
              className="rounded-full bg-[#0a0a0a] px-5 py-2 text-sm font-medium text-white transition hover:bg-[#0a0a0a]/85"
            >
              Get started
            </a>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero — full-bleed cinematic */}
        <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden">
          <img
            src={IMG.hero}
            alt="Tennis player mid-serve on court"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/85" />
          <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-40 sm:px-10 sm:pb-28">
            <p className="mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-white/80">
              <span
                className="h-px w-10"
                style={{ backgroundColor: ACCENT }}
                aria-hidden
              />
              A new standard in tennis coaching
            </p>
            <h1 className="max-w-5xl text-[clamp(2.5rem,7vw,6.25rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-white">
              Master oneself.
              <br />
              Master the opponent.
              <br />
              <span style={{ color: ACCENT }}>Master the game.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              The tennis coaching platform built on a proven framework for
              athlete development. Track progress, manage load, and guide
              athletes to their goals — all in one place.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:opacity-90"
                style={{ backgroundColor: ACCENT }}
              >
                Sign up as coach
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                Sign up as athlete
              </a>
            </div>
          </div>
          <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[10px] font-medium uppercase tracking-[0.3em] text-white/60">
            Scroll
          </div>
        </section>

        {/* 3M Framework — editorial split */}
        <section className="relative">
          <div className="mx-auto w-full max-w-7xl px-6 pt-28 pb-24 sm:px-10 sm:pt-36 sm:pb-32">
            <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-24">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#0a0a0a]/50">
                  The 3M Framework
                </p>
                <h2 className="mt-6 text-[clamp(2rem,4.5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.02em]">
                  A complete model for athlete development.
                </h2>
                <p className="mt-6 max-w-md text-base leading-relaxed text-[#0a0a0a]/65">
                  Three disciplines, one philosophy. Each pillar is measurable,
                  coachable, and built into every plan you deliver.
                </p>
              </div>
              <div className="relative overflow-hidden rounded-[28px]">
                <img
                  src={IMG.framework}
                  alt="Tennis player in silhouette"
                  className="h-[420px] w-full object-cover sm:h-[520px]"
                />
              </div>
            </div>

            <div className="mt-20 grid gap-px overflow-hidden rounded-[28px] bg-black/10 sm:grid-cols-3">
              <FrameworkCard
                index="01"
                dot="#7C3AED"
                title="Master Oneself"
                description="Mental fortitude, self-belief, self-discipline, and self-awareness."
              />
              <FrameworkCard
                index="02"
                dot="#D97706"
                title="Master The Opponent"
                description="Analytical skills, anticipation, and perceptiveness."
              />
              <FrameworkCard
                index="03"
                dot={ACCENT}
                title="Master The Game"
                description="Technique, strategy, and physical conditioning."
              />
            </div>
          </div>
        </section>

        {/* Who it's for — editorial cards with imagery */}
        <section className="bg-[#0a0a0a] text-white">
          <div className="mx-auto w-full max-w-7xl px-6 py-28 sm:px-10 sm:py-36">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/50">
                  Who it&apos;s for
                </p>
                <h2 className="mt-6 max-w-2xl text-[clamp(2rem,4.5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.02em]">
                  Crafted for every serious player.
                </h2>
              </div>
              <p className="max-w-sm text-base leading-relaxed text-white/60">
                From first-time juniors to seasoned professionals, Courtside
                Pro adapts to the player in front of you.
              </p>
            </div>
            <div className="mt-16 grid gap-6 md:grid-cols-3">
              <AudienceCard
                image={IMG.junior}
                label="For juniors"
                title="Junior performance athletes"
                description="Structured roadmaps, parent visibility, and transparent progress tracking."
                tintClass="bg-gradient-to-b from-emerald-950 to-[#0a2a1e]"
                imageClassName="mix-blend-luminosity"
              />
              <AudienceCard
                image={IMG.adult}
                label="For adults"
                title="Adult performance athletes"
                description="Clear goals, accountability, and a sharper sense of self-awareness."
              />
              <AudienceCard
                image={IMG.pro}
                label="For professionals"
                title="Busy professionals"
                description="Load management, injury prevention, and smart weekly planning."
              />
            </div>
          </div>
        </section>

        {/* Founder */}
        <section className="relative overflow-hidden bg-[#fafaf7]">
          <div className="mx-auto grid w-full max-w-7xl gap-16 px-6 py-28 sm:px-10 sm:py-36 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-24">
            <div className="relative overflow-hidden rounded-[28px]">
              <img
                src={IMG.founder}
                alt="Tennis coach observing a session"
                className="h-[520px] w-full object-cover"
              />
            </div>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#0a0a0a]/50">
                From the founder
              </p>
              <blockquote className="mt-6 text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.25] tracking-[-0.015em] text-[#0a0a0a]">
                “Built by a tennis coach with a health science background,
                Courtside Pro encodes a proven coaching philosophy into a
                platform any coach or athlete can use.”
              </blockquote>
              <p className="mt-10 text-sm text-[#0a0a0a]/70">
                Founded by Kammy —{" "}
                <a
                  href="https://instagram.com/rallywithkammy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline-offset-4 hover:underline"
                  style={{ color: ACCENT }}
                >
                  @rallywithkammy
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* Final CTA — full-bleed image */}
        <section className="relative isolate overflow-hidden">
          <img
            src={IMG.cta}
            alt="Tennis ball on court"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/80" />
          <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 py-32 text-center sm:px-10 sm:py-40">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/60">
              Begin the journey
            </p>
            <h2 className="mt-6 max-w-3xl text-[clamp(2rem,5vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-white">
              Ready to take your tennis to the next level?
            </h2>
            <a
              href="#"
              className="mt-12 inline-flex items-center justify-center rounded-full px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-black/30 transition hover:opacity-90"
              style={{ backgroundColor: ACCENT }}
            >
              Get started free
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/5 bg-[#fafaf7]">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 text-xs text-[#0a0a0a]/55 sm:flex-row sm:px-10">
          <p>© 2026 Courtside Pro</p>
          <div className="flex items-center gap-8 uppercase tracking-[0.2em]">
            <a href="#" className="transition hover:text-[#0a0a0a]">
              Privacy
            </a>
            <a href="#" className="transition hover:text-[#0a0a0a]">
              Terms
            </a>
            <a href="#" className="transition hover:text-[#0a0a0a]">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FrameworkCard({
  index,
  dot,
  title,
  description,
}: {
  index: string;
  dot: string;
  title: string;
  description: string;
}) {
  return (
    <div className="group flex flex-col gap-10 bg-[#fafaf7] p-10 transition hover:bg-white sm:p-12">
      <div className="flex items-center justify-between">
        <span
          className="inline-block h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: dot }}
          aria-hidden
        />
        <span className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#0a0a0a]/40">
          {index}
        </span>
      </div>
      <div>
        <h3 className="text-2xl font-semibold tracking-[-0.015em]">{title}</h3>
        <p className="mt-4 text-[15px] leading-relaxed text-[#0a0a0a]/65">
          {description}
        </p>
      </div>
    </div>
  );
}

function AudienceCard({
  image,
  label,
  title,
  description,
  tintClass,
  imageClassName,
}: {
  image: string;
  label: string;
  title: string;
  description: string;
  tintClass?: string;
  imageClassName?: string;
}) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.03] transition hover:bg-white/[0.06]">
      <div
        className={`relative aspect-[4/5] overflow-hidden ${
          tintClass ?? ""
        }`}
      >
        <img
          src={image}
          alt=""
          className={`h-full w-full object-cover transition duration-700 group-hover:scale-[1.03] ${
            imageClassName ?? ""
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <span className="absolute left-6 top-6 text-[11px] font-medium uppercase tracking-[0.3em] text-white/80">
          {label}
        </span>
      </div>
      <div className="p-8">
        <h3 className="text-xl font-semibold tracking-[-0.015em] text-white">
          {title}
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-white/60">
          {description}
        </p>
      </div>
    </article>
  );
}
