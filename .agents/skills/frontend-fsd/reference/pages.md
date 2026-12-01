# Pages, chapters and scenes

The app entry, the chapter page, its shared parts and three.js scenes. Paths are relative to `resources/js`.

## Entry and page

- `app.tsx` is the only entry for both client and SSR: `createInertiaApp` resolving `import.meta.glob("./pages/**/index.tsx")`. There is no `ssr.tsx` (the Inertia Vite plugin wraps the entry), no layout and no providers; the chapter frame comes from `widgets/chapter-frame`.
  Good: a new page is a new folder `pages/<name>/index.tsx`, `app.tsx` is untouched. Bad: a page map in `app.tsx`. Checked by: `bun run build`, review.
- The controller renders a page name without props (`cover`, or the chapter slug). Content lives in the slice's `content/`; language and site URL arrive as shared props.
  Good: `pages/qubit/index.tsx` renders `<QubitChapter />`. Bad: chapter paragraphs passed as page props. Checked by: review.
- The document head is set by `PageMeta` (`shared/ui/page-meta.tsx`): title, description, canonical, hreflang, Open Graph. `ChapterFrame` calls it for a chapter, `CoverPage` for the cover.
  Bad: a second `<Head>` inside a chapter; writing `document.title`. Checked by: `bun run smoke`, review.

## Chapter composition

- A chapter is assembled in `ui/<slug>-chapter.tsx` in this order: `ChapterFrame` with the slug; `ChapterIntro`; a scroll-driven section on `Scrolly`; `<article className="prose">` with `Reveal` blocks; `ChapterOutro` with the summary, the bridge to the next chapter and the chapter's `Tasks` (`ui/tasks.tsx`).
  Good: `pages/qubit/ui/qubit-chapter.tsx`. Bad: its own top bar, reading-progress bar or next-chapter link inside the page. Checked by: review.
- A figure in the text is `ui/<name>-figure.tsx` inside `<figure className="figure">`, with explicit value and handler props and a `figcaption`.
  Good: `<TiltFigure onTilt={setTilt} tilt={tilt} />` with `{tilt}` in the `Rich` paragraph beside it. Checked by: review.
- A live number in a paragraph is `LiveValue` passed as a `Rich` slot.
  Good: `slots={{ tilt: <LiveValue>{tilt}°</LiveValue> }}`. Bad: a sentence glued around the number in TSX. Checked by: review.
- Text visible on load is in the server markup: `Reveal` arms its hiding in an effect and only for a block that starts below the first screen.
  Good: the chapter title and lead are readable before hydration. Bad: the whole chapter behind `useMounted()`; hiding `.reveal` in CSS without `.armed`. Checked by: `bun run smoke` (the page renders on the server), review.
- Tasks use `TaskCard`, `TaskSlider` and `ChoiceTask` from `shared/ui/task-card.tsx`; no scores or penalties.

## Scenes

- A scene mounts only on the client. `Scrolly` renders `renderStage` after `useMounted()` inside its own `Suspense`; the cover does the same in `pages/cover/ui/cover.tsx`. A chapter never renders `<Canvas>` directly and never checks `typeof window`.
  Good: `renderStage={({ progress, active }) => { return <UnfoldScene active={active} onReadout={setReadout} progress={progress} />; }}`. Bad: `<Canvas>` in chapter markup. Checked by: `bun run smoke`.
- Scene code is a separate chunk: the section file (`ui/<name>-section.tsx`) imports the scene (`ui/<name>-scene.tsx`) with `lazy`; only types are imported statically.
  Good: `const UnfoldScene = lazy(() => { return import("./unfold-scene").then((module) => { return { default: module.UnfoldScene }; }); });` and `import type { Readout } from "./unfold-scene";`. Bad: `import { UnfoldScene } from "./unfold-scene";` in a file the server renders. Checked by: review, `bun run build` (chunk sizes).
- A scene draws no frames off-screen: `active` (from `useInView` in `Scrolly`) becomes `frameloop={active ? "always" : "never"}`.
  Good: `widgets/qubit-stage/ui/qubit-stage.tsx`, `pages/why/ui/doubling-scene.tsx`. Bad: `frameloop="always"`. Checked by: review.
- Per-frame values stay out of React state: the scene reads scroll from `progress.current` inside `useFrame` and reports to the section only when the displayed value changes.
  Good: the `signature` check before `onReadout` in `unfold-scene.tsx`. Bad: `setState` every frame. Checked by: review.
- Colours and shared scene constants come from `SCENE` in `shared/config/scene.ts`; shaders live in the slice's `lib`.
  Good: `new Color(SCENE.state)`. Bad: `new Color("#7cc4ff")` in a scene file. Checked by: review.
- The book has one sphere with an arrow: `widgets/qubit-stage`. A chapter drives it through `onFrame` and `onDrag` (`unfold-scene.tsx`, `collapse-scene.tsx`, `gates-scene.tsx`) instead of copying it. Flat drawings of the arrow are `entities/qubit-view`. A custom `Canvas` is for scenes where the sphere does not fit (`doubling-scene.tsx`, `cover-field.tsx`). Checked by: `bun run lint:duplication`.
- A scene mirrors for RTL by reading `document.documentElement.dir` inside `useFrame` or an effect, never during render.

## New chapter

The full procedure (text, registration, previews) is the `book-chapter` skill, `../../book-chapter/SKILL.md`. The frontend part:

1. Slug in `resources/data/book.json` and in `WRITTEN` in `entities/chapter/model/chapters.ts`; title and idea in `entities/chapter/model/titles/<lang>.ts`.
2. Folder `pages/<slug>/` shaped like `pages/qubit`: `index.tsx`, `content/<lang>.ts` and `content/index.ts`, `ui/<slug>-chapter.tsx`, `ui/tasks.tsx`; for a scene `ui/<name>-section.tsx` and `ui/<name>-scene.tsx`; calculations in `lib/` with tests.
3. The page in `PAGES` in `tools/smoke.tsx`; previews `public/og/<lang>/<slug>.jpg` by `bun run og` against the running app.

Checked by: `bun run types:check`, `bun test` (table of contents matches `book.json`), `bun run smoke`, `composer test` (routes).
