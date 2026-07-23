// @biblialibera/pt - structured access to the Biblia Libera Portuguese
// translation (formal and simple registers).
//
// The verse text is pre-built JSON (see pipeline/build-package.js). Books are
// loaded lazily from ./data and cached. All functions are synchronous.
//
//   const { books, getBook, getChapter, getVerse } = require('@biblialibera/pt');
//   getVerse('Jonah.1.1', { register: 'formal' });
//     -> { id, book, chapter, verse, text, footnotes }

const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, 'data');
const REGISTERS = ['formal', 'simple'];
const DEFAULT_REGISTER = 'formal';

function loadJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

let manifestCache = null;
function loadManifest() {
  if (!manifestCache) manifestCache = loadJson(path.join(DATA_DIR, 'manifest.json'));
  return manifestCache;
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

// Language code of this package's translation ("pt").
function language() {
  return loadManifest().language;
}

// Registers available in this package.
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
function getBook(book, opts) {
  const register = resolveRegister(opts);
  const cacheKey = `${register}/${book}`;
  if (bookCache.has(cacheKey)) return bookCache.get(cacheKey);

  const file = path.join(DATA_DIR, register, `${book}.json`);
  let data = null;
  if (fs.existsSync(file)) data = loadJson(file);
  bookCache.set(cacheKey, data);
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

module.exports = {
  language,
  registers,
  books,
  getBook,
  getChapter,
  getVerse,
};
