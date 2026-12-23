// German: word-form rules used by the analyser, the dictionary builder and the training script.
export const code = 'de', CASES = 'ngda', ORDINAL_DOT = true;
export const SLOTS = { noun: ['ns', 'gs', 'ds', 'as', 'np', 'gp', 'dp', 'ap'], verb: [...'PTJV'].flatMap(s => [1, 2, 3, 4, 5, 6].map(i => s + i)).concat(['M2', 'M5', 'G', 'K', 'Z']), adj: ['b', 'c', 's'], det: [] };
export const TAGS = ['NOUN', 'PROPN', 'ADJ', 'DET', 'ADP', 'ADPDET', 'PRON', 'ADV', 'PART', 'CCONJ', 'SCONJ', 'NUM', 'INTJ', 'PUNCT', 'SYM', 'X',
  'VERB_Ind', 'VERB_Sub', 'VERB_Imp', 'VERB_Inf', 'VERB_Part', 'AUX_Ind', 'AUX_Sub', 'AUX_Imp', 'AUX_Inf', 'AUX_Part'];
export const RELS = ['root', 'det', 'case', 'punct', 'nmod', 'amod', 'nsubj', 'nsubj:pass', 'obl', 'obl:arg', 'obl:agent', 'conj', 'advmod', 'obj', 'iobj', 'cc', 'flat', 'mark', 'appos', 'cop', 'acl', 'acl:relcl', 'xcomp', 'aux', 'aux:pass', 'compound:prt', 'compound', 'nummod', 'advcl', 'fixed', 'ccomp', 'expl:pv', 'expl', 'parataxis', 'csubj', 'discourse', 'vocative', 'dep'];
// ---- treebank labels -> ours (training only)
export const relOf = r => RELS.includes(r) ? r : { 'det:poss': 'det', 'nmod:poss': 'nmod', 'obl:tmod': 'obl', 'csubj:pass': 'csubj', 'advmod:neg': 'advmod' }[r] || (RELS.includes(r.split(':')[0]) ? r.split(':')[0] : 'dep');
export function tagOf(u, f) { if (u !== 'VERB' && u !== 'AUX') return TAGS.includes(u) ? u : 'X'; const v = (f.match(/VerbForm=(\w+)/) || [])[1], m = (f.match(/Mood=(\w+)/) || [])[1]; return u + '_' + (v === 'Inf' ? 'Inf' : v === 'Part' ? 'Part' : m === 'Sub' ? 'Sub' : m === 'Imp' ? 'Imp' : 'Ind'); }
export const CASE_LETTER = { Nom: 'n', Gen: 'g', Dat: 'd', Acc: 'a' };

export const key = w => w;
export const ABBR = /^(\p{L}|Dr|Prof|Nr|ca|bzw|usw|usf|etc|vgl|Abs|Art|St|Str|Mio|Mrd|bspw|evtl|ggf|inkl|sog|geb|gest|Jan|Feb|Aug|Sept|Okt|Nov|Dez|Hrsg|Bd|Aufl|Tel)$/u;
export const baseFeats = e => e.p === 'verb' ? ['N'] : e.p === 'adj' ? ['0'] : [];
export const verbClass = f => f[0] + (f[1] === '-' ? f.slice(1) : /[25]/.test(f[1]) ? f[1] : '');
export const adjClass = r => [...new Set(r.feats.map(f => f.split('-')[1] || (f === '0' ? '0' : f)))].sort().join('');
// "'s" for es after a verb: gibt's
export const splitAt = (n, lex) => /^\p{L}+'s$/u.test(n) && lex.lookup(n.slice(0, -2)).some(r => r.pos === 'verb' || r.pos === 'conj' || r.pos === 'adv') ? n.length - 2 : 0;

// adjective endings (and participles used as adjectives): großen -> groß + en
export function strip(w, lex) {
  if (!/^\p{Ll}/u.test(w)) return []; const m = w.match(/^(.{2,}?)(e|em|en|er|es)$/); if (!m) return []; const out = [], [, x, end] = m;
  for (const [X, tail] of [[x, ''], [x + 'e', 'e']]) {
    if (lex.entries(X).some(e => e.p === 'adj')) out.push({ lemma: X, pos: 'adj', feats: ['p-' + end] });
    if (tail) continue;
    for (const f of lex.forms(X)) { if (f.pos === 'adj') { const k = f.feats.map(y => ({ b: 'p-', c: 'c-', s: 's-' }[y])).filter(Boolean).map(y => y + end); if (k.length) out.push({ lemma: f.lemma, pos: 'adj', feats: k }); }
      if (f.pos === 'verb') { const k = f.feats.filter(y => y === 'K' || y === 'G').map(y => y + '-' + end); if (k.length) out.push({ lemma: f.lemma, pos: 'verb', feats: k }); } }
  }
  if (lex.entries(x + 'er').some(e => e.p === 'adj')) out.push({ lemma: x + 'er', pos: 'adj', feats: ['p-' + end] });
  return out;
}
const cap = s => s ? s[0].toUpperCase() + s.slice(1) : '';
// words missing from the dictionary: German builds compounds freely, so split them and use the last part
export function unknown(w, lex, depth = 0) {
  const hy = w.lastIndexOf('-'), noun = /^\p{Lu}/u.test(w); if (w.length < 5) return [];
  const known = s => { // first part: a noun (with or without a linking letter), adjective, verb stem or prefix
    const c = cap(s.toLowerCase()), l = s.toLowerCase(); const ok = (x, ps) => lex.entries(x).some(e => ps.includes(e.p) && (x.length > 3 || (e.b || 6) <= 4)) && x;
    return ok(c, ['noun', 'name']) || /(s|es|n|en|er|e)$/.test(l) && ['s', 'es', 'n', 'en', 'er', 'e'].map(z => l.endsWith(z) && l.length - z.length > 2 && ok(c.slice(0, -z.length), ['noun'])).find(Boolean) || ok(l, ['adj', 'prep', 'num', 'adv']) || l.length > 2 && (ok(l + 'en', ['verb']) || ok(l + 'n', ['verb'])) || ok(c + 'e', ['noun']); };
  const make = (tail, k) => { const rs = lex.readings(noun ? cap(tail) : tail.toLowerCase()).filter(r => noun ? r.pos === 'noun' : r.pos === 'adj' || r.pos === 'verb' && tail.length > 5); if (!rs.length) return null; const head = w.slice(0, k);
    return rs.map(r => ({ ...r, lemma: head + (noun && hy < 0 ? r.lemma.toLowerCase() : r.lemma), guess: 1, base: r.lemma, head })); };
  if (w.endsWith('-')) return []; if (hy > 0) { const r = make(w.slice(hy + 1), hy + 1); if (r) return r.map(x => ({ ...x, parts: [w.slice(0, hy), x.base] })); }
  const s = w.slice(hy + 1), off = hy + 1; let best = null;
  for (let i = 2; i <= s.length - 3; i++) { const h = known(s.slice(0, i)) || (depth < 1 && i > 6 && (unknown(cap(s.slice(0, i)), lex, 1)[0] || unknown(cap(s.slice(0, i).replace(/s$/, '')), lex, 1)[0])?.lemma); if (!h) continue; const r = make(s.slice(i), off + i); if (r) { const c = (i < 3 ? 5 : 0) + Math.min(...r.map(x => Math.min(6, ...lex.entries(x.base).map(e => e.b)))) + (s.length - i < 4 ? 3 : 0); if (!best || c < best.c) best = { c, r: r.map(x => ({ ...x, parts: [h, x.base] })) }; } }
  return best ? best.r : [];
}

// ---- which cases a form can be: letter 1 = case (n g d a), letter 2 = gender (m f n), plural (p) or person without gender (s)
export const ENDING = { e: 'nf af np ap nm nn an', em: 'dm dn', en: 'am gm gn gf df dm dn dp np ap gp', er: 'nm gf df gp', es: 'nn an gm gn' };
const D = { der: 'nm df gf gp', die: 'nf af np ap', das: 'nn an', den: 'am dp', dem: 'dm dn', des: 'gm gn', denen: 'dp', derer: 'gp gf', dessen: 'gm gn', deren: 'gp gf',
  ich: 'ns', du: 'ns', er: 'nm', sie: 'nf af np ap', es: 'nn an', "'s": 'nn an', wir: 'np', mich: 'as', dich: 'as', uns: 'ap dp', euch: 'ap dp', mir: 'ds', dir: 'ds', ihm: 'dm dn', ihn: 'am', ihnen: 'dp', wer: 'ns', wen: 'as', wem: 'ds', wessen: 'gs', man: 'ns', was: 'ns as', sich: 'as ds ap dp',
  im: 'dm dn', am: 'dm dn', zum: 'dm dn', vom: 'dm dn', beim: 'dm dn', zur: 'df', ins: 'an', ans: 'an', aufs: 'an', fürs: 'an', ums: 'an', durchs: 'an', übers: 'an', unterm: 'dm dn', überm: 'dm dn', vorm: 'dm dn' };
const EIN = { '': 'nm nn an', e: 'nf af np ap', en: 'am dp', em: 'dm dn', er: 'df gf gp', es: 'gm gn' }, DIES = { e: 'nf af np ap', er: 'nm gf df gp', es: 'nn an gm gn', en: 'am dp gm gn', em: 'dm dn' };
for (const s of ['ein', 'kein', 'mein', 'dein', 'sein', 'ihr', 'unser', 'eur']) for (const e in EIN) D[s + e] = EIN[e]; D.euer = EIN['']; D.ihr += ' np df';
for (const s of ['ein', 'kein', 'mein', 'dein', 'sein', 'unser']) { D[s + 'er'] += ' nm'; D[s + 'es'] += ' nn an'; }
for (const s of ['dies', 'jed', 'jen', 'welch', 'manch', 'solch', 'all', 'viel', 'wenig', 'einig', 'mehrer', 'beid', 'ander', 'etlich', 'irgendein', 'sämtlich']) for (const e in DIES) D[s + e] = DIES[e]; D.dies = 'nn an'; D.anderen += ' np ap gp'; D.beiden += ' np ap gp'; D.vielen += ' np ap'; 
for (const [s, g] of [['der', 'm'], ['die', 'f'], ['das', 'n']]) for (const t of ['jenige', 'selbe']) { D[s + t] = s === 'die' ? 'nf af' : s === 'das' ? 'nn an' : 'nm'; } Object.assign(D, { diejenigen: 'np ap', dieselben: 'np ap', denselben: 'am dp', demselben: 'dm dn', derselben: 'df gf gp', desselben: 'gm gn', denjenigen: 'am dp', demjenigen: 'dm dn', derjenigen: 'gf df gp' });
export const DETS = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, v.split(' ')]));
const uniq = a => [...new Set(a)];
export function cands(t, lex) {
  const l = t.n.toLowerCase();
  if (/^(DET|PRON|ADPDET|NUM)$/.test(t.tag)) return DETS[l] || [];
  if (/^(NOUN|PROPN)$/.test(t.tag)) { const R = lex.lookup(t.n), out = []; for (const r of R) { if (r.pos !== 'noun' && r.pos !== 'name') continue; const g = [...new Set(lex.entries(r.base || r.lemma).filter(e => e.p === r.pos).map(e => e.g || ''))].join(''); for (const f of r.feats) if (/^[ngda][sp]$/.test(f)) out.push(...(f[1] === 'p' ? [f] : [...(g || 'mfn')].map(x => f[0] + x))); }
    if (!out.length) for (const r of R) if (r.pos === 'adj') for (const f of r.feats) out.push(...(ENDING[f.split('-')[1]] || '').split(' ').filter(Boolean)); return uniq(out); }
  if (t.tag === 'ADJ' || t.tag === 'VERB_Part') { if (DETS[l]) return DETS[l]; const R = lex.lookup(t.n); if (R.some(r => (r.pos === 'adj' || t.tag !== 'ADJ') && r.feats.some(f => !f.includes('-')))) { const e = R.flatMap(r => r.feats.filter(f => f.includes('-'))); if (!e.length || t.tag === 'VERB_Part') return []; }
    return uniq(R.flatMap(r => r.feats.flatMap(f => (ENDING[f.split('-')[1]] || '').split(' ').filter(Boolean)))); }
  return [];
}
export const bare = t => t.tag === 'NUM' || t.tag === 'PROPN' || t.tag === 'ADJ' && /er$/.test(t.l);
const PC = {}; const pc = (c, s) => s.split(' ').forEach(w => { PC[w] = c; });
pc('d', 'mit nach von zu bei seit aus außer ab gegenüber entgegen gemäß zufolge samt nebst entsprechend zur zum vom beim im am unterm überm vorm'); pc('a', 'für durch gegen ohne um bis wider ins ans aufs fürs ums durchs übers pro'); pc('da', 'in an auf über unter vor hinter neben zwischen'); pc('gd', 'wegen während trotz statt anstatt dank laut mittels binnen einschließlich'); pc('g', 'innerhalb außerhalb oberhalb unterhalb aufgrund infolge angesichts anhand hinsichtlich bezüglich zugunsten seitens jenseits diesseits mithilfe anlässlich ungeachtet inmitten namens');
export const prepCases = l => PC[l] || '';
export const TWO_WAY = 'da';
export function repair(T) {
  T.forEach(t => { const h = T[t.head]; if (h && /^aux/.test(h.rel) && h.head >= 0 && T[h.head] !== t && /^(nsubj|obj|iobj|obl|advmod|expl|mark|punct)/.test(t.rel)) t.head = h.head; }); // hangs on the main verb, not on its helper // a separated verb prefix belongs to the finite verb before it
  T.forEach((t, i) => { if (t.rel !== 'compound:prt') return; const h = T[t.head]; if (h && /^(VERB|AUX)/.test(h.tag)) return; for (let k = i - 1; k >= 0; k--) if (/^VERB_(Ind|Imp|Sub)/.test(T[k].tag)) { t.head = k; return; } });
}
