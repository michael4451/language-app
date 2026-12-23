// News sources. Add a feed only if its licence allows republishing.
// LEVEL: difficulty below the first figure is B1, below the second B2, above it C1.
export const NEWS = {
 fr: { FEEDS: [
  { url: 'https://theconversation.com/fr/articles.atom', src: 'The Conversation France', lic: 'CC BY-ND 4.0', licUrl: 'https://creativecommons.org/licenses/by-nd/4.0/deed.fr', needRights: /Creative Commons/i, atom: true },
  { url: 'https://fr.globalvoices.org/feed/', src: 'Global Voices en français', lic: 'CC BY 3.0', licUrl: 'https://creativecommons.org/licenses/by/3.0/deed.fr' } ],
  isLang: t => { const w = t.toLowerCase().match(/[a-zà-ÿ]+/g) || []; return w.filter(x => /^(le|la|les|des|et|est|une|dans|que|pour|qui)$/.test(x)).length / (w.length || 1) > .12; },
  LEVEL: [22, 32] },
 de: { FEEDS: [
  { url: 'https://netzpolitik.org/feed/', src: 'netzpolitik.org', lic: 'CC BY-NC-SA 4.0', licUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/deed.de',
    skipCat: /In eigener Sache|Wochenrückblick/, // appeals for donations and link lists
    skipText: /Alle Rechte vorbehalten|mit freundlicher Genehmigung|zuerst (?:erschienen|veröffentlicht)|(?:Text|Artikel|Beitrag) (?:ist|erschien) (?:zuerst|ursprünglich)|steht unter (?:der|einer) .{0,40}Lizenz/, // guest articles under other terms
    cut: [/<div id="netzpolitik-cta[\s\S]*?<\/div>/g, /<p[^>]*>[─\s]*✦[\s\S]*$/] }, // donation boxes, inside the article and at the end
  { url: 'https://de.globalvoices.org/feed/', src: 'Global Voices auf Deutsch', lic: 'CC BY 3.0', licUrl: 'https://creativecommons.org/licenses/by/3.0/deed.de', skipCat: /Ankündigungen|Podcast/ } ],
  isLang: t => { const w = t.toLowerCase().match(/[a-zäöüß]+/g) || []; return w.filter(x => /^(der|die|das|und|ist|nicht|mit|von|den|für)$/.test(x)).length / (w.length || 1) > .1; },
  LEVEL: [24, 33] },
 ru: { FEEDS: [
  { url: 'https://ru.globalvoices.org/feed/', src: 'Global Voices по-русски', lic: 'CC BY 3.0', licUrl: 'https://creativecommons.org/licenses/by/3.0/deed.ru', skipCat: /Объявлени|Подкаст/ } ],
  isLang: t => { const w = t.match(/\p{L}+/gu) || []; return w.filter(x => /^[а-яё]+$/i.test(x)).length / (w.length || 1) > .7; },
  LEVEL: [24, 33] }
};
