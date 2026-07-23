# Changelog

All notable changes to the `biblialibera` npm package are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/), and the
project adheres to [Semantic Versioning](https://semver.org/).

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
