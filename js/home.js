// The language page: pick a language, and see progress in all of them side by side.
import { LANGS } from './langs.js'; import { packStatus } from './offline.js';
export const N = n => n.toLocaleString('en-GB');
// the bar shows learned words first, then words still being learned, up to the target
export const meter = (l, g, max) => { const a = Math.min(l, max), b = Math.min(g, max - a); return `<div class="mtr" aria-hidden="true">${a ? `<i style="width:${100 * a / max}%"></i>` : ''}${b ? `<i class="g" style="width:${100 * b / max}%"></i>` : ''}</div>`; };
export const goalOf = (levels, l) => levels.find(x => l < x[1]);
export function homeHtml(all, packs, cur, note = '') {
  return `<h1>${cur ? 'Languages' : 'Which language do you want to learn?'}</h1>${note ? `<p class="tip">${note}</p>` : ''}<p class="muted">${cur ? 'Each language keeps its own lessons, flashcards and progress.' : 'You can switch at any time. Each language keeps its own lessons, flashcards and progress.'}</p>
  ${Object.entries(LANGS).map(([c, L]) => { const s = all[c], [l, g] = s.count || [0, 0], t = goalOf(L.levels, l) || L.levels[L.levels.length - 1], dn = Object.keys(s.lessons).length, due = Object.values(s.cards).filter(x => x.due <= Date.now()).length;
    return `<a class="lvl pack" data-pack="${c}" href="${c === cur ? '#/learn' : `?lang=${c}#/learn`}"${c === cur ? ' aria-current="true"' : ''}><span class="row sp"><span class="nm">${L.lang} <span class="muted" lang="${c}">${L.own}</span></span><span class="go">${c === cur ? 'Open now' : dn || l || g ? 'Continue' : 'Start'}</span></span>${meter(l, g, t[1])}
    <span class="small st"><b>${N(l)} of ${N(t[1])} words</b> for ${t[0]}${dn ? ` · ${dn} lesson${dn > 1 ? 's' : ''} done` : ''}${due ? ` · ${N(due)} flashcard${due > 1 ? 's' : ''} due` : ''}</span><span class="small muted off">${packStatus(packs, c)}</span></a>`; }).join('')}`;
}
