import Link from "next/link";
// Case study: automated audit of long patient-record documents.
// Sources: the CV and the engineer's own account of the project.
// Kept general on purpose: no client names, internal tool names, business details or patient data.
import type { Metadata } from "next";
import { Footer } from "@/components/Contact";
import Nav from "@/components/Nav";
import { profile } from "@/content";

export const metadata: Metadata = {
  title: "Case study: Medical record audit bot · Ibraheem Lughmani",
  description:
    "An audit bot that scores 200-page patient records across 14 sections in 1–3 minutes instead of 30–40, using Python rules for structured notes and a self-hosted Qwen3 32B for free text.",
};

const results = [
  { value: "1–3 min", label: "per document, down from 30–40" },
  { value: "100–150", label: "documents a day" },
  { value: "14", label: "sections scored" },
  { value: "90%+", label: "accuracy vs. human auditors" },
];

const pipeline = [
  { name: "Patient record (PDF)", detail: "~200 pages on average: initial evaluation, every visit, discharge summary" },
  { name: "Text extraction", detail: "A PDF library pulls the text out once, and every section check reuses it" },
  { name: "Split into 14 sections", detail: "History of present illness, baseline, goals, home exercise program and more" },
  { name: "Rule engine or LLM, per section", detail: "Python rules for structured notes; a self-hosted Qwen3 32B for free text" },
  { name: "Section verdicts", detail: "Each section: complete, partially complete or incomplete, then scored" },
  { name: "Document score", detail: "Section scores add up to one score for the quality of care in the record" },
];

const sections = [
  "History of present illness",
  "Baseline",
  "Goals",
  "Initial evaluation",
  "Patient education",
  "Home exercise program",
];

const testing = [
  { step: "Small test rounds", detail: "Three rounds of 35 documents each, scored by the audit team and compared with the bot" },
  { step: "Large-scale test", detail: "One round of 170+ documents, every section scored by the auditors and by the bot" },
  { step: "Clinical sign-off", detail: "Our clinical team reviewed the results before anything was released" },
  { step: "Customer alignment", detail: "The customer confirmed the scores matched their own audit standard" },
];

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-2xl font-semibold tracking-tight">{children}</h2>
);

export default function DocumentAuditCaseStudy() {
  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-3xl px-6 py-16">
        <Link href="/#projects" className="font-mono text-sm text-muted transition-colors hover:text-accent">
          ← All projects
        </Link>

        <p className="mt-10 font-mono text-sm text-accent">Case study · Document Intelligence · CareCloud</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Auditing a 200-page medical record in minutes, not an hour
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          An audit bot that reads a patient&apos;s full treatment record, checks it against the audit rules for 14
          sections, and returns a score for each section and the document as a whole. It does the first pass that an
          audit team used to do by hand.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
          {results.map((r) => (
            <div key={r.label} className="bg-background p-5">
              <p className="text-2xl font-semibold tracking-tight text-accent">{r.value}</p>
              <p className="mt-1 text-sm text-muted">{r.label}</p>
            </div>
          ))}
        </div>

        <section className="mt-16">
          <H2>The problem</H2>
          <p className="mt-4 leading-relaxed text-muted">
            From a patient&apos;s first visit to discharge, every encounter is added to one record: the initial
            evaluation, each follow-up and the discharge summary. Over months or years it grows to around 200 pages.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            An audit team reviews each record across 14 sections. Every section has its own rules, and each one is marked
            complete, partially complete or incomplete, then scored. The total shows how well the patient was cared for.
            Done by hand, one record took 30–40 minutes, and 100–150 arrived every day.
          </p>
        </section>

        <section className="mt-16">
          <H2>The 14 sections</H2>
          <p className="mt-4 leading-relaxed text-muted">Each section has its own audit rules. Some of them:</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {sections.map((s) => (
              <li key={s} className="rounded-md border border-border bg-surface px-3 py-1.5 text-sm">
                {s}
              </li>
            ))}
            <li className="rounded-md border border-dashed border-border px-3 py-1.5 text-sm text-muted">+ 8 more</li>
          </ul>
        </section>

        <section className="mt-16">
          <H2>How a document is audited</H2>
          <ol className="mt-6 space-y-2">
            {pipeline.map((step, i) => (
              <li key={step.name}>
                <div
                  className={`reveal flex items-center gap-4 rounded-lg border px-4 py-3 ${
                    step.name.startsWith("Rule engine") ? "border-accent/60 bg-accent/5" : "border-border bg-surface"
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
        </section>

        <section className="mt-16">
          <H2>Rules where they work, an LLM where they don&apos;t</H2>
          <p className="mt-4 leading-relaxed text-muted">
            Clinicians write visit notes in two ways, and they need different tools:
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="reveal rounded-xl border border-border bg-surface p-5">
              <p className="font-mono text-xs text-accent">Structured notes</p>
              <p className="mt-2 font-semibold">Python rules</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Filled in from set templates and fixed wording, so the checks are exact. Rules are fast, cost nothing to
                run and give the same answer every time.
              </p>
            </div>
            <div className="reveal rounded-xl border border-accent/60 bg-accent/5 p-5">
              <p className="font-mono text-xs text-accent">Dictated notes</p>
              <p className="mt-2 font-semibold">Self-hosted Qwen3 32B</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Spoken by the clinician and transcribed, so they are free text that rules can&apos;t parse reliably. The
                model is prompted with that section&apos;s audit rules and runs on our own servers, so patient records never
                leave them.
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted">
            Each of the 14 sections is built either way, depending on how its data is written.
          </p>
        </section>

        <section className="mt-16">
          <H2>How the 90% was measured</H2>
          <p className="mt-4 leading-relaxed text-muted">
            Not by us. The audit team, who score these records every day, checked the bot&apos;s results against their
            own:
          </p>
          <ol className="mt-6 space-y-3">
            {testing.map((t, i) => (
              <li key={t.step} className="reveal flex gap-4 rounded-lg border border-border bg-surface px-4 py-3">
                <span className="font-mono text-xs leading-6 text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="font-medium">{t.step}</p>
                  <p className="text-sm text-muted">{t.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16">
          <H2>My role</H2>
          <p className="mt-4 leading-relaxed text-muted">
            I architected the audit bot: the PDF extraction, the section-by-section rule engine, the self-hosted LLM
            components for free-text sections, and the scoring. I worked with a 40-person review team to turn their audit
            rules into code and prompts.
          </p>
        </section>

        <section className="mt-16">
          <H2>Stack</H2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {["Python", "Qwen3 32B (self-hosted)", "PDF extraction", "Rule-based validation"].map((s) => (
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
