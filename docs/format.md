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
# Jonas

## 1

**1** A palavra do SENHOR^[Hebraico: YHWH, o nome próprio de Deus.] veio a Jonas, filho de Amitai:

**2** "Levante-se, vá à grande cidade de Nínive e pregue contra ela, porque a maldade deles subiu até diante de mim."
```

| Construction | Meaning |
|--------------|---------|
| `# Título` | Book display name, first line, exactly one |
| `## 3` | Chapter start, number only |
| `**7** texto...` | Verse: one paragraph per verse, blank line between verses |
| `^[texto da nota]` | Footnote (pandoc inline syntax), right after what it annotates |
| `*palavra*` | Word added by the translator, absent in the original |
| `SENHOR`, `DEUS` | Divine name (tetragrammaton) in caps, no extra markup |

Anything else (other headings, lists, HTML, bold besides verse numbers) is a
format error. A verse paragraph may wrap across multiple lines; the blank line
ends the verse.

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
  "chapters": [
    { "chapter": 1, "verses": [ { "id": "Jonah.1.1", "text": "..." } ] }
  ]
}
```

From that JSON, converters can emit USFM (`^[...]` → `\f ... \f*`, `*...*` →
`\add ... \add*`, `SENHOR`/`DEUS` → `\nd ... \nd*`), XML, or any distribution
format. Poetry line breaks, section headings and paragraphing are a later,
separate layer; they never live in these files.
