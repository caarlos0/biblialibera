// Parses a translation Markdown file (translations/<lang>/<register>/<OsisBook>.md)
// into a JSON structure, validating the strict Markdown grammar as it goes.
//
// Usage: node parse-translation.js <translation.md> [--json <out.json>]
//
// Output shape:
//   { book, title, status, reviewedBy?, lastReview?,
//     chapters: [ { chapter, verses: [ { id, text } ] } ] }
// where `book` is the file's basename (without extension), `id` is the
// osisID built as `<book>.<chapter>.<verse>`, and the status fields come
// from the file's metadata block.
//
// Exits 1 with a message on stderr if the file violates the grammar
// (unknown line shape, verse outside a chapter, duplicate verse number, etc).

const fs = require('fs');
const path = require('path');
const { parseTranslationMd } = require('./lib/translation-md');

function main() {
  const args = process.argv.slice(2);
  if (args.length === 0) {
    console.error('Usage: node parse-translation.js <translation.md> [--json <out.json>]');
    process.exit(1);
  }

  const inputFile = args[0];
  let jsonOut = null;
  for (let i = 1; i < args.length; i++) {
    if (args[i] === '--json') {
      jsonOut = args[i + 1];
      i++;
    } else {
      console.error(`Unknown argument: ${args[i]}`);
      process.exit(1);
    }
  }

  let content;
  try {
    content = fs.readFileSync(inputFile, 'utf8');
  } catch (e) {
    console.error(`Cannot read file ${inputFile}: ${e.message}`);
    process.exit(1);
  }

  const book = path.basename(inputFile, path.extname(inputFile));

  let result;
  try {
    result = parseTranslationMd(content, book);
  } catch (e) {
    console.error(`${inputFile}: ${e.message}`);
    process.exit(1);
  }

  const json = JSON.stringify(result, null, 2);
  if (jsonOut) {
    fs.writeFileSync(jsonOut, json + '\n', 'utf8');
  } else {
    console.log(json);
  }
}

main();
