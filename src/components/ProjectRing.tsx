"use client";

// 3D project ring (large screens). Compact cards sit on a rotating ring: it turns on its own,
// and can be dragged, clicked or stepped with the buttons / arrow keys. The card at the
// front shows its full details below.
import {
  AnimatePresence,
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, useState } from "react";
import { projects, type Project } from "@/content";
import { ProjectCard } from "@/components/ProjectCard";

const N = projects.length;
const STEP = 360 / N;
const RX = 400; // horizontal radius of the oval the cards travel on (px)
const RZ = 320; // depth radius (px)
const CARD_W = 260;
const SPIN = 7; // degrees per second for the continuous spin
const HOLD_MS = 6000; // pause after a click or key press

const mod = (n: number, m: number) => ((n % m) + m) % m;
const round = (n: number) => Math.round(n * 100) / 100;

function RingCard({
  project,
  index,
  rot,
  active,
  onSelect,
}: {
  project: Project;
  index: number;
  rot: MotionValue<number>;
  active: boolean;
  onSelect: () => void;
}) {
  // Angle of this card around the ring (0 = front).
  const angle = useTransform(rot, (r) => ((index * STEP + r) * Math.PI) / 180);
  // Cards stay facing the viewer and travel around an oval: x across, z into the screen.
  // Values are rounded so the server-rendered HTML matches the browser exactly.
  const x = useTransform(angle, (a) => round(Math.sin(a) * RX));
  const z = useTransform(angle, (a) => round((Math.cos(a) - 1) * RZ));
  const rotateY = useTransform(angle, (a) => round(Math.sin(a) * 24));
  // depth: 1 at the front, 0 at the back
  const depth = useTransform(angle, (a) => (Math.cos(a) + 1) / 2);
  const opacity = useTransform(depth, (d) => round(0.12 + 0.88 * d ** 2.2));
  const filter = useTransform(
    depth,
    (d) => `blur(${round(Math.max(0, 0.5 - d) * 6)}px)`,
  );
  const zIndex = useTransform(angle, (a) => Math.round((Math.cos(a) + 1) * 50));

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      aria-label={`Show ${project.title}`}
      aria-pressed={active}
      tabIndex={-1}
      style={{
        width: CARD_W,
        marginLeft: -CARD_W / 2,
        x,
        z,
        rotateY,
        opacity,
        filter,
        zIndex,
      }}
      className="pointer-events-auto absolute left-1/2 top-0 cursor-pointer text-left"
    >
      <div
        className={`flex h-64 flex-col rounded-xl border bg-surface p-5 transition-colors duration-300 ${
          active
            ? "border-accent/70 shadow-2xl shadow-accent/10"
            : "border-border"
        }`}
      >
        <p className="font-mono text-[11px] text-muted">
          {String(index + 1).padStart(2, "0")} · {project.category}
        </p>
        <p
          className={`mt-4 font-semibold tracking-tight text-accent ${
            project.metric.value.length > 8 ? "text-2xl" : "text-3xl"
          }`}
        >
          {project.metric.value}
        </p>
        <p className="mt-1 text-xs text-muted">{project.metric.label}</p>
        <h3 className="mt-4 text-base font-semibold leading-snug tracking-tight">
          {project.title}
        </h3>
        <p className="mt-auto font-mono text-[11px] text-muted">
          {project.context}
        </p>
      </div>
    </motion.button>
  );
}

export default function ProjectRing() {
  const reduced = useReducedMotion();
  const rot = useMotionValue(0);
  const [front, setFront] = useState(0);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.4 });
  const drag = useRef<{ x: number; start: number; moved: boolean } | null>(
    null,
  );

  // Keep "front" in sync with the rotation.
  useMotionValueEvent(rot, "change", (r) => {
    const f = mod(Math.round(-r / STEP), N);
    setFront((prev) => (prev === f ? prev : f));
  });

  const busy = useRef(false); // a spring animation is running
  const holdMs = useRef(0); // pause the spin for this long after an interaction

  const goTo = (target: number) => {
    // target is an absolute step count; rotation = -target * STEP
    const to = -target * STEP;
    holdMs.current = HOLD_MS;
    if (reduced) {
      rot.set(to);
      return;
    }
    busy.current = true;
    animate(rot, to, { type: "spring", stiffness: 60, damping: 16 }).then(
      () => {
        busy.current = false;
      },
    );
  };
  const currentStep = () => Math.round(-rot.get() / STEP);
  const step = (dir: 1 | -1) => goTo(currentStep() + dir);
  const select = (i: number) => {
    // Shortest way round to card i
    const cur = currentStep();
    let diff = mod(i - cur, N);
    if (diff > N / 2) diff -= N;
    goTo(cur + diff);
  };

  // Spin continuously while visible, unless the visitor is interacting.
  useAnimationFrame((_, delta) => {
    if (reduced || paused || !inView || busy.current || drag.current) return;
    if (holdMs.current > 0) {
      holdMs.current -= delta;
      return;
    }
    rot.set(rot.get() - (SPIN * Math.min(delta, 50)) / 1000);
  });

  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, start: rot.get(), moved: false };
    setPaused(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 5 && !d.moved) {
      d.moved = true;
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    if (d.moved) rot.set(d.start + dx * 0.35);
  };
  const onPointerUp = () => {
    const d = drag.current;
    drag.current = null;
    if (d?.moved) goTo(currentStep());
  };

  const p = projects[front];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Stage */}
      <div
        ref={stageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClickCapture={(e) => {
          // A drag shouldn't also count as a click on a card.
          if (drag.current?.moved) e.stopPropagation();
        }}
        className="relative h-[20rem] cursor-grab select-none outline-none [perspective:1400px] focus-visible:ring-1 focus-visible:ring-accent/50 active:cursor-grabbing"
      >
        {/* Floor glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-1/2 h-24 w-[36rem] -translate-x-1/2 rounded-[100%] bg-accent/10 blur-2xl"
        />
        <div className="pointer-events-none absolute inset-0 [transform-style:preserve-3d]">
          {projects.map((proj, i) => (
            <RingCard
              key={proj.slug}
              project={proj}
              index={i}
              rot={rot}
              active={i === front}
              onSelect={() => select(i)}
            />
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous project"
          className="rounded-full border border-border px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
        >
          ←
        </button>
        <div className="flex gap-1.5">
          {projects.map((proj, i) => (
            <button
              key={proj.slug}
              type="button"
              onClick={() => select(i)}
              aria-label={`Show ${proj.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === front ? "w-6 bg-accent" : "w-1.5 bg-border hover:bg-muted"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next project"
          className="rounded-full border border-border px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
        >
          →
        </button>
      </div>
      <p className="mt-2 text-center font-mono text-[11px] text-muted">
        drag, click or use ← → to explore
      </p>

      {/* Full details for the card at the front */}
      <div className="mt-8" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={p.slug}
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            <ProjectCard project={p} index={front} featured />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
