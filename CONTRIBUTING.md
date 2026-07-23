# Contributing / Reproducing

This repository is self-contained: cloning it gives you the sources, the
guidelines, the pipeline and the agent instructions. Anyone with the
requirements below can run the same process and extend the translation.

## Requirements

- [Claude Code](https://claude.com/claude-code) (CLI or desktop) with a plan
  or API key that can run Opus and Sonnet subagents. Batches cost real usage:
  budget ~1,000 subagent tokens per verse (both registers, incl. checks).
- Node.js 18+ (the pipeline has zero npm dependencies).
- No other tooling: no LaTeX, no pandoc required (review pages are HTML).

## Running a translation batch

```bash
git clone <this repo> && cd biblialibera
claude
```

Then ask for a batch, e.g.:

> roda um lote com Mateus e Filipenses

Claude Code loads `CLAUDE.md` (project instructions) and the `translate`
skill (`.claude/skills/translate/SKILL.md`), which contains the full runbook:
batch spec, workflow launch, flag consolidation, validation, commit. The
canonical translation prompt, style guide and glossary are versioned here, so
every run uses the same binding instructions yours did.

## What "the same output" means

The deterministic parts are guaranteed on any machine:

- normalization, parsing, structural validation (`pipeline/*.js`)
- the binding inputs: prompt, style guide, glossary, format spec
- the process: translate → validate → cross-check → consolidate → commit

The translations themselves are LLM output and are **not byte-reproducible**:
two runs of the same book produce different (equivalently faithful) phrasings.
That is why translated books are **committed**: the canonical text of a book
is the reviewed file in `translations/`, not whatever a fresh run would
produce. Never retranslate a book that already exists here; improve the
existing text via review.

## Contributing without running agents

The most valuable contribution is **human review**: read a book (as Markdown,
or as HTML via `node pipeline/render-review.js`), propose corrections via PR,
and when a native-speaker review of a whole book is complete, its metadata
block moves to `status: reviewed` with `reviewed-by` and `last-review`. See
`docs/format.md` for the file grammar and `languages/pt/review-status.md` for
what needs review.

Translation corrections must keep the verse structure intact; run the
validator before submitting:

```bash
node pipeline/validate-translation.js translations/pt/<reg>/<Book>.md sources/<n4|wlc>/<Book>.txt
```

## Ground rules

- Every change to a translation must be defensible from the source text
  (Hebrew WLC / Greek Nestle 1904), not from preference for another version.
- The glossary and style guide win over local preference; propose changes to
  them as their own PRs, since they affect every book.
- Ambiguity is footnoted, never silently resolved.
- `status: reviewed` is set only by the human who actually reviewed the book.
