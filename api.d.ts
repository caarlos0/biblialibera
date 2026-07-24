// Per-language API surface, shared by every `biblialibera/<lang>` entrypoint.

import type { OriginalVerse } from './api-original';

export type Register = 'formal' | 'simple';
export type Status = 'draft' | 'checked' | 'reviewed';

export interface Verse {
  /** osisID, e.g. "Jonah.1.1" */
  id: string;
  chapter: number;
  verse: number;
  /** Clean reading text; footnote markers and italic markup removed. */
  text: string;
  /** Footnote texts in document order; empty when the verse has none. */
  footnotes: string[];
  /** The matching original-language verse (by osisID), or null if
   * unavailable. Only present when the call passed `withOriginal: true`. */
  original?: OriginalVerse | null;
}

export interface Chapter {
  chapter: number;
  verses: Verse[];
}

export interface Book {
  /** OSIS book code, e.g. "Jonah". */
  book: string;
  /** Localized book name, e.g. "Jonas". */
  name: string;
  /** Localized abbreviation, e.g. "Jn". */
  abbrev: string;
  register: Register;
  status: Status;
  /** Book display title as written in the source file. */
  title: string;
  chapters: Chapter[];
}

export interface BookSummary {
  book: string;
  name: string;
  abbrev: string;
  chapters: number;
  verses: number;
  /** Review status per register; null when that register is not bundled. */
  status: Record<Register, Status | null>;
  registers: Register[];
}

export interface Options {
  /** Defaults to "formal". */
  register?: Register;
  /** When true, every returned verse also carries `original`: the matching
   * verse from `biblialibera/original`, looked up lazily by osisID (no cost
   * when omitted, and only the books actually touched are read). Defaults
   * to false. */
  withOriginal?: boolean;
}

/** The full read API bound to one bundled language. */
export interface Bible {
  /** Language code of this bundle ("pt"). */
  language(): string;
  /** Registers available in this bundle. */
  registers(): Register[];
  /** Summary of every bundled book, in canonical order. */
  books(): BookSummary[];
  /** Full book for a register, or null if that book/register is not bundled. */
  getBook(book: string, opts?: Options): Book | null;
  /** A single chapter, or null if absent. */
  getChapter(book: string, chapter: number | string, opts?: Options): Chapter | null;
  /** A single verse by osisID ("Book.chapter.verse"), or null if absent. */
  getVerse(ref: string, opts?: Options): Verse | null;
}

/** Language code of this bundle ("pt"). */
export function language(): string;
/** Registers available in this bundle. */
export function registers(): Register[];
/** Summary of every bundled book, in canonical order. */
export function books(): BookSummary[];
/** Full book for a register, or null if that book/register is not bundled. */
export function getBook(book: string, opts?: Options): Book | null;
/** A single chapter, or null if absent. */
export function getChapter(
  book: string,
  chapter: number | string,
  opts?: Options,
): Chapter | null;
/** A single verse by osisID ("Book.chapter.verse"), or null if absent. */
export function getVerse(ref: string, opts?: Options): Verse | null;

declare const _default: Bible;
export default _default;
