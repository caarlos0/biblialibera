// Shared parser for the strict translation Markdown grammar used under
// translations/<lang>/<register>/<OsisBook>.md.
//
// Grammar (strict, see project README/spec):
//   Metadata:    YAML block delimited by `---` lines, first thing in the
//                file. Allowed keys: `status` (draft | checked | reviewed,
//                required), `reviewed-by` and `last-review` (YYYY-MM-DD),
//                both required when status is reviewed.
//   Title:       `# <book display name>`        (single H1, after metadata)
//   Chapters:    `## <chapter number>`           (H2, number only)
//   Verses:      one paragraph per verse, blank-line separated, starting with
//                `**<verse number>** ` followed by the text. A verse
//                paragraph may wrap across multiple lines until a blank line.
//   Inline footnotes: pandoc syntax `^[note text]` (no nested `]`).
//   Translator-added words: italics `*word*`.
//   Divine name in caps: SENHOR or DEUS (no special markup).
//   Nothing else is allowed (no other headings, no lists, no HTML).
//
// Exposes parseTranslationMd(content, book) ->
//   { book, title, status, reviewedBy?, lastReview?, chapters }
// where chapters is [{ chapter, verses: [{ id, text }] }] and id is the
// osisID built as `<book>.<chapter>.<verse>`.
//
// Throws an Error with a message like "line 12: ..." describing the first
// grammar violation found.

const H1_RE = /^# (.+)$/;
const H2_RE = /^## (.+)$/;
const CHAPTER_NUM_RE = /^\d+$/;
const VERSE_START_RE = /^\*\*(\d+)\*\* (.*)$/;
const META_KEY_RE = /^([a-z-]+):\s*(.*)$/;
const META_KEYS = ['status', 'reviewed-by', 'last-review'];
const STATUSES = ['draft', 'checked', 'reviewed'];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function fail(lineNo, message) {
  const err = new Error(`line ${lineNo}: ${message}`);
  err.isGrammarError = true;
  throw err;
}

// Parses the YAML metadata block at the top of the file. Strict: only the
// keys in META_KEYS, `status` required with a value from STATUSES, dates in
// YYYY-MM-DD, and reviewed-by + last-review mandatory once status is
// `reviewed`. Returns { meta, next } where `next` is the index of the first
// line after the closing `---`.
function parseMetadata(lines) {
  if (lines.length === 0 || lines[0].trim() !== '---') {
    fail(1, 'expected a metadata block (`---` on line 1) with at least `status: draft | checked | reviewed`');
  }
  let close = -1;
  for (let j = 1; j < lines.length; j++) {
    if (lines[j].trim() === '---') {
      close = j;
      break;
    }
  }
  if (close === -1) {
    fail(1, 'metadata block is never closed (missing second `---` line)');
  }

  const meta = {};
  for (let j = 1; j < close; j++) {
    const lineNo = j + 1;
    const line = lines[j];
    if (line.trim() === '') continue;
    const m = line.match(META_KEY_RE);
    if (!m) {
      fail(lineNo, `expected \`key: value\` inside the metadata block, got: ${JSON.stringify(line)}`);
    }
    const [, key, rawValue] = m;
    const value = rawValue.trim();
    if (!META_KEYS.includes(key)) {
      fail(lineNo, `unknown metadata key ${JSON.stringify(key)}, allowed keys: ${META_KEYS.join(', ')}`);
    }
    if (key in meta) {
      fail(lineNo, `duplicate metadata key ${JSON.stringify(key)}`);
    }
    if (value === '') {
      fail(lineNo, `metadata key ${JSON.stringify(key)} has an empty value`);
    }
    meta[key] = value;
  }

  if (!meta.status) {
    fail(close + 1, 'metadata block must declare `status: draft | checked | reviewed`');
  }
  if (!STATUSES.includes(meta.status)) {
    fail(1, `invalid status ${JSON.stringify(meta.status)}, allowed: ${STATUSES.join(', ')}`);
  }
  if (meta['last-review'] && !DATE_RE.test(meta['last-review'])) {
    fail(1, `last-review must be a YYYY-MM-DD date, got: ${JSON.stringify(meta['last-review'])}`);
  }
  if (meta.status === 'reviewed') {
    if (!meta['reviewed-by']) {
      fail(1, 'status `reviewed` requires `reviewed-by: <name>`');
    }
    if (!meta['last-review']) {
      fail(1, 'status `reviewed` requires `last-review: <YYYY-MM-DD>`');
    }
  }

  return { meta, next: close + 1 };
}

function parseTranslationMd(content, book) {
  // Normalize line endings and split, but keep a trailing-newline-agnostic
  // view: drop a single trailing empty line produced by a final "\n".
  const rawLines = content.replace(/\r\n/g, '\n').split('\n');
  if (rawLines.length > 0 && rawLines[rawLines.length - 1] === '') {
    rawLines.pop();
  }
  const lines = rawLines;

  if (lines.length === 0) {
    fail(1, 'file is empty, expected a metadata block and a `# <book display name>` title');
  }

  const { meta, next } = parseMetadata(lines);

  // Title: first non-blank line after the metadata block must be the H1.
  let h1Index = next;
  while (h1Index < lines.length && lines[h1Index].trim() === '') {
    h1Index++;
  }
  if (h1Index >= lines.length) {
    fail(next + 1, 'expected a `# <book display name>` title after the metadata block');
  }
  const h1Match = lines[h1Index].match(H1_RE);
  if (!h1Match) {
    fail(h1Index + 1, `expected a single H1 title line \`# <book display name>\`, got: ${JSON.stringify(lines[h1Index])}`);
  }
  const title = h1Match[1].trim();
  if (title === '') {
    fail(h1Index + 1, 'H1 title text is empty');
  }

  const chapters = [];
  let currentChapter = null; // { chapter, verses: [], verseNumbers: Set }
  const chapterNumbers = new Set();

  let i = h1Index + 1;
  while (i < lines.length) {
    const lineNo = i + 1;
    const line = lines[i];

    if (line.trim() === '') {
      i++;
      continue;
    }

    // Reject any other heading level, e.g. stray "#" or "### ..."
    if (/^#{1,6}\s/.test(line) && !H2_RE.test(line)) {
      fail(lineNo, `unexpected heading, only \`## <chapter number>\` headings are allowed after line 1: ${JSON.stringify(line)}`);
    }

    const h2Match = line.match(H2_RE);
    if (h2Match) {
      const numText = h2Match[1].trim();
      if (!CHAPTER_NUM_RE.test(numText)) {
        fail(lineNo, `chapter heading must contain only a number, got: ${JSON.stringify(h2Match[1])}`);
      }
      const chapterNum = parseInt(numText, 10);
      if (chapterNumbers.has(chapterNum)) {
        fail(lineNo, `duplicate chapter number ${chapterNum}`);
      }
      chapterNumbers.add(chapterNum);
      currentChapter = { chapter: chapterNum, verses: [], verseNumbers: new Set() };
      chapters.push(currentChapter);
      i++;
      continue;
    }

    const verseMatch = line.match(VERSE_START_RE);
    if (verseMatch) {
      if (!currentChapter) {
        fail(lineNo, 'verse paragraph found outside of any chapter (no preceding `## <chapter number>`)');
      }
      const verseNum = parseInt(verseMatch[1], 10);
      if (currentChapter.verseNumbers.has(verseNum)) {
        fail(lineNo, `duplicate verse number ${verseNum} in chapter ${currentChapter.chapter}`);
      }
      currentChapter.verseNumbers.add(verseNum);

      const textLines = [verseMatch[2]];
      i++;
      // Wrap until a blank line or end of file.
      while (i < lines.length && lines[i].trim() !== '') {
        textLines.push(lines[i]);
        i++;
      }
      const text = textLines.join('\n').trim();
      currentChapter.verses.push({
        id: `${book}.${currentChapter.chapter}.${verseNum}`,
        chapter: currentChapter.chapter,
        verse: verseNum,
        text,
      });
      continue;
    }

    fail(lineNo, `unrecognized line, expected a chapter heading or a verse paragraph: ${JSON.stringify(line)}`);
  }

  const result = { book, title, status: meta.status };
  if (meta['reviewed-by']) result.reviewedBy = meta['reviewed-by'];
  if (meta['last-review']) result.lastReview = meta['last-review'];
  result.chapters = chapters.map(({ chapter, verses }) => ({ chapter, verses }));
  return result;
}

module.exports = { parseTranslationMd };
