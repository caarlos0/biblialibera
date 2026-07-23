// Root registry over the bundled languages. Import a language for the actual
// text: `import pt from 'biblialibera/pt'` (or `require('biblialibera/pt')`).

export type {
  Register,
  Status,
  Verse,
  Chapter,
  Book,
  BookSummary,
  Options,
  Bible,
} from './api';

import type { Bible } from './api';

/** Codes of every bundled language, sorted (e.g. ["pt"]). */
export function languages(): string[];

/** The full read API for a bundled language; throws if it is not bundled. */
export function lang(code: string): Bible;

declare const _default: {
  languages: typeof languages;
  lang: typeof lang;
};
export default _default;
