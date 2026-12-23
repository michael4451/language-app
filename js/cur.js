// Which language is open: ?lang= in the address, else the language of a shared article, else the last one used.
import { LANGS } from './langs.js';
const q = new URLSearchParams(location.search), KEY = 'word-by-word', known = c => Object.hasOwn(LANGS, c || '') ? c : '';
export function guessLang(t) { const w = t.toLowerCase().match(/\p{L}+/gu) || [], n = re => w.filter(x => re.test(x)).length; if (w.length < 4) return '';
  if (n(/^[а-яё]+$/) > w.length / 2) return 'ru'; const de = n(/^(der|die|das|und|ist|nicht|mit|von|den|für|ein|eine)$/), fr = n(/^(le|la|les|des|et|est|une|dans|que|pour|qui|du)$/); return de > fr ? 'de' : fr > de ? 'fr' : ''; }
let last = ''; try { last = localStorage.getItem(KEY); } catch {}
export const cur = known(q.get('lang')) || guessLang((q.get('title') || '') + ' ' + (q.get('text') || '')) || known(last);
try { if (cur) localStorage.setItem(KEY, cur); } catch {}
