// Writes the list of offline files and their hashes into sw.js. Run after changing any app file.
import fs from 'node:fs'; import crypto from 'node:crypto';
// js/peek.js: the little of each language that the home page shows, so it needs no language files
const peek = {}; for (const c of ['fr', 'de', 'ru']) { const { LESSONS, STORIES, stripArticle } = await import(`../lang/${c}/index.js`), hash = w => crypto.createHash('md5').update(w).digest('hex');
  const words = LESSONS.filter(l => l.lv === 'A1').flatMap(l => l.v).map(([w, en]) => [w, en, stripArticle(w)]).filter(([w, , bare], i, a) => !/[ /]/.test(bare) && bare.length > 2 && a.findIndex(x => x[0] === w) === i).sort((a, b) => hash(a[0]) < hash(b[0]) ? -1 : 1);
  peek[c] = { lessons: LESSONS.map(l => [l.id, l.t, l.s]), stories: STORIES.map(x => [x.id, x.t, x.lv]), words }; }
const body = `// Made by tools/stamp.mjs from the lessons. Don't edit.\nexport const PEEK = ${JSON.stringify(peek)};\n`, check = process.argv.includes('--check');
if (!check) fs.writeFileSync('js/peek.js', body); else if (fs.readFileSync('js/peek.js', 'utf8') !== body) { console.error('js/peek.js is out of date: run node tools/stamp.mjs'); process.exit(1); }
const walk = d => fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name < b.name ? -1 : 1).flatMap(f => f.isDirectory() ? walk(d + '/' + f.name) : [d + '/' + f.name]);
const files = ['index.html', 'manifest.webmanifest', ...['css', 'js', 'icons', 'lang'].flatMap(walk)].filter(f => !f.endsWith('news.json'));
const map = Object.fromEntries(files.map(f => [f, crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0, 12)]));
const s = fs.readFileSync('sw.js', 'utf8'), out = s.replace(/\/\*ASSETS\*\/[\s\S]*?\/\*END\*\//, () => `/*ASSETS*/const ASSETS = ${JSON.stringify(map, null, 1)};/*END*/`);
if (check) { if (out !== s) { console.error('sw.js is out of date: run node tools/stamp.mjs'); process.exit(1); } } else fs.writeFileSync('sw.js', out); console.log(files.length, 'files stamped');
