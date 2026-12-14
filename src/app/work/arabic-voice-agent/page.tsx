import Link from "next/link";
// Case study: bilingual (English / Saudi Hijazi Arabic) voice receptionist, WhatsApp bot and ops dashboard.
// Sources: the CV, the project's repositories and documentation, and the engineer's own account.
// Kept general on purpose: no clinic name, table names, credentials or patient data.
import type { Metadata } from "next";
import { Footer } from "@/components/Contact";
import LiveCall from "@/components/LiveCall";
import Nav from "@/components/Nav";
import { profile } from "@/content";

export const metadata: Metadata = {
  title: "Case study: Bilingual Arabic voice receptionist · Ibraheem Lughmani",
  description:
    "A 24/7 English and Saudi Hijazi Arabic voice receptionist on LiveKit and OpenAI Realtime: architecture chosen across several versions, race-safe booking, encrypted patient data, and an operations dashboard.",
};

const results = [
  { value: "<3s", label: "turn-taking on live calls" },
  { value: "2", label: "languages: English + Hijazi Arabic" },
  { value: "10", label: "tools against a live database" },
  { value: "24/7", label: "phone, plus WhatsApp" },
];

const tradeoffs = [
  { aspect: "Speed", cascaded: "Three network hops per turn: transcription, then the LLM, then speech", realtime: "One model listens and speaks: fewer hops, faster replies" },
  { aspect: "Arabic tool calling", cascaded: "A separate LLM (Gemini) between transcription and speech", realtime: "Chosen after measuring tool-calling accuracy in Arabic" },
  { aspect: "Voice", cascaded: "Scripted lines and model replies could come from different voices", realtime: "One consistent voice for the whole call" },
  { aspect: "Cost", cascaded: "Cheaper per call", realtime: "Roughly 8× pricier audio tokens: a deliberate trade for speed and voice" },
];

const targets = [
  { label: "Latency", value: "Under 3 seconds per turn on a live call" },
  { label: "Languages", value: "English and Saudi Hijazi Arabic" },
  { label: "Tasks", value: "Patient registration, appointment scheduling and rescheduling" },
  { label: "Hours", value: "Every call answered, including after hours and weekends" },
];

const flow = [
  "Recording consent, in both languages (explicit yes required)",
  "Language choice: English or Hijazi Arabic",
  "New patient → register · existing patient → verify",
  "Department, service and doctor preference",
  "Payment: cash or insurance (and which provider)",
  "Search real availability",
  "Hold the slot",
  "Caller confirms out loud",
  "Book",
];

const engineering = [
  {
    problem: "Two callers choosing the same slot",
    fix: "Hold-then-confirm booking. A chosen slot is held with an expiry, and a Postgres exclusion constraint treats held and booked slots alike, so a doctor can never be double-booked, even by simultaneous calls.",
  },
  {
    problem: "Patient privacy",
    fix: "Name, date of birth and ID/Iqama number are encrypted field by field before they reach the database. A one-way hash of the ID still detects duplicate registrations without decrypting anything, and if encryption fails the write fails instead of storing plain text.",
  },
  {
    problem: "Legal recording consent",
    fix: "A bilingual disclosure plays before any patient data is collected, with the caller's microphone muted during it so noise can't cut it off. If the caller declines, the agent says goodbye and ends the call.",
  },
  {
    problem: "Background noise mistaken for answers",
    fix: "Turn detection uses a semantic model that judges whether the caller has finished a thought. A real call showed stray words being accepted as answers, so I moved it from \"high\" to \"medium\" eagerness to give it more of the sentence.",
  },
  {
    problem: "Made-up clinic information",
    fix: "Departments, doctors, prices, insurance and hours are answered from the live database, not hard-coded text. The agent may never confirm an action unless the tool call behind it succeeded.",
  },
];

const dashboard = [
  "Contacts handled by the AI, escalated to a human or failed, with change against the previous period",
  "Cost per contact and by provider",
  "Latency per pipeline stage, so you can see whether slowness is transcription, the model or speech",
  "Model fallback rate, failure reasons and transfer reasons, ranked",
  "Per-call drawer: transcript turn by turn, and the recording synced to it (click a line, the audio jumps there)",
];

const dashboardSecurity = [
  "Tenant isolation resolved once on the server from the session, never from the request",
  "Other clinics' records return 404, not 403, so IDs can't be probed",
  "bcrypt passwords, login throttling, signed httpOnly session cookies and strict security headers",
  "Recordings streamed through the server; the browser never holds a storage credential",
  "Append-only audit log of every transcript view and recording play, including denied attempts",
];

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-2xl font-semibold tracking-tight">{children}</h2>
);

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="mt-4 space-y-2 text-muted">
    {items.map((t) => (
      <li key={t} className="flex gap-2">
        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
        {t}
      </li>
    ))}
  </ul>
);

export default function ArabicVoiceAgentCaseStudy() {
  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-3xl px-6 py-16">
        <Link href="/#projects" className="font-mono text-sm text-muted transition-colors hover:text-accent">
          ← All projects
        </Link>

        <p className="mt-10 font-mono text-sm text-accent">Case study · Conversational AI · AQIT</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          A bilingual Arabic receptionist, rebuilt until it was right
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          A 24/7 voice receptionist for a Saudi medical center that speaks English and Saudi Hijazi Arabic: registering
          and verifying patients, answering clinic questions, and booking, rescheduling and cancelling appointments
          against a live database. A WhatsApp bot and an operations dashboard sit alongside it.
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
          <LiveCall language={1} />
          <figcaption className="mt-2 text-center text-xs text-muted">A simulated booking call in Saudi Hijazi Arabic, with the same tool calls behind it.</figcaption>
        </figure>

        <section className="mt-16">
          <H2>The problem</H2>
          <p className="mt-4 leading-relaxed text-muted">
            A medical center in Saudi Arabia was losing patients outside office hours. Calls after hours and at weekends
            went unanswered, which frustrated existing patients, and new patients who called then often never called
            back, so they became missed leads. It wanted a receptionist that picks up every call, day or night, and a WhatsApp option for
            patients who would rather text, or send a voice note, than call.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            The hard part was the language. Patients speak Saudi Hijazi Arabic, a dialect, not formal Arabic, and on a live
            phone call the agent has to understand it, answer in a natural voice and act in the clinic&apos;s system
            within a few seconds.
          </p>
        </section>

        <section className="mt-16">
          <H2>The targets, set at the start</H2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {targets.map((t) => (
              <div key={t.label} className="reveal rounded-lg border border-border bg-surface px-4 py-3">
                <p className="font-mono text-xs text-accent">{t.label}</p>
                <p className="mt-1 text-sm">{t.value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <H2>My role</H2>
          <Bullets
            items={[
              "Built several versions of the voice agent, from cascaded pipelines to speech-to-speech, and the final version that was chosen for production",
              "Co-built the WhatsApp chatbot that books appointments and answers patient questions",
              "Built the operations dashboard for calls, chats, cost and latency",
            ]}
          />
        </section>

        <section className="mt-16">
          <H2>Choosing the architecture</H2>
          <p className="mt-4 leading-relaxed text-muted">
            I built it more than one way before committing. The cascaded versions chained separate stages: voice
            activity detection, speech-to-text, an LLM and ElevenLabs speech. Another version ran on Twilio with Pipecat.
            A speech-to-speech version compared a single OpenAI Realtime model against the cascaded pipeline, and
            Realtime won:
          </p>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface font-mono text-xs text-muted">
                <tr>
                  <th className="px-4 py-3 font-normal"></th>
                  <th className="px-4 py-3 font-normal">Cascaded (STT → LLM → TTS)</th>
                  <th className="px-4 py-3 font-normal text-accent">Realtime (chosen)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {tradeoffs.map((t) => (
                  <tr key={t.aspect}>
                    <td className="px-4 py-3 font-medium">{t.aspect}</td>
                    <td className="px-4 py-3 text-muted">{t.cascaded}</td>
                    <td className="px-4 py-3">{t.realtime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-muted">
            The final version is deliberately simpler: one worker, one Realtime session per call, ten tools and one
            database service.
          </p>
        </section>

        <section className="mt-16">
          <H2>How a call flows</H2>
          <ol className="mt-6 space-y-2">
            {flow.map((step, i) => (
              <li key={step} className="reveal flex items-center gap-4 rounded-lg border border-border bg-surface px-4 py-3">
                <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                <p className="text-sm">{step}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-muted">
            The prompt decides what to ask; tools do the work. Nothing is booked, registered or updated until the tool
            call behind it succeeds.
          </p>
        </section>

        <section className="mt-16">
          <H2>Engineering for production</H2>
          <div className="mt-6 space-y-8">
            {engineering.map((e, i) => (
              <div key={e.problem} className="reveal">
                <h3 className="font-semibold">
                  <span className="mr-2 font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {e.problem}
                </h3>
                <p className="mt-2 leading-relaxed text-muted">{e.fix}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <H2>The WhatsApp chatbot</H2>
          <p className="mt-4 leading-relaxed text-muted">
            For patients who don&apos;t want to call. It handles the same jobs as the voice agent, booking and answering
            clinic questions, over text. Long voice notes are transcribed and handled like a typed message. Text was the
            easier channel: no turn-taking, no phone-line audio, and more time to reply. The voice agent was the real
            challenge.
          </p>
        </section>

        <section className="mt-16">
          <H2>The operations dashboard</H2>
          <p className="mt-4 leading-relaxed text-muted">
            A voice agent you can&apos;t see into is hard to trust. I built a multi-clinic dashboard (Node.js) that reads
            the database the voice and chat systems already write to, so there is no second copy of patient data. A
            demo adapter lets anyone evaluate it without connecting real records.
          </p>
          <h3 className="mt-6 font-semibold">What it shows</h3>
          <Bullets items={dashboard} />
          <h3 className="mt-6 font-semibold">Built for patient data</h3>
          <Bullets items={dashboardSecurity} />
        </section>

        <section className="mt-16">
          <H2>How it was tested</H2>
          <p className="mt-4 leading-relaxed text-muted">
            An end-to-end suite runs every tool in order against a development database, the way the agent calls them:
            register, verify, update, search, hold, hold expiry, book, reschedule and cancel, cleaning up before each run
            so it repeats reliably. Every call is also stored with its transcript and a trace of every tool call. The
            sub-3-second turn-taking was measured from call transcripts. Live calls were then tested in three
            layers: first by me, then by a QA tester, and finally by the clinic&apos;s own staff, who checked the Hijazi
            Arabic as native speakers.
          </p>
        </section>

        <section className="mt-16">
          <H2>Stack</H2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {[
              "LiveKit Agents",
              "OpenAI Realtime API",
              "Python (asyncio)",
              "PostgreSQL / Supabase",
              "asyncpg",
              "Docker",
              "LiveKit Cloud",
              "WhatsApp",
              "Node.js / Express",
              "Pipecat",
              "Twilio",
              "ElevenLabs",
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
            I&apos;m happy to walk through the versions, trade-offs and failure cases on a call.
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
