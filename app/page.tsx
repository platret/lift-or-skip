import Generator from "./components/Generator";

const REPO = "https://github.com/platret/lift-or-skip";

const DOCTRINE = [
  {
    n: "01",
    title: "The Law",
    body: "Rain, 5 hours of sleep, sore legs, 'not feeling it' — none of it is a reason. Real lifters go anyway. The default verdict is, and always will be, LIFT.",
    accent: "var(--volt)",
  },
  {
    n: "02",
    title: "Real Rest",
    body: "SKIP is sacred and rare. It only fires for a genuine emergency, a real injury (not soreness), or literal danger outside. Cope doesn't qualify. Fevers do.",
    accent: "var(--blood)",
  },
  {
    n: "03",
    title: "The Meter",
    body: "Every factor carries an excuse weight. We total them into the Excuse-o-meter — your cope score for the day. High or low, the iron still expects you to show up.",
    accent: "var(--volt)",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-5 sm:px-8">
      {/* Top bar */}
      <header className="flex items-center justify-between border-b py-5" style={{ borderColor: "var(--line)" }}>
        <div className="flex items-center gap-3">
          <span className="hazard h-5 w-5" />
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-bone">
            Lift<span className="text-mute"> / </span>Skip
          </span>
        </div>
        <a
          href={REPO}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[11px] uppercase tracking-[0.22em] text-mute transition-colors hover:text-bone"
        >
          Source ↗
        </a>
      </header>

      {/* Hero */}
      <section className="pt-14 pb-10 sm:pt-20">
        <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.34em] text-mute rise">
          The gym excuse generator with no chill
        </p>
        <h1 className="display select-none text-[clamp(3.6rem,15vw,9.5rem)]">
          <span style={{ color: "var(--volt)" }}>LIFT</span>{" "}
          <span className="text-stroke">OR</span>{" "}
          <span style={{ color: "var(--blood)" }}>SKIP</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-mute sm:text-lg">
          Pull the lever. We roll a brutal, randomized gym scenario — weather, sleep,
          soreness, life chaos — and the iron rules on whether{" "}
          <span className="text-bone">real lifters go anyway</span>. They usually do.
        </p>
      </section>

      {/* The machine */}
      <section className="pb-16">
        <Generator />
      </section>

      {/* Doctrine */}
      <section className="border-t py-14" style={{ borderColor: "var(--line)" }}>
        <h2 className="display mb-8 text-3xl text-bone sm:text-4xl">
          THE DOCTRINE
        </h2>
        <div className="grid gap-px overflow-hidden border sm:grid-cols-3" style={{ borderColor: "var(--line)", background: "var(--line)" }}>
          {DOCTRINE.map((d) => (
            <div key={d.n} className="bg-panel p-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="display text-2xl" style={{ color: d.accent }}>
                  {d.n}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-bone">
                  {d.title}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-mute">{d.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto flex flex-col items-center justify-between gap-4 border-t py-8 text-center sm:flex-row sm:text-left" style={{ borderColor: "var(--line)" }}>
        <p className="max-w-md font-mono text-[11px] leading-relaxed text-mute">
          Not medical advice. Obviously. If it&apos;s a real injury or a fever, the verdict is
          SKIP and you should listen to it.
        </p>
        <a
          href={REPO}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[11px] uppercase tracking-[0.22em] text-mute transition-colors hover:text-bone"
        >
          Built with iron + Next.js ↗
        </a>
      </footer>
    </main>
  );
}
