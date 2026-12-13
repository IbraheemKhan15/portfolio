// Case study: healthcare front-desk voice agent.
// Written from the CV only. Kept general on purpose: no client names, internal
// system names or patient data. Add detail only if it is safe to make public.
import type { Metadata } from "next";
import { Footer } from "@/components/Contact";
import Nav from "@/components/Nav";
import { profile } from "@/content";

export const metadata: Metadata = {
  title: "Case study: Healthcare voice agent · Ibraheem Lughmani",
  description:
    "How a 24/7 healthcare voice agent went from 60% to 10% unresolved calls and cut hallucinations by 97%: LiveKit, OpenAI Realtime, MCP.",
};

const results = [
  { value: "60% → 10%", label: "unresolved calls" },
  { value: "97%", label: "fewer hallucinations" },
  { value: "−2s", label: "latency per turn" },
  { value: "+25%", label: "booking efficiency" },
];

// Components named in the CV, in the order a call passes through them.
const pipeline = [
  { name: "Caller", detail: "Patient phones the clinic, day or night" },
  { name: "Twilio SIP", detail: "Telephony into the agent" },
  { name: "LiveKit Agents", detail: "Real-time session, VAD, noise cancellation" },
  { name: "OpenAI Realtime + ElevenLabs", detail: "Understands and speaks" },
  { name: "Tool calls via MCP", detail: "Python MCP client" },
  { name: "Internal systems", detail: "FastAPI services: verify, look up, book" },
];

const lessons = [
  {
    title: "Find failures by listening to real calls",
    body: "The biggest gains came from root-cause analysis of live and failed calls, not from prompt tweaks in isolation. Redesigning the conversation flows from what callers actually did took unresolved calls from 60% to 10% and cut about 2 seconds from every turn.",
  },
  {
    title: "Don't let the model invent data",
    body: "In healthcare, a confident wrong answer is worse than no answer. Listening to failed calls, tracing each one to its root cause, grounding patient data in tool results and enforcing constrained JSON outputs cut hallucinations by 97%.",
  },
  {
    title: "Make bookings safe to retry",
    body: "Phone calls drop and requests get retried. Idempotent booking means a repeated request can't create a duplicate appointment. It raised booking efficiency by 25%, with 90% patient satisfaction.",
  },
  {
    title: "Cut latency in the tool layer",
    body: "Tool calls first went through an MCP server hosted in n8n. Replacing it with a Python MCP client cut latency by 20% and saves more than $10K a year.",
  },
  {
    title: "Make the next clinic faster than the last",
    body: "A reusable voice-agent template, traced with LangSmith, speeds up onboarding each new clinic agent.",
  },
];

export default function VoiceAgentCaseStudy() {
  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-3xl px-6 py-16">
        <a href="/#projects" className="font-mono text-sm text-muted transition-colors hover:text-accent">
          ← All projects
        </a>

        <p className="mt-10 font-mono text-sm text-accent">Case study · Voice AI · CareCloud</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          A voice agent that runs a clinic&apos;s front desk, 24/7
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          Clinics need their phones answered even when the front desk is busy or closed. I lead the voice agents that now answer
          200–500 calls a day for clinics with no front-desk staff: verifying patients, looking up details and booking
          appointments, while keeping the latency, reliability and HIPAA compliance a medical setting needs.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
          {results.map((r) => (
            <div key={r.label} className="bg-background p-5">
              <p className="whitespace-nowrap text-2xl font-semibold tracking-tight text-accent">{r.value}</p>
              <p className="mt-1 text-sm text-muted">{r.label}</p>
            </div>
          ))}
        </div>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight">My role</h2>
          <p className="mt-4 leading-relaxed text-muted">
            I built the production agent as a Junior AI Engineer (LiveKit, OpenAI Realtime, ElevenLabs, with tool calling
            for bookings and lookups) and now lead and own the agents as an AI Engineer, for enterprise healthcare clients.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight">How a call flows</h2>
          <p className="mt-4 text-sm text-muted">Simplified. Internal systems are described generally.</p>
          <ol className="mt-6 space-y-2">
            {pipeline.map((step, i) => (
              <li key={step.name}>
                <div className="reveal flex items-center gap-4 rounded-lg border border-border bg-surface px-4 py-3">
                  <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="font-medium">{step.name}</p>
                    <p className="text-sm text-muted">{step.detail}</p>
                  </div>
                </div>
                {i < pipeline.length - 1 && (
                  <p aria-hidden className="py-1 pl-5 font-mono text-xs text-muted">
                    ↓
                  </p>
                )}
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-muted">
            Agents are traced with LangSmith and the FastAPI services with OpenTelemetry, so failures can be found and explained.
          </p>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight">What made the difference</h2>
          <div className="mt-6 space-y-8">
            {lessons.map((l, i) => (
              <div key={l.title} className="reveal">
                <h3 className="font-semibold">
                  <span className="mr-2 font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {l.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted">{l.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight">Stack</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {["LiveKit Agents", "OpenAI Realtime API", "ElevenLabs", "Twilio SIP", "VAD", "MCP", "Python", "FastAPI", "LangSmith", "OpenTelemetry"].map(
              (s) => (
                <li key={s} className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-muted">
                  {s}
                </li>
              ),
            )}
          </ul>
        </section>

        <section className="reveal mt-16 rounded-xl border border-border bg-surface p-6">
          <p className="font-semibold">The code is private, but the architecture isn&apos;t a secret.</p>
          <p className="mt-2 text-sm text-muted">
            I&apos;m happy to walk through the design, trade-offs and failure cases on a call.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Email me
            </a>
            <a
              href="/#projects"
              className="rounded-md border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              More projects
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
