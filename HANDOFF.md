# Portfolio: handoff notes

Working notes for continuing this site on another machine. This repo is **public**:
never add client names, internal tool names or anything private here or anywhere else in it.

Last updated: 15 December 2026.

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
- **Medical record audit bot** case study:
  - 1–3 min per document, down from 30–40; 100–150 documents a day; 14 sections; 90%+ agreement with human auditors.
  - Testing: 3 rounds of 35 documents, 1 round of 170+, then clinical sign-off.
- HRMS card moved to `hiddenProjects`, because the old version claimed AI that it didn't have.

To do:
1. **HRMS AI case study.** The rebuild lives in a separate private repo (`hrms-ai`); its `HANDOFF.md` and `README.md` hold the real results. Write `src/app/work/hrms-ai/page.tsx`, then move the card from `hiddenProjects` to `projects` with truthful highlights and `caseStudy: "/work/hrms-ai"`.
2. **Audit bot "hardest problem" section.** The owner will describe it; don't write it without their input.
3. **Resume PDF is out of date** against the site:
   - its audit-bot line uses an old internal name and an outdated speed claim;
   - it lists an OCR pipeline as part of that project, but that was separate work.

   The LaTeX source isn't in this repo. Regenerate the PDF from the `.tex`, then replace `public/Ibraheem_Lughmani_CV.pdf`.
4. **Contract-intelligence RAG case study.** Not started; needs the owner's description.
5. **Small animations** in the case studies (`motion` is already installed).

## Rules for changes

- Commit and push only when the owner asks. A push goes live.
- After a push, check the live pages return 200 and show the new text.
