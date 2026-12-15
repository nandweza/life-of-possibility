# How to America

A practical, interactive guide to finding your next step in the United States. The site is being migrated from standalone HTML pages to React, with existing pages preserved during the transition.

## Run locally

Requirements: Node.js 20.19 or newer and npm.

```sh
npm ci
npm run dev
```

Vite prints the local URL. The app uses the `/life-of-possibility/` base path to match its GitHub Pages project site.

## Build

```sh
npm run build
npm run preview
```

`npm run build` first runs `npm run validate`, which checks guide, glossary, and resource data for missing fields and broken internal references. The production build is written to `dist/`. Existing page URLs (`home.html`, `education.html`, and the other legacy page links) redirect to their React routes.

## The picture-first experience

| Route | What it does |
|---|---|
| `/` | Choose language, character, and needs; get a personal road. Reorder, add, remove, print, or send it. |
| `/learn/:id` | One picture and one sentence per screen, a picture question, then one real-life step. |
| `/town` | Touch a building to learn what it is for. |
| `/talk` | Full-screen English cards to show people, and conversation practice. |
| `/help` | 911, 988, 211, and Poison Help, with a confirm step. |
| `/library` | The longer English guides, for helpers and confident readers. |

A caseworker or friend can build a path and send the link: `#/?path=ssn,home,work&lang=sw`.

- `src/journey/stops.js`: lesson order, pictures, quiz answers, links. `src/journey/lang/*.js`: the words. `src/journey/art.jsx`: original SVG art.
- `npm run validate` fails if any language is missing a word or any picture does not exist.
- To add a language: copy `lang/en.js`, translate, fill in `ui.draft`, add it to `lang/index.js` and `supportedLanguages`, and add its English name to `languageNames` in `OtherPages.jsx`. Empty `ui.draft` only after a qualified person reviews it.
- Audio uses the device's own voices. Phones without a voice for a language (common for Swahili) show a note; recorded audio is the next improvement.
- After the build, `dist/sw.js` keeps lessons available offline.

Why it is designed this way: [docs/RESEARCH.md](docs/RESEARCH.md).

Community members can record the lessons in their own voice at `#/record`; see [docs/VOICE.md](docs/VOICE.md).

Every Monday, [rule watch](docs/RULE-WATCH.md) checks the official pages behind each lesson and opens an issue when one changes, so a person can recheck the facts. Run it yourself with `npm run rule-watch`.

## Project structure

- `src/content/guides.js` — guided pathways (steps, “Before you begin” details, sources, review status). Editors change content here, not in components.
- `src/content/resources.js` — resource library entries.
- `src/content/glossary.js` — plain-language terms. Write `[[term-id]]` in a guide step to link a term inline.
- `src/i18n/strings.js` — interface text for each supported language.
- `src/AppState.jsx` — language choice and checklist progress (saved on the device only when the visitor turns it on).

### Publishing a reviewed guide

All guides start as `status: "draft"` and show a “Draft” label. After an editor reviews a guide, set `status: "reviewed"`, `lastReviewed`, and `nextReviewDue` (YYYY-MM-DD), and set `checked` on each source after opening the link.

## GitHub Pages deployment

The workflow in `.github/workflows/deploy.yml` builds the site and deploys `dist/` to GitHub Pages when changes are pushed to `main`.

Before the first workflow deployment, open the repository's **Settings > Pages** and set **Build and deployment > Source** to **GitHub Actions**. This is required because the React entry page must be built before GitHub Pages serves it.

## Current language support

English is fully supported. Spanish covers menus and buttons only; the translation is not yet reviewed and guide content falls back to English, which the site labels clearly. The other candidate languages are listed as “planned” on the Language support page until reviewed translations exist.

## License

Code: [MIT](LICENSE). Lesson text, translations, illustrations, guides, and voice recordings: [CC BY 4.0](LICENSE-CONTENT.md). The photographs in `assets/` are not covered.
