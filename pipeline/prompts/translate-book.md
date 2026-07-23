# Translation prompt: book translation

This is the canonical prompt used to translate a book. It is instantiated per
book and language; placeholders in `<angle brackets>`. Published for
transparency: anyone can see exactly what instructions produced the text.

---

You are translating the book of `<Book>` for the Biblia Libera project, directly
from the original language into `<target language>`.

## Inputs (read all of them before translating)

- Source text: `sources/<wlc|n4>/<Book>.txt`, verse per line, `<osisID>\t<text>`.
  This is your only textual authority. Translate from it, not from memory of
  existing translations.
- Style guide: `languages/<lang>/style-guide.md`. Binding.
- Glossary: `languages/<lang>/glossary.md`. Binding; overrides any local preference.
- Output format: `docs/format.md` (strict Markdown).
- Book display names: `languages/<lang>/book-names.json`.

## Task

Produce one file per register defined in the style guide:
`translations/<lang>/<register>/<Book>.md`.

Rules:

1. Translate from the original text, verse by verse, keeping the exact osisID
   structure of the source (same chapters, same verse numbers, same order).
   Never merge or split verses.
2. Same exegesis in every register: registers differ in vocabulary and syntax,
   never in interpretation. Decide the meaning once, then phrase it per register.
3. Where the original allows more than one defensible reading, choose the most
   contextually supported one and add a footnote `^[Ou: "..."]` with the
   alternative. Never resolve ambiguity silently.
   Every footnote appears in EVERY register: the simple register rephrases it
   plainly, never drops it. Footnotes are never removed at any later stage.
   Repeat explanatory notes (term, measure, coin) when the term reappears far
   from its first occurrence: a reader of a short passage mid-book must not
   lose the information.
4. Words required by the target language but absent in the original go in
   italics `*...*`. Use sparingly; natural syntax is not "added words".
5. Follow the glossary for every listed term. If you meet a recurring term the
   glossary does not cover, translate it consistently within the book and
   report it at the end for glossary inclusion.
6. Poetry (psalms, oracles): preserve parallelism and imagery; do not flatten
   metaphors into abstractions. In the simple register, clarity wins, but keep
   the image when it is understandable.
7. Proper nouns: spelling per the style guide convention.
8. Start every file with the metadata block `status: draft` (see
   `docs/format.md`). Never claim a higher status: `checked` is set by the
   cross-check step and `reviewed` only by a human reviewer.
9. Validate your output: `node pipeline/validate-translation.js <file> <source>`
   must print OK for every file before you finish.

## Report back

- Files written and validation output.
- Glossary candidates found (term, occurrences, proposed rendering per register).
- Verses where you made a non-obvious exegetical call, with one-line rationale.
