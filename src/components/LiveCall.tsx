"use client";

// "Live call" panel for the voice case studies: a simulated call types itself out while a waveform follows
// whoever is speaking. Illustrative only: no real patient, clinic or call data.
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

type Who = "caller" | "agent" | "tool";
type Line = { who: Who; text: string };
type Script = { label: string; rtl?: boolean; lines: Line[] };

const SCRIPTS: Script[] = [
  {
    label: "English",
    lines: [
      { who: "agent", text: "Hi, thanks for calling. How can I help you today?" },
      { who: "caller", text: "I'd like to book a check-up for next Tuesday." },
      { who: "tool", text: "verify_patient → verified" },
      { who: "tool", text: "search_slots → 3 open slots" },
      { who: "agent", text: "I have 9:30, 11:00 or 2:15 on Tuesday. Which works best?" },
      { who: "caller", text: "Eleven, please." },
      { who: "tool", text: "hold_slot → held" },
      { who: "tool", text: "create_appointment → booked" },
      { who: "agent", text: "You're booked for Tuesday at 11:00. Anything else?" },
    ],
  },
  {
    label: "Hijazi Arabic",
    rtl: true,
    lines: [
      { who: "agent", text: "هلا، كيف أقدر أساعدك؟" },
      { who: "caller", text: "أبغى أحجز موعد عند طبيب الأسنان." },
      { who: "tool", text: "search_slots → 2 open slots" },
      { who: "agent", text: "عندي موعد بكرة الساعة عشرة، يناسبك؟" },
      { who: "caller", text: "إيوه، تمام." },
      { who: "tool", text: "hold_slot → held" },
      { who: "tool", text: "create_appointment → booked" },
      { who: "agent", text: "تم الحجز، بكرة الساعة عشرة." },
    ],
  },
];

type Shown = Line & { id: number; shown: string; done: boolean };

const BARS = 28;
// Deterministic "random" heights so server and client render the same markup.
const peaks = Array.from({ length: BARS }, (_, i) => 0.35 + (((i * 37) % 11) / 11) * 0.65);

// language: which call to play on a loop (0 = English, 1 = Hijazi Arabic).
export default function LiveCall({ language = 0 }: { language?: number }) {
  const reduced = useReducedMotion();
  const scriptIndex = language;
  const [lines, setLines] = useState<Shown[]>([]);
  const [speaker, setSpeaker] = useState<Who | null>(null);

  useEffect(() => {
    if (reduced) return; // static transcript is derived below
    let cancelled = false;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const updateLast = (patch: Partial<Shown>) =>
      setLines((prev) => prev.map((l, i) => (i === prev.length - 1 ? { ...l, ...patch } : l)));

    (async () => {
      const s = language;
      let id = 0;
      while (!cancelled) {
        setLines([]);
        await sleep(600);
        for (const line of SCRIPTS[s].lines) {
          if (cancelled) return;
          setSpeaker(line.who);
          setLines((prev) => [...prev, { ...line, id: id++, shown: line.who === "tool" ? line.text : "", done: false }]);
          if (line.who === "tool") {
            await sleep(750);
            updateLast({ done: true });
            await sleep(250);
          } else {
            const chars = Array.from(line.text);
            for (let c = 1; c <= chars.length; c++) {
              if (cancelled) return;
              updateLast({ shown: chars.slice(0, c).join("") });
              await sleep(line.who === "caller" ? 34 : 24);
            }
            updateLast({ done: true });
            setSpeaker(null);
            await sleep(500);
          }
        }
        setSpeaker(null);
        await sleep(3000);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [reduced, language]);

  const script = SCRIPTS[scriptIndex];
  // Reduced motion: show the first call in full, no typing.
  const visible = reduced
    ? SCRIPTS[language].lines.map((l, i) => ({ ...l, id: i, shown: l.text, done: true }))
    : lines;
  const talking = speaker === "agent" || speaker === "caller";

  return (
    <div className="relative rounded-2xl border border-border bg-surface/80 p-5 shadow-2xl shadow-accent/5 backdrop-blur">
      <div className="flex items-center justify-between font-mono text-xs text-muted">
        <span className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Live call · {script.label}
        </span>
        <span>illustrative</span>
      </div>

      {/* Waveform follows the current speaker */}
      <div aria-hidden className="mt-4 flex h-12 items-center justify-center gap-[3px]">
        {peaks.map((p, i) => (
          <motion.span
            key={i}
            className={`h-full w-1 origin-center rounded-full ${
              speaker === "caller" ? "bg-foreground/70" : "bg-accent"
            }`}
            animate={
              talking && !reduced
                ? { scaleY: [0.15, p, 0.3, p * 0.8, 0.15] }
                : { scaleY: speaker === "tool" ? 0.25 : 0.1 }
            }
            transition={
              talking && !reduced
                ? { duration: 0.8 + (i % 5) * 0.12, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.3 }
            }
          />
        ))}
      </div>
      <p className="mt-1 text-center font-mono text-[11px] text-muted">
        {speaker === "agent"
          ? "agent speaking"
          : speaker === "caller"
            ? "caller speaking"
            : speaker === "tool"
              ? "calling tools…"
              : "listening"}
      </p>

      {/* Transcript */}
      <div
        className="mt-4 flex h-64 flex-col justify-end gap-2 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_25%)]"
        dir={script.rtl ? "rtl" : "ltr"}
      >
        <AnimatePresence initial={false}>
          {visible.slice(-7).map((l) =>
            l.who === "tool" ? (
              <motion.p
                key={l.id}
                layout="position"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                dir="ltr"
                className="flex items-center gap-2 self-start font-mono text-[11px] text-muted"
              >
                <span className={l.done ? "text-accent" : "animate-pulse text-muted"}>{l.done ? "✓" : "⋯"}</span>
                {l.text}
              </motion.p>
            ) : (
              <motion.div
                key={l.id}
                layout="position"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`flex w-full ${l.who === "agent" ? "justify-start" : "justify-end"}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3 py-2 text-sm leading-snug ${
                    l.who === "agent"
                      ? "bg-accent/10 text-foreground"
                      : "border border-border text-foreground/90"
                  }`}
                >
                  <span className="mb-0.5 block font-mono text-[10px] uppercase tracking-wide text-muted" dir="ltr">
                    {l.who === "agent" ? "Agent" : "Caller"}
                  </span>
                  {l.shown}
                  {!l.done && <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-accent align-middle">&nbsp;</span>}
                </div>
              </motion.div>
            ),
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
