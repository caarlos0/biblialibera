# Biblia Libera: project instructions

AI-assisted Bible translation from the original languages (Hebrew WLC, Greek
Nestle 1904) into Brazilian Portuguese, two registers (formal and simple,
canonical tone definitions in `docs/registers.md`). Everything about
methodology, format and language decisions lives in versioned docs — read
them before acting, do not improvise:

- `docs/registers.md` — canonical register definitions (tone, target reader)
- `docs/format.md` — strict Markdown grammar + per-file review status metadata
- `docs/adding-a-language.md` — what a new target language needs
- `docs/why.md` — rationale; what the project does and does not claim
- `languages/pt/style-guide.md` — binding language decisions (você/vocês, SENHOR,
  footnote policy per register)
- `languages/pt/glossary.md` — binding term renderings; glossary wins over local
  preference; grows with every batch
- `languages/pt/review-status.md` — aggregate per-book status
- `pipeline/prompts/translate-book.md` — canonical translation prompt
- `references/README.md` — project-level audit references (BSB, Riveduta 1927)
  and the hard rule: audit references only flag divergences, they are NEVER a
  translation source; language-level ones live in `languages/<lang>/references/`
  (pt: TB 1917)

## Key commands

```
npm run validate                  # every translated file, or: npm run validate -- <Book> ...
npm run preview -- <Book>         # render + open review HTML, both registers (--no-open to skip)
node pipeline/validate-translation.js translations/pt/<reg>/<Book>.md sources/<n4|wlc>/<Book>.txt
node pipeline/parse-translation.js translations/pt/<reg>/<Book>.md   # -> JSON
node pipeline/render-review.js <translation.md> review/<name>.html --register "<label>"
```

`review/` is git-ignored (generated artifacts). Book files are named by OSIS
code; Portuguese names live in `languages/pt/book-names.json`.

## Translation process (proven in pilots + batch 1)

1. Translate with an **Opus** subagent per book (or per 4-chapter chunk for big
   books), FORMAL register only, following the canonical prompt. Files start at
   `status: draft`.
2. Derive the simple register with a **Sonnet** subagent per book/chunk:
   register transform of the formal (same exegesis), glossary simple column,
   per-register note policy, verse-by-verse verification against the source;
   divergences in the formal are reported, never fixed by the deriver.
3. Validate structurally (script above; must print OK).
4. Audit with **Sonnet** subagents (the SOLE quality gate, audit-only since
   batch 10) against VERSIONED public-domain references (`references/bsb`,
   `references/riv1927`, `languages/pt/references/tb1917`) with alignment
   computed in code (`pipeline/audit-align.js`,
   `pipeline/prompts/audit-meaning.md`), so it is reproducible and
   versification-safe and does not depend on the model's recall of any
   reference text. Structured flags by severity; covers BOTH registers, incl.
   cross-register contradiction, so the derived simple keeps the same quality
   gate. Never treat a reference as a correction source: the original text is
   the only arbiter, references only flag. The simple register MAY clarify
   meaning for first-read comprehension; that is its purpose, not "added
   content" to be stripped. The old cross-check (against ASV/YLT/ARC/RV
   recalled from model memory) was dropped by user decision 2026-07-24; the
   batch-9 trial showed its unique output was mostly false positives and
   readability-flattening (`decisions/2026-07-24-audit-only.md`).
5. Orchestrator consolidates flags, applies fixes, revalidates, promotes
   frontmatter to `status: checked`, updates `review-status.md` and glossary,
   writes the per-book decision log `languages/pt/decisions/<Book>.md`
   (orchestrator choices with their basis + translators' key exegetical
   calls; the workflow reports are ephemeral, this log is the durable
   record; template: `decisions/Gen.md`), commits.
6. Human review promotes to `status: reviewed` (+ `reviewed-by`, `last-review`).

Batches run via the Workflow tool; generalized script at
`pipeline/workflows/translate-batch.js` (see the `translate` skill for
the runbook). For books > ~200 verses, translate in chapter chunks with the
shared consistency table, assemble with a Sonnet agent, and always run the
cross-chunk consistency scan — it catches real drift (e.g. Mark 1:11 vs 9:7).

## Model recommendations

- Subagent models are hardcoded in the workflow script: **Opus** translates
  the formal, **Sonnet** derives the simple, assembles and audits. Do
  not downgrade the formal translator.
- Orchestrator (the interactive session): **Fable** when available — it counts
  against a separate weekly limit, and its role (judgment on flags, reviews
  against the source) suits it; Opus otherwise.
- Effort: **high** for translation batches and reviews; medium is fine for
  infra/docs work.
- Planned but not implemented: Haiku for mechanical stages once the
  cost-optimized pipeline lands.

## Known facts that save rework

- Critical text omits some traditional verses (e.g. Mark 7:16, 9:44, 9:46,
  11:26, 15:28); follow the source osisIDs exactly, footnote at the preceding
  verse. Mark 16 has the longer ending (9-20) plus shorter ending as verse
  `16.99` — translate both, footnote both.
- Measured cost: ~1,040 subagent tokens per verse (both registers, incl.
  checks) at batch scale. NT remaining ≈ 7.5M; full Bible ≈ 32M unoptimized.
  Batch 2 (Genesis alone, 9 chunks, 12 agents) came in at ~870 tokens/verse;
  one big chunked book amortizes better than several small books.
- The Workflow harness may deliver `args` to the script as a JSON string; the
  batch script normalizes (`const ARGS = typeof args === 'string' ?
  JSON.parse(args) : args`). Keep that guard when editing the script.
- Simple-register derivation is IMPLEMENTED in the workflow script (batches
  4-5). Measured at scale on Isaiah (1,291 vv., 7 chunks, 18 agents, 2.03M
  tokens = ~1,570/verse): translate 900k Opus (44%), derive 735k Sonnet
  (36%), check 320k, assemble 71k. Verdict: raw tokens rise ~20% vs double
  translation, but Opus tokens drop ~30% (the derive spend is all Sonnet).
  Worth it when the Opus limit is the constraint; Isaiah verses are also
  denser than Psalms (789/verse, old flow), so cross-book comparisons
  mislead. Derive quality risk is real but caught by the existing gates:
  Isaiah's only high flag was the deriver flattening divine causatives
  (63.17); Zephaniah's medium was similar (3.8). Watch for register-drift
  in derived output during consolidation. Still pending: Haiku for
  mechanical stages. (The quality gate is audit-only since batch 10; the
  cross-check was dropped, so its old cost line no longer applies.)
- Run batches from a fresh session (long contexts dominate cost); this file +
  the repo docs are the full context a fresh session needs.

## Conventions

- Commits in English, imperative, no attribution trailers of any kind.
- Never use the em dash anywhere (translations, docs, commits).
- Cross-language docs in English; `languages/<lang>/` docs in the target
  language.
- Translations always from the source text, never from memory of existing
  Portuguese Bibles; ambiguity is footnoted, never silently resolved.
