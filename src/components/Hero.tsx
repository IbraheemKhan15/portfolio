import RootCauseTree from "@/components/RootCauseTree";
import { profile, stats } from "@/content";

const buttons = [
  { label: "View projects", href: "#projects", primary: true },
  { label: "Download resume", href: profile.links.resume, external: true },
  { label: "GitHub", href: profile.links.github, external: true },
  { label: "LinkedIn", href: profile.links.linkedin, external: true },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Faint grid and accent glow behind the hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-5xl px-6 pt-20 pb-16 sm:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {profile.status}
            </p>

            <p className="mt-8 font-mono text-sm text-accent">{profile.name}</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl xl:text-6xl">
              {profile.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              {profile.intro}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {buttons.map((b) => (
                <a
                  key={b.label}
                  href={b.href}
                  {...(b.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className={
                    b.primary
                      ? "rounded-md bg-accent px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
                      : "rounded-md border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
                  }
                >
                  {b.label}
                </a>
              ))}
            </div>
          </div>

          <RootCauseTree />
        </div>

        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-background p-5">
              <p className="whitespace-nowrap text-2xl font-semibold tracking-tight text-accent sm:text-3xl">
                {s.value}
              </p>
              <p className="mt-2 text-sm leading-snug text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
