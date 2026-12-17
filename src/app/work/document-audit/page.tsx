import Link from "next/link";
// Case study: automated audit of long patient-record documents.
// Sources: the CV, the engineer's own account, and the new-standard path on the live branch of the bot's code
// (December 2026). Describes only that current path, not the older template's code.
// Kept general on purpose: no client names, internal tool names, business details or patient data.
import type { Metadata } from "next";
import { Footer } from "@/components/Contact";
import Nav from "@/components/Nav";
import { profile } from "@/content";

export const metadata: Metadata = {
  title: "Case study: Medical record audit bot · Ibraheem Lughmani",
  description:
    "An audit bot that scores 200-page patient records across 14 sections in 1–3 minutes instead of 30–40. Python rules do most of the checks, and a self-hosted Qwen3.5 35B-A3B handles the judgment calls without ever setting the score.",
};

const results = [
  { value: "1–3 min", label: "per document, down from 30–40" },
  { value: "100–150", label: "documents a day" },
  { value: "14", label: "sections scored" },
  { value: "90%+", label: "accuracy vs. human auditors" },
];

const designNumbers = [
  { value: "3", label: "therapy disciplines (physical, occupational, speech), each with its own deployment" },
  { value: "0.85", label: "confidence the model needs before its answer can change a goal's score" },
  { value: "≤ 40", label: "model calls per record for goals, each on a short fragment of text" },
  { value: "21", label: "written questions the customer answered to settle the home exercise rules" },
];

const pipeline = [
  { name: "Patient record (PDF)", detail: "~200 pages on average: initial evaluation, every visit, progress reports, discharge summary" },
  { name: "Text and layout extraction", detail: "PyMuPDF reads the text and font sizes, so headings can be told from body text" },
  { name: "Split into reports", detail: "Each dated report is found and cut into its named sections; its tables are read in parallel" },
  { name: "Typed or dictated?", detail: "Dictated blocks are found and mapped to the same structure as typed notes" },
  { name: "14 section checks", detail: "Rules, small trained models or the self-hosted LLM, whichever fits that section" },
  { name: "Scores with evidence", detail: "Each section: complete, partial or not documented, a score, and the text behind it" },
];

// The encounters that make up one record. Structure checked against ten long real records (labels only, no
// patient content), and matched to the report types the parser splits on.
const skeleton = ["Header", "Subjective", "Objective", "Activity log", "Assessment + goals table", "Plan"];

const encounters = [
  {
    name: "Initial evaluation",
    when: "First visit · 7–10 pages",
    purpose: "Sets the baseline, the goals and the plan of care that every later note is measured against.",
    contains: [
      "Presenting problems, written as free text",
      "Medical conditions, surgeries, medications and allergies",
      "Living situation, social history and equipment",
      "Functional status table: prior level and current level",
      "Patient-specific functional scale",
      "Range of motion, muscle tests and standardized tests, such as grip strength or a balance test",
      "Vital signs",
      "Clinical impression and complexity",
      "Goals table: each goal, short or long term, and its time frame",
    ],
    audited: ["History of present illness", "Prior level of function", "Baselines", "Evaluation assessment", "Goals", "Vitals"],
  },
  {
    name: "Daily note",
    when: "Every visit · 4–7 pages",
    purpose: "Records one visit: what was done, at what level, and how the patient responded.",
    contains: [
      "Subjective comments and the patient-specific functional scale",
      "Vital signs",
      "Activity log: each activity with its status, sets, reps, weight, time and billing code",
      "Education and the home program, logged as activities with comments",
      "Goals table, sometimes with when each goal was last assessed",
      "Plan for the next visit",
    ],
    audited: ["Treatment notes", "Clinically driven variation", "Vitals", "Patient education", "Caregiver education", "Home exercise program"],
  },
  {
    name: "Progress note",
    when: "Every 8–10 visits · 6–9 pages",
    purpose: "Steps back from the daily notes to show whether the patient is getting better, and why care should continue.",
    contains: [
      "Functional status: prior level and current level",
      "Tests repeated, with the last and current results beside the initial one",
      "Attendance history for the period",
      "Goals table with a result for each goal: achieved, partially achieved or discontinued",
      "Summary of progress, what limits it, and why skilled care is still needed",
      "Whether the plan continues or changes",
    ],
    audited: ["Progress notes", "Most recent treatment", "Goals"],
  },
  {
    name: "Re-evaluation",
    when: "Partway through, when needed · 6–11 pages",
    purpose: "Repeats the full evaluation to re-measure the patient and reset the plan.",
    contains: [
      "The full history again, with new comments",
      "Every measure retested: initial, goal, last and current",
      "Attendance history and the goals table, as in a progress note",
    ],
    audited: ["Most recent treatment", "Goals"],
  },
  {
    name: "Discharge summary",
    when: "Last visit · 7–10 pages",
    purpose: "Closes the episode: what the patient can do now, compared with where they started.",
    contains: [
      "Date of the initial evaluation, for comparison",
      "Final functional status and final test results",
      "Goals table with the final result of each goal",
      "Attendance history",
      "Primary reason for discharge",
    ],
    audited: ["Discharge summary", "Most recent treatment"],
  },
];

const sections = [
  "History of present illness",
  "Prior level of function",
  "Baselines",
  "Goals",
  "Evaluation assessment",
  "Discharge summary",
  "Progress notes",
  "Most recent treatment",
  "Vitals",
  "Caregiver education",
  "Patient education",
  "Clinically driven variation",
  "Treatment notes",
  "Home exercise program",
];

const buildSteps = [
  {
    what: "One shared structure for every check",
    detail:
      "The parser turns each record into a list of dated reports, each with its named sections and tables. All 14 checks read that same structure, so the PDF is parsed once.",
  },
  {
    what: "Rules first, section by section",
    detail:
      "Each section started as Python rules written from the audit team's own criteria, run on records the auditors had already scored.",
  },
  {
    what: "An LLM only where rules missed",
    detail:
      "Where the disagreements came from language rules couldn't read, the self-hosted Qwen model was added for that part only, with code checking its answers.",
  },
  {
    what: "Dictated notes",
    detail:
      "Dictated notes read differently from typed ones. A parser maps them onto the typed structure, and most sections check each report on its own, so one chart can mix both kinds.",
  },
  {
    what: "Fix, re-run, compare",
    detail:
      "Every disagreement with the auditors was read and its cause fixed. Re-runs mark each changed case as improved or regressed, so a fix in one place can't quietly break another.",
  },
];

const testing = [
  { step: "Small test rounds", detail: "Three rounds of 35 documents each, scored by the audit team and compared with the bot" },
  { step: "Large-scale test", detail: "One round of 170+ documents, every section scored by the auditors and by the bot" },
  { step: "Clinical sign-off", detail: "Our clinical team reviewed the results before anything was released" },
  { step: "Customer alignment", detail: "The customer confirmed the scores matched their own audit standard" },
];

const careChain = [
  "Functional deficits",
  "Prior level of function",
  "Baseline tests",
  "Daily notes",
  "Goals",
  "Progress notes",
  "Discharge",
];

// What each section checks, and what had to be agreed before it could be coded (from the new-standard code).
const sectionRules = [
  {
    name: "History of present illness",
    checks:
      "When the condition started, what caused it, the patient's functional deficits, a reason for any delay of more than 3 months before therapy, and a reason when the only cause given is pain.",
    pinned: "What a functional deficit is, as opposed to any deficit, in each discipline. How vague an onset date may be.",
  },
  {
    name: "Prior level of function",
    checks: "How the patient managed before this episode, for each functional area: assist level, equipment and distance.",
    pinned:
      "When two types of one area are assessed, both need every detail. In speech therapy, a prior diet must name the consistency as well as the assist level.",
  },
  {
    name: "Baselines",
    checks:
      "A starting measurement for every deficit and every goal area: a standardized test, a row of the function table or a patient-specific scale.",
    pinned: "Which tests count, which tests are the same measure under different names, and which source covers which deficit.",
  },
  {
    name: "Goals",
    checks: "A goal for every area of intervention, each one measurable, functional and objective, and tied to its baseline.",
    pinned: "What makes a goal measurable, functional and objective, for each type of goal (strength, transfers, ambulation) and each discipline.",
  },
  {
    name: "Evaluation assessment",
    checks: "Why skilled care is needed, how the diagnosis affects recovery, and which functional deficits it causes.",
    pinned: "Template text left blank or with placeholders counts as missing, and so does a purpose that applies to every patient.",
  },
  {
    name: "Progress notes",
    checks:
      "A summary of past performance, the factors limiting progress, the changes made to address them, and why skilled care is still needed. None of it copied from the last report without a justification.",
    pinned: "When the same template sentence is real repetition, and when it only looks like it while the reason has changed.",
  },
  {
    name: "Most recent treatment",
    checks:
      "In every progress, recertification and discharge report, a measurable current status for each area that needs one: open goals, areas treated in the period, earlier tests and earlier pain.",
    pinned: "What counts as measurable for each area: an assist level, a distance for walking, a number of steps for stairs (a curb is one step).",
  },
  {
    name: "Vitals",
    checks:
      "For patients whose conditions call for it, such as stroke, heart failure, atrial fibrillation or supplemental oxygen, vitals taken before and after activity.",
    pinned: "Which conditions qualify. High cholesterol or anemia on their own don't.",
  },
  {
    name: "Caregiver education",
    checks: "Education given to the caregiver in each reporting period, and the caregiver's level of understanding.",
    pinned: "Who counts as a caregiver, and education actually given as opposed to only planned.",
  },
  {
    name: "Patient education",
    checks:
      "Education in every 10-visit period, with all its required parts including the patient's level of understanding, more than once and not repeated word for word.",
    pinned: "When a cognitive disorder makes the section not applicable.",
  },
  {
    name: "Clinically driven variation",
    checks:
      "Treatment that changes with the patient. It flags an exercise at the same assist level for 5 visits, rows copied for 5 visits, or no progression across 9 visits.",
    pinned: "Education topics and billing rows aren't interventions. Stretching is an exercise, not manual therapy.",
  },
  {
    name: "Treatment notes",
    checks: "A clinical assessment written for each visit, not repeated from the last one.",
    pinned:
      "Notes with only stock lines (\u201cpatient consents\u201d, \u201cprogress towards goals is good\u201d) get partial credit, not zero. Notes with no treatment minutes aren't scored.",
  },
  {
    name: "Home exercise program",
    checks: "A program given early, with exercises and parameters, updated as care goes on, and compliance that can be measured.",
    pinned: "21 written questions answered by the customer, such as whether a walking program counts.",
  },
  {
    name: "Discharge summary",
    checks: "Specific functional gains with the patient's status at discharge, the reason for discharge, and the home program to continue.",
    pinned: "\u201cGoals met\u201d or \u201cimproved\u201d on their own are generic and don't show a gain.",
  },
];

// Wording the bot has to read the way the clinician meant it (all handled in the code).
const meanings = [
  "\u201cEating\u201d is a self-feeding task in occupational therapy, but a swallowing area in speech therapy.",
  "\u201cSTM\u201d can be soft tissue mobilization or short-term memory, depending on the note.",
  "\u201cFear of falling\u201d can be a cause or a deficit, and the two lists must never overlap.",
  "\u201cStand by assist\u201d in a sitting balance row is an assist level, not a second type of balance.",
  "\u201c3 months ago\u201d has to be reported as written, never turned into a date the clinician didn't give.",
  "\u201cGoals met\u201d at discharge sounds complete, but it doesn't say what the patient can now do.",
];

// How typed-note rules failed on dictated notes (from the dictated-note analysis of the new-standard code).
const dictatedFailures = [
  "A test result written in the narrative, such as a 30-second sit-to-stand count, was read as treatment of that area.",
  "A \u201cCurrent:\u201d status label was read as a heading and swallowed the gait section after it.",
  "\u201cIndependent prior to the fall\u201d was read as today\u2019s baseline rather than prior function.",
  "\u201cModerate verbal cues\u201d was read as a physical assist level.",
  "With no rows in the activity table, the variation check had nothing to compare.",
  "Education the clinician planned or recommended was counted as education given.",
];

const challenges = [
  {
    title: "Gathering the requirements",
    problem:
      "Every engineer on the team hit this first, whatever section they owned. Each of the 14 sections is a large audit in its own right, written in clinical terms, and the sections depend on each other: the deficits named in the history should have a baseline, a goal, progress in the daily notes, an update in each progress report and a status at discharge. Each rule also differs between physical, occupational and speech therapy.",
    fix: "Before any code, each section's rules were pinned down with the review team, discipline by discipline. Questions the rules left open went to the customer in writing, and each answer became a named switch in the code, so a rule is written down once and can be changed and re-tested on its own. What each section checks, and what had to be agreed first:",
  },
  {
    title: "Understanding what the clinician means",
    problem:
      "The second problem was the same for everyone too. Clinicians write with their own shorthand and rationale. The bot has to read a note the way the clinician meant it, and show its finding the way an auditor would, with no gap between the two. A few of the cases the code handles:",
    fix: "Each section keeps its own vocabularies, per discipline, built from real disagreements with the auditors. Goals, which I worked on, are the clearest case: whether a goal is measurable, functional and objective changes with the goal and the discipline, so the rules are set per goal type. Where wording decides the answer, the model gets one narrow question on a fragment of 400 characters or less. Any quote it gives must be in the note, and it needs 0.85 confidence to lift a deduction the rules made.",
  },
  {
    title: "Typed notes versus dictated notes",
    problem:
      "Dictated notes keep the same template as typed ones, but the clinical content moves out of the tables into free text under one heading. A typed daily note has nine or ten activity rows; a dictated one has two or three billing rows and nothing else, with the treatment written as prose. Tests and vitals sit in the narrative instead of their own boxes, about a third of the clinicians' own sub-headings match no standard name, and education can land under whichever heading happens to be open. Records mix the two: in one long record, 16 of 37 encounters were dictated. Rules written for typed notes failed on them in predictable ways:",
    fix: "One parser turns each dictated block into the same standard structure the typed notes use, mapping some 40 heading variants to standard names, so most sections reuse their typed-note rules. Each failure above got a narrow rule of its own, tested on records the auditors had scored, instead of a rewrite. The LLM is used only where wording varies most: education, vitals and the evaluation assessment. Even there it extracts facts and code scores them. Every reply is checked against a schema, each vital sign it reports must quote text that is really in the note, and a reply that fails gives a fallback to rules or \u201cnot applicable\u201d, never a guessed score.",
  },
  {
    title: "Privacy, and the cost of every model call",
    problem:
      "These are real patient records, so no third-party AI service could be used, and the model had to run on our own servers. A local model has a fixed amount of compute, and 100–150 records arrive a day, so every call adds to the time each record takes.",
    fix: "The model is self-hosted. It only ever sees short extracted fragments, never the full record, with identifiers such as phone numbers and record numbers removed first. Calls are budgeted: at most 40 per record for goals, repeated questions answered from a cache, short output limits, and thinking mode off. The model stays loaded between records, and if it fails or times out, the section falls back to rules alone and the record loses no points for it.",
  },
];

const stack = [
  {
    name: "Python",
    why: "The NLP, PDF and ML libraries are all there, and most of the audit rules are plain logic that is easiest to write and test in Python.",
  },
  {
    name: "PyMuPDF + pdfplumber",
    why: "PyMuPDF is fast and gives font sizes, which is how headings are found. pdfplumber is better at tables, so it reads only the pages each report spans, across several processes.",
  },
  {
    name: "Qwen3.5 35B-A3B on Ollama",
    why: "Self-hosted, so records stay on our network and there is no per-token bill. It's a mixture-of-experts model with about 3B parameters active per token, so it is fast enough for 100+ records a day. It runs at temperature 0 so re-runs give the same answer.",
  },
  {
    name: "Fine-tuned BERT, SentenceTransformers, BART",
    why: "For narrow checks they are cheaper and faster than an LLM: BERT classifiers for parts of the evaluation assessment, sentence similarity for copied treatment notes, and BART zero-shot to tell look-alike terms apart in caregiver education.",
  },
  {
    name: "Stanza clinical models",
    why: "Clinical-language tokenizing and tagging for the rule-based sections.",
  },
  {
    name: "Flask, gunicorn, Docker, SQL Server",
    why: "A small upload page and JSON API, packaged the same way for all three disciplines. Results and their evidence are stored for reporting and an Excel export.",
  },
];

const nextSteps = [
  {
    title: "Run the 14 checks in parallel",
    detail: "They run one after another today, but once a record is split into reports they don't depend on each other.",
  },
  {
    title: "Per-report detection in every section",
    detail:
      "Most sections already tell typed and dictated reports apart one by one. A few still take one label for the whole chart, and progress notes need their dictated-note path finished.",
  },
  {
    title: "Quote checks everywhere",
    detail: "Goals and vitals reject any quote that isn't in the source text. The other LLM sections should do the same.",
  },
  {
    title: "Schema-enforced JSON",
    detail: "Replies are made valid by prompting and careful parsing. Schema-constrained output would remove that whole class of error.",
  },
  {
    title: "Record the model and prompt version with every score",
    detail: "Then pin them, and re-run the reviewer-scored records every time either one changes.",
  },
  {
    title: "A fixed test set per section, run on every change",
    detail: "Some fixes are already re-run against reviewer scores and marked improved or regressed. That should be automatic for all 14 sections.",
  },
  {
    title: "Better logs",
    detail: "Time per section, model calls and parse failures per record, so slow or failing sections show up before an auditor notices.",
  },
];

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-2xl font-semibold tracking-tight">{children}</h2>
);

const Stat = ({ value, label }: { value: string; label: string }) => (
  <div className="bg-background p-5">
    <p className="text-2xl font-semibold tracking-tight text-accent">{value}</p>
    <p className="mt-1 text-sm text-muted">{label}</p>
  </div>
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
          An audit bot that reads a patient&apos;s full therapy record, checks it against the audit rules for 14
          sections, and returns a score for each section, the text it based that score on, and a score for the record as
          a whole. It does the first pass that an audit team used to do by hand.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
          {results.map((r) => (
            <Stat key={r.label} {...r} />
          ))}
        </div>

        <section className="mt-16">
          <H2>The problem</H2>
          <p className="mt-4 leading-relaxed text-muted">
            From a patient&apos;s first visit to discharge, every encounter is added to one record: the initial
            evaluation, each daily note, the progress reports and the discharge summary. Over months it grows to around 200
            pages.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            An audit team reviews each record across 14 sections. Every section has its own rules, and each one is marked
            complete, partially complete or not documented, then scored. The total shows how well the patient was cared
            for. Done by hand, one record took 30–40 minutes, and 100–150 arrived every day.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Some of the rules are exact: is there a goal with a number and a time frame, are vitals in range, was education
            given within the right interval. Others need judgment: is this onset date specific enough, is &ldquo;fear of
            falling&rdquo; a cause or a deficit, does this progress note say anything new or repeat the last one.
          </p>
        </section>

        <section className="mt-16">
          <H2>What&apos;s inside a record</H2>
          <p className="mt-4 leading-relaxed text-muted">
            A record is a series of encounters: an initial evaluation, about 25 daily notes with a progress note every 8–10
            visits, sometimes a re-evaluation, and a discharge summary. Daily notes make up about 80% of the pages.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Every encounter follows the same template. The tables repeat from visit to visit and gain columns as care goes
            on: a test that starts with an initial result and a goal later shows its last and current results too.
          </p>
          <ol aria-label="Parts of every encounter" className="mt-4 flex flex-wrap items-center gap-1.5">
            {skeleton.map((part, j) => (
              <li key={part} className="flex items-center gap-1.5 text-xs">
                <span className="rounded-md border border-border bg-surface px-2 py-1 font-mono">{part}</span>
                {j < skeleton.length - 1 && (
                  <span aria-hidden className="text-muted">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
          <p className="mt-6 leading-relaxed text-muted">
            Each type has its own purpose and parts, and each feeds different audit sections:
          </p>
          <ol className="mt-6 space-y-4">
            {encounters.map((e, i) => (
              <li key={e.name} className="reveal rounded-xl border border-border bg-surface p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="font-semibold">
                    <span className="mr-2 font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                    {e.name}
                  </p>
                  <p className="font-mono text-xs text-muted">{e.when}</p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{e.purpose}</p>
                <ul className="mt-3 grid gap-x-6 gap-y-1 sm:grid-cols-2">
                  {e.contains.map((c) => (
                    <li key={c} className="flex gap-2 text-sm leading-relaxed">
                      <span aria-hidden className="text-accent">
                        ·
                      </span>
                      {c}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 font-mono text-xs text-accent">Audited for</span>
                  {e.audited.map((a) => (
                    <span key={a} className="rounded-md border border-border px-2 py-0.5 text-xs text-muted">
                      {a}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-muted">
            Any of these can also be dictated. A dictated encounter keeps the same skeleton, but its content is written as
            free text under Objective, which leaves the activity table and the vital signs heading empty. More on that under
            Challenges.
          </p>
        </section>

        <section className="mt-16">
          <H2>The 14 sections</H2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {sections.map((s) => (
              <li key={s} className="rounded-md border border-border bg-surface px-3 py-1.5 text-sm">
                {s}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <H2>The solution</H2>
          <p className="mt-4 leading-relaxed text-muted">
            Upload a record and the bot splits it into its reports and sections, runs one check per audit section, and
            returns every score with its evidence, so an auditor can see why each score was given.
          </p>
          <ol className="mt-6 space-y-2">
            {pipeline.map((step, i) => (
              <li key={step.name}>
                <div
                  className={`reveal flex items-center gap-4 rounded-lg border px-4 py-3 ${
                    step.name.startsWith("14 section") ? "border-accent/60 bg-accent/5" : "border-border bg-surface"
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
          <H2>Rules first, an LLM for judgment, and code has the last word</H2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="reveal rounded-xl border border-border bg-surface p-5">
              <p className="font-mono text-xs text-accent">Most sections</p>
              <p className="mt-2 font-semibold">Python rules</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Exact checks: is a section present, are the dates in order, does a goal have a number and a time frame.
                Rules are fast, cost nothing to run and give the same answer every time.
              </p>
            </div>
            <div className="reveal rounded-xl border border-border bg-surface p-5">
              <p className="font-mono text-xs text-accent">Narrow tasks</p>
              <p className="mt-2 font-semibold">Small trained models</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Fine-tuned classifiers and similarity models for yes/no checks and spotting copied notes, such as telling
                &ldquo;STM&rdquo; as soft tissue mobilization from short-term memory.
              </p>
            </div>
            <div className="reveal rounded-xl border border-accent/60 bg-accent/5 p-5">
              <p className="font-mono text-xs text-accent">Judgment calls</p>
              <p className="mt-2 font-semibold">Self-hosted Qwen3.5</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Free text and dictated notes that rules can&apos;t parse reliably. The model returns facts as JSON, never a
                score, and it never sees the full record.
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted">
            Python applies the audit rubric to whatever the model returns, and corrects it where it is known to be wrong.
            So the scoring stays consistent, and a rule can change without rewriting a prompt.
          </p>
        </section>

        <section className="mt-16">
          <H2>How it was developed</H2>
          <ol className="mt-6 space-y-3">
            {buildSteps.map((t, i) => (
              <li key={t.what} className="reveal flex gap-4 rounded-lg border border-border bg-surface px-4 py-3">
                <span className="font-mono text-xs leading-6 text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="font-medium">{t.what}</p>
                  <p className="text-sm text-muted">{t.detail}</p>
                </div>
              </li>
            ))}
          </ol>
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
          <H2>Challenges</H2>
          <div className="mt-6 space-y-4">
            {challenges.map((c, i) => (
              <div key={c.title} className="reveal rounded-xl border border-border bg-surface p-5">
                <p className="font-semibold">
                  <span className="mr-2 font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {c.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.problem}</p>
                {i === 0 && (
                  <ol aria-label="What an auditor follows through a record" className="mt-3 flex flex-wrap items-center gap-1.5">
                    {careChain.map((step, j) => (
                      <li key={step} className="flex items-center gap-1.5 text-xs">
                        <span className="rounded-md border border-border px-2 py-1">{step}</span>
                        {j < careChain.length - 1 && (
                          <span aria-hidden className="text-muted">
                            →
                          </span>
                        )}
                      </li>
                    ))}
                  </ol>
                )}
                {(i === 1 || i === 2) && (
                  <ul className="mt-3 space-y-1.5">
                    {(i === 1 ? meanings : dictatedFailures).map((m) => (
                      <li key={m} className="flex gap-2 text-sm leading-relaxed">
                        <span aria-hidden className="text-accent">
                          ·
                        </span>
                        {m}
                      </li>
                    ))}
                  </ul>
                )}
                <p className="mt-3 text-sm leading-relaxed">
                  <span className="font-mono text-xs text-accent">Fix · </span>
                  {c.fix}
                </p>
                {i === 0 && (
                  <dl className="mt-4 divide-y divide-border overflow-hidden rounded-lg border border-border">
                    {sectionRules.map((s) => (
                      <div key={s.name} className="grid gap-1 bg-background px-4 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
                        <dt className="text-sm font-medium">{s.name}</dt>
                        <dd className="text-sm leading-relaxed text-muted">
                          {s.checks}
                          <span className="mt-1 block text-foreground/80">
                            <span className="font-mono text-xs text-accent">Agreed · </span>
                            {s.pinned}
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <H2>In numbers</H2>
          <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
            {[...results, ...designNumbers].map((r) => (
              <Stat key={r.label} {...r} />
            ))}
          </div>
        </section>

        <section className="mt-16">
          <H2>Stack, and why</H2>
          <dl className="mt-6 space-y-4">
            {stack.map((s) => (
              <div key={s.name} className="reveal grid gap-1 sm:grid-cols-[14rem_1fr] sm:gap-6">
                <dt className="font-mono text-sm text-accent">{s.name}</dt>
                <dd className="text-sm leading-relaxed text-muted">{s.why}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-16">
          <H2>What I&apos;d improve next</H2>
          <ul className="mt-6 space-y-3">
            {nextSteps.map((n) => (
              <li key={n.title} className="reveal rounded-lg border border-border bg-surface px-4 py-3">
                <p className="font-medium">{n.title}</p>
                <p className="text-sm text-muted">{n.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <H2>My role</H2>
          <p className="mt-4 leading-relaxed text-muted">
            I architected the audit bot: the PDF extraction, the section-by-section rule engine, the self-hosted LLM
            components for free-text sections, and the scoring. I built the goals, home exercise program and discharge
            summary checks, and the support for dictated notes. I worked with a 40-person review team to turn their audit
            rules into code and prompts.
          </p>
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
