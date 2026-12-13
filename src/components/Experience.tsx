import { education, experience } from "@/content";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto w-full max-w-5xl scroll-mt-20 px-6 py-20">
      <p className="font-mono text-sm text-accent">02 · Experience</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Where I&apos;ve shipped</h2>
      <p className="mt-3 max-w-2xl text-muted">
        Intern to AI Engineer at CareCloud in under a year, plus a remote contract building Arabic voice agents.
      </p>

      <ol className="mt-12 space-y-10 border-l border-border pl-8">
        {experience.map((e) => (
          <li key={e.role + e.period} className="reveal relative">
            <span
              aria-hidden
              className={`absolute -left-[37px] top-1.5 h-3 w-3 rounded-full border-2 ${
                e.period.includes("Present") ? "border-accent bg-accent" : "border-muted bg-background"
              }`}
            />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-lg font-semibold tracking-tight">
                {e.role} <span className="text-muted">·</span> <span className="text-accent">{e.company}</span>
              </h3>
              <p className="shrink-0 font-mono text-xs text-muted">{e.period}</p>
            </div>
            <p className="mt-1 text-sm text-muted">{e.place}</p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {e.points.map((pt) => (
                <li key={pt} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {pt}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="mt-14 flex flex-col gap-1 rounded-xl border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs text-muted">Education</p>
          <p className="mt-2 font-semibold">{education.degree}</p>
          <p className="text-sm text-muted">{education.school}</p>
        </div>
        <p className="font-mono text-xs text-muted">{education.period}</p>
      </div>
    </section>
  );
}
