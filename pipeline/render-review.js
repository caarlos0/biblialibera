// Renders a translation Markdown file into a self-contained review HTML page:
// clean typography, verse numbers in superscript, real footnotes with
// backlinks, italics for translator-added words. The page prints well, so a
// reviewer can read it in any browser or export it to PDF (Cmd+P).
//
// Usage: node render-review.js <translation.md> <output.html> [--register <label>]

const fs = require('fs');
const path = require('path');
const { parseTranslationMd } = require('./lib/translation-md');

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Converts verse text (already HTML-escaped) markers into HTML, collecting
// footnotes into the shared list.
function renderVerseText(text, verseId, footnotes) {
  let html = escapeHtml(text);
  // Footnotes first (their content may contain italics markers).
  html = html.replace(/\^\[([^\]]+)\]/g, (_, note) => {
    footnotes.push({ id: verseId, n: footnotes.length + 1, note });
    const n = footnotes.length;
    return `<sup class="fnref" id="fnref${n}"><a href="#fn${n}">${n}</a></sup>`;
  });
  // Translator-added words.
  html = html.replace(/\*([^*]+)\*/g, '<em class="added">$1</em>');
  return html;
}

const args = process.argv.slice(2);
const registerIdx = args.indexOf('--register');
const register = registerIdx !== -1 ? args.splice(registerIdx, 2)[1] : '';
const [inputFile, outputFile] = args;
if (!inputFile || !outputFile) {
  console.error('Usage: node render-review.js <translation.md> <output.html> [--register <label>]');
  process.exit(1);
}

const book = path.basename(inputFile, '.md');
const parsed = parseTranslationMd(fs.readFileSync(inputFile, 'utf8'), book);

const footnotes = [];
const chaptersHtml = parsed.chapters.map(ch => {
  const verses = ch.verses.map(v => {
    const num = v.id.split('.').pop();
    return `<p class="verse"><sup class="vnum">${num}</sup> ${renderVerseText(v.text, v.id, footnotes)}</p>`;
  }).join('\n');
  const heading = parsed.chapters.length > 1 ? `<h2>${ch.chapter}</h2>\n` : '';
  return `${heading}${verses}`;
}).join('\n');

const notesHtml = footnotes.length === 0 ? '' : `
<section class="footnotes">
<h2>Notas</h2>
<ol>
${footnotes.map(f => {
  const [, chap, verse] = f.id.split('.');
  let note = escapeHtml(f.note).replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return `<li id="fn${f.n}"><span class="fnverse">${chap}.${verse}</span> ${note} <a href="#fnref${f.n}" class="backref">↩</a></li>`;
}).join('\n')}
</ol>
</section>`;

const subtitle = register ? `<p class="subtitle">${escapeHtml(register)}</p>` : '';

// Review status banner: the reader must always see whether this text has
// been human-reviewed, and by whom / when.
let statusHtml;
if (parsed.status === 'reviewed') {
  const by = parsed.reviewedBy ? ` por ${escapeHtml(parsed.reviewedBy)}` : '';
  const on = parsed.lastReview ? ` em ${parsed.lastReview}` : '';
  statusHtml = `<p class="status reviewed">Revisado${by}${on}. Revisão humana concluída.</p>`;
} else if (parsed.status === 'checked') {
  statusHtml = '<p class="status pending">Verificado: passou no cross-check automático contra traduções de referência. Ainda sem revisão humana.</p>';
} else {
  statusHtml = '<p class="status pending">Rascunho: texto gerado pelo pipeline, sem verificação nem revisão humana.</p>';
}

const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(parsed.title)}${register ? ' (' + escapeHtml(register) + ')' : ''}</title>
<style>
  body { font-family: Georgia, 'Times New Roman', serif; line-height: 1.7;
         max-width: 42rem; margin: 0 auto; padding: 2rem 1.25rem; color: #1a1a1a; }
  h1 { font-size: 2rem; margin-bottom: 0.25rem; }
  .subtitle { color: #666; font-style: italic; margin-top: 0; }
  h2 { font-size: 1.4rem; margin-top: 2rem; border-bottom: 1px solid #ddd; }
  .status { font-size: 0.85rem; padding: 0.6rem 0.8rem; border-radius: 4px;
            border-left: 4px solid; margin: 1.25rem 0 2rem; }
  .status.pending { background: #fdf6e3; border-color: #b58900; color: #6b5900; }
  .status.reviewed { background: #f0f7f0; border-color: #4a7c4a; color: #33532f; }
  .verse { margin: 0 0 0.75rem; }
  .vnum { color: #8a6d3b; font-weight: bold; margin-right: 0.15rem; }
  .fnref a { text-decoration: none; color: #8a6d3b; }
  em.added { font-style: italic; }
  .footnotes { margin-top: 3rem; font-size: 0.9rem; color: #333; }
  .footnotes h2 { font-size: 1.1rem; }
  .fnverse { font-weight: bold; color: #8a6d3b; }
  .backref { text-decoration: none; }
  @media print { body { max-width: none; } .backref { display: none; } }
  @media (prefers-color-scheme: dark) {
    body { background: #171717; color: #e6e2da; }
    h2 { border-color: #3a3a3a; }
    .status.pending { background: #2a2416; border-color: #b58900; color: #d9b969; }
    .status.reviewed { background: #1a241a; border-color: #4a7c4a; color: #9dc49a; }
    .vnum, .fnverse, .fnref a { color: #c9a55c; }
    .footnotes { color: #bbb; }
  }
</style>
</head>
<body>
<h1>${escapeHtml(parsed.title)}</h1>
${subtitle}
${statusHtml}
${chaptersHtml}
${notesHtml}
</body>
</html>
`;

fs.writeFileSync(outputFile, html, 'utf8');
console.log(`${outputFile}: ${parsed.chapters.reduce((n, c) => n + c.verses.length, 0)} verses, ${footnotes.length} notes`);
