// Generic engine behind `require('biblialibera/original')`: the original-
// language source texts (Hebrew WLC, Greek Nestle 1904, Greek LXX/Swete) the
// translations are made from. Read-only, no registers or languages: one
// fixed bundle covering every corpus, built by pipeline/build-original.js
// from sources/canon.json + sources/<corpus>/.
//
//   const createOriginalApi = require('biblialibera/core-original');  // internal
//   const original = createOriginalApi(path.join(__dirname, 'data', 'original'));
//   original.getVerse('Gen.1.1');
//
// Consumers do not call this directly; they import the bundle:
//   const original = require('biblialibera/original');

const fs = require('fs');
const path = require('path');

function loadJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function createOriginalApi(dataDir) {
  let manifestCache = null;
  function loadManifest() {
    if (!manifestCache) {
      manifestCache = loadJson(path.join(dataDir, 'manifest.json'));
    }
    return manifestCache;
  }

  // Corpora bundled (wlc, n4, lxx), with edition and licensing info.
  function corpora() {
    return loadManifest().corpora;
  }

  // Summary of every bundled text, in sources/canon.json order:
  //   { osis, corpus, integratesInto?, chapters, verses }
  function books() {
    return loadManifest().books;
  }

  const bookCache = new Map();

  // Full text for one osis code, or null if not bundled.
  //   { osis, corpus, integratesInto?, chapters: [{ chapter, verses }] }
  function getBook(osis) {
    if (bookCache.has(osis)) return bookCache.get(osis);
    const summary = books().find((b) => b.osis === osis);
    let data = null;
    if (summary) {
      const file = path.join(dataDir, summary.corpus, `${osis}.json`);
      if (fs.existsSync(file)) data = loadJson(file);
    }
    bookCache.set(osis, data);
    return data;
  }

  // A single chapter, or null if absent. Chapter is compared as a string
  // (Sirach's prologue is chapter "praef", not a number).
  function getChapter(osis, chapter) {
    const book = getBook(osis);
    if (!book) return null;
    const key = String(chapter);
    return book.chapters.find((c) => c.chapter === key) || null;
  }

  // A single verse by osisID ("Book.chapter.verse", e.g. "Gen.1.1"), or null.
  //   { id, chapter, verse, text }
  function getVerse(ref) {
    const parts = String(ref).split('.');
    if (parts.length !== 3) {
      throw new Error(
        `invalid verse reference "${ref}", expected "Book.chapter.verse" (e.g. "Gen.1.1")`,
      );
    }
    const [osis, chapter, verse] = parts;
    const chapterData = getChapter(osis, chapter);
    if (!chapterData) return null;
    const n = Number(verse);
    return chapterData.verses.find((v) => v.verse === n) || null;
  }

  return { corpora, books, getBook, getChapter, getVerse };
}

module.exports = createOriginalApi;
