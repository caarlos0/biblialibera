// ESM entry point. Re-exports the CommonJS implementation so there is a single
// source of truth for the runtime logic.
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const api = require('./index.js');

export const language = api.language;
export const registers = api.registers;
export const books = api.books;
export const getBook = api.getBook;
export const getChapter = api.getChapter;
export const getVerse = api.getVerse;

export default api;
