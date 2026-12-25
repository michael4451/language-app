// The home page: progress in every language side by side, and the way into each one.
import { LANGS } from './langs.js'; import { PEEK } from './peek.js'; import { packStatus, getFile } from './offline.js'; import { dayKey, streak } from './store.js';
export const N = n => n.toLocaleString('en-GB');
// the bar shows learned words first, then words still being learned, up to the target
export const meter = (l, g, max) => { const a = Math.min(l, max), b = Math.min(g, max - a); return `<div class="mtr" aria-hidden="true">${a ? `<i style="width:${100 * a / max}%"></i>` : ''}${b ? `<i class="g" style="width:${100 * b / max}%"></i>` : ''}</div>`; };
export const goalOf = (levels, l) => levels.find(x => l < x[1]);
export const KEY = '<p class="key"><span>Learned</span><span class="k2">Still learning</span></p>';
// the way from zero to the top level. Every level is equally wide, so the first ones stay readable
export function path(levels, l, g) {
  const along = n => { let a = 0; for (let i = 0; i < levels.length; i++) { const b = levels[i][1]; if (n < b) return (i + (n - a) / (b - a)) / levels.length; a = b; } return 1; };
  return `<div class="path" role="img" aria-label="${N(l)} words learned and ${N(g)} still learning, on a scale from 0 to ${N(levels[levels.length - 1][1])} words">${meter(along(l), along(l + g) - along(l), 1)}${levels.map(([n], i) => `<b style="left:${100 * (i + 1) / levels.length}%"><span>${n}</span></b>`).join('')}</div>`;
}
// flags are drawn here because some computers show no flag emoji
export const flag = c => { const [dir, ...k] = LANGS[c].flag, v = dir === 'v'; return `<svg class="flag" viewBox="0 0 30 20" aria-hidden="true">${k.map((x, i) => `<rect ${v ? `x="${i * 10}" width="10" height="20"` : `y="${i * 20 / 3}" width="30" height="${20 / 3}"`} fill="${x}"/>`).join('')}</svg>`; };

const esc = t => String(t).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
// one recent article per language, read only from languages already on this device (asking for one would start its download)
const news = {}; export async function headlines(packs) { await Promise.all(Object.keys(LANGS).map(async c => { if (packs && !packs[c].length) try { const LV = 'A1A2B1B2C1C2', n = (await getFile(`lang/${c}/data/news.json`, 'json')).items.slice(0, 8); news[c] = n.sort((a, b) => LV.indexOf(a.lv) - LV.indexOf(b.lv))[0]; } catch {} else delete news[c]; })); }
const many = (n, w) => `${N(n)} ${w}${n === 1 ? '' : 's'}`;
// all: each language's saved state, cur: the language loaded on this page (or ''), last: the one used last
export function homeHtml(all, packs, cur, last = '', note = '') {
  const L = Object.entries(LANGS).map(([c, x]) => { const s = all[c], [l, g] = s.count || [0, 0]; return { c, ...x, s, l, g, n: Object.keys(s.cards).length, done: Object.keys(s.lessons).length, due: Object.values(s.cards).filter(y => y.due <= Date.now()).length }; });
  for (const x of L) x.on = x.done || x.l || x.g || Object.keys(x.s.days).length || x.n;
  const any = L.some(x => x.on), sum = k => L.reduce((a, x) => a + x[k], 0), days = Object.assign({}, ...L.map(x => x.s.days)), st = streak(days);
  const week = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setHours(12); d.setDate(d.getDate() - 6 + i); return d; }), url = (c, h) => c === cur ? h : `?lang=${c}${h}`;
  const dayNo = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5), row = (c, h, k, v, d) => `<li><a href="${url(c, h)}"><span class="k">${k}</span><span class="v">${v}${d ? `<span class="d">${d}</span>` : ''}</span></a></li>`;
  const card = x => { const P = PEEK[x.c], nx = P.lessons.find(y => !x.s.lessons[y[0]]), test = (x.s.tests || []).at(-1), easy = P.stories.filter(y => y[2] === (x.l < x.levels[0][1] ? 'A1' : x.l < x.levels[1][1] ? 'A2' : 'B1')), story = easy[dayNo % easy.length], a = news[x.c], own = t => `<span lang="${x.c}">${esc(t)}</span>`, t = goalOf(x.levels, x.l), at = x.levels.filter(y => x.l >= y[1]).pop();
    return `<section class="lvl pack" aria-labelledby="h-${x.c}"><div class="row sp"><h2 class="nm" id="h-${x.c}">${flag(x.c)}<span>${x.lang} <span class="muted" lang="${x.c}">${x.own}</span></span></h2>${at ? `<span class="tag">${at[0]} reached</span>` : ''}</div>
    <p class="st">${t ? `<b>${N(x.l)} of ${N(t[1])} words</b> for ${t[0]}` : `<b>${many(x.l, 'word')} learned</b>`}</p>${path(x.levels, x.l, x.g)}
    <ul class="facts2">${nx ? row(x.c, '#/lesson/' + nx[0], 'Next lesson', esc(nx[1]), `${x.done} of ${x.lessons} done`) : row(x.c, '#/learn', 'Lessons', 'All done')}
    ${row(x.c, x.due ? '#/review' : '#/words', 'Flashcards', x.due ? `<b>${N(x.due)} due now</b>` : x.n ? 'None due' : 'None yet', x.n ? `${N(x.n)} in total` : 'Finish a lesson to get some')}
    ${row(x.c, '#/test', 'Word test', test ? `${test.ok} of ${test.n} right` : 'Not taken yet', test ? `Last test, ${test.lv} words` : '20 random words')}
    ${row(x.c, '#/text/' + story[0], 'Easy text', own(story[1]), story[2])}
    ${a ? row(x.c, '#/text/' + a.id, 'In the news', own(a.t), [a.lv, esc(a.src)].filter(Boolean).join(', ')) : ''}</ul>
    <div class="row"><a class="btn${x.c === last ? ' pri' : ''}" data-pack="${x.c}" href="${url(x.c, '#/learn')}" aria-label="${x.on ? 'Continue' : 'Start'} ${x.lang}">${x.on ? 'Continue' : 'Start'}</a>${`<a class="btn" href="${url(x.c, '#/progress')}" aria-label="${x.lang} progress in detail">Details</a>`}</div>
    <p class="small muted off">${packStatus(packs, x.c)}</p></section>`; };
  const today = x => { const w = PEEK[x.c].words, n = Math.floor(w.length / 4); return Array.from({ length: 4 }, (_, i) => w[(dayNo % n) * 4 + i]).map(([t, en, bare]) => `<li><a lang="${x.c}" href="${url(x.c, '#/dict/' + encodeURIComponent(bare))}">${esc(t)}</a><span>${esc(en)}</span></li>`).join(''); };
  return `<h1>${any ? 'Your progress' : 'Welcome'}</h1>${note ? `<p class="tip">${note}</p>` : ''}
  ${any ? '' : '<p class="muted">Pick a language to start. You can switch at any time, and each one keeps its own progress.</p>'}
  <div class="stats"><div><b>${N(sum('l'))}</b>${sum('l') === 1 ? 'word' : 'words'} learned</div><div><b>${sum('done')}<span class="muted"> of ${sum('lessons')}</span></b>lessons done</div><div><b>${st}</b>day streak</div><div><b>${N(sum('due'))}</b>flashcard${sum('due') === 1 ? '' : 's'} due</div></div>${any ? KEY : ''}
  <div class="packs">${L.map(card).join('')}</div>
  <h2>Words for today</h2><p class="small muted">Everyday beginner words, new each day. Tap one for its meaning, forms and examples.</p><div class="packs">${L.map(x => `<div class="today"><h3>${flag(x.c)} ${x.lang}</h3><ul>${today(x)}</ul></div>`).join('')}</div>
  <h2>Last 7 days</h2><table class="week"><tr><td></td>${week.map((d, i) => `<th scope="col">${i === 6 ? 'Today' : d.toLocaleDateString('en-GB', { weekday: 'short' })}</th>`).join('')}</tr>${L.map(x => `<tr><th scope="row">${flag(x.c)}<span>${x.lang}</span></th>${week.map(d => `<td>${x.s.days[dayKey(d)] ? '<i class="on" role="img" aria-label="Studied"></i>' : '<i role="img" aria-label="Not studied"></i>'}</td>`).join('')}</tr>`).join('')}</table>
  <p class="small muted">A filled circle is a day you studied. French levels are measured differently from the German and Russian ones, so compare each language with itself.</p>`;
}
