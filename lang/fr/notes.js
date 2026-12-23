// Tables and short facts in the shape the shared app expects (see the comment above tables() in ../de/notes.js).
import { conjugation } from './grammar.js';
const VOWEL = /^[aeiouyàâéèêëîïôûœh]/i, GEN = { m: 'masculine', f: 'feminine', mf: 'masculine or feminine' };
export function tables(lemma, pos, lex, slot, e, refl) {
  if (pos === 'adj') { const f = e?.f || {}, w = lemma, F = f.fs || (/[eé]$/.test(w) ? w : ''), mp = f.mp || f.p || (/[sx]$/.test(w) ? w : w + 's'), fp = f.fp || f.p || (F ? F + 's' : ''); return { title: 'Forms', list: [{ k: 'd', name: 'Forms', head: ['', 'Singular', 'Plural'], grid: [['Masc.', w, mp], ['Fem.', F || w, fp || mp]] }] }; }
  const c = pos === 'verb' && conjugation(lemma, lex, refl); if (!c) return null; const rows = r => r.map(x => ({ pr: x.pr, f: x.f, on: !!x.slot && x.slot === slot }));
  return { title: 'Conjugation', word: refl ? (/^[aeiouyéèêâîh]/.test(lemma) ? 's’' : 'se ') + lemma : '', on: slot?.[0], list: [...c.simple, ...c.comp].map(x => ({ k: x.k, name: x.name, native: x.fr, use: x.use, rows: rows(x.rows) })).concat(c.imp.length ? [{ k: 'M', name: 'Imperative', native: 'impératif', use: 'An order, advice or invitation.', rows: rows(c.imp) }] : []),
    toggle: { label: 'Show the reflexive form (with se)', on: !!refl }, foot: `Helper verb: <b lang="fr">${c.aux}</b>${c.K ? ` · past participle: <b lang="fr">${c.K}</b>` : ''}${c.G ? ` · -ant form: <b lang="fr">${c.G}</b>` : ''}` };
}
export const front = (lemma, pos, e) => pos === 'noun' && e?.g ? (VOWEL.test(lemma) ? { m: 'un', f: 'une', mf: 'un/une' } : { m: 'le', f: 'la', mf: 'le/la' })[e.g] + ' ' + lemma : lemma;
export const stripArticle = f => f.replace(/^(le|la|les|un|une) |^l['’]/i, '');
export const facts = e => { const f = e.f || {}; return e.p !== 'noun' ? [] : [GEN[e.g], f.p && 'plural ' + f.p, f.fs && 'feminine ' + f.fs, f.ms && 'masculine ' + f.ms].filter(Boolean); };
export const surface = t => t.t.replace(/^-(t-)?/, ''); // "-t-il" is shown as "il"
export const show = null; export const hint = null;
