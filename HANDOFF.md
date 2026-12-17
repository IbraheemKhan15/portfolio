# Portfolio: handoff notes

Working notes for continuing this site on another machine. This repo is **public**:
never add client names, internal tool names or anything private here or anywhere else in it.

Last updated: 17 December 2026.

## Live site and deploy

- Live: https://ibraheem-lughmani.vercel.app
- Vercel deploys automatically on every push to `main`. There's no staging; check locally first.
- Stack: Next.js 16.5, React 19, Tailwind CSS 4, `motion` for animation.

## Set up on a new machine

```bash
git clone https://github.com/IbraheemKhan15/portfolio.git && cd portfolio
npm install
npm run dev                      # http://localhost:3000
npx tsc --noEmit && npm run lint && npm run build   # run all three before pushing
```

Next.js 16 differs from older versions (see `AGENTS.md`). Read `node_modules/next/dist/docs/`
before using an API you're unsure of.

## Where things are

| What | Where |
|---|---|
| All text: profile, tools, projects, other work, experience, education, skills | `src/content.ts` |
| Home page | `src/app/page.tsx` |
| Case study: healthcare voice agent | `src/app/work/voice-agent/page.tsx` |
| Case study: Arabic voice agent + WhatsApp chatbot | `src/app/work/arabic-voice-agent/page.tsx` |
| Case study: medical record audit bot | `src/app/work/document-audit/page.tsx` |
| Social preview image and icon | `src/app/opengraph-image.tsx`, `src/app/apple-icon.tsx` |
| Downloadable resume | `public/Ibraheem_Lughmani_CV.pdf` |

A project card links to its write-up through `caseStudy` in `content.ts`.
`hiddenProjects` holds cards that are written but deliberately not shown.

## Content rules (agreed, keep them)

- No client or employer-customer names, no clinic names, no internal product, bot or tool names, no internal API names, no patient data. Describe the work generically: "audit bot", "a Saudi clinic".
- Only real numbers the owner has given. Don't round up or invent results; if a number isn't known, leave it out.
- Don't overstate experience. Combined experience is not the same as years of full-time employment.
- The HRMS card is hidden until the AI rebuild is real and has a case study (see below).

## Status

Done:
- **Healthcare voice agent** case study.
- **Arabic voice agent + WhatsApp chatbot** case study: the problem, the targets set at the start, the WhatsApp bot, and testing in layers.
- **Medical record audit bot** case study, rewritten 17 Dec 2026 from the bot's live code (new-standard path only) and the owner's account:
  - 1–3 min per document, down from 30–40; 100–150 documents a day; 14 sections; 90%+ agreement with human auditors (owner's figures; keep them).
  - Testing: 3 rounds of 35 documents, 1 round of 170+, then clinical sign-off.
  - Sections: the problem; what's inside a record (one card per encounter type: initial evaluation, daily note, progress note, re-evaluation, discharge); the 14 sections; the solution and pipeline; rules vs small models vs LLM; how it was developed; how the 90% was measured; four challenges; numbers; stack and why; what to improve next; role.
  - Model is **Qwen3.5 35B-A3B**, self-hosted on Ollama (owner confirmed). The old "Qwen3 32B" is gone from the site.
  - Describe only the new-standard code. Don't bring back the old-template history (2022 version, Mistral 7B).
  - Role stays "I architected the audit bot"; the owner personally built Goals, home exercise program, discharge summary and dictated-note support.
  - Challenges, in the owner's order: (1) requirement gathering and (2) understanding clinical meaning, both faced by the whole team, written section by section from the code; (3) typed vs dictated (scribe) notes, from an analysis of the OT code; (4) privacy and the cost of every model call.
  - "What's inside a record" was checked against 10 long OT records (structure only). PT and ST records may differ in detail.
- HRMS card moved to `hiddenProjects`, because the old version claimed AI that it didn't have.

To do:
1. **HRMS AI case study.** The rebuild lives in a separate private repo (`hrms-ai`); its `HANDOFF.md` and `README.md` hold the real results. Write `src/app/work/hrms-ai/page.tsx`, then move the card from `hiddenProjects` to `projects` with truthful highlights and `caseStudy: "/work/hrms-ai"`.
2. **Resume PDF is out of date** against the site:
   - its audit-bot line uses an old internal name and an outdated speed claim;
   - it lists an OCR pipeline as part of that project, but that was separate work;
   - check its model name too: the site now says Qwen3.5 35B-A3B.

   The LaTeX source isn't in this repo. Regenerate the PDF from the `.tex`, then replace `public/Ibraheem_Lughmani_CV.pdf`.
3. **Audit bot: keep "Per-report detection" honest.** In PT and ST, the classifier decides typed vs dictated automatically, but goals and the two education sections still follow the chart's majority. OT still uses the upload page's choice; its classifier is "logged only" for now. When every section scores report by report, remove that item from "What I'd improve next".
4. **Audit bot, optional:** check "What's inside a record" against a couple of ST records, whose tests differ most.
5. **Contract-intelligence RAG case study.** Not started; needs the owner's description.
6. **Small animations** in the case studies (`motion` is already installed).

Content rules learned on the audit bot page (keep them):
- No client or EMR names, no internal bot names or reviewer shorthand, no chart IDs, no hostnames or IPs, no patient text. Examples on the page are generic or made up.
- Numbers from the code are design settings (0.85 confidence gate, ≤ 40 model calls per record for goals, 21 customer questions) and are labelled as such, not as results.

## Rules for changes

- Commit and push only when the owner asks. A push goes live.
- After a push, check the live pages return 200 and show the new text.
