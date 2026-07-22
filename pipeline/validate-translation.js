// Validates a translation Markdown file against its verse-per-line source
// file (sources/wlc/<Book>.txt or sources/n4/<Book>.txt).
//
// Usage: node validate-translation.js <translation.md> <source.txt>
//
// Checks:
//   - every osisID in the source file exists in the translation exactly
//     once, in the same order
//   - no extra verses in the translation that aren't in the source
//   - no empty verse text
//   - footnote brackets balanced (`^[` closed before end of verse)
//   - italics asterisks balanced per verse
//
// Reports all problems found (not just the first), then exits non-zero if
// any were found. Prints "OK: <n> verses" when the file is clean.

const fs = require('fs');
const path = require('path');
const { parseTranslationMd } = require('./lib/translation-md');

function footnotesBalanced(text) {
  let open = false;
  for (let i = 0; i < text.length; i++) {
    if (!open && text[i] === '^' && text[i + 1] === '[') {
      open = true;
      i++; // skip the '['
      continue;
    }
    if (open && text[i] === ']') {
      open = false;
    }
  }
  return !open;
}

function italicsBalanced(text) {
  const count = (text.match(/\*/g) || []).length;
  return count % 2 === 0;
}

function readSource(sourceFile) {
  const content = fs.readFileSync(sourceFile, 'utf8');
  const lines = content.replace(/\r\n/g, '\n').split('\n').filter(l => l.trim() !== '');
  const ids = [];
  lines.forEach((line, idx) => {
    const tabIdx = line.indexOf('\t');
    if (tabIdx === -1) {
      throw new Error(`${sourceFile}: line ${idx + 1}: expected "<osisID>\\t<text>", got: ${JSON.stringify(line)}`);
    }
    ids.push(line.slice(0, tabIdx));
  });
  return ids;
}

function main() {
  const [translationFile, sourceFile] = process.argv.slice(2);
  if (!translationFile || !sourceFile) {
    console.error('Usage: node validate-translation.js <translation.md> <source.txt>');
    process.exit(1);
  }

  const problems = [];

  let translationContent;
  try {
    translationContent = fs.readFileSync(translationFile, 'utf8');
  } catch (e) {
    console.error(`Cannot read file ${translationFile}: ${e.message}`);
    process.exit(1);
  }

  const book = path.basename(translationFile, path.extname(translationFile));

  let parsed;
  try {
    parsed = parseTranslationMd(translationContent, book);
  } catch (e) {
    console.error(`${translationFile}: ${e.message}`);
    process.exit(1);
  }

  let sourceIds;
  try {
    sourceIds = readSource(sourceFile);
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }

  const translationVerses = [];
  for (const ch of parsed.chapters) {
    for (const v of ch.verses) {
      translationVerses.push(v);
    }
  }
  const translationIds = translationVerses.map(v => v.id);

  const sourceSet = new Set(sourceIds);
  const translationSet = new Set(translationIds);

  // Missing: source verses absent from the translation.
  const missing = sourceIds.filter(id => !translationSet.has(id));
  for (const id of missing) {
    problems.push(`missing verse: ${id} is in the source but not in the translation`);
  }

  // Extra: translation verses not present in the source.
  const extra = translationIds.filter(id => !sourceSet.has(id));
  for (const id of extra) {
    problems.push(`extra verse: ${id} is in the translation but not in the source`);
  }

  // Order: the verses common to both files must appear in the same order.
  const commonSourceOrder = sourceIds.filter(id => translationSet.has(id));
  const commonTranslationOrder = translationIds.filter(id => sourceSet.has(id));
  for (let i = 0; i < Math.min(commonSourceOrder.length, commonTranslationOrder.length); i++) {
    if (commonSourceOrder[i] !== commonTranslationOrder[i]) {
      problems.push(
        `order mismatch at position ${i + 1}: source has ${commonSourceOrder[i]} but translation has ${commonTranslationOrder[i]}`
      );
      break;
    }
  }

  // Per-verse content checks.
  for (const v of translationVerses) {
    if (v.text.trim() === '') {
      problems.push(`empty verse text: ${v.id}`);
      continue;
    }
    if (!footnotesBalanced(v.text)) {
      problems.push(`unbalanced footnote brackets in ${v.id}: ${JSON.stringify(v.text)}`);
    }
    if (!italicsBalanced(v.text)) {
      problems.push(`unbalanced italics asterisks in ${v.id}: ${JSON.stringify(v.text)}`);
    }
  }

  if (problems.length > 0) {
    for (const p of problems) {
      console.error(p);
    }
    console.error(`FAILED: ${problems.length} problem(s) found`);
    process.exit(1);
  }

  console.log(`OK: ${translationVerses.length} verses`);
}

main();
