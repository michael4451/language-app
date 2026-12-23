// The service worker keeps the app and every opened language for offline use. A "pack" is all files of one language.
import { LANGS } from './langs.js';
export const CACHE = 'word-by-word';
const sw = navigator.serviceWorker, wait = ms => new Promise(r => setTimeout(r, ms)), reg = sw ? sw.register('sw.js') : Promise.reject(Error('no service worker'));
reg.catch(() => {});
// resolves once files are fetched through the service worker, so that everything loaded is also saved
export const swReady = sw?.controller ? Promise.resolve() : reg.then(() => Promise.race([sw.ready, wait(60000)])).then(() => sw.controller || Promise.race([new Promise(r => sw.addEventListener('controllerchange', r, { once: true })), wait(4000)])).catch(() => {});
export async function getFile(path, type) { for (let k = 0; ; k++) try { const r = await fetch(path); if (!r.ok) throw Error(path + ' ' + r.status); return await r[type](); } catch (e) { if (k > 1) throw e; await wait(800 * (k + 1)); } }
// -> { fr: [files still missing], de: … }, or null when this browser can't work offline
export const packs = () => new Promise((ok, no) => { const w = sw?.controller, c = new MessageChannel(); if (!w) return no(); c.port1.onmessage = e => ok(e.data); w.postMessage('packs', [c.port2]); setTimeout(no, 8000); }).catch(() => null);
export async function download(code, tell = () => {}) {
  const p = await packs(); if (!p) throw Error('offline use is not available'); const all = [...p[code], `lang/${code}/data/news.json`]; let n = 0;
  await Promise.all([0, 1, 2].map(async () => { while (all.length) { const f = all.shift(), r = await fetch(f); if (!r.ok) throw Error(f + ' ' + r.status); await r.body?.cancel(); tell(++n / (n + all.length)); } }));
  if ((await packs())?.[code].length) throw Error('could not store ' + code);
}
export async function removePack(code) { const c = await caches.open(CACHE), pre = new URL(`lang/${code}/`, document.baseURI).href; for (const r of await c.keys()) if (r.url.startsWith(pre)) await c.delete(r); }
export const packStatus = (p, c) => !p ? '' : p[c].length ? `About ${LANGS[c].mb} MB, downloads when you open it` : 'Works offline';
