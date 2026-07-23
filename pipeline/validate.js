// Validates translated books against their sources, resolving all paths from
// the OSIS code. Without arguments, validates every translated file.
//
// Usage: node pipeline/validate.js [OsisBook ...]
//
//   node pipeline/validate.js            # everything in translations/
//   node pipeline/validate.js Titus Ps   # specific books, both registers
//
// Exits non-zero if any file fails.

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const LANG = 'pt';
const SOURCE_DIRS = ['wlc', 'n4', 'lxx'];

function sourceFor(book) {
  for (const dir of SOURCE_DIRS) {
    const p = path.join(ROOT, 'sources', dir, `${book}.txt`);
    if (fs.existsSync(p)) return p;
  }
  return null;
}

const registersDir = path.join(ROOT, 'translations', LANG);
const registers = fs.readdirSync(registersDir);

let books = process.argv.slice(2);
if (books.length === 0) {
  const seen = new Set();
  for (const register of registers) {
    for (const f of fs.readdirSync(path.join(registersDir, register))) {
      if (f.endsWith('.md')) seen.add(path.basename(f, '.md'));
    }
  }
  books = [...seen].sort();
}

let failed = 0;
for (const book of books) {
  const source = sourceFor(book);
  if (!source) {
    console.error(`${book}: no source file found under sources/{${SOURCE_DIRS.join(',')}}/`);
    failed++;
    continue;
  }
  for (const register of registers) {
    const translation = path.join(registersDir, register, `${book}.md`);
    if (!fs.existsSync(translation)) continue;
    process.stdout.write(`${book} ${register}: `);
    try {
      execFileSync(
        process.execPath,
        [path.join(__dirname, 'validate-translation.js'), translation, source],
        { stdio: 'inherit' }
      );
    } catch {
      failed++;
    }
  }
}

process.exit(failed === 0 ? 0 : 1);
