# Adding a language

Every target language is self-contained: one directory under `languages/` with the
guidelines the AI translator follows, and one directory under `translations/` with
the output. Nothing outside these two directories needs to change to add a language.

## Checklist

To add language `<lang>` (BCP 47 code: `pt`, `es`, `en`...):

1. **`languages/<lang>/style-guide.md`** (required)
   The language-wide decisions that make the translation consistent and modern.
   It must cover, at minimum:
   - the registers to produce and how each applies the canonical definitions
     in `docs/registers.md` (tone is defined by description there, never by
     pointing at an existing copyrighted translation)
   - rendering of the divine name (YHWH)
   - pronoun/address treatment (formality system of the language)
   - weights, measures and currency policy per register
   - dialogue punctuation
   - gender language policy
   - proper noun spelling convention
   - footnote policy (when a note is required)

2. **`languages/<lang>/glossary.md`** (required)
   Fixed renderings for key recurring Hebrew and Greek terms, one column per
   register. Seed it before translating; grow it during the pilot. The glossary
   always wins over local preference.

3. **`languages/<lang>/book-names.json`** (required)
   The 66 OSIS codes mapped to localized book names and abbreviations.
   Copy `languages/pt/book-names.json` and translate the values.

4. **`languages/<lang>/review-status.md`** (required)
   Per-book, per-register tracking: `draft` → `checked` → `reviewed`.
   Only `reviewed` books are publishable.

5. **`translations/<lang>/<register>/`** (created as translation starts)
   One Markdown file per book, named by OSIS code (`Jonah.md`), following
   `docs/format.md`.

6. **`languages/<lang>/references/`** (optional, recommended)
   Public-domain translations in the target language used only to audit
   meaning, complementing the project-level references in `references/`
   (BSB, Riveduta 1927). Any number per language, same repo format
   (`<osisID>\t<text>`, one file per book), with a README recording
   provenance, license and alignment caveats. Audit references are never
   a translation source; see `references/README.md` for the rule.

## Ground rules

- The style guide and glossary are written in the target language (reviewers are
  native speakers). Cross-language docs like this one stay in English.
- Registers are a per-language decision: a language may ship one register or three.
- Every language starts with a pilot (recommended: Jonah and Philemon) to
  calibrate style guide, glossary and prompts before scaling.
- The source texts (`sources/`) and the pipeline scripts are shared by all
  languages; language-specific data lives only in `languages/<lang>/`.
