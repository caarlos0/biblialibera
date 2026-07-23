// ESM entry point for the root registry. Re-exports the CommonJS implementation
// so there is a single source of truth for the runtime logic.
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const api = require('./index.js');

export const languages = api.languages;
export const lang = api.lang;

export default api;
