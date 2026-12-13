"use client";

// Hero panel: root-cause tree. A problem branches into hypotheses, each is tested against
// evidence, wrong ones are ruled out, and the confirmed one leads to the fix.
// General engineering scenarios, not specific projects.
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

type Hypothesis = { idea: string; evidence: string; holds: boolean };
type Scenario = {
  problem: string;
  hypotheses: Hypothesis[];
  fix: string;
  result: string;
};

const SCENARIOS: Scenario[] = [
  {
    problem: "The AI gives wrong answers",
    hypotheses: [
      {
        idea: "Model too small?",
        evidence: "Bigger model, same errors",
        holds: false,
      },
      {
        idea: "Prompt unclear?",
        evidence: "Rewrites didn't help",
        holds: false,
      },
      {
        idea: "Missing data?",
        evidence: "Wrong answers had no source",
        holds: true,
      },
    ],
    fix: "Retrieve real sources, cite them, validate output",
    result: "Every answer traceable",
  },
  {
    problem: "Replies feel slow",
    hypotheses: [
      { idea: "Server too small?", evidence: "CPU sits at 20%", holds: false },
      {
        idea: "Steps run in series?",
        evidence: "Traces show queueing",
        holds: true,
      },
      {
        idea: "Model too slow?",
        evidence: "Only a third of the wait",
        holds: false,
      },
    ],
    fix: "Stream output, run steps in parallel",
    result: "Feels instant",
  },
  {
    problem: "Works in the demo, fails in production",
    hypotheses: [
      {
        idea: "Real input is messy?",
        evidence: "Logs: noise, typos, accents",
        holds: true,
      },
      { idea: "Infrastructure?", evidence: "Uptime is fine", holds: false },
      {
        idea: "Too much traffic?",
        evidence: "Fails at low load too",
        holds: false,
      },
    ],
    fix: "Test on real traffic, add guardrails",
    result: "Holds up in production",
  },
];

// Phases: 0 problem · 1 hypotheses · 2–4 testing each · 5 fix · 6 result
const PHASE_MS = [1300, 1200, 1300, 1300, 1300, 1400, 3200];
const X = [50, 150, 250]; // hypothesis centres in a 300-wide coordinate space
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function RootCauseTree() {
  const reduced = useReducedMotion();
  const [s, setS] = useState(0);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (reduced) return;
    let cancelled = false;
    (async () => {
      let i = 0;
      while (!cancelled) {
        setS(i);
        for (let p = 0; p <= 6 && !cancelled; p++) {
          setPhase(p);
          await sleep(PHASE_MS[p]);
        }
        i = (i + 1) % SCENARIOS.length;
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [reduced]);

  const sc = SCENARIOS[s];
  const ph = reduced ? 6 : phase;
  const winner = sc.hypotheses.findIndex((h) => h.holds);
  const draw = (on: boolean) => ({
    pathLength: on ? 1 : 0,
    opacity: on ? 1 : 0,
  });

  return (
    <div className="rounded-2xl border border-border bg-surface/80 p-5 shadow-2xl shadow-accent/5 backdrop-blur">
      <div className="flex items-center justify-between font-mono text-xs text-muted">
        <span>root-cause analysis</span>
        <span className={ph === 6 ? "text-accent" : "text-amber-400/80"}>
          {ph === 6
            ? "● solved"
            : ph >= 2 && ph <= 4
              ? "● testing"
              : "● investigating"}
        </span>
      </div>

      <div key={s} className="relative mt-4 h-[22rem]">
        {/* Connecting lines */}
        <svg
          viewBox="0 0 300 352"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          {X.map((x, i) => {
            const ruledOut = ph >= 2 + i && !sc.hypotheses[i].holds;
            return (
              <motion.path
                key={i}
                d={`M150 56 C 150 80, ${x} 80, ${x} 104`}
                fill="none"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
                strokeDasharray={ruledOut ? "3 4" : undefined}
                className={
                  ruledOut
                    ? "stroke-border"
                    : i === winner && ph >= 5
                      ? "stroke-accent"
                      : "stroke-foreground/30"
                }
                initial={reduced ? false : draw(false)}
                animate={draw(ph >= 1)}
                transition={{ duration: 0.6, delay: i * 0.12 }}
              />
            );
          })}
          <motion.path
            d={`M${X[winner]} 214 C ${X[winner]} 240, 150 240, 150 262`}
            fill="none"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            className="stroke-accent"
            initial={reduced ? false : draw(false)}
            animate={draw(ph >= 5)}
            transition={{ duration: 0.7 }}
          />
        </svg>

        {/* Problem */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className={`absolute left-1/2 top-0 w-[70%] -translate-x-1/2 rounded-lg border px-3 py-2 text-center transition-colors duration-700 ${
            ph === 6 ? "border-border" : "border-amber-400/50"
          }`}
        >
          <p
            className={`font-mono text-[9px] uppercase tracking-wide ${ph === 6 ? "text-muted" : "text-amber-400/80"}`}
          >
            Problem
          </p>
          <p
            className={`text-sm leading-snug ${ph === 6 ? "text-muted line-through" : "text-foreground"}`}
          >
            {sc.problem}
          </p>
        </motion.div>

        {/* Hypotheses */}
        {sc.hypotheses.map((h, i) => {
          const tested = ph >= 2 + i;
          const testing = ph === 2 + i;
          const out = tested && !h.holds;
          const confirmed = tested && h.holds;
          return (
            <motion.div
              key={i}
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{
                opacity: ph >= 1 ? (out ? 0.45 : 1) : 0,
                y: ph >= 1 ? 0 : 6,
                scale: testing ? 1.04 : 1,
              }}
              transition={{ duration: 0.4, delay: ph === 1 ? i * 0.12 : 0 }}
              className={`absolute top-[30%] w-[31%] -translate-x-1/2 rounded-lg border p-2 transition-colors duration-500 ${
                confirmed
                  ? "border-accent bg-accent/10"
                  : testing
                    ? "border-foreground/40"
                    : "border-border"
              }`}
              style={{ left: `${(X[i] / 300) * 100}%` }}
            >
              <p className="flex items-center justify-between font-mono text-[9px] uppercase tracking-wide text-muted">
                <span>H{i + 1}</span>
                <span
                  className={
                    confirmed ? "text-accent" : out ? "text-red-400/80" : ""
                  }
                >
                  {confirmed ? (
                    <>
                      ✓<span className="hidden sm:inline"> holds</span>
                    </>
                  ) : out ? (
                    <>
                      ✗<span className="hidden sm:inline"> ruled out</span>
                    </>
                  ) : testing ? (
                    <>
                      <span className="hidden sm:inline">testing</span>…
                    </>
                  ) : (
                    "?"
                  )}
                </span>
              </p>
              <p
                className={`mt-1 text-[12px] leading-tight ${out ? "text-muted line-through" : "text-foreground"}`}
              >
                {h.idea}
              </p>
              <p
                className={`mt-1 min-h-[2.2em] font-mono text-[9.5px] leading-tight transition-opacity duration-300 ${
                  tested ? "opacity-100" : "opacity-0"
                } ${confirmed ? "text-accent/90" : "text-muted"}`}
              >
                {h.evidence}
              </p>
            </motion.div>
          );
        })}

        {/* Fix and result */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: ph >= 5 ? 1 : 0, y: ph >= 5 ? 0 : 6 }}
          transition={{ duration: 0.5, delay: ph === 5 ? 0.5 : 0 }}
          className="absolute left-1/2 top-[74.5%] w-[80%] -translate-x-1/2 rounded-lg border border-accent/60 bg-accent/10 px-3 py-2 text-center"
        >
          <p className="font-mono text-[9px] uppercase tracking-wide text-accent">
            Fix
          </p>
          <p className="text-sm leading-snug text-foreground">{sc.fix}</p>
          <motion.p
            animate={{ opacity: ph >= 6 ? 1 : 0 }}
            transition={{ duration: 0.4 }}
            className="mt-1 font-mono text-[11px] text-accent"
          >
            → {sc.result}
          </motion.p>
        </motion.div>
      </div>

      <p className="mt-2 font-mono text-[11px] text-muted">
        Find the cause before writing the fix.
      </p>
    </div>
  );
}
