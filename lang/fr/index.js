// Everything the app needs for this language. French has its own analyser (nlp.js, grammar.js), written before the shared one in js/.
export * from './nlp.js'; export { describe, resolveAll, gloss, POSNAME, POS } from './grammar.js';
export { tables, front, stripArticle, facts, show, hint, surface } from './notes.js'; export { APP } from './config.js'; export { LESSONS, STORIES } from './lessons.js';
