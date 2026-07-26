# Changelog

All notable changes to the `biblialibera` npm package are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/), and the
project adheres to [Semantic Versioning](https://semver.org/).

## 0.3.0

### Added

- Portuguese (`pt`) grows by 27 books: the rest of the Pentateuch (Leviticus,
  Numbers, Deuteronomy), Joshua, Ezra, Nehemiah, Esther, Job, Ecclesiastes,
  Song of Songs, Lamentations, Hosea, Joel, Amos, Micah, Haggai, Zechariah,
  Malachi, John, Acts, Romans, 1-2 Corinthians, Galatians, Ephesians,
  Hebrews, Revelation. 55 books bundled now (up from 28), 21,822 verses per
  register. The New Testament is complete; 11 Old Testament books remain
  (Judges, 1-2 Samuel, 1-2 Kings, 1-2 Chronicles, Proverbs, Jeremiah,
  Ezekiel, Daniel).

## 0.2.0

### Added

- Portuguese (`pt`) grows by 11 books: 1-2 Thessalonians, Colossians, 1-2
  Timothy, James, 1-2 Peter, 1-3 John. 28 books bundled now (up from 12),
  10,799 verses per register.
- New export, `require('biblialibera/original')`: the original-language
  source texts every translation is made from (Hebrew Westminster Leningrad
  Codex, Greek Nestle 1904, Greek Septuagint/Swete), as the same
  chapters-of-verses structured JSON shape used for translations, so the two
  line up by osisID. API: `corpora()`, `books()`, `getBook(osis)`,
  `getChapter(osis, chapter)`, `getVerse('Book.chapter.verse')`. 77 texts,
  35,593 verses, built by the new `pipeline/build-original.js` from
  `sources/canon.json`. Corpus license notes travel with the data: WLC and
  Nestle 1904 are public domain; the Septuagint text is public domain but its
  transcription data is GPL-3.0 (see `sources/README.md`).
- Deuterocanonical additions (Daniel's Prayer of Azariah, Susanna, Bel and
  the Dragon) are sliced out of their host file where the exact verse range
  is known (Prayer of Azariah: Daniel 3:24-90); the Greek Esther additions
  have no reliably known range in this repo's sources, so the complete Greek
  Esther is exported under its own code (`EsthGr`) instead of a guessed
  slice.
- `pt.getVerse/getChapter/getBook(ref, { withOriginal: true })`: every
  returned verse also carries `original`, the matching verse from
  `biblialibera/original` looked up by osisID. Lazy and zero-cost when
  omitted; only the specific book(s) touched are read from the
  original-texts bundle.

## 0.1.0

First public release. Pre-release quality (0.x): the bundle is incomplete (not
the whole Bible yet) and every book is at `status: checked` (passed the
automated cross-check) but has not completed human review. The public API may
still change before 1.0.

### Added

- Structured, dependency-free access to the Biblia Libera translation as
  pre-built JSON, in two registers (`formal` and `simple`). Verse text is
  clean (footnote markers and italic markup removed), with footnotes in a
  separate array.
- One package, one entrypoint per language. Import a language directly:
  `require('biblialibera/pt')` (or `import pt from 'biblialibera/pt'`), exposing
  `books()`, `getBook(book, opts?)`, `getChapter(book, chapter, opts?)`,
  `getVerse('Book.chapter.verse', opts?)`, `registers()`, and `language()`.
- Root registry over the bundle: `require('biblialibera')` exposes
  `languages()` and `lang(code)`, where `lang(code)` returns the same API object
  as the matching per-language entrypoint.
- CommonJS and ESM entrypoints with TypeScript type definitions for both the
  root registry and every language subpath.
- Portuguese (`pt`) bundled: Genesis, Exodus, Psalms, Isaiah, Jonah, Zephaniah,
  Matthew, Mark, Luke, Titus, Philemon, and Jude (12 books, 9,652 verses per
  register), each carrying its per-register review `status` so consumers can
  filter.

### Notes

- The bundle is a single package holding all bundled languages, so installing
  it fetches every bundled language. Today that is Portuguese only.
- The published data is generated from the translation sources by
  `pipeline/build-package.js` and rebuilt automatically on `prepack`.
