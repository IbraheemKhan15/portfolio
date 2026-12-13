import { skills } from "@/content";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto w-full max-w-5xl scroll-mt-20 px-6 py-20">
      <p className="font-mono text-sm text-accent">03 · Skills</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">What I build with</h2>

      <div className="mt-10 divide-y divide-border border-y border-border">
        {skills.map((s) => (
          <div key={s.group} className="reveal grid gap-3 py-5 sm:grid-cols-[12rem_1fr] sm:gap-8">
            <h3 className="font-medium">{s.group}</h3>
            <ul className="flex flex-wrap gap-2">
              {s.items.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-accent/50 hover:text-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
