// Builds a deterministic, per-verse audit bundle for one book: our finished
// translation aligned by osisID against the original-language source and the
// public-domain audit references (project-level BSB, Riveduta 1927; and any
// language-level references, e.g. pt TB 1917).
//
// The alignment is done here in code, NEVER by a model: the audit agent
// receives already-paired verses so it only judges meaning, not alignment.
// References are audit-only signals; they are never a translation source.
//
// Versification safety: our osisIDs follow the original (Hebrew WLC / Greek)
// numbering, but the references follow English/KJV numbering, so whole chapters
// can be shifted (e.g. Jonah 2: our 2.1 = their 1.17). A naive osisID join
// therefore silently misaligns and produces false flags. To stay deterministic
// AND correct, this script does not hand a single reference verse per id;
// instead it hands a small WINDOW of candidate verses (the exact id plus its
// neighbours in the reference's own sequential order) and the audit agent
// reports which candidate id it actually compared against. Code builds the
// candidate set; the model never fetches or invents alignment.
//
// Usage:
//   node audit-align.js <OsisBook> [--register formal] [--lang pt]
//                        [--window 2] [--json out.json]
//
// Output: { book, register, lang, refKeys, verses: [ {
//   id, source, ours, ours_has_note,
//   refs: { <key>: { exact: <text|null>,
//                    candidates: [ { id, text }, ... ] } } } ] }
// `exact` is the same-osisID verse when it exists (often the WRONG one under a
// shift); `candidates` is the window the agent chooses from.

const fs = require('fs');
const path = require('path');
const { parseTranslationMd } = require('./lib/translation-md');

const REPO = path.resolve(__dirname, '..');

// Project-level references apply to every target language.
const PROJECT_REFS = [
  { key: 'bsb', dir: path.join(REPO, 'references', 'bsb') },
  { key: 'riv1927', dir: path.join(REPO, 'references', 'riv1927') },
];

// Language-level references live under languages/<lang>/references/.
const LANG_REFS = {
  pt: [{ key: 'tb1917', dir: path.join(REPO, 'languages', 'pt', 'references', 'tb1917') }],
};

function readVpl(file) {
  // Returns { list, index } for a `<osisID>\t<text>` book file: `list` is the
  // verses in file (sequential) order, `index` maps osisID -> position in list.
  // Empty when the file is absent (a reference may not cover every book).
  const list = [];
  const index = new Map();
  if (!fs.existsSync(file)) return { list, index };
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    if (!line.trim()) continue;
    const tab = line.indexOf('\t');
    if (tab === -1) continue;
    const id = line.slice(0, tab);
    index.set(id, list.length);
    list.push({ id, text: line.slice(tab + 1).trim() });
  }
  return { list, index };
}

function parseOsis(id) {
  const m = id.match(/^(.+)\.(\d+)\.(\d+)$/);
  return m ? { ch: +m[2], v: +m[3] } : null;
}

// Position in `list` whose osisID best anchors our id: the exact id if present,
// otherwise the last verse that sorts at or before our id (chapter, then verse).
function anchorPos({ list, index }, id) {
  if (index.has(id)) return index.get(id);
  const target = parseOsis(id);
  if (!target) return -1;
  let best = -1;
  for (let i = 0; i < list.length; i++) {
    const p = parseOsis(list[i].id);
    if (!p) continue;
    if (p.ch < target.ch || (p.ch === target.ch && p.v <= target.v)) best = i;
    else break;
  }
  return best;
}

// Candidates come from TWO anchors, unioned:
//  - the osisID anchor (right when the reference shares our numbering);
//  - the ORDINAL anchor: our verse's position in the source book, applied to
//    the reference's own sequential order. When the reference only repartitions
//    the same material into different chapters (Hebrew vs English: Joel 3-4 =
//    English 2.28-3.21; Mal 3.19-24 = English 4.1-6; Jonah 2.1 = English 1.17),
//    verse totals match and the ordinal anchor lands exactly on the right verse,
//    however far the chapter boundaries moved.
// Where the totals differ (e.g. critical-text omissions in the NT) the ordinal
// anchor drifts by a verse or two and the window absorbs it, while the osisID
// anchor stays available. Neither anchor is trusted blindly: the agent still
// reports which candidate it compared against.
function candidateWindow(ref, id, window, srcPos) {
  const { list, index } = ref;
  if (!list.length) return { exact: null, candidates: [] };
  const anchors = [anchorPos(ref, id)];
  if (srcPos !== -1 && srcPos < list.length) anchors.push(srcPos);
  const wanted = new Set();
  for (const pos of anchors) {
    if (pos === -1) continue;
    for (let i = Math.max(0, pos - window); i <= Math.min(list.length - 1, pos + window); i++) {
      wanted.add(i);
    }
  }
  const candidates = [...wanted]
    .sort((a, b) => a - b)
    .map((i) => ({ id: list[i].id, text: list[i].text }));
  return { exact: index.has(id) ? list[index.get(id)].text : null, candidates };
}

function sourceCorpus(book) {
  const canon = JSON.parse(fs.readFileSync(path.join(REPO, 'sources', 'canon.json'), 'utf8'));
  const entry = canon.books.find((b) => b.osis === book);
  if (!entry) throw new Error(`unknown book: ${book}`);
  return entry.corpus; // 'wlc' | 'n4' | 'lxx'
}

// Footnote markup: pandoc `^[...]`. Return [cleanText, hadNote].
function stripNotes(text) {
  let had = false;
  const clean = text.replace(/\^\[[^\]]*\]/g, () => {
    had = true;
    return '';
  });
  return [clean.replace(/\s+/g, ' ').trim(), had];
}

// Read one register's translation into Map<osisID, {text, hadNote}>.
function readRegister(lang, register, book) {
  const mdPath = path.join(REPO, 'translations', lang, register, `${book}.md`);
  const parsed = parseTranslationMd(fs.readFileSync(mdPath, 'utf8'), book);
  const map = new Map();
  const order = [];
  for (const ch of parsed.chapters) {
    for (const v of ch.verses) {
      const [clean, hadNote] = stripNotes(v.text);
      map.set(v.id, { text: clean, hadNote });
      order.push(v.id);
    }
  }
  return { map, order };
}

function main() {
  const args = process.argv.slice(2);
  const book = args[0];
  if (!book) {
    console.error('Usage: node audit-align.js <OsisBook> [--register formal | --both] [--lang pt] [--window 2] [--json out.json]');
    process.exit(1);
  }
  let register = 'formal';
  let both = false;
  let lang = 'pt';
  let jsonOut = null;
  let window = 2;
  let chFrom = null;
  let chTo = null;
  for (let i = 1; i < args.length; i++) {
    if (args[i] === '--register') register = args[++i];
    else if (args[i] === '--both') both = true;
    else if (args[i] === '--lang') lang = args[++i];
    else if (args[i] === '--window') window = +args[++i];
    else if (args[i] === '--chapters') {
      const m = String(args[++i]).match(/(\d+)\s*-\s*(\d+)/) || String(args[i]).match(/^(\d+)$/);
      if (m) { chFrom = +m[1]; chTo = +(m[2] || m[1]); }
    } else if (args[i] === '--json') jsonOut = args[++i];
  }

  const corpus = sourceCorpus(book);
  const source = readVpl(path.join(REPO, 'sources', corpus, `${book}.txt`));
  const sourceText = (id) => (source.index.has(id) ? source.list[source.index.get(id)].text : null);

  const refDefs = [...PROJECT_REFS, ...(LANG_REFS[lang] || [])];
  const refs = refDefs.map((r) => ({ key: r.key, ref: readVpl(path.join(r.dir, `${book}.txt`)) }));

  // Verse order comes from the formal register; the simple register is aligned
  // by osisID (both are keyed the same way per docs/format.md).
  const formal = readRegister(lang, both ? 'formal' : register, book);
  const simple = both ? readRegister(lang, 'simple', book) : null;

  const inScope = (id) => {
    if (chFrom === null) return true;
    const p = parseOsis(id);
    return p && p.ch >= chFrom && p.ch <= chTo;
  };

  const verses = [];
  for (const id of formal.order) {
    if (!inScope(id)) continue;
    const refOut = {};
    const srcPos = source.index.has(id) ? source.index.get(id) : -1;
    for (const r of refs) refOut[r.key] = candidateWindow(r.ref, id, window, srcPos);
    const base = { id, source: sourceText(id), refs: refOut };
    if (both) {
      const f = formal.map.get(id);
      const s = simple.map.get(id) || { text: null, hadNote: false };
      verses.push({
        ...base,
        formal: f.text,
        simple: s.text,
        formal_has_note: f.hadNote,
        simple_has_note: s.hadNote,
      });
    } else {
      const f = formal.map.get(id);
      verses.push({ ...base, ours: f.text, ours_has_note: f.hadNote });
    }
  }

  const bundle = {
    book,
    register: both ? 'both' : register,
    lang,
    refKeys: refs.map((r) => r.key),
    verses,
  };
  const out = JSON.stringify(bundle, null, 2);
  if (jsonOut) {
    fs.writeFileSync(jsonOut, out);
    console.error(`Wrote ${verses.length} verses (${bundle.register}) to ${jsonOut}`);
  } else {
    process.stdout.write(out);
  }
}

main();
