import Link from "next/link";
// Case study: healthcare front-desk voice agent.
// Sources: the CV, the agent's code, and the engineer's own account of the project.
// Kept general on purpose: no client names, internal tool/API names, business details or patient data.
import type { Metadata } from "next";
import { Footer } from "@/components/Contact";
import LiveCall from "@/components/LiveCall";
import Nav from "@/components/Nav";
import { profile } from "@/content";

export const metadata: Metadata = {
  title: "Case study: Healthcare voice agent · Ibraheem Lughmani",
  description:
    "A 24/7 healthcare voice agent on LiveKit and OpenAI Realtime: a guardrail layer between the model and the practice system, 97% fewer hallucinations, 60% → 10% unresolved calls.",
};

const results = [
  { value: "60% → 10%", label: "unresolved calls" },
  { value: "97%", label: "fewer hallucinations" },
  { value: "−2s", label: "latency per turn" },
  { value: "24/7", label: "including nights and weekends" },
];

const pipeline = [
  { name: "Caller", detail: "Patient phones the clinic, any time of day" },
  { name: "SIP trunk + dispatch rule", detail: "Routes each call into its own LiveKit room" },
  { name: "LiveKit agent job", detail: "One isolated session per call, telephony noise cancellation" },
  { name: "OpenAI Realtime + ElevenLabs", detail: "Conversation and voice, turn detection tuned for phone audio" },
  { name: "Guardrail layer (Python)", detail: "Validates and repairs every tool call before it reaches a real system" },
  { name: "Python MCP client", detail: "Tool calls to the practice-management system, with n8n kept as a backup path" },
];

const turnTaking = [
  { setting: "Speech threshold", value: "0.8", why: "Ignores line noise and background chatter" },
  { setting: "Padding before speech", value: "300 ms", why: "Keeps the first syllable of an answer" },
  { setting: "Silence before replying", value: "800 ms", why: "Lets callers pause mid-sentence, e.g. while reading a date of birth" },
  { setting: "Interruptions", value: "On", why: "Callers can cut in, like with a person" },
  { setting: "Noise reduction", value: "Far-field + telephony", why: "Speakerphones and noisy rooms" },
  { setting: "Temperature", value: "0.3", why: "Consistent wording for scheduling" },
];

const guardrails = [
  { failure: "Invented a patient account number that no lookup had returned", fix: "Identity guard: only IDs returned by verification are accepted" },
  { failure: "Invented a visit-reason ID", fix: "Checked against the knowledge base; the valid options go back to the model so it corrects itself" },
  { failure: "Picked an already-cancelled appointment from a long list", fix: "Checked against the cached appointment list; auto-corrected if only one is upcoming, blocked otherwise" },
  { failure: "Tried to cancel with a placeholder ID", fix: "Cancel guard blocks the call" },
  { failure: "Tried to register a patient who already exists", fix: "Duplicate guard silently runs a lookup first, then blocks the duplicate" },
  { failure: "Lost the visit reason between turns while rescheduling", fix: "Restored from context gathered earlier in the call" },
  { failure: "Sent wrong types, wrong field casing or missing fields", fix: "Normalised and filled in before the API call" },
  { failure: "Booked a past date, or entered a future date of birth", fix: "Date checks stop it before the API is called" },
  { failure: "Used an expired auth token", fix: "Fresh token and one retry; if that fails, the agent stops instead of carrying on" },
  { failure: "Booking failed right after a cancellation", fix: "Waits for the backend to catch up and retries once" },
];

const challenges = [
  {
    title: "Two calls at the same time",
    body: "Once in production, calls overlapped. Each call is dispatched to its own LiveKit agent job with its own session, transcript and state, so concurrent callers never share a conversation.",
  },
  {
    title: "Dropped calls from server and agent downtime",
    body: "The MCP client reconnects automatically when a connection closes and retries failed requests. Auth tokens refresh in the background and again on any auth failure. If tools fail to load, the agent still starts with its core tools, n8n stays available as a backup path, and the transcript is saved even if the process exits.",
  },
  {
    title: "Patients didn't trust a robotic voice",
    body: "A natural ElevenLabs voice, telephony noise cancellation and the turn-taking settings above. The agent says \"one moment\" before every lookup and plays a soft typing sound so there is never more than about 2 seconds of silence. Coughs and \"um\"s are never treated as answers, and after a side question it picks up where it left off.",
  },
];

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-2xl font-semibold tracking-tight">{children}</h2>
);

export default function VoiceAgentCaseStudy() {
  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-3xl px-6 py-16">
        <Link href="/#projects" className="font-mono text-sm text-muted transition-colors hover:text-accent">
          ← All projects
        </Link>

        <p className="mt-10 font-mono text-sm text-accent">Case study · Voice AI · CareCloud</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          A voice agent that runs a clinic&apos;s front desk, 24/7
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          Production voice agents that answer 200–500 calls a day for enterprise healthcare clients: verifying patients,
          registering new ones, and booking, rescheduling and cancelling appointments, with no front-desk staff on the line.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
          {results.map((r) => (
            <div key={r.label} className="bg-background p-5">
              <p className="whitespace-nowrap text-2xl font-semibold tracking-tight text-accent">{r.value}</p>
              <p className="mt-1 text-sm text-muted">{r.label}</p>
            </div>
          ))}
        </div>

        <figure className="mt-10">
          <LiveCall language={0} />
          <figcaption className="mt-2 text-center text-xs text-muted">A simulated booking call: the agent verifies the caller, checks slots and books through tool calls.</figcaption>
        </figure>

        <section className="mt-16">
          <H2>The problem</H2>
          <p className="mt-4 leading-relaxed text-muted">
            Calls that came in after office hours, at weekends or over the lunch break went to voicemail. Some messages were
            missed, they were hard to track, and patients lost appointments. The clinics needed someone to answer every
            call, at any hour, and act on it right away.
          </p>
        </section>

        <section className="mt-16">
          <H2>My role</H2>
          <p className="mt-4 leading-relaxed text-muted">
            I built the production agent as a Junior AI Engineer and now lead and own the agents as an AI Engineer: the
            LiveKit agent, the Python MCP client and guardrail layer, the FastAPI services behind it, and the debugging of
            live calls.
          </p>
        </section>

        <section className="mt-16">
          <H2>How a call flows</H2>
          <p className="mt-4 text-sm text-muted">Simplified. Internal systems are described generally.</p>
          <ol className="mt-6 space-y-2">
            {pipeline.map((step, i) => (
              <li key={step.name}>
                <div
                  className={`reveal flex items-center gap-4 rounded-lg border px-4 py-3 ${
                    step.name.startsWith("Guardrail") ? "border-accent/60 bg-accent/5" : "border-border bg-surface"
                  }`}
                >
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
            Every call produces a transcript with each tool call&apos;s inputs, outputs and timing, and is traced in
            LangSmith.
          </p>
        </section>

        <section className="mt-16">
          <H2>Turn-taking tuned for phone calls</H2>
          <p className="mt-4 leading-relaxed text-muted">
            Phone audio is noisy and callers pause in the middle of answers. These settings decide when the agent listens
            and when it speaks:
          </p>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface font-mono text-xs text-muted">
                <tr>
                  <th className="px-4 py-3 font-normal">Setting</th>
                  <th className="px-4 py-3 font-normal">Value</th>
                  <th className="px-4 py-3 font-normal">Why</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {turnTaking.map((t) => (
                  <tr key={t.setting}>
                    <td className="px-4 py-3">{t.setting}</td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-accent">{t.value}</td>
                    <td className="px-4 py-3 text-muted">{t.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-16">
          <H2>The guardrail layer: how hallucinations dropped 97%</H2>
          <p className="mt-4 leading-relaxed text-muted">
            In healthcare, a confident wrong answer is worse than no answer. Prompting alone wasn&apos;t enough, so I put a
            Python layer between the model and every real system. Each rule below exists because a real call failed that
            way: we traced it in recordings, transcripts and logs, then blocked it in code.
          </p>
          <div className="mt-6 overflow-hidden rounded-xl border border-border">
            <div className="hidden grid-cols-2 bg-surface px-4 py-3 font-mono text-xs text-muted sm:grid">
              <span>What the model did</span>
              <span>What the guardrail does</span>
            </div>
            <ul className="divide-y divide-border">
              {guardrails.map((g) => (
                <li key={g.failure} className="grid gap-1 px-4 py-3 text-sm sm:grid-cols-2 sm:gap-6">
                  <span>{g.failure}</span>
                  <span className="text-muted">
                    <span className="mr-1 text-accent">→</span>
                    {g.fix}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-4 text-sm text-muted">
            Errors go back to the model with the valid options, so it corrects itself on the next step instead of the
            caller hearing a failure.
          </p>
        </section>

        <section className="mt-16">
          <H2>Three production problems, and the fixes</H2>
          <div className="mt-6 space-y-8">
            {challenges.map((c, i) => (
              <div key={c.title} className="reveal">
                <h3 className="font-semibold">
                  <span className="mr-2 font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {c.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted">{c.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <H2>How it was tested</H2>
          <p className="mt-4 leading-relaxed text-muted">
            A dedicated QA team ran written test-case routines by phoning the agents and reporting issues. As developers,
            we traced each issue through call recordings, transcripts, server logs and LangSmith traces, fixed the root
            cause, and QA re-tested. The 2-second-per-turn latency reduction was measured the same way, in server logs and
            LangSmith.
          </p>
        </section>

        <section className="mt-16">
          <H2>Other wins</H2>
          <ul className="mt-4 space-y-3 text-muted">
            <li className="flex gap-2">
              <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
              Moved tool calls to a Python MCP client, keeping n8n as a backup: 20% lower latency and more than $10K a
              year saved.
            </li>
            <li className="flex gap-2">
              <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
              Duplicate checks and safe retries around booking: 25% better booking efficiency and 90% patient satisfaction.
            </li>
            <li className="flex gap-2">
              <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
              A reusable voice-agent template, traced with LangSmith, that speeds up onboarding each new clinic.
            </li>
          </ul>
        </section>

        <section className="mt-16">
          <H2>Stack</H2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {[
              "LiveKit Agents",
              "OpenAI Realtime API",
              "ElevenLabs",
              "SIP",
              "MCP",
              "Python",
              "FastAPI",
              "n8n",
              "LangSmith",
              "OpenTelemetry",
            ].map((s) => (
              <li key={s} className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-muted">
                {s}
              </li>
            ))}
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
            <Link
              href="/#projects"
              className="rounded-md border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              More projects
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
