// Slow, endless strip of the tools I work with. Pure CSS (see .marquee in globals.css):
// pauses on hover, stands still for reduced motion.
import { tools } from "@/content";

export default function TechMarquee() {
  // Both copies are hidden from screen readers; the sr-only line below lists the tools once.
  const list = (
    <ul aria-hidden className="flex shrink-0 items-center">
      {tools.map((t) => (
        <li
          key={t}
          className="flex items-center whitespace-nowrap font-mono text-sm text-muted"
        >
          <span className="px-5 transition-colors hover:text-foreground">
            {t}
          </span>
          <span aria-hidden className="h-1 w-1 rounded-full bg-accent/60" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee mt-16 overflow-hidden border-y border-border py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <p className="sr-only">Tools I work with: {tools.join(", ")}</p>
      <div className="marquee-track flex w-max">
        {list}
        {list}
      </div>
    </div>
  );
}
