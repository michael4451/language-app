// Everything the shared app code needs to know about this language.
import { LANGS } from '../../js/langs.js';
export const APP = {
  code: 'fr', bcp: 'fr-FR', ...LANGS.fr, stress: '', keys: 'éèêàçôù', sample: 'Le gouvernement a annoncé une réforme.',
  dictTip: 'Type a French word in any form (<i lang="fr">allait</i>, <i lang="fr">yeux</i>) or an English word.',
  sites: [['Le Monde', 'https://www.lemonde.fr'], ['Le Figaro', 'https://www.lefigaro.fr'], ['Libération', 'https://www.liberation.fr'], ['franceinfo', 'https://www.francetvinfo.fr'], ['20 Minutes', 'https://www.20minutes.fr'], ['RFI', 'https://www.rfi.fr/fr/']],
  // answers that count as right apart from the spelling
  loose: s => [s.normalize('NFD').replace(/\p{M}/gu, '').replace(/œ/g, 'oe')],
  guess: s => /^(se |s')/.test(s) ? [s.replace(/^(se |s')/, '')] : [], // se lever is filed under lever
  // the level figures are averages on a test of the 5,000 most common words, so only those words count towards them
  typical: true, topOnly: true, skipNext: ['de'],
  levelNote: 'The level figures are average scores of French learners on a test of the 5,000 most common words, from <a href="https://www.enl.auth.gr/gala/14th/Papers/English%20papers/Milton%26Alexiou.pdf" target="_blank" rel="noopener">Milton and Alexiou</a>. They’re a guide, not an official requirement, and they’re measured differently from the German and Russian ones, so don’t compare levels between languages. The scale stops at C1, as it does for German and Russian.',
  formsTip: '<i lang="fr">vais</i>, <i lang="fr">allons</i> and <i lang="fr">ira</i> are all <i lang="fr">aller</i>',
  find: w => [w, w.replace(/^(se |s['’])/, ''), w.replace(/s$/, ''), w.toLowerCase()],
  sources: 'Dictionary: <a href="https://en.wiktionary.org">Wiktionary</a> through <a href="https://kaikki.org/dictionary/French/">kaikki.org</a> (CC BY-SA 4.0). Word frequency: <a href="http://www.lexique.org">Lexique 3.83</a> (CC BY-SA 4.0). Sentence analyser trained on <a href="https://universaldependencies.org/treebanks/fr_gsd/">UD French-GSD</a> (CC BY-SA 4.0). News: The Conversation France (CC BY-ND 4.0) and Global Voices (CC BY 3.0); opening a Conversation article while online loads its view counter.'
};
