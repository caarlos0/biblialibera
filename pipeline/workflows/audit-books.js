// Audit-only workflow for the Biblia Libera project.
// Runs the AUDIT quality gate over books that are ALREADY translated (both
// registers on disk); it does NOT translate, derive, or modify any file. Use
// it to retroactively audit books that were checked before the audit became
// the sole gate (batch 10, 2026-07-24), or to re-audit any book on demand.
//
//   Workflow({ scriptPath: "pipeline/workflows/audit-books.js", args: {...} })
//
// args shape:
// {
//   "dir": "/absolute/path/to/the/repo",
//   "scratch": "/absolute/path/to/session/scratchpad",
//   "books": [
//     { "osis": "Ps", "source": "wlc",
//       "scopes": ["1-17", "18-30", ...] },   // chapter-range strings; ~230 vv each
//     { "osis": "Jude", "source": "n4", "scopes": ["1"] }
//   ]
// }
// Each scope becomes one Sonnet auditor. Scopes should be sized (~200-250
// verses) so no single agent audits a whole large book. Compute them from the
// source's per-chapter verse counts beforehand.

export const meta = {
  name: 'audit-books',
  description: 'Run the audit gate (audit-only) over already-translated books',
  phases: [
    { title: 'Audit', detail: 'Sonnet auditors vs versioned public-domain references (deterministic alignment)' },
  ],
}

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

const auditPrompt = (b, scope) => {
  const bundle = `${SCRATCH}/audit-${b.osis}${scope ? '-' + scope.replace('-', '_') : ''}.json`
  return `Work in ${DIR}. You are the audit stage of the translation pipeline (the sole quality gate).

Step 1, build the aligned bundle deterministically. Run exactly:
  node pipeline/audit-align.js ${b.osis} --both${scope ? ' --chapters ' + scope : ''} --json ${bundle}

Step 2, read the audit prompt and follow it EXACTLY:
  pipeline/prompts/audit-meaning.md

Step 3, read the bundle at ${bundle} and audit ${scope ? 'chapters ' + scope + ' of ' : ''}the book ${b.osis} (both registers) per that prompt's method, voting rule, both-registers cross-register check, and out-of-scope list. The original-language 'source' field is the sole arbiter; references are witnesses only, never a correction source. Note: the simple register is allowed to clarify meaning for first-read comprehension; do NOT flag a simple-register clarification as "added content" unless it changes or contradicts the source's meaning.

Do NOT modify any translation file; this stage only reports flags. Return the structured flags (verse, register, severity, issue, references, and the audit-specific aligned/vote fields fit into 'references' if the schema lacks them) with a summary of totals by severity.`
}

const runBook = (b) => async () => {
  const scopes = (b.scopes && b.scopes.length) ? b.scopes : [null]
  const audits = await parallel(scopes.map(scope => () =>
    agent(auditPrompt(b, scope), { label: `audit:${b.osis}${scope ? ':' + scope : ''}`, phase: 'Audit', model: 'sonnet', schema: FLAGS_SCHEMA })))
  return { book: b.osis, audits: (audits || []).filter(Boolean) }
}

log(`Audit-only: ${ARGS.books.map(b => `${b.osis}(${(b.scopes || []).length || 1})`).join(', ')}`)
const results = await parallel(ARGS.books.map(runBook))
return { results: results.filter(Boolean) }
