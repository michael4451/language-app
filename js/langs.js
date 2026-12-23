// The languages in this app. mb: download size. levels: words expected at each level, true = our estimate (sources are in each config.js).
export const LANGS = {
  fr: { lang: 'French', own: 'Français', mb: 9, levels: [['A1', 1160], ['A2', 1650], ['B1', 2422], ['B2', 2630], ['C1', 3212], ['C2', 3525]] },
  de: { lang: 'German', own: 'Deutsch', mb: 9, levels: [['A1', 650], ['A2', 1300], ['B1', 2400], ['B2', 5000, true], ['C1', 10000, true]] },
  ru: { lang: 'Russian', own: 'Русский', mb: 10, levels: [['A1', 780], ['A2', 1300], ['B1', 2300], ['B2', 5000], ['C1', 10000, true]] }
};
