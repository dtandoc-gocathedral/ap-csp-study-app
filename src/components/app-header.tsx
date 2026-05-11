import Link from "next/link";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/study", label: "Study Guide" },
  { href: "/practice", label: "Practice" },
  { href: "/flashcards", label: "Flashcards" },
  { href: "/code-trace", label: "Code Trace" },
  { href: "/relay", label: "Relay Game" },
  { href: "/progress", label: "Progress" },
];

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-[rgba(255,248,231,0.82)] backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-gold)]">
                AP CSP
              </span>
              <span className="text-lg font-semibold text-slate-950">
                Review Companion
              </span>
            </Link>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Study, practice, trace code, and run the relay race from one local-first app.
            </p>
          </div>
          <Link
            href="/relay?display=teacher"
            className="inline-flex rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-[var(--color-gold)]"
          >
            Teacher Display Mode
          </Link>
        </div>
        <nav className="flex flex-wrap gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:text-slate-950"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
