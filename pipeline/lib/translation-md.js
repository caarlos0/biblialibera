// Shared parser for the strict translation Markdown grammar used under
// translations/<lang>/<register>/<OsisBook>.md.
//
// Grammar (strict, see project README/spec):
//   Line 1:      `# <book display name>`        (single H1)
//   Chapters:    `## <chapter number>`           (H2, number only)
//   Verses:      one paragraph per verse, blank-line separated, starting with
//                `**<verse number>** ` followed by the text. A verse
//                paragraph may wrap across multiple lines until a blank line.
//   Inline footnotes: pandoc syntax `^[note text]` (no nested `]`).
//   Translator-added words: italics `*word*`.
//   Divine name in caps: SENHOR or DEUS (no special markup).
//   Nothing else is allowed (no other headings, no lists, no HTML).
//
// Exposes parseTranslationMd(content, book) -> { book, title, chapters }
// where chapters is [{ chapter, verses: [{ id, text }] }] and id is the
// osisID built as `<book>.<chapter>.<verse>`.
//
// Throws an Error with a message like "line 12: ..." describing the first
// grammar violation found.

const H1_RE = /^# (.+)$/;
const H2_RE = /^## (.+)$/;
const CHAPTER_NUM_RE = /^\d+$/;
const VERSE_START_RE = /^\*\*(\d+)\*\* (.*)$/;

function fail(lineNo, message) {
  const err = new Error(`line ${lineNo}: ${message}`);
  err.isGrammarError = true;
  throw err;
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
    fail(1, 'file is empty, expected `# <book display name>` on line 1');
  }

  const h1Match = lines[0].match(H1_RE);
  if (!h1Match) {
    fail(1, `expected a single H1 title line \`# <book display name>\`, got: ${JSON.stringify(lines[0])}`);
  }
  const title = h1Match[1].trim();
  if (title === '') {
    fail(1, 'H1 title text is empty');
  }

  const chapters = [];
  let currentChapter = null; // { chapter, verses: [], verseNumbers: Set }
  const chapterNumbers = new Set();

  let i = 1;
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

  return {
    book,
    title,
    chapters: chapters.map(({ chapter, verses }) => ({ chapter, verses })),
  };
}

module.exports = { parseTranslationMd };
