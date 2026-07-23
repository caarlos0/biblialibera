// Turns a parsed verse's raw text (strict translation Markdown: inline
// pandoc footnotes `^[...]`, translator-added italics `*word*`, divine name
// in caps) into clean reading text plus a separate list of footnote strings.
//
// Exposes cleanVerse(rawText) -> { text, footnotes }
//   text:      reading text, footnote markers removed, italic asterisks
//              stripped, soft line wraps joined, whitespace normalized.
//              SENHOR / DEUS caps are preserved (they carry no markup).
//   footnotes: array of footnote texts in document order (also de-italicized),
//              empty when the verse has none.

// Pulls every `^[...]` footnote out of the text. The grammar forbids a nested
// `]` inside a note, so the first `]` after `^[` closes it.
function extractFootnotes(raw) {
  const footnotes = [];
  let out = '';
  for (let i = 0; i < raw.length; i++) {
    if (raw[i] === '^' && raw[i + 1] === '[') {
      const end = raw.indexOf(']', i + 2);
      if (end === -1) {
        // Malformed (unterminated) note: keep the character verbatim rather
        // than swallowing the rest of the verse.
        out += raw[i];
        continue;
      }
      footnotes.push(raw.slice(i + 2, end).trim());
      i = end; // skip past the closing `]`
      continue;
    }
    out += raw[i];
  }
  return { text: out, footnotes };
}

// Removes the single-asterisk italic markers used for translator-added words.
// Verse-number bold (`**7**`) never reaches this text, and no other asterisks
// are allowed by the grammar, so stripping every `*` is safe.
function stripItalics(text) {
  return text.replace(/\*/g, '');
}

function normalizeWhitespace(text) {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '')
    .join(' ')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/ +([,.;:!?)»”])/g, '$1')
    .trim();
}

function cleanVerse(rawText) {
  const { text, footnotes } = extractFootnotes(rawText);
  return {
    text: normalizeWhitespace(stripItalics(text)),
    footnotes: footnotes.map((f) => normalizeWhitespace(stripItalics(f))),
  };
}

module.exports = { cleanVerse };
