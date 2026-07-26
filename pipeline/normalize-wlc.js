// Normalizes the Westminster Leningrad Codex (OSHB OSIS XML) into
// verse-per-line text files: one file per book, lines "<osisID>\t<hebrew text>".
//
// Source: https://github.com/openscriptures/morphhb (wlc/*.xml)
// Usage: node normalize-wlc.js <morphhb/wlc dir> <output dir>
//
// Rules:
// - OSHB marks morphological segments inside a word with "/"; these are removed.
// - Ketiv/qere: the qere (read form, vocalized) replaces the ketiv.
// - maqqef joins the surrounding words with no space; sof pasuq and other
//   trailing marks attach to the preceding word; paseq stands alone.

const fs = require('fs');
const path = require('path');

function extractVerseText(verseXml) {
  // Drop ketiv words; the qere inside the variant note is kept by tokenization.
  let xml = verseXml.replace(/<w [^>]*type="x-ketiv"[^>]*>[^<]*<\/w>/g, '');
  // Unwrap qere readings from their variant notes, then drop any other note content.
  xml = xml.replace(/<note type="variant"><catchWord>[^<]*<\/catchWord><rdg type="x-qere">(.*?)<\/rdg><\/note>/g, '$1');
  xml = xml.replace(/<note[^>]*>.*?<\/note>/g, '');
  // Unwrap letter-level Masoretic annotations (large/small/suspended letters) nested
  // inside <w> elements; otherwise the enclosing <w> fails to match below and the
  // whole word is silently dropped (e.g. the large nun in Num 27:5's mishpatan).
  xml = xml.replace(/<seg type="x-(?:large|small|suspended)">([^<]*)<\/seg>/g, '$1');

  const tokens = [];
  const re = /<w [^>]*>([^<]*)<\/w>|<seg type="([^"]+)">([^<]*)<\/seg>/g;
  let m;
  while ((m = re.exec(xml)) !== null) {
    if (m[1] !== undefined) {
      tokens.push({ type: 'word', text: m[1].replace(/\//g, '') });
    } else {
      tokens.push({ type: m[2], text: m[3] });
    }
  }

  let out = '';
  for (const t of tokens) {
    if (t.type === 'word') {
      out += (out === '' || out.endsWith('־') ? '' : ' ') + t.text;
    } else if (t.type === 'x-maqqef') {
      out += t.text; // joins next word with no space
    } else if (t.type === 'x-paseq') {
      out += ' ' + t.text;
    } else {
      out += t.text; // sof pasuq and any other trailing mark
    }
  }
  return out.replace(/\s+/g, ' ').trim();
}

function normalizeBook(inputFile, outputFile) {
  const xml = fs.readFileSync(inputFile, 'utf8');
  const lines = [];
  const verseRe = /<verse osisID="([^"]+)">(.*?)<\/verse>/gs;
  let m;
  while ((m = verseRe.exec(xml)) !== null) {
    lines.push(`${m[1]}\t${extractVerseText(m[2])}`);
  }
  fs.writeFileSync(outputFile, lines.join('\n') + '\n', 'utf8');
  return lines.length;
}

const [inputDir, outputDir] = process.argv.slice(2);
if (!inputDir || !outputDir) {
  console.error('Usage: node normalize-wlc.js <morphhb/wlc dir> <output dir>');
  process.exit(1);
}

fs.mkdirSync(outputDir, { recursive: true });
let total = 0;
for (const file of fs.readdirSync(inputDir).filter(f => f.endsWith('.xml') && f !== 'VerseMap.xml')) {
  const book = path.basename(file, '.xml');
  const count = normalizeBook(path.join(inputDir, file), path.join(outputDir, `${book}.txt`));
  total += count;
  console.log(`${book}: ${count} verses`);
}
console.log(`Total: ${total} verses`);
