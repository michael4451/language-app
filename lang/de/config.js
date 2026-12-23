// Everything the shared app code needs to know about this language.
import { LANGS } from '../../js/langs.js';
const um = s => s.replace(/ae/g, 'ä').replace(/oe/g, 'ö').replace(/ue/g, 'ü'), ae = s => s.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss'), cap = s => s ? s[0].toUpperCase() + s.slice(1) : '';
export const APP = {
  code: 'de', bcp: 'de-DE', ...LANGS.de, neuter: true, stress: '', keys: 'äöüß', sample: 'Die Regierung hat eine Reform angekündigt.',
  dictTip: 'Type a German word in any form (<i lang="de">ging</i>, <i lang="de">Häuser</i>) or an English word. <i lang="de">ae</i>, <i lang="de">oe</i>, <i lang="de">ue</i> and <i lang="de">ss</i> work for ä, ö, ü and ß.',
  sites: [['Tagesschau', 'https://www.tagesschau.de'], ['Der Spiegel', 'https://www.spiegel.de'], ['Die Zeit', 'https://www.zeit.de'], ['Süddeutsche Zeitung', 'https://www.sueddeutsche.de'], ['Der Standard', 'https://www.derstandard.at'], ['Nachrichtenleicht (easy German)', 'https://www.nachrichtenleicht.de']],
  // answers that count as right apart from the spelling
  loose: s => [ae(s), s.normalize('NFD').replace(/\p{M}/gu, '').replace(/ß/g, 'ss')],
  caseNote: (typed, want) => { const a = typed.match(/\p{L}+/gu) || [], b = want.match(/\p{L}+/gu) || [], i = b.findIndex((w, k) => k && /^\p{Lu}/u.test(w) && a[k] && a[k] !== w && a[k].toLowerCase() === w.toLowerCase()); return i > 0 || b.length === 1 && a[0] !== b[0] && /^\p{Lu}/u.test(b[0]) ? `Nouns take a capital letter: <b lang="de">${b[Math.max(0, i)]}</b>.` : ''; },
  guess: s => { const a = um(s), b = s.replace(/ss/g, 'ß'), c = um(b); return [...new Set([a, b, c])].filter(x => x !== s).flatMap(x => [x, cap(x)]); },
  levelNote: 'The A1, A2 and B1 figures are the sizes of the <a href="https://www.goethe.de/pro/relaunch/prf/da/Goethe-Zertifikat_B1_Wortliste.pdf" target="_blank" rel="noopener">Goethe-Institut’s exam word lists</a>. There’s no official list above B1, so B2 and C1 are estimates that assume the number of words keeps doubling, as it roughly does from A1 to B1. C2 is left out because no usable figure exists.',
  formsTip: '<i lang="de">gehe</i>, <i lang="de">ging</i> and <i lang="de">gegangen</i> are all <i lang="de">gehen</i>',
  find: w => [w, w.replace(/^sich /, ''), w.toLowerCase(), cap(w)],
  sources: 'Dictionary: <a href="https://en.wiktionary.org">Wiktionary</a> through <a href="https://kaikki.org/dictionary/German/">kaikki.org</a> (CC BY-SA 4.0). Word frequency: <a href="https://github.com/hermitdave/FrequencyWords">FrequencyWords</a>, from OpenSubtitles (CC BY-SA 4.0). Sentence analyser trained on <a href="https://universaldependencies.org/treebanks/de_gsd/">UD German-GSD</a> (CC BY-SA 4.0). News: netzpolitik.org (CC BY-NC-SA 4.0) and Global Voices (CC BY 3.0).'
};
