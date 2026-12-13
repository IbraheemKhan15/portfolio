import Link from "next/link";
import MobileMenu from "@/components/MobileMenu";
import { profile } from "@/content";

const sections = [
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur">
      <nav className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-6">
        <Link href="/" className="font-mono text-sm font-semibold tracking-tight">
          {profile.shortName.split(" ")[0].toLowerCase()}
          <span className="text-accent">.ai</span>
        </Link>
        <div className="flex items-center gap-5 text-sm text-muted">
          {sections.map((s) => (
            <Link key={s.href} href={s.href} className="hidden transition-colors hover:text-foreground sm:inline">
              {s.label}
            </Link>
          ))}
          <a
            href={profile.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-border px-3 py-1.5 text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            Resume
          </a>
          <MobileMenu sections={sections} />
        </div>
      </nav>
    </header>
  );
}
