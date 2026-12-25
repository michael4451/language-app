// The languages in this app. flag: h or v stripes and their colours. lessons: how many there are. mb: download size. levels: words expected at each level, true = our estimate (sources are in each config.js).
export const LANGS = {
  fr: { lang: 'French', own: 'Français', flag: ['v', '#0055a4', '#fff', '#ef4135'], lessons: 25, mb: 9, levels: [['A1', 1160], ['A2', 1650], ['B1', 2422], ['B2', 2630], ['C1', 3212], ['C2', 3525]] },
  de: { lang: 'German', own: 'Deutsch', flag: ['h', '#000', '#d00', '#ffce00'], lessons: 25, mb: 9, levels: [['A1', 650], ['A2', 1300], ['B1', 2400], ['B2', 5000, true], ['C1', 10000, true]] },
  ru: { lang: 'Russian', own: 'Русский', flag: ['h', '#fff', '#0039a6', '#d52b1e'], lessons: 24, mb: 10, levels: [['A1', 780], ['A2', 1300], ['B1', 2300], ['B2', 5000], ['C1', 10000, true]] }
};
