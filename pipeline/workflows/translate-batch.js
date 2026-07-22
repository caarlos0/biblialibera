// Generalized batch translation workflow for the Open Bible project.
// Run with the Claude Code Workflow tool:
//
//   Workflow({ scriptPath: "pipeline/workflows/translate-batch.js", args: {...} })
//
// args shape:
// {
//   "dir": "/absolute/path/to/open-bible",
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

export const meta = {
  name: 'translate-batch',
  description: 'Translate a batch of Bible books with validation and cross-check',
  phases: [
    { title: 'Translate', detail: 'Opus translators, both registers' },
    { title: 'Assemble', detail: 'Merge chunked books, validate, consistency scan' },
    { title: 'Cross-check', detail: 'Sonnet checkers vs literal reference translations' },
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
Work in ${DIR}. This is the Open Bible project: AI translation of Scripture from the original languages into Brazilian Portuguese, two registers (formal = contemporary educated prose; simple = everyday language, short sentences, first-read comprehension).

Before doing anything, read ALL of:
- pipeline/prompts/translate-book.md (canonical translation prompt; binding)
- languages/pt/style-guide.md (binding)
- languages/pt/glossary.md (binding; overrides local preference; includes documented exceptions)
- docs/format.md (strict Markdown output grammar, metadata block starts at status: draft)
- languages/pt/book-names.json

Translate from the source text itself, verse by verse; never reproduce an existing Portuguese translation from memory. Same exegesis in both registers. Never use the em dash. Do not commit anything.
`

const chunkPrompt = (b, c) => `${COMMON}
You are translating ONE CHUNK of ${b.name} (${b.osis}): chapters ${c.chapters.join(', ')} only.

Source: sources/${b.source}/${b.osis}.txt. Extract your verses with: grep -E '^${b.osis}\\.(${c.chapters.join('|')})\\.' sources/${b.source}/${b.osis}.txt — that gives exactly ${c.verses} verses. Translate every one of them and no others.

Versification facts for this chunk (follow the source osisIDs EXACTLY):
${c.gaps || '- No omitted verses in this range.'}
${b.care ? '\nBook-level care points:\n' + b.care : ''}

Write TWO FRAGMENT files (both registers):
- ${SCRATCH}/${b.osis}-formal-${c.label}.md
- ${SCRATCH}/${b.osis}-simple-${c.label}.md

Fragment format: NO metadata block, NO H1 title. Just "## <n>" chapter headings and "**<v>** text..." verse paragraphs separated by blank lines, per docs/format.md. Fragments are concatenated later, so start directly with "## ${c.chapters[0]}" and end with the last verse paragraph (single trailing newline).

Self-check: per chapter, your "**" paragraph count must equal the source line count (grep -c "^${b.osis}\\.<ch>\\." ...). Verify before reporting.

Return a COMPACT report (max 15 lines): verse counts per chapter, glossary candidates, and your 3-5 most significant exegetical calls with one-line rationale.`

const smallPrompt = (b) => `${COMMON}
You are translating the complete book of ${b.name} (${b.osis}).

Source: sources/${b.source}/${b.osis}.txt (${b.verses} verses).
Output: translations/pt/formal/${b.osis}.md and translations/pt/simple/${b.osis}.md, per docs/format.md, metadata block with status: draft, H1 title from languages/pt/book-names.json.
${b.care ? '\nCare points:\n' + b.care : ''}

After writing both files, run:
  node pipeline/validate-translation.js translations/pt/formal/${b.osis}.md sources/${b.source}/${b.osis}.txt
  node pipeline/validate-translation.js translations/pt/simple/${b.osis}.md sources/${b.source}/${b.osis}.txt
Both must print "OK: ${b.verses} verses". Fix and re-run until clean. Do not modify any other file.

Return a COMPACT report (max 15 lines): validation output, glossary candidates, and significant exegetical calls with one-line rationale.`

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
  let translateReports, assembly = null
  if (b.chunks) {
    translateReports = await parallel(b.chunks.map(c => () =>
      agent(chunkPrompt(b, c), { label: `translate:${b.osis}-${c.label}`, phase: 'Translate', model: 'opus' })))
    assembly = await agent(assemblePrompt(b), { label: `assemble:${b.osis}`, phase: 'Assemble', model: 'sonnet' })
  } else {
    translateReports = [await agent(smallPrompt(b), { label: `translate:${b.osis}`, phase: 'Translate', model: 'opus' })]
  }
  const checks = await parallel(checkScopes(b).map(scope => () =>
    agent(checkPrompt(b, scope, b.checkExtra), { label: `check:${b.osis}${scope ? ':' + scope : ''}`, phase: 'Cross-check', model: 'sonnet', schema: FLAGS_SCHEMA })))
  return { book: b.osis, translateReports: translateReports.filter(Boolean), assembly, checks: checks.filter(Boolean) }
}

log(`Batch: ${ARGS.books.map(b => b.osis).join(', ')} - both registers`)
const results = await parallel(ARGS.books.map(runBook))
return { results: results.filter(Boolean) }
