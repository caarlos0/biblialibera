// Renders review HTML previews for a translated book, resolving all paths
// from the OSIS code (translation files, display name, output name).
//
// Usage: node pipeline/preview.js <OsisBook> [formal|simple] [--no-open]
//
//   node pipeline/preview.js Titus            # both registers, opens browser
//   node pipeline/preview.js Titus simple     # one register
//   node pipeline/preview.js Ps --no-open     # render only, print paths
//
// Output goes to review/<Name>-<register>.html (git-ignored), where <Name>
// is the Portuguese display name without accents or spaces (e.g. Genesis,
// 1Samuel), matching the render-review.js convention.

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const LANG = 'pt';
const REGISTERS = ['formal', 'simple'];

const args = process.argv.slice(2);
const noOpen = args.includes('--no-open');
const positional = args.filter((a) => a !== '--no-open' && a !== '--');
const [book, registerArg] = positional;

if (!book || (registerArg && !REGISTERS.includes(registerArg))) {
  console.error('Usage: node pipeline/preview.js <OsisBook> [formal|simple] [--no-open]');
  process.exit(1);
}

const names = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'languages', LANG, 'book-names.json'), 'utf8')
);
if (!names[book]) {
  console.error(`Unknown OSIS book code: ${book} (see languages/${LANG}/book-names.json)`);
  process.exit(1);
}
// "Gênesis" -> "Genesis", "1 Samuel" -> "1Samuel"
const displayName = names[book].name;
const fileName = displayName.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ /g, '');

const registers = registerArg ? [registerArg] : REGISTERS;
const outputs = [];

for (const register of registers) {
  const input = path.join(ROOT, 'translations', LANG, register, `${book}.md`);
  if (!fs.existsSync(input)) {
    console.error(`Not translated yet: ${path.relative(ROOT, input)}`);
    process.exit(1);
  }
  const output = path.join(ROOT, 'review', `${fileName}-${register}.html`);
  fs.mkdirSync(path.dirname(output), { recursive: true });
  execFileSync(
    process.execPath,
    [path.join(__dirname, 'render-review.js'), input, output, '--register', register],
    { stdio: 'inherit' }
  );
  outputs.push(output);
}

for (const output of outputs) console.log(path.relative(ROOT, output));

if (!noOpen && process.platform === 'darwin') {
  execFileSync('open', outputs);
}
