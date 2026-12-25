# Word by Word

Learn French, German or Russian from zero, then read real articles by tapping any word. Runs entirely in the browser and works offline.

Pick a language and only that language is loaded, so having three costs no speed. Each one is saved for offline use when first opened (about 9 MB); Settings can download or remove the others. Lessons, flashcards and progress are kept per language, settings are shared.

## Working on it

No build step and no dependencies. Serve the folder with any static server and run `node tools/stamp.mjs` after changing app files, so offline copies update.

| Path | Purpose |
| --- | --- |
| `js/main.js` | starts the app: the home page (progress in every language), or the current language |
| `js/langs.js` | the list of languages and their level targets |
| `js/app.js`, `progress.js`, `home.js`, `store.js`, `offline.js` | the app, the same for every language |
| `js/peek.js` | lesson titles and words for the home page, made by `tools/stamp.mjs` |
| `js/nlp.js`, `js/grammar.js` | sentence analyser and explanations for German and Russian |
| `lang/xx/index.js` | what a language provides: `config`, `lessons`, `notes` (tables, short facts), analyser and `data/` |
| `lang/xx/easy.js` | everyday meanings used by the word test and suggested words, where the first dictionary sense misleads |
| `lang/fr/nlp.js`, `lang/fr/grammar.js` | French has its own analyser, with its own trained model |
| `tools/feeds.mjs` | news sources; add one only if its licence allows republishing |
| `tools/fetch-news.mjs fr\|de\|ru` | collects articles; GitHub Actions runs it five times a day |

The dictionaries and trained models in `lang/xx/data` are built by the tools in the single-language repositories: [french-app](https://github.com/michael4451/french-app), [german-app](https://github.com/michael4451/german-app) and [russian-app](https://github.com/michael4451/russian-app). To rebuild one, run its tools there and copy its `data` folder here (for French, `verbs.txt` becomes `infl.txt`).

## Data licences

Dictionaries from Wiktionary via kaikki.org; word frequencies from Lexique 3.83 (French) and FrequencyWords (German, Russian); analysers trained on UD French-GSD, German-GSD, Russian-GSD and Taiga. All are CC BY-SA 4.0, and the files derived from them in `lang/xx/data` are shared under the same licence. Articles in `news.json` keep the licence stated with each one: The Conversation France CC BY-ND 4.0, Global Voices CC BY 3.0, and netzpolitik.org CC BY-NC-SA 4.0, so this site must stay non-commercial.
