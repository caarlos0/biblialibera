---
name: translate
description: Run a translation batch (N books, both registers) through the full pipeline - Opus formal translators, Sonnet simple-register derivation, structural validation, Sonnet cross-check, flag consolidation, commit. Use when the user asks to translate the next batch of books, e.g. "roda o lote 2" or "traduz Mateus e as epistolas".
---

# Translate a batch of books

Full runbook for one batch cycle. Proven on batch 1 (Mark + Titus + Jude,
~773k subagent tokens, ~1,040 tokens/verse both registers incl. checks) and
batch 3 (Psalms, 14 chunks, ~789 tokens/verse). Since batch 4 the Opus
translator produces only the FORMAL register; a Sonnet stage derives the
simple register from it (same exegesis, register transform, verified against
the source) and the cross-check still covers both registers.

## 1. Prepare the batch spec

For each book, from the repo root:

```bash
wc -l < sources/<n4|wlc>/<Book>.txt                      # total verses
cut -f1 sources/n4/<Book>.txt | cut -d. -f2 | uniq -c    # verses per chapter
# versification gaps (critical text omissions) — footnote at preceding verse:
awk -F'\t' '{split($1,a,"."); if(a[2]==prev_c && a[3]!=prev_v+1) print "gap: " prev_c":"prev_v" -> " a[2]":"a[3]; prev_c=a[2]; prev_v=a[3]}' sources/n4/<Book>.txt
```

- Books ≤ ~200 verses: single translator agent (no `chunks`).
- Bigger books: split into chunks of ~4 chapters / ~150-200 verses. Each chunk
  entry needs `label`, `chapters`, `verses` (sum of chapter counts) and `gaps`
  (one bullet per omitted verse, wording per batch 1: footnote at the
  preceding verse in both registers).
- Write book-specific `care` points (known ambiguities, textual variants,
  recurring terms). Check `languages/pt/glossary.md` first: terms already
  listed need no care point.

## 2. Launch

Invoke the Workflow tool with
`scriptPath: pipeline/workflows/translate-batch.js` and args:

```json
{
  "dir": "<absolute repo root>",
  "scratch": "<session scratchpad dir>",
  "books": [ { "osis": "...", "name": "...", "source": "n4", "verses": 0,
               "care": "...", "chunks": [ ... ] } ]
}
```

Batch size guidance: 5-8 small/medium books, or 1 big book + 2-3 small ones.
Run from a fresh session (long contexts dominate cost).

## 3. Consolidate (orchestrator, after the workflow returns)

1. Read every check's `flags` AND every audit's `flags` (the audit stage runs
   in parallel against versioned public-domain references, same schema), the
   `deriveReports` (verses where the deriver thinks the formal diverges from
   the source, plus register decisions) and the assembly consistency report.
   If the result was truncated, read the run's `journal.jsonl`.
1b. Gate comparison (trial period, while both stages run): per book, diff the
   cross-check flags against the audit flags. Note verses only the cross-check
   caught, only the audit caught, and both. This is the evidence for deciding
   whether the audit can replace the cross-check; record the tally in the
   decision log. Consolidate the UNION of both flag sets (a real flag from
   either gate is a real flag). Low-severity flags vary run to run: treat
   high/medium as firm signal, low as "worth a look".
2. Inspect each flagged verse yourself against the source before editing;
   checkers and auditors are strict but not infallible. For an audit flag,
   the original-language `source` is the sole arbiter; a reference is a
   witness, never a correction to copy.
3. Apply fixes with Edit; also fix consistency-scan drift (glossary wins).
   NEVER delete a footnote during consolidation: repeated explanatory notes
   stay (user decision, 2026-07-23); fixes may reword a note, never drop it.
4. Promote frontmatter `status: draft` → `status: checked` on all batch files.
5. Re-validate every file: must print OK with the exact verse count.
5b. Footnote audit: count `^[` per chapter in the scratchpad fragments vs the
   assembled file, both registers (`grep -o '\^\[' | wc -l`). The final count
   must be >= the fragment count in every chapter; investigate any decrease
   and treat exact-count matches that hide a swap (one removed, one added)
   with a per-note diff. Assembly and consolidation may add notes, never lose.
6. Update `languages/pt/glossary.md` with recurring candidates from the
   translator reports (dedupe against existing entries) and
   `languages/pt/review-status.md` (stage, flags, corrections, date).
6b. Write `languages/pt/decisions/<Book>.md` (in Portuguese) BEFORE the
   session ends: every orchestrator consolidation choice (what, direction,
   basis) and the translators' key exegetical calls per chunk. The workflow
   reports live only in ephemeral session files; this log is the durable
   record. Template: `languages/pt/decisions/Gen.md`.
7. Commit (English, imperative, no attribution): one commit for the batch.
8. Offer the user review HTMLs:
   `node pipeline/render-review.js <md> review/<Nome>-<reg>.html --register "<label>"`.

## Pitfalls learned in batch 1

- Chunked books drift across chunk boundaries (same Greek, two renderings).
  Never skip the consistency scan; fix drift toward the glossary.
- zsh: don't use bare `===` as echo separators or `set -- $pair` loops; awk
  variables persist across files (`FNR==1{c=0}`).
- Mark 16: longer ending (9-20) + shorter ending as osisID `Mark.16.99`.
- Translator agents must never set status above `draft`; only the
  orchestrator promotes to `checked`, only a human to `reviewed`.

## Pitfalls learned in batch 2 (Genesis)

- When the consistency scan reports drift between chunks, the scan only
  detects; the ORCHESTRATOR chooses the direction. Choose the rendering
  that is natural in the target register, not the more literal calque.
  Confirmed case: age-at-fatherhood formula must be "tinha N anos quando
  gerou" (natural), NOT "viveu N anos e gerou" (calque of vayechi that
  reads as total lifespan). The follow-up "Depois que gerou X, viveu M
  anos" keeps "viveu" (there it really means years lived after).
- If a fix touches many verses (a whole-chapter formula), state the chosen
  direction to the user in the summary so a wrong call surfaces early.
- The consistency scan can miss cross-chunk duplicates of first-occurrence
  footnotes (e.g. holocausto noted at both 8:20 and 22:2); grep for
  repeated `^[` notes on glossary terms during consolidation.

## Pitfall learned in batch 8 (Luke): never remove footnotes

- Do NOT remove footnotes during consolidation, even repeated ones.
  Explanatory and value notes (e.g. `^[No grego, denários. Um denário era o
  pagamento de um dia de trabalho.]`) must always be kept: readers land on
  any chapter without having read the first occurrence. User decision,
  2026-07-23; it supersedes the earlier dedupe-keeping-the-first practice.
  The "note at 1st occurrence" glossary policy says where a note MUST exist,
  not that later ones may be stripped. Fix drift in the main text only.
- The simple register carries EVERY formal note, rephrased plainly; the old
  "erudite notes are formal-only" policy is dead (user decision, 2026-07-23;
  style guide and workflow prompts updated). Books derived before batch 9
  had erudite notes dropped from the simple; a retroactive sync restores
  them.
- One glossary term = one rendering across BOTH registers unless context
  changes the sense (e.g. nomikos = "perito na Lei" in formal and simple).
