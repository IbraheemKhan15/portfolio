import ProjectRing from "@/components/ProjectRing";
import { ProjectCard } from "@/components/ProjectCard";
import { otherWork, projects } from "@/content";

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-5xl scroll-mt-20 px-6 py-20"
    >
      <p className="font-mono text-sm text-accent">01 · Selected work</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        Systems in production
      </h2>
      <p className="mt-3 max-w-2xl text-muted">
        Most of this work is for employers and clients, so the code stays
        private. The numbers are from production.
      </p>

      {/* Large screens: 3D ring. Smaller screens: card grid. */}
      <div className="mt-12 hidden lg:block">
        <ProjectRing />
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:hidden">
        {projects.map((p, i) => (
          <ProjectCard
            key={p.slug}
            project={p}
            index={i}
            featured={i === 0}
            reveal
          />
        ))}
      </div>

      <h3 className="mt-16 font-mono text-sm text-muted">Other work</h3>
      <ul className="mt-4 divide-y divide-border border-y border-border">
        {otherWork.map((w) => (
          <li
            key={w.title}
            className="reveal flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6"
          >
            <span className="shrink-0 font-medium sm:w-72">{w.title}</span>
            <span className="flex-1 text-sm text-muted">{w.note}</span>
            <span className="font-mono text-xs text-accent">{w.tag}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
