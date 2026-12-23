// Everything the app needs for this language.
import * as L from './lang.js'; import * as N from './notes.js'; import * as nlp from '../../js/nlp.js'; import * as grammar from '../../js/grammar.js';
nlp.use(L); grammar.use(L, N);
export * from '../../js/nlp.js'; export { describe, resolveAll, gloss, POSNAME, POS } from '../../js/grammar.js';
export { tables, front, stripArticle, facts, show, hint } from './notes.js'; export { APP } from './config.js'; export { LESSONS, STORIES } from './lessons.js';
