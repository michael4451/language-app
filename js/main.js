// Starts the app: opens the current language, or the home page. Only that language's files are ever loaded.
import { LANGS } from './langs.js'; import { cur, last } from './cur.js'; import { load, theme, everything } from './store.js'; import { swReady, packs } from './offline.js'; import { homeHtml, flag, headlines } from './home.js';
const pick = async note => { document.body.classList.add('pick'); await load(); theme(); const main = document.querySelector('#main'), all = await everything(), show = p => { main.innerHTML = homeHtml(all, p, '', last, note); }; show(null); await swReady; const p = await packs(); show(p); await headlines(p); show(p); };
if (!cur) pick(); else {
  const L = LANGS[cur], b = document.querySelector('.brand'); b.innerHTML = `${flag(cur)}<span>${L.lang}</span>`; document.title = `${L.lang}, Word by Word`;
  await swReady;
  try { await import('./app.js'); } catch (e) { console.error(e); const p = await packs(); pick(`${L.lang} couldn’t be opened. ${p?.[cur].length ? 'It isn’t fully on this device yet. Connect to the internet once to download it.' : 'Reload the page to try again.'}`); }
}
