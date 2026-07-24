// Generic, language-agnostic engine behind every biblialibera entrypoint.
//
// `createApi(dataDir)` binds the read API to one language's data bundle
// (data/<lang>/, produced by pipeline/build-package.js) and returns the same
// synchronous surface the per-language subpaths expose:
//
//   const createApi = require('biblialibera/core');  // internal
//   const pt = createApi(path.join(__dirname, 'data', 'pt'));
//   pt.getVerse('Jonah.1.1', { register: 'formal' });
//
// Consumers do not call this directly; they import a language, e.g.
//   const pt = require('biblialibera/pt');

const fs = require('fs');
const path = require('path');
const createOriginalApi = require('./core-original.js');

const REGISTERS = ['formal', 'simple'];
const DEFAULT_REGISTER = 'formal';

function loadJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function resolveRegister(opts) {
  const register = (opts && opts.register) || DEFAULT_REGISTER;
  if (!REGISTERS.includes(register)) {
    throw new Error(
      `unknown register "${register}", expected one of: ${REGISTERS.join(', ')}`,
    );
  }
  return register;
}

function createApi(dataDir) {
  let manifestCache = null;
  function loadManifest() {
    if (!manifestCache) {
      manifestCache = loadJson(path.join(dataDir, 'manifest.json'));
    }
    return manifestCache;
  }

  // The original-texts bundle (data/original, a sibling of this language's
  // data dir), lazily bound. Falls back to a no-op if it was not built
  // alongside this language (should not happen in the published package,
  // both are built by the same `npm run build`).
  let originalApiCache = null;
  function getOriginalApi() {
    if (!originalApiCache) {
      const originalDir = path.join(dataDir, '..', 'original');
      originalApiCache = fs.existsSync(path.join(originalDir, 'manifest.json'))
        ? createOriginalApi(originalDir)
        : { getVerse: () => null };
    }
    return originalApiCache;
  }

  // Attaches the matching original-language verse (by osisID) to every
  // verse in a book, when opts.withOriginal is set.
  function attachOriginal(bookData) {
    return {
      ...bookData,
      chapters: bookData.chapters.map((c) => ({
        chapter: c.chapter,
        verses: c.verses.map((v) => ({ ...v, original: getOriginalApi().getVerse(v.id) })),
      })),
    };
  }

  // Language code of this bundle ("pt").
  function language() {
    return loadManifest().language;
  }

  // Registers available in this bundle.
  function registers() {
    return REGISTERS.slice();
  }

  // Summary of every book in the bundle, in canonical order:
  //   { book, name, abbrev, chapters, verses, status: { formal, simple }, registers }
  function books() {
    return loadManifest().books;
  }

  const bookCache = new Map();

  // Full book for a register, or null if that book/register is not bundled.
  //   { book, name, abbrev, register, status, title, chapters: [{ chapter, verses }] }
  // With opts.withOriginal, every verse also carries an `original` field:
  // the matching original-language verse by osisID, or null if unavailable.
  function getBook(book, opts) {
    const register = resolveRegister(opts);
    const cacheKey = `${register}/${book}`;
    let data;
    if (bookCache.has(cacheKey)) {
      data = bookCache.get(cacheKey);
    } else {
      const file = path.join(dataDir, register, `${book}.json`);
      data = fs.existsSync(file) ? loadJson(file) : null;
      bookCache.set(cacheKey, data);
    }
    if (data && opts && opts.withOriginal) return attachOriginal(data);
    return data;
  }

  // A single chapter, or null if absent.
  function getChapter(book, chapter, opts) {
    const bookData = getBook(book, opts);
    if (!bookData) return null;
    const n = Number(chapter);
    return bookData.chapters.find((c) => c.chapter === n) || null;
  }

  // A single verse by osisID ("Book.chapter.verse", e.g. "Jonah.1.1"), or null.
  //   { id, chapter, verse, text, footnotes }
  function getVerse(ref, opts) {
    const parts = String(ref).split('.');
    if (parts.length !== 3) {
      throw new Error(
        `invalid verse reference "${ref}", expected "Book.chapter.verse" (e.g. "Jonah.1.1")`,
      );
    }
    const [book, chapter, verse] = parts;
    const chapterData = getChapter(book, chapter, opts);
    if (!chapterData) return null;
    const n = Number(verse);
    return chapterData.verses.find((v) => v.verse === n) || null;
  }

  return { language, registers, books, getBook, getChapter, getVerse };
}

module.exports = createApi;
