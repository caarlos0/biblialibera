// Builds the publishable data bundle for the npm package (@biblialibera/pt):
// parses every translation Markdown file into structured JSON with clean
// reading text + separated footnotes, and writes them under `data/` alongside
// a manifest. Run before publishing (wired to `npm run build` /
// `prepublishOnly`). Output is deterministic (no timestamps) and git-ignored.
//
// Layout produced:
//   data/manifest.json              language, registers, per-book summary
//   data/<register>/<Book>.json     one book, one register, cleaned verses
//
// Usage: node pipeline/build-package.js

const fs = require('fs');
const path = require('path');
const { parseTranslationMd } = require('./lib/translation-md');
const { cleanVerse } = require('./lib/clean-verse');

const ROOT = path.join(__dirname, '..');
const LANG = 'pt';
const REGISTERS = ['formal', 'simple'];
const SRC = path.join(ROOT, 'translations', LANG);
const OUT = path.join(ROOT, 'data');
const BOOK_NAMES = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'languages', LANG, 'book-names.json'), 'utf8'),
);
const CANONICAL_ORDER = Object.keys(BOOK_NAMES);

function build() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });

  const summaries = new Map(); // book -> summary object

  for (const register of REGISTERS) {
    const dir = path.join(SRC, register);
    if (!fs.existsSync(dir)) continue;
    fs.mkdirSync(path.join(OUT, register), { recursive: true });

    const files = fs
      .readdirSync(dir)
      .filter((f) => f.endsWith('.md'))
      .sort();

    for (const file of files) {
      const book = path.basename(file, '.md');
      const content = fs.readFileSync(path.join(dir, file), 'utf8');

      let parsed;
      try {
        parsed = parseTranslationMd(content, book);
      } catch (e) {
        throw new Error(`${register}/${file}: ${e.message}`);
      }

      const meta = BOOK_NAMES[book] || { name: parsed.title, abbrev: book };
      let verseCount = 0;
      const chapters = parsed.chapters.map((c) => ({
        chapter: c.chapter,
        verses: c.verses.map((v) => {
          verseCount++;
          const { text, footnotes } = cleanVerse(v.text);
          return { id: v.id, chapter: v.chapter, verse: v.verse, text, footnotes };
        }),
      }));

      const bookData = {
        book,
        name: meta.name,
        abbrev: meta.abbrev,
        register,
        status: parsed.status,
        title: parsed.title,
        chapters,
      };
      fs.writeFileSync(
        path.join(OUT, register, `${book}.json`),
        JSON.stringify(bookData) + '\n',
      );

      let summary = summaries.get(book);
      if (!summary) {
        summary = {
          book,
          name: meta.name,
          abbrev: meta.abbrev,
          chapters: chapters.length,
          verses: verseCount,
          status: {},
          registers: [],
        };
        summaries.set(book, summary);
      }
      summary.status[register] = parsed.status;
      if (!summary.registers.includes(register)) summary.registers.push(register);
    }
  }

  const books = [...summaries.values()].sort(
    (a, b) => CANONICAL_ORDER.indexOf(a.book) - CANONICAL_ORDER.indexOf(b.book),
  );
  for (const b of books) {
    for (const r of REGISTERS) if (!(r in b.status)) b.status[r] = null;
  }

  const manifest = { language: LANG, registers: REGISTERS, books };
  fs.writeFileSync(
    path.join(OUT, 'manifest.json'),
    JSON.stringify(manifest, null, 2) + '\n',
  );

  const totalVerses = books.reduce((n, b) => n + b.verses, 0);
  console.log(
    `Built ${books.length} books, ${totalVerses} verses (${REGISTERS.join(
      ' + ',
    )}) -> ${path.relative(ROOT, OUT)}/`,
  );
}

build();
