// API surface for `require('biblialibera/original')`: the original-language
// source texts (Hebrew WLC, Greek Nestle 1904, Greek LXX/Swete) the
// translations are made from. Read-only, no registers or languages: one
// fixed bundle covering every corpus declared in sources/canon.json.

export type Corpus = 'wlc' | 'n4' | 'lxx';

export interface CorpusInfo {
  code: Corpus;
  /** Edition name, e.g. "Westminster Leningrad Codex". */
  name: string;
  /** Source language, e.g. "Hebrew (+ Aramaic)". */
  language: string;
  /** Full edition citation. */
  edition: string;
  license: string;
}

export interface OriginalVerse {
  /** osisID, e.g. "Gen.1.1" */
  id: string;
  /** Chapter as it appears in the source. Almost always numeric as a string;
   * Sirach's prologue is the one exception, chapter "praef". */
  chapter: string;
  verse: number;
  /** Verse text, normalized per sources/README.md; no textual apparatus. */
  text: string;
}

export interface OriginalChapter {
  chapter: string;
  verses: OriginalVerse[];
}

export interface OriginalBook {
  /** OSIS code, e.g. "Gen"; or an addition's own code, e.g. "PrAzar". */
  osis: string;
  corpus: Corpus;
  /** Set only for texts that are additions folded into another book in some
   * editions (Daniel's Prayer of Azariah, Susanna, Bel and the Dragon); see
   * sources/canon.json's `additions`. */
  integratesInto?: string;
  /** Set only when this text's identity differs from its addition's osis
   * code because no reliable verse range could be sliced out (see
   * pipeline/build-original.js); explains what the full text contains. */
  note?: string;
  chapters: OriginalChapter[];
}

export interface OriginalBookSummary {
  osis: string;
  corpus: Corpus;
  integratesInto?: string;
  note?: string;
  chapters: number;
  verses: number;
}

/** The full read API for the original-language texts bundle. */
export interface OriginalTexts {
  /** Corpora bundled (wlc, n4, lxx), with edition and licensing info. */
  corpora(): CorpusInfo[];
  /** Summary of every bundled text, in sources/canon.json order. */
  books(): OriginalBookSummary[];
  /** Full text for one osis code, or null if not bundled. */
  getBook(osis: string): OriginalBook | null;
  /** A single chapter, or null if absent. */
  getChapter(osis: string, chapter: number | string): OriginalChapter | null;
  /** A single verse by osisID ("Book.chapter.verse"), or null if absent. */
  getVerse(ref: string): OriginalVerse | null;
}

/** Corpora bundled (wlc, n4, lxx), with edition and licensing info. */
export function corpora(): CorpusInfo[];
/** Summary of every bundled text, in sources/canon.json order. */
export function books(): OriginalBookSummary[];
/** Full text for one osis code, or null if not bundled. */
export function getBook(osis: string): OriginalBook | null;
/** A single chapter, or null if absent. */
export function getChapter(osis: string, chapter: number | string): OriginalChapter | null;
/** A single verse by osisID ("Book.chapter.verse"), or null if absent. */
export function getVerse(ref: string): OriginalVerse | null;

declare const _default: OriginalTexts;
export default _default;
