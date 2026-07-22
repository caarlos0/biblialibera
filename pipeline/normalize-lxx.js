// Normalizes the Septuagint deuterocanon (Swete's edition, transcribed by the
// LXX-Swete-1930 project) into verse-per-line text files: one file per book,
// lines "<osisID>\t<greek text>".
//
// Source: https://github.com/eliranwong/LXX-Swete-1930
//   - 01-Swete_word_with_punctuations.csv  (word-per-row: "<wordId>\t<word>")
//   - 00-Swete_versification.csv           (verse starts: "<wordId>\t<ref>")
// The printed text (Swete, The Old Testament in Greek, 1891-1912) is public
// domain; the transcription data files are GPLv3, so the generated
// sources/lxx/ files carry that notice (see sources/README.md).
// Usage: node normalize-lxx.js <words csv> <versification csv> <output dir>
//
// Rules:
// - Only the works needed for the deuterocanon are extracted; Swete book
//   codes with a trailing "t" are Theodotion's version (Dat, Sut, Bet),
//   verified against the text (e.g. Dat 4:14 reads Theodotion).
// - Daniel, Susanna and Bel are taken from Theodotion, the text the churches
//   received; the Prayer of Azariah is Daniel 3:24-90 inside DanTh.
// - Tobit comes in both recensions: Tob (GI, Codex Vaticanus) and TobS
//   (GII, Codex Sinaiticus), the base of modern Catholic editions.
// - The Letter of Jeremiah (Epj) becomes Baruch chapter 6, following the
//   Vulgate arrangement declared in sources/canon.json.
// - Sirach's prologue (Sip) is kept as chapter "praef" of Sir.
// - Swete's critical sigla (⸂ ⸆) and bracketed verse-number tokens ("[12]")
//   are removed; square brackets marking editorially doubtful words are kept.

const fs = require('fs');
const path = require('path');

// Swete code -> output book (chapter: fixed chapter for remapped works)
const WORKS = {
  Est: { book: 'EsthGr' },
  Jdt: { book: 'Jdt' },
  Tob: { book: 'Tob' },
  Tbs: { book: 'TobS' },
  '1Ma': { book: '1Macc' },
  '2Ma': { book: '2Macc' },
  Wis: { book: 'Wis' },
  Sip: { book: 'Sir', chapter: 'praef' },
  Sir: { book: 'Sir' },
  Bar: { book: 'Bar' },
  Epj: { book: 'Bar', chapter: '6' },
  Sut: { book: 'Sus' },
  Dat: { book: 'DanTh' },
  Bet: { book: 'Bel' },
};

// Output order: Sirach prologue before Sirach 1, Epistle after Baruch 5.
const OUTPUT_ORDER = ['EsthGr', 'Jdt', 'Tob', 'TobS', '1Macc', '2Macc', 'Wis', 'Sir', 'Bar', 'Sus', 'DanTh', 'Bel'];

function cleanVerse(tokens) {
  const out = [];
  for (let t of tokens) {
    t = t.replace(/[⸂⸆]/g, '').replace(/\[\d+\]/g, '');
    if (t !== '') out.push(t);
  }
  return out.join(' ').replace(/\s+/g, ' ').trim();
}

const [wordsCsv, versificationCsv, outputDir] = process.argv.slice(2);
if (!wordsCsv || !versificationCsv || !outputDir) {
  console.error('Usage: node normalize-lxx.js <words csv> <versification csv> <output dir>');
  process.exit(1);
}

const words = new Map();
for (const line of fs.readFileSync(wordsCsv, 'utf8').split('\n')) {
  const tab = line.indexOf('\t');
  if (tab > 0) words.set(Number(line.slice(0, tab)), line.slice(tab + 1));
}

const starts = [];
for (const line of fs.readFileSync(versificationCsv, 'utf8').split('\n')) {
  const tab = line.indexOf('\t');
  if (tab > 0) starts.push({ wordId: Number(line.slice(0, tab)), ref: line.slice(tab + 1) });
}

let maxWordId = 0;
for (const id of words.keys()) if (id > maxWordId) maxWordId = id;

// books[book] = [{ osisId, text }] in source order
const books = new Map();
for (const book of OUTPUT_ORDER) books.set(book, []);

for (let i = 0; i < starts.length; i++) {
  const m = starts[i].ref.match(/^(\w+)\.(\d+):(\d+)$/);
  if (!m) {
    console.error(`Skipping unparseable reference: ${starts[i].ref}`);
    continue;
  }
  const [, code, chapter, verse] = m;
  const work = WORKS[code];
  if (!work) continue;
  const end = i + 1 < starts.length ? starts[i + 1].wordId : maxWordId + 1;
  const tokens = [];
  for (let w = starts[i].wordId; w < end; w++) {
    if (words.has(w)) tokens.push(words.get(w));
  }
  const text = cleanVerse(tokens);
  if (text === '') {
    console.log(`  warn: empty verse ${starts[i].ref}`);
    continue;
  }
  books.get(work.book).push({ osisId: `${work.book}.${work.chapter || chapter}.${verse}`, text });
}

fs.mkdirSync(outputDir, { recursive: true });
let total = 0;
for (const [book, verses] of books) {
  const lines = verses.map((v) => `${v.osisId}\t${v.text}`);
  fs.writeFileSync(path.join(outputDir, `${book}.txt`), lines.join('\n') + '\n', 'utf8');
  total += lines.length;
  console.log(`${book}: ${lines.length} verses`);
  // report numbering gaps (informational; Swete's versification is the reference)
  let prevCh = null;
  let prevV = 0;
  for (const { osisId } of verses) {
    const [, ch, v] = osisId.split('.');
    const n = Number(v);
    if (ch === prevCh && n !== prevV + 1) console.log(`  gap: ${book} ${ch}:${prevV} -> ${ch}:${n}`);
    prevCh = ch;
    prevV = n;
  }
}
console.log(`Total: ${total} verses`);
