// biblialibera - root registry over the bundled languages.
//
// Each language has its own entrypoint with the full read API:
//   const pt = require('biblialibera/pt');
//   pt.getVerse('Jonah.1.1', { register: 'formal' });
//
// This root only lists what is bundled and hands back a language's API:
//   const bl = require('biblialibera');
//   bl.languages();        // -> ['pt', ...]
//   bl.lang('pt').books(); // same object as require('biblialibera/pt')

const fs = require('fs');
const path = require('path');
const createApi = require('./core.js');

const DATA_DIR = path.join(__dirname, 'data');

let languageCache = null;
// Codes of every bundled language, sorted (a language is a data/<code>/ dir
// with a manifest.json).
function languages() {
  if (!languageCache) {
    let entries = [];
    try {
      entries = fs.readdirSync(DATA_DIR, { withFileTypes: true });
    } catch {
      entries = [];
    }
    languageCache = entries
      .filter(
        (e) =>
          e.isDirectory() &&
          fs.existsSync(path.join(DATA_DIR, e.name, 'manifest.json')),
      )
      .map((e) => e.name)
      .sort();
  }
  return languageCache.slice();
}

const apiCache = new Map();
// The full read API for a bundled language, or throws if it is not bundled.
function lang(code) {
  if (apiCache.has(code)) return apiCache.get(code);
  if (!languages().includes(code)) {
    throw new Error(
      `language "${code}" is not bundled; available: ${languages().join(', ') || '(none)'}`,
    );
  }
  const api = createApi(path.join(DATA_DIR, code));
  apiCache.set(code, api);
  return api;
}

module.exports = { languages, lang };
