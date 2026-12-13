import { otherWork, projects, type Project } from "@/content";

function Card({ project, index, featured }: { project: Project; index: number; featured?: boolean }) {
  return (
    <article
      className={`reveal group flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/50 ${
        featured ? "md:col-span-2 md:grid md:grid-cols-[1fr_1.2fr] md:gap-10 md:p-8" : ""
      }`}
    >
      <div className="flex flex-col">
        <p className="font-mono text-xs text-muted">
          {String(index + 1).padStart(2, "0")} · {project.category} · {project.context}
        </p>
        <p
          className={`mt-5 font-semibold tracking-tight text-accent ${
            featured ? "text-5xl" : project.metric.value.length > 8 ? "text-3xl" : "text-4xl"
          }`}
        >
          {project.metric.value}
        </p>
        <p className="mt-1 text-sm text-muted">{project.metric.label}</p>
        <h3 className="mt-5 text-xl font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-2 text-sm italic text-muted">{project.hook}</p>
      </div>

      <div className={`mt-4 flex flex-1 flex-col ${featured ? "md:mt-0" : ""}`}>
        <p className={`text-sm leading-relaxed ${featured ? "md:mt-6" : ""}`}>{project.summary}</p>
        <ul className="mt-4 space-y-2 text-sm text-muted">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
              {h}
            </li>
          ))}
        </ul>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <li key={s} className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-muted">
              {s}
            </li>
          ))}
        </ul>
        <div className="mt-auto space-y-3 pt-6">
          {project.caseStudy && (
            <a href={project.caseStudy} className="inline-block text-sm font-medium text-accent hover:underline">
              Read the case study →
            </a>
          )}
          {project.visibility === "public" && project.links?.length ? (
            <div className="flex gap-4 text-sm">
              {project.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                  {l.label} ↗
                </a>
              ))}
            </div>
          ) : (
            <p className="flex items-center gap-2 font-mono text-xs text-muted">
              <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-current">
                <path d="M4 7V5a4 4 0 1 1 8 0v2h.5A1.5 1.5 0 0 1 14 8.5v5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 13.5v-5A1.5 1.5 0 0 1 3.5 7H4Zm2 0h4V5a2 2 0 1 0-4 0v2Z" />
              </svg>
              Private project · architecture walkthrough on request
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto w-full max-w-5xl scroll-mt-20 px-6 py-20">
      <p className="font-mono text-sm text-accent">01 · Selected work</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Systems in production</h2>
      <p className="mt-3 max-w-2xl text-muted">
        Most of this work is for employers and clients, so the code stays private. The numbers are from production.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <Card key={p.slug} project={p} index={i} featured={i === 0} />
        ))}
      </div>

      <h3 className="mt-16 font-mono text-sm text-muted">Other work</h3>
      <ul className="mt-4 divide-y divide-border border-y border-border">
        {otherWork.map((w) => (
          <li key={w.title} className="reveal flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6">
            <span className="shrink-0 font-medium sm:w-72">{w.title}</span>
            <span className="flex-1 text-sm text-muted">{w.note}</span>
            <span className="font-mono text-xs text-accent">{w.tag}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
