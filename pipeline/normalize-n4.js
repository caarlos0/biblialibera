// Normalizes the Nestle 1904 Greek New Testament (word-per-row CSV) into
// verse-per-line text files: one file per book, lines "<osisID>\t<greek text>".
//
// Source: https://github.com/biblicalhumanities/Nestle1904 (morph/Nestle1904.csv)
// Usage: node normalize-n4.js <Nestle1904.csv> <output dir>

const fs = require('fs');
const path = require('path');

const [inputCsv, outputDir] = process.argv.slice(2);
if (!inputCsv || !outputDir) {
  console.error('Usage: node normalize-n4.js <Nestle1904.csv> <output dir>');
  process.exit(1);
}

const content = fs.readFileSync(inputCsv, 'utf8').replace(/^﻿/, '');
const rows = content.split('\n').slice(1); // skip header

// books[book] = ordered map of osisID -> array of words
const books = new Map();
const bookOrder = [];

for (const row of rows) {
  if (!row.trim()) continue;
  const cols = row.split('\t');
  const [bcv, text] = cols;
  const m = bcv.match(/^(\S+) (\d+):(\d+)$/);
  if (!m) {
    console.error(`Skipping unparseable reference: ${bcv}`);
    continue;
  }
  const [, book, chapter, verse] = m;
  const osisId = `${book}.${chapter}.${verse}`;
  if (!books.has(book)) {
    books.set(book, new Map());
    bookOrder.push(book);
  }
  const verses = books.get(book);
  if (!verses.has(osisId)) verses.set(osisId, []);
  verses.get(osisId).push(text);
}

fs.mkdirSync(outputDir, { recursive: true });
let total = 0;
for (const book of bookOrder) {
  const verses = books.get(book);
  const lines = [];
  for (const [osisId, words] of verses) {
    lines.push(`${osisId}\t${words.join(' ').replace(/\s+/g, ' ').trim()}`);
  }
  fs.writeFileSync(path.join(outputDir, `${book}.txt`), lines.join('\n') + '\n', 'utf8');
  total += lines.length;
  console.log(`${book}: ${lines.length} verses`);
}
console.log(`Total: ${total} verses`);
