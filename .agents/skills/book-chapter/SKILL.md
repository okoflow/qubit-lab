---
name: book-chapter
description: How to add a chapter or a language to the book, from the note in docs/theory to the page, its translations, registration in the table of contents, link previews and checks. Use when writing or opening a chapter, translating the book, adding a language, or editing a chapter's text or scene.
---

# Chapters and translations

The book is a cover with a table of contents and one page per chapter. Text leads a chapter and scenes prove it: the reader first sees a phenomenon, then reads about it, then gets the formula.

| Question | Where the answer lives |
| --- | --- |
| Concept, chapter order, what each chapter must do | `docs/rethink/BOOK.md` |
| How the text is written | `docs/theory/Language.md` |
| Which formula belongs to which chapter | `docs/theory/Formula ladder.md`, `docs/theory/Contents.md` |
| What a chapter says | its note, `docs/theory/Chapters/NN Title.md` |
| Unsettled points | `docs/theory/Open questions.md` |

## Languages of the work

- Code, comments, commit messages and docs are in English.
- Chapter text stays in its own language. Russian (`content/ru.ts`) is the original; every translation is a separate file of the same shape. Never translate the original in place or replace it with English.
- When the Russian text of a chapter changes, update every translation in the same change, or name the stale languages in your report.
- A translation carries the meaning and the tone, not the word order. Rewrite each section as native prose in the target language, never clause-by-clause from `ru.ts`: drop Russian elliptical fragments ("With what — in the next chapter"), OVS inversions and idioms that sound literal outside Russian. Keep every fact, number, angle, symbol, semantic tag and `{slot}` intact.

## Voice and anti-AI pass

Before handing over any chapter or translation, run an editorial pass over the prose:

- **Vary sentence rhythm.** Do not chop a chapter into uniform 8–10 word sentences glued by colons and em-dashes. Mix short punchy lines with flowing 15–25 word sentences linked by real conjunctions (*because*, *so*, *while*, *yet*).
- **State, do not stage.** Cut `not X, but Y` / `it isn't about X, it's about Y` contrasts unless refuting a belief the reader actually holds. Cut staged signposts (*"Notice something odd"*, *"Now the strange part"*, *"One more thing"*), trailer one-liners and double-negative closers (*"That doesn't mean it affects nothing"*). Let the numbers or the scene create the surprise.
- **Describe physics, not the page.** Captions and hints explain the phenomenon on the sphere or graph, never the React wiring (*"the simulator computes the chances"*, *"hint from the text"*, *"an explanation appears once you answer"*).
- **Check chapters as a batch.** Read adjacent chapter `bridge` lines, `margin-note` headers and postulate caveats side by side so two chapters never end on the same rhetorical hook (*"and it has a name: X"*) or repeat the same stock disclaimer verbatim.
- **Target-language conventions:**
  - **English (`en`):** active conversational voice (*Quantum Country* / *3Blue1Brown* register), straight `"..."` quotes throughout (never mix straight and curly quotes), no em-dashes (`—`), sparing colons, no stiff *"let us"* beside contractions.
  - **Korean (`ko`):** warm conversational prose that connects clauses with `-고`, `-지만`, `-는데` and varies endings (`-죠`, `-거든요`, `-네요`, `-할까요?`, `-입니다/-합니다`) so `-요` does not repeat on every line and `예요/이에요` stays rare. Never translate "you" as `당신`; omit the pronoun or use `직접`.
  - **Hebrew (`he`):** modern Israeli word order (negation before the verb, no Russian topicalized inversions), plural imperatives (`בדקו`, `מדדו`, `אפסו`, `התחילו`) on action buttons to match the plural `אתם` address in prose (no bare infinitives on buttons), `״...״` quotes, no em-dashes.

## Chapter text

- Write the text from the chapter's note, not from scratch. When the text and the note disagree, fix one of them; do not leave the difference silent. Put disputed points in `Open questions.md`.
- A chapter opens with a question or a paradox. The reader has something to do by hand within the first 30 seconds. Each section ends on something that does not add up yet.
- Delete a paragraph that the reader cannot check on a drawing next to it.
- Formulas stand in the main text in portions: after the drawing, one at a time, with every new symbol explained in words next to it. Only derivations go under a collapsible aside.
- The Russian text addresses the reader as «ты». A translation uses the form natural for its language.
- Check numbers and facts against the source. Date any number that ages (qubit counts, records).

## Chapter page

The model is `resources/js/pages/qubit`. The folder name is the slug, and the slug is also the Inertia component name and the address.

| File | Contents |
| --- | --- |
| `pages/<slug>/index.tsx` | the page's default export for the Inertia resolver, nothing else |
| `pages/<slug>/content/ru.ts` | the chapter text; `export type <Name>Content = typeof ru` sets the shape for all languages |
| `pages/<slug>/content/{en,ko,he}.ts` | translations, typed as `<Name>Content` |
| `pages/<slug>/content/index.ts` | the `CONTENT` map and the hook `use<Name>Content()` built on `useContent` |
| `pages/<slug>/ui/<slug>-chapter.tsx` | the chapter: `ChapterFrame`, `ChapterIntro`, sections, `ChapterOutro` with the tasks |
| `pages/<slug>/ui/*-section.tsx` | a scrolling scene on `Scrolly`; it imports its scene through `lazy` |
| `pages/<slug>/ui/*-scene.tsx` | the three.js scene itself, usually on `QubitStage` |
| `pages/<slug>/lib/*.ts` | the chapter's pure calculations, with `*.test.ts` next to them |

- `ChapterFrame` takes the slug and adds the bar, the language switch, page meta, reading progress and the link to the next chapter. Do not repeat them in the chapter.
- Content strings carry markup: `<state>`, `<one>`, `<action>` are the three meaning colours, `<b>` is emphasis, `<f>` is an inline formula, `{name}` is a slot for a value. `Rich` from `shared/ui/rich` renders them; pass live values through its `slots`, and use `fill` from `shared/i18n` for plain strings.
  Good: `"Turn the arrow by {angle}: <one>one</one> comes up more often."` in a content file.
  Bad: JSX or a human-readable string written in a component.
- Slot names are the same in every language. A translation may reorder slots but must not rename or drop them.
- Block formulas use `Formula` from `shared/ui/formula`. Their symbols are the same in every language, so formula lines live in the chapter code, not in content files.
- Interface strings shared by chapters (button labels, "Summary", "Tasks") live in `shared/i18n/ui/<locale>.ts` and are read with `useT`.
- Take quantum calculations from `shared/quantum`. It imports nothing from React, three or the DOM; extend it there, with a test, when a chapter needs a new gate or operation.
- Format numbers through `useNumber()` or `Intl` with `useLocaleTag()`. Do not concatenate them by hand: Russian writes «0,6», English "0.6".
- A scene is imported with `lazy` so three.js loads in its own chunk while the text is already readable. `Scrolly` mounts it only on the client and passes `active`; the scene draws no frames while `active` is false. Scene colours come from `shared/config/scene.ts`.
- Server-rendered HTML must contain the whole text of the chapter. Do not hide text behind client-only state.
- Use only logical CSS properties (`inset-inline-start`, `margin-inline`). Wrap content that is always left-to-right (circuits, formulas, readouts) in `dir="ltr"`.

## Opening a chapter

Chapters open in book order: `WRITTEN[n]` is the slug of chapter `n`, so a new chapter is appended to the end of both lists.

1. Add the slug to `chapters` in `resources/data/book.json` and to `WRITTEN` in `resources/js/entities/chapter/model/chapters.ts`. A test in `chapters.test.ts` compares the two lists. The slug matches `[a-z0-9-]+` and must not equal a language code.
2. Titles and one-line ideas for all planned chapters already exist in `entities/chapter/model/titles/<locale>.ts`, indexed by chapter number. Correct them in every language if the chapter's title or idea changed.
3. Write `content/ru.ts`, then the translations, and connect all of them in `content/index.ts`.
4. Import the page and add it to `PAGES` in `tools/smoke.tsx`.
5. Add the slug to the chapter dataset in `tests/Feature/RoutesTest.php`.
6. Generate link previews (see below) and commit `public/og/<locale>/<slug>.jpg` for every language. `PageMeta` points at these files, and nothing checks that they exist.

Routes, the sitemap, `hreflang` links and the static export pick the chapter up from `book.json`; they need no edits.

## Link previews

`tools/og.ts` opens the cover of the running app in local Chrome, puts each chapter's title over the live field and saves 1200×630 images into `public/og/<locale>/`.

```sh
bun run build
php artisan serve --port=8017
bun run og                      # or: bun run og http://127.0.0.1:8000
```

Regenerate the images when a chapter opens, when its title or idea changes, and when a language is added.

## Adding a language

1. Add the code to `locales` in `resources/data/book.json` and to `LOCALES`, `LOCALE_NAMES` and `LOCALE_TAGS` in `resources/js/shared/i18n/locales.ts`. The first language in the list is the default and has no address prefix; keep `en` first. Add the language's strings for the suggestion card (`locale_suggest*`) in every UI file, and add old codes browsers send for it to `ALIASES` in `locales.ts`.
2. Translate `shared/i18n/ui/<locale>.ts` and connect it in `UI` in `shared/i18n/index.ts`.
3. Translate `entities/chapter/model/titles/<locale>.ts`, connect it in `TITLES` in `use-titles.ts`, and add it to the list in `chapters.test.ts`.
4. Translate `pages/cover/content/<locale>.ts` and connect it in `CONTENT` in `pages/cover/ui/cover-page.tsx`.
5. Translate `content/<locale>.ts` of every chapter and connect it in that chapter's `content/index.ts`.
6. Add the language to `TITLES` and `UI` in `tools/og.ts`, then regenerate the previews.
7. Add the language and its direction to the translations dataset in `tests/Feature/RoutesTest.php`.
8. Right-to-left script: check that the code is in `Book::isRightToLeft()` (`he`, `ar`, `fa` are there). Read the pages in that language; fix directional details under `[dir="rtl"]` at the end of `book.css`.
9. A script the current fonts lack: add a `bunny(...)` entry with `preload: false` to `fonts` in `vite.config.ts`, and set `--font-text`, `--font-head` and `--font-label` for `.book:lang(<locale>)` in `resources/css/book.css`.
10. Check the cover on a phone. The title is set across the full width and must not be clipped; adjust `.book:lang(<locale>) .cover-title` if it is.

TypeScript reports most missed places, because the maps are typed as `Record<Locale, ...>`.

## Before you hand it over

```sh
bun run fix && bun run check && bun run types:check && bun run lint:unused && bun run lint:duplication
bun test && bun run smoke
composer test && composer types:check
```

- `bun run smoke` renders every page in every language and fails on an unfilled `{slot}` or a raw tag left in the markup. It does not render scenes.
- Open the chapter in a browser in Russian and in Hebrew, at desktop and phone width. Scroll through every scene and solve every task once.
- In dev, old HTML can come from the response cache after an edit: `php artisan responsecache:clear`.
- Name in your report every check you did not run and every language whose text you did not update.
