# Translation file format

Translations are stored as **strict Markdown**: readable and correctable by
humans (and AI) as plain text, renderable to PDF/HTML/docx with pandoc for
reviewers, and parseable into JSON/XML/USFM by the pipeline.

## Location and naming

One file per book, per language, per register:

```
translations/<lang>/<register>/<OsisBook>.md
```

Example: `translations/pt/formal/Jonah.md`. Book codes match the source files in
`sources/` (OSIS abbreviations: `Gen`, `Exod`, `Matt`, `1Cor`...). Localized book
names live in `languages/<lang>/book-names.json`, never in file names.

## Grammar

The format is Markdown, but strict: only the constructions below are allowed.
`pipeline/parse-translation.js` enforces this.

```markdown
---
status: checked
---

# Jonas

## 1

**1** A palavra do SENHOR^[Hebraico: YHWH, o nome próprio de Deus.] veio a Jonas, filho de Amitai:

**2** "Levante-se, vá à grande cidade de Nínive e pregue contra ela, porque a maldade deles subiu até diante de mim."
```

| Construction | Meaning |
|--------------|---------|
| `--- ... ---` | Metadata block, first thing in the file (see below) |
| `# Título` | Book display name, right after the metadata, exactly one |
| `## 3` | Chapter start, number only |
| `**7** texto...` | Verse: one paragraph per verse, blank line between verses |
| `^[texto da nota]` | Footnote (pandoc inline syntax), right after what it annotates |
| `*palavra*` | Word added by the translator, absent in the original |
| `SENHOR`, `DEUS` | Divine name (tetragrammaton) in caps, no extra markup |

Anything else (other headings, lists, HTML, bold besides verse numbers) is a
format error. A verse paragraph may wrap across multiple lines; the blank line
ends the verse.

## Review status metadata

Every file carries its own review status, so no text can circulate without
declaring whether a human has reviewed it. The metadata block is a pandoc YAML
block with exactly these keys:

| Key | Value |
|-----|-------|
| `status` | `draft` (pipeline output, unchecked), `checked` (passed the automated cross-check), or `reviewed` (human review complete). Required. |
| `reviewed-by` | Name of the human reviewer. Required when status is `reviewed`. |
| `last-review` | Date of the last human review, `YYYY-MM-DD`. Required when status is `reviewed`. |

```markdown
---
status: reviewed
reviewed-by: Lucas Merencia
last-review: 2026-07-22
---
```

Any other key, an unknown status, or a `reviewed` status missing the reviewer
or the date is a format error. Pandoc treats the block as document metadata,
so it never leaks into rendered text; `pipeline/render-review.js` surfaces it
as a status banner on the review page. A book is publishable only in
`reviewed`; the aggregate view per language lives in
`languages/<lang>/review-status.md`.

The verse ID is derived, never written: file `Jonah.md`, chapter `## 1`, verse
`**3**` → `Jonah.1.3`. Every osisID present in the source file must be present,
exactly once, in the same order. `pipeline/validate-translation.js` checks this
alignment plus marker balance.

## Rendering for reviewers

Any pandoc-compatible tool renders the files directly. PDF for a human reviewer:

```
pandoc translations/pt/formal/Jonah.md -o Jonah.pdf
```

Footnotes become real footnotes; added words appear in italics, following the
traditional convention of printed Bibles.

## Conversion

`pipeline/parse-translation.js` parses a book into JSON:

```json
{
  "book": "Jonah",
  "title": "Jonas",
  "status": "checked",
  "chapters": [
    { "chapter": 1, "verses": [ { "id": "Jonah.1.1", "text": "..." } ] }
  ]
}
```

When present, `reviewed-by` and `last-review` appear as `reviewedBy` and
`lastReview` between `status` and `chapters`.

From that JSON, converters can emit USFM (`^[...]` → `\f ... \f*`, `*...*` →
`\add ... \add*`, `SENHOR`/`DEUS` → `\nd ... \nd*`), XML, or any distribution
format. Poetry line breaks, section headings and paragraphing are a later,
separate layer; they never live in these files.
