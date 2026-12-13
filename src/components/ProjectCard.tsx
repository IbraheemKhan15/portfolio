// One project, in full. Used by the card grid (small screens) and below the 3D ring.
import Link from "next/link";
import type { Project } from "@/content";

export function ProjectCard({
  project,
  index,
  featured,
  reveal,
}: {
  project: Project;
  index: number;
  featured?: boolean;
  reveal?: boolean;
}) {
  return (
    <article
      className={`${reveal ? "reveal " : ""}group flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/50 ${
        featured
          ? "md:col-span-2 md:grid md:grid-cols-[1fr_1.2fr] md:gap-10 md:p-8"
          : ""
      }`}
    >
      <div className="flex flex-col">
        <p className="font-mono text-xs text-muted">
          {String(index + 1).padStart(2, "0")} · {project.category} ·{" "}
          {project.context}
        </p>
        <p
          className={`mt-5 font-semibold tracking-tight text-accent ${
            featured
              ? "text-5xl"
              : project.metric.value.length > 8
                ? "text-3xl"
                : "text-4xl"
          }`}
        >
          {project.metric.value}
        </p>
        <p className="mt-1 text-sm text-muted">{project.metric.label}</p>
        <h3 className="mt-5 text-xl font-semibold tracking-tight">
          {project.title}
        </h3>
        <p className="mt-2 text-sm italic text-muted">{project.hook}</p>
      </div>

      <div className={`mt-4 flex flex-1 flex-col ${featured ? "md:mt-0" : ""}`}>
        <p className={`text-sm leading-relaxed ${featured ? "md:mt-6" : ""}`}>
          {project.summary}
        </p>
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
            <li
              key={s}
              className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-muted"
            >
              {s}
            </li>
          ))}
        </ul>
        <div className="mt-auto space-y-3 pt-6">
          {project.caseStudy && (
            <Link
              href={project.caseStudy}
              className="inline-block text-sm font-medium text-accent hover:underline"
            >
              Read the case study →
            </Link>
          )}
          {project.visibility === "public" && project.links?.length ? (
            <div className="flex gap-4 text-sm">
              {project.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  {l.label} ↗
                </a>
              ))}
            </div>
          ) : (
            <p className="flex items-center gap-2 font-mono text-xs text-muted">
              <svg
                aria-hidden
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5 fill-current"
              >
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
