import CopyEmail from "@/components/CopyEmail";
import { profile } from "@/content";

const links = [
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "GitHub", href: profile.links.github },
  { label: "Resume (PDF)", href: profile.links.resume },
];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto w-full max-w-5xl scroll-mt-20 px-6 py-24">
      <div className="reveal relative overflow-hidden rounded-2xl border border-border bg-surface p-8 sm:p-12">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -bottom-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
        />
        <p className="font-mono text-sm text-accent">04 · Contact</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Building voice agents or AI systems that need to work in production? Let&apos;s talk.
        </h2>
        <p className="mt-4 max-w-xl text-muted">
          Open to full-time roles in Islamabad or remote. Happy to walk through any project&apos;s architecture.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block break-all font-mono text-lg text-foreground underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent sm:text-xl"
        >
          {profile.email}
        </a>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            Send an email
          </a>
          <CopyEmail email={profile.email} />
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              {l.label} ↗
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-6 py-8 font-mono text-xs text-muted sm:flex-row sm:justify-between">
        <p>
          © 2026 {profile.name}
        </p>
        <p>{profile.location} · PKT, UTC+5</p>
      </div>
    </footer>
  );
}
