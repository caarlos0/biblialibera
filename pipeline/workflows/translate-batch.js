// Generalized batch translation workflow for the Biblia Libera project.
// Run with the Claude Code Workflow tool:
//
//   Workflow({ scriptPath: "pipeline/workflows/translate-batch.js", args: {...} })
//
// args shape:
// {
//   "dir": "/absolute/path/to/the/repo",
//   "scratch": "/absolute/path/to/session/scratchpad",   // for chunk fragments
//   "books": [
//     { "osis": "Titus", "name": "Tito", "source": "n4", "verses": 46,
//       "care": "- optional book-specific care points (string)" },
//     { "osis": "Mark", "name": "Marcos", "source": "n4", "verses": 674,
//       "chunks": [ { "label": "ch1-4", "chapters": [1,2,3,4], "verses": 149,
//                     "gaps": "- versification notes for this chunk" } ],
//       "checkScopes": ["chapters 1-8", "chapters 9-16"],   // optional cross-check split override
//       "care": "..." }
//   ]
// }
// Books with "chunks" are translated per chunk, assembled and consistency-
// scanned; books without go through a single translator agent.
// Chunk verse counts and versification gaps MUST be computed from the source
// file beforehand (see the translate skill for the recipe).
//
// Register strategy (cost optimization, batch 4+): the Opus translator
// produces ONLY the formal register; a Sonnet stage derives the simple
// register by rewriting the formal (same exegesis, register transform),
// verifying every verse against the source. The cross-check stage still
// checks BOTH registers against the source, so the derived simple keeps the
// same quality gate it always had.
//
// Quality-gate transition (in progress): the Cross-check stage uses reference
// translations from model memory (ASV, YLT, ARC, RV). The Audit stage does the
// same job against VERSIONED public-domain references (references/bsb,
// references/riv1927, languages/pt/references/*) with alignment computed in
// code (pipeline/audit-align.js), so it is reproducible. Both run in parallel
// for now; once a batch confirms the audit catches everything the cross-check
// does (and the orchestrator has compared their flags), drop the Cross-check
// stage and keep only the Audit.

export const meta = {
  name: 'translate-batch',
  description: 'Translate a batch of Bible books with validation and cross-check',
  phases: [
    { title: 'Translate', detail: 'Opus translators, formal register' },
    { title: 'Derive', detail: 'Sonnet derives the simple register from the formal' },
    { title: 'Assemble', detail: 'Merge chunked books, validate, consistency scan' },
    { title: 'Cross-check', detail: 'Sonnet checkers vs literal reference translations' },
    { title: 'Audit', detail: 'Sonnet auditors vs versioned public-domain references (deterministic alignment)' },
  ],
}

// The harness may deliver args as a JSON string; normalize before use.
const ARGS = typeof args === 'string' ? JSON.parse(args) : args

const DIR = ARGS.dir
const SCRATCH = ARGS.scratch

const FLAGS_SCHEMA = {
  type: 'object',
  required: ['flags', 'summary'],
  properties: {
    flags: {
      type: 'array',
      items: {
        type: 'object',
        required: ['verse', 'register', 'issue', 'severity'],
        properties: {
          verse: { type: 'string' },
          register: { enum: ['formal', 'simple', 'both'] },
          issue: { type: 'string' },
          references: { type: 'string' },
          severity: { enum: ['high', 'medium', 'low'] },
        },
      },
    },
    summary: { type: 'string' },
  },
}

const COMMON = `
Work in ${DIR}. This is the Biblia Libera project: AI translation of Scripture from the original languages into Brazilian Portuguese, two registers (formal = contemporary educated prose that follows the source's form; simple = everyday language, short sentences, first-read comprehension). Tone is defined by description only, never by imitating an existing translation.

Before doing anything, read ALL of:
- docs/registers.md (canonical register definitions; binding)
- pipeline/prompts/translate-book.md (canonical translation prompt; binding)
- languages/pt/style-guide.md (binding)
- languages/pt/glossary.md (binding; overrides local preference; includes documented exceptions)
- docs/format.md (strict Markdown output grammar, metadata block starts at status: draft)
- languages/pt/book-names.json

Translate from the source text itself, verse by verse; never reproduce an existing Portuguese translation from memory. Same exegesis in both registers. Never use the em dash. Do not commit anything.
`

const chunkPrompt = (b, c) => `${COMMON}
You are translating ONE CHUNK of ${b.name} (${b.osis}): chapters ${c.chapters.join(', ')} only, FORMAL register only (the simple register is derived from your formal text by a later stage, so your formal text and its footnotes are the exegetical record).

Source: sources/${b.source}/${b.osis}.txt. Extract your verses with: grep -E '^${b.osis}\\.(${c.chapters.join('|')})\\.' sources/${b.source}/${b.osis}.txt — that gives exactly ${c.verses} verses. Translate every one of them and no others.

Versification facts for this chunk (follow the source osisIDs EXACTLY):
${c.gaps || '- No omitted verses in this range.'}
${b.care ? '\nBook-level care points:\n' + b.care : ''}

Write ONE FRAGMENT file (formal register):
- ${SCRATCH}/${b.osis}-formal-${c.label}.md

Fragment format: NO metadata block, NO H1 title. Just "## <n>" chapter headings and "**<v>** text..." verse paragraphs separated by blank lines, per docs/format.md. Fragments are concatenated later, so start directly with "## ${c.chapters[0]}" and end with the last verse paragraph (single trailing newline).

Because the simple register is derived from your text: mark every translator-supplied word with italics, and footnote every genuine ambiguity or textual variant (the deriver may not see what you silently resolved).

Self-check: per chapter, your "**" paragraph count must equal the source line count (grep -c "^${b.osis}\\.<ch>\\." ...). Verify before reporting.

Return a COMPACT report (max 15 lines): verse counts per chapter, glossary candidates, and your 3-5 most significant exegetical calls with one-line rationale.`

const deriveChunkPrompt = (b, c) => `${COMMON}
You are the SIMPLE-REGISTER stage for ONE CHUNK of ${b.name} (${b.osis}): chapters ${c.chapters.join(', ')}.

The formal register was already translated from the source. Your job is to derive the simple register from it: a register transform (simple register per docs/registers.md: everyday vocabulary, short sentences, direct order, first-read comprehension), NOT a fresh translation and NOT a loose paraphrase. Same exegesis as the formal, always.

Inputs:
- Formal fragment: ${SCRATCH}/${b.osis}-formal-${c.label}.md (the exegetical baseline)
- Source of truth: sources/${b.source}/${b.osis}.txt (grep -E '^${b.osis}\\.(${c.chapters.join('|')})\\.' — exactly ${c.verses} verses)
${b.care ? '\nBook-level care points (register-specific rules included):\n' + b.care : ''}

Output: ${SCRATCH}/${b.osis}-simple-${c.label}.md — same fragment format as the formal (NO metadata block, NO H1; "## <n>" headings, "**<v>**" paragraphs, blank line between verses, single trailing newline).

Rules:
- Glossary simple column is binding; apply it wherever the formal used the formal column.
- Footnotes: EVERY footnote in the formal carries over to the simple register, rephrased plainly ("Outra tradução possível: ...", "No grego, ..."). This includes erudite/transliteration/wordplay notes. Never drop a note; a reader opening a short passage mid-book must not lose the information. (User decision, 2026-07-23.)
- Keep italics marking translator-supplied words; the simple register may supply more words for first-read clarity, all italicized.
- Verse-by-verse, verify against the SOURCE line that no clause was lost or added relative to the original; if the formal itself seems to diverge from the source, do NOT fix the formal — copy the best simple rendering you can and REPORT the verse.
- Never use the em dash. Do not modify the formal fragment or any other file.

Self-check: your "**" paragraph count per chapter must equal the formal fragment's. Verify before reporting.

Return a COMPACT report (max 12 lines): verse counts per chapter, any verses where the formal seems to diverge from the source, and register decisions worth recording.`

const smallPrompt = (b) => `${COMMON}
You are translating the complete book of ${b.name} (${b.osis}), FORMAL register only (the simple register is derived from your formal text by a later stage, so your formal text and its footnotes are the exegetical record).

Source: sources/${b.source}/${b.osis}.txt (${b.verses} verses).
Output: translations/pt/formal/${b.osis}.md, per docs/format.md, metadata block with status: draft, H1 title from languages/pt/book-names.json.
${b.care ? '\nCare points:\n' + b.care : ''}

Because the simple register is derived from your text: mark every translator-supplied word with italics, and footnote every genuine ambiguity or textual variant (the deriver may not see what you silently resolved).

After writing the file, run:
  node pipeline/validate-translation.js translations/pt/formal/${b.osis}.md sources/${b.source}/${b.osis}.txt
It must print "OK: ${b.verses} verses". Fix and re-run until clean. Do not modify any other file.

Return a COMPACT report (max 15 lines): validation output, glossary candidates, and significant exegetical calls with one-line rationale.`

const deriveSmallPrompt = (b) => `${COMMON}
You are the SIMPLE-REGISTER stage for the complete book of ${b.name} (${b.osis}).

The formal register was already translated from the source: translations/pt/formal/${b.osis}.md (the exegetical baseline). Derive the simple register from it: a register transform (simple register per docs/registers.md: everyday vocabulary, short sentences, direct order, first-read comprehension), NOT a fresh translation and NOT a loose paraphrase. Same exegesis as the formal, always.

Source of truth: sources/${b.source}/${b.osis}.txt (${b.verses} verses).
Output: translations/pt/simple/${b.osis}.md, per docs/format.md, metadata block with status: draft, H1 title from languages/pt/book-names.json.
${b.care ? '\nCare points (register-specific rules included):\n' + b.care : ''}

Rules:
- Glossary simple column is binding; apply it wherever the formal used the formal column.
- Footnotes: EVERY footnote in the formal carries over to the simple register, rephrased plainly ("Outra tradução possível: ...", "No grego, ..."). This includes erudite/transliteration/wordplay notes. Never drop a note; a reader opening a short passage mid-book must not lose the information. (User decision, 2026-07-23.)
- Keep italics marking translator-supplied words; the simple register may supply more words for first-read clarity, all italicized.
- Verse-by-verse, verify against the SOURCE line that no clause was lost or added relative to the original; if the formal itself seems to diverge from the source, do NOT fix the formal — copy the best simple rendering you can and REPORT the verse.
- Never use the em dash. Do not modify the formal file or any other file.

After writing the file, run:
  node pipeline/validate-translation.js translations/pt/simple/${b.osis}.md sources/${b.source}/${b.osis}.txt
It must print "OK: ${b.verses} verses". Fix and re-run until clean.

Return a COMPACT report (max 12 lines): validation output, any verses where the formal seems to diverge from the source, and register decisions worth recording.`

const assemblePrompt = (b) => `Work in ${DIR}. You are the assembly stage for ${b.name} (${b.osis}), just translated in ${b.chunks.length} chunks.

Fragment files (in order):
${b.chunks.map(c => `- ${SCRATCH}/${b.osis}-formal-${c.label}.md and ${SCRATCH}/${b.osis}-simple-${c.label}.md (chapters ${c.chapters.join(', ')})`).join('\n')}

Steps:
1. Read docs/format.md first. For each register, concatenate the fragments in order into translations/pt/formal/${b.osis}.md and translations/pt/simple/${b.osis}.md, each starting with the metadata block (status: draft), then the H1 title from languages/pt/book-names.json, exactly one blank line between blocks, single trailing newline.
2. Run: node pipeline/validate-translation.js <file> sources/${b.source}/${b.osis}.txt for both. Both must print "OK: ${b.verses} verses". Fix ONLY mechanical problems; if a fragment is missing verses, report it as broken rather than inventing text.
3. Consistency scan across chunk boundaries: check that glossary terms and recurring phrases are uniform across the whole book in each register and REPORT (do not fix) inconsistencies with verse references.
4. Do not commit. Do not modify fragments or any other file.

Return: validation output for both registers and the compact verse-referenced consistency report.`

const checkPrompt = (b, scope, extra) => `Work in ${DIR}. You are the cross-check stage of the translation pipeline.

Check translations/pt/formal/${b.osis}.md and translations/pt/simple/${b.osis}.md against the source sources/${b.source}/${b.osis}.txt${scope ? ', RESTRICTED to ' + scope : ''}.

Compare every verse in scope semantically against literal public domain references you know well (ASV 1901, YLT, Almeida Revista e Corrigida, Reina-Valera). Flag semantic divergence: wrong subject/object, missing clause, added content with no footnote, opposite meaning, wrong number or proper noun, or the two registers contradicting each other in exegesis. Do NOT flag register/style differences, word order, footnoted interpretive choices, modern vocabulary, "voce" address, "escravo" for doulos, or measure conversions in the simple register.
${extra || ''}
Be strict about real divergence but do not manufacture flags; a clean result is valid. Report totals by severity in the summary.`

// Audit stage (trialed in parallel with cross-check before it replaces it):
// same "flag semantic divergence" goal, but against VERSIONED public-domain
// references (references/bsb, references/riv1927, languages/pt/references/*)
// with alignment done deterministically in code (pipeline/audit-align.js),
// not from model memory. Audits BOTH registers plus cross-register
// contradiction. Reuses the cross-check flag schema for direct comparison.
const scopeToChapters = (scope) => {
  if (!scope) return null
  const m = scope.match(/(\d+)\s*-\s*(\d+)/) || scope.match(/(\d+)/)
  return m ? (m[2] ? `${m[1]}-${m[2]}` : m[1]) : null
}

const auditPrompt = (b, scope) => {
  const chapters = scopeToChapters(scope)
  const bundle = `${SCRATCH}/audit-${b.osis}${chapters ? '-' + chapters.replace('-', '_') : ''}.json`
  return `Work in ${DIR}. You are the audit stage of the translation pipeline (trialed alongside the cross-check).

Step 1, build the aligned bundle deterministically. Run exactly:
  node pipeline/audit-align.js ${b.osis} --both${chapters ? ' --chapters ' + chapters : ''} --json ${bundle}

Step 2, read the audit prompt and follow it EXACTLY:
  pipeline/prompts/audit-meaning.md

Step 3, read the bundle at ${bundle} and audit ${scope ? scope + ' of ' : ''}the book ${b.osis} (both registers) per that prompt's method, voting rule, both-registers cross-register check, and out-of-scope list. The original-language 'source' field is the sole arbiter; references are witnesses only, never a correction source.

Return the structured flags (verse, register, severity, issue, references, and the audit-specific aligned/vote fields fit into 'references' if the schema lacks them) with a summary of totals by severity.`
}

// Split a chunked book's chapters into halves for cross-checking.
// A book may override with an explicit "checkScopes" array of scope strings
// (e.g. very large books that need more than two checkers).
function checkScopes(b) {
  if (b.checkScopes) return b.checkScopes
  if (!b.chunks) return [null]
  const all = b.chunks.flatMap(c => c.chapters)
  const mid = Math.ceil(all.length / 2)
  return [`chapters ${all[0]}-${all[mid - 1]}`, `chapters ${all[mid]}-${all[all.length - 1]}`]
}

const runBook = (b) => async () => {
  let translateReports, deriveReports, assembly = null
  if (b.chunks) {
    // No barrier between translate and derive: each chunk's simple register
    // is derived as soon as its formal translation lands.
    const pairs = await pipeline(
      b.chunks,
      c => agent(chunkPrompt(b, c), { label: `translate:${b.osis}-${c.label}`, phase: 'Translate', model: 'opus' }),
      (tr, c) => agent(deriveChunkPrompt(b, c), { label: `derive:${b.osis}-${c.label}`, phase: 'Derive', model: 'sonnet' })
        .then(dr => ({ translate: tr, derive: dr })))
    translateReports = pairs.filter(Boolean).map(p => p.translate)
    deriveReports = pairs.filter(Boolean).map(p => p.derive)
    assembly = await agent(assemblePrompt(b), { label: `assemble:${b.osis}`, phase: 'Assemble', model: 'sonnet' })
  } else {
    translateReports = [await agent(smallPrompt(b), { label: `translate:${b.osis}`, phase: 'Translate', model: 'opus' })]
    deriveReports = [await agent(deriveSmallPrompt(b), { label: `derive:${b.osis}`, phase: 'Derive', model: 'sonnet' })]
  }
  // Cross-check and audit run concurrently: both only read the finished files
  // and produce comparable flags. Trial period, keep both until the audit is
  // proven to catch everything the cross-check does; then drop the cross-check.
  const [checks, audits] = await parallel([
    () => parallel(checkScopes(b).map(scope => () =>
      agent(checkPrompt(b, scope, b.checkExtra), { label: `check:${b.osis}${scope ? ':' + scope : ''}`, phase: 'Cross-check', model: 'sonnet', schema: FLAGS_SCHEMA }))),
    () => parallel(checkScopes(b).map(scope => () =>
      agent(auditPrompt(b, scope), { label: `audit:${b.osis}${scope ? ':' + scope : ''}`, phase: 'Audit', model: 'sonnet', schema: FLAGS_SCHEMA }))),
  ])
  return {
    book: b.osis,
    translateReports: translateReports.filter(Boolean),
    deriveReports: deriveReports.filter(Boolean),
    assembly,
    checks: (checks || []).filter(Boolean),
    audits: (audits || []).filter(Boolean),
  }
}

log(`Batch: ${ARGS.books.map(b => b.osis).join(', ')} - both registers`)
const results = await parallel(ARGS.books.map(runBook))
return { results: results.filter(Boolean) }
