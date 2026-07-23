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
}

/** Language code of this package's translation ("pt"). */
export function language(): string;

/** Registers available in this package. */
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

declare const _default: {
  language: typeof language;
  registers: typeof registers;
  books: typeof books;
  getBook: typeof getBook;
  getChapter: typeof getChapter;
  getVerse: typeof getVerse;
};
export default _default;
