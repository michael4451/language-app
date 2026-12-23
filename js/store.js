// Everything the learner creates lives in this browser only (IndexedDB): one record per language, plus shared settings.
import { cur } from './cur.js'; import { LANGS } from './langs.js';
let db; const DEF = { cards: {}, known: {}, lessons: {}, texts: [], days: {}, hist: {}, count: [0, 0], tests: [], tab: '' }, SET = { train: true, stress: true, kb: true, mode: 'gender', fs: 1.2, theme: 'auto', rate: .9 };
const make = (d, set) => { const { set: _, ...x } = d || {}; return { ...structuredClone(DEF), ...x, set: { ...SET, ...(set || {}) } }; };
export let S = make();
const req = r => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const open = () => { const r = indexedDB.open('word-by-word', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); return req(r); }, get = k => req(db.transaction('kv').objectStore('kv').get(k));
export async function load() { try { db = await open(); S = make(cur && await get(cur), await get('set')); } catch (e) { console.warn('storage unavailable', e); return false; } return true; }
export const hook = {}; // hook.snap runs before every write, to note today's word counts
const plain = () => { const { set, ...x } = S; return structuredClone(x); };
let timer; const write = () => { hook.snap?.(); clearTimeout(timer); timer = 0; if (!db) return; const k = db.transaction('kv', 'readwrite').objectStore('kv'); k.put(structuredClone(S.set), 'set'); if (cur) k.put(plain(), cur); };
export const save = () => { clearTimeout(timer); timer = setTimeout(write, 150); };
addEventListener('pagehide', () => timer && write()); document.addEventListener('visibilitychange', () => document.hidden && timer && write());
// the state of every language, for the language page and backups
export async function everything() { const o = {}; for (const c in LANGS) o[c] = c === cur ? plain() : { ...structuredClone(DEF), ...(db && await get(c).catch(() => null) || {}) }; return o; }
export const backup = async () => ({ app: 'word-by-word', set: S.set, ...await everything() });
export async function restore(d) { if (d?.app !== 'word-by-word' || !Object.keys(LANGS).every(c => !d[c] || typeof d[c].cards === 'object' && d[c].cards && Array.isArray(d[c].texts))) throw Error('Not a backup file from this app');
  if (db) { const k = db.transaction('kv', 'readwrite').objectStore('kv'); for (const c in LANGS) if (c !== cur && d[c]) k.put(d[c], c); } S = make(d[cur], d.set); write(); }
export const theme = () => { const t = S.set.theme; document.documentElement.dataset.theme = t === 'auto' ? (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light') : t; document.documentElement.style.setProperty('--fs', S.set.fs + 'rem'); };
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', theme);
export const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export const studied = () => { S.days[today()] = (S.days[today()] || 0) + 1; save(); };
export function streak() { let n = 0; const d = new Date(), k = () => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; if (!S.days[k()]) d.setDate(d.getDate() - 1); while (S.days[k()]) { n++; d.setDate(d.getDate() - 1); } return n; }
// spaced repetition: grade 0 again, 1 hard, 2 good, 3 easy
const DAY = 864e5;
export function addCard(id, c) { if (S.cards[id]) return false; S.cards[id] = { ...c, due: Date.now(), ivl: 0, ease: 2.5, reps: 0 }; delete S.known[id.split('|')[0]]; save(); return true; }
export const nextIvl = (c, g) => g === 0 ? 0 : c.ivl < 1 ? [0, 1, 1, 4][g] : Math.min(365, Math.max(c.ivl + 1, Math.round(c.ivl * [0, 1.2, c.ease, c.ease * 1.35][g])));
export function gradeCard(c, g) { const i = nextIvl(c, g); c.ease = Math.max(1.3, c.ease + [-.2, -.12, 0, .12][g]); c.ivl = i; c.reps++; c.due = i ? Date.now() + i * DAY - 4 * 36e5 : Date.now() + 6e4; studied(); }
export const due = () => Object.entries(S.cards).filter(([, c]) => c.due <= Date.now()).sort((a, b) => a[1].due - b[1].due);
