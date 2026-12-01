---
name: frontend-fsd
description: How the book's frontend in resources/js is organised - Feature-Sliced Design layers, slices, segments and public APIs, import rules, types, state, Inertia pages, chapter composition, three.js scene wiring, UI strings and chapter content in several languages (i18n, RTL, Intl numbers). Use for any change under resources/js or tools/smoke.tsx - adding or moving a file, an import, a page, a chapter section, a scene, a translation key or a line of chapter text. Component code style, CSS, tokens, naming and accessibility are in the design-system skill; controllers and shared props are in laravel-backend.
---

# Frontend (FSD)

Rules for `resources/js`: Inertia 3 with SSR, React 19 with React Compiler, TypeScript, three.js through `@react-three/fiber`, Feature-Sliced Design. Paths below are relative to `resources/js`; `@/` is the alias for it.

Read on demand:

- `reference/pages.md` - app entry, chapter composition, scenes, adding a chapter.
- `reference/i18n.md` - UI strings, chapter content, rich markup, numbers, RTL, adding a language. Open before touching any text.
- `reference/examples.md` - real code shapes from `pages/qubit` and `pages/why`.
- `../design-system/SKILL.md` - component and hook code style, CSS, tokens; `../design-system/reference/naming.md` - every name.

The reference implementation is the chapter `pages/qubit`. A new chapter repeats its shape; it does not invent its own frame or a second way to drive text by scroll.

## Layers and slices

| Layer | What lives here now |
| --- | --- |
| `app.tsx` | the single entry (client and SSR) |
| `pages/<name>` | `cover`, `why`, `qubit`, `measure`, `gates` - one slice per Inertia page |
| `widgets/<name>` | `chapter-frame`, `scrolly`, `qubit-stage` - blocks shared by chapters |
| `entities/<name>` | `chapter` (table of contents, titles, reading progress), `qubit-view` (flat drawings of the arrow) |
| `shared/<segment>` | `ui`, `lib`, `config`, `i18n`, `quantum` - no slices |

`features` is not used yet; add the layer when a reusable user action appears.

- A file imports only from layers below its own.
  Good: `widgets/chapter-frame` imports `@/entities/chapter` and `@/shared/ui/rich`. Bad: `entities/qubit-view` imports `@/widgets/qubit-stage`. Checked by: Biome `noRestrictedImports`.
- The page comes first. A figure, scene, task or calculation lives in its page slice until a second page needs it; only then is it extracted to `widgets`, `entities` or `shared`.
  Good: `pages/qubit/ui/tilt-figure.tsx`, `pages/why/lib/duration.ts`; `widgets/qubit-stage` is used by three chapters. Bad: `widgets/gate-bench` with `pages/gates` as its only consumer; `shared/lib/helpers.ts` for one call. Checked by: review; `bun run lint:unused` (no consumer), `bun run lint:duplication` (copies).
- Slices of one layer do not import each other; their common parent renders both. The only exception is `entities`, through an `@x` folder (`entities/chapter/@x/qubit-view.ts`); none exists yet.
  Good: the chapter renders `<ChapterFrame>` and `<Scrolly>` side by side. Bad: `pages/measure` imports `@/pages/qubit`; `widgets/scrolly` imports `@/widgets/qubit-stage`. Checked by: Biome `noRestrictedImports`.
- `shared` holds code that knows nothing about a chapter. A subject name there means the code belongs to a slice above. `shared/quantum` and `shared/i18n` are infrastructure, not subjects.
  Good: `shared/lib/use-in-view.ts`, `shared/ui/rich.tsx`. Bad: `shared/measure/shots.ts`; `import { ru } from "@/pages/qubit/content/ru"` in `shared/ui`. Checked by: Biome `noRestrictedImports` (upward import), review.
- The simulator core `shared/quantum` is pure TypeScript: no React, three or DOM imports, no `window` or `document`. Scenes and figures take numbers from it and draw them; they do not compute physics themselves.
  Good: `import { apply, measure } from "@/shared/quantum";` in `pages/gates/lib/gates.ts`. Bad: `import { Vector3 } from "three";` in `shared/quantum/bloch.ts`. Checked by: review; behaviour by `bun test` (`shared/quantum/quantum.test.ts`).

## Segments and files

- Slice segments are `ui`, `model`, `lib`, `config`; a page slice also has `content` (chapter text per language, see `reference/i18n.md`). There is no `types` or `assets` segment: a type sits in `model` or next to the component that owns it, a shader in the `lib` of its slice (`pages/why/lib/points-shader.ts`), a file addressed by URL in `public/`.
  Good: `entities/chapter/model/chapters.ts` with `type Chapter`. Bad: `entities/chapter/types/chapter.ts`. Checked by: review.
- In `widgets` and `entities` every file sits in a segment; the slice root holds only `index.ts`. A slice has a public API, a layer does not.
  Good: `widgets/scrolly/ui/scrolly.tsx` and `widgets/scrolly/index.ts`. Bad: `widgets/scrolly/scrolly.tsx`; `widgets/index.ts`. Checked by: `fsd-no-segmentless-slice`.
- A slice `index.ts` lists its exports by name.
  Good: `export { ChapterFrame, ChapterIntro, ChapterOutro } from "./ui/chapter-frame";`. Bad: `export * from "./ui/chapter-frame";`. Checked by: review.
- A page is a folder `pages/<name>/` whose `index.tsx` only default-exports the page component; composition is in `ui/` (`ui/<slug>-chapter.tsx`, `ui/cover-page.tsx`). The folder name is the Inertia page name the controller renders.
  Good: `pages/measure/index.tsx` renders `<MeasureChapter />`. Bad: `pages/measure.tsx` with markup, state and figures in one file. Checked by: `bun run smoke`, review.
- A calculation that can be checked without a screen is a function in `lib` with a test beside it; a hook stays short and calls it.
  Good: `pages/measure/lib/shots.ts` and `shots.test.ts`. Bad: counting outcomes inside `collapse-scene.tsx`. Checked by: `bun test`.
- A hook lives in the `model` or `lib` of its slice, a shared one in `shared/lib`, one hook per file (`use-mounted.ts`, `use-in-view.ts`, `use-scroll-progress.ts`). A hook that only forwards to `useT`, `useContent` or `usePage` is deleted; `use<Chapter>Content` is not such a wrapper, it picks the chapter's content by language.
  Bad: `const useChapterT = () => { return useT(); };`. Checked by: review.

## Imports

- Another slice is imported through `@/` and its `index.ts`; inside a slice imports are relative. `shared` is imported by file, or by the segment index where one exists (`@/shared/i18n`, `@/shared/quantum`).
  Good: `import { Scrolly } from "@/widgets/scrolly";`, `import { useQubitContent } from "../content";`, `import { Rich } from "@/shared/ui/rich";`. Bad: `import { Scrolly } from "@/widgets/scrolly/ui/scrolly";`. Checked by: Biome `noRestrictedImports`.
- A relative path never leaves its slice.
  Bad: `../../../shared/lib/cn` (Biome `noRestrictedImports` catches a relative path that names a layer); `../../measure/lib/shots` from `pages/qubit/ui` (not caught by a tool - review).
- Exports are named. Only `pages/**/index.tsx` has a default export, and it exports the component under its own name.
  Good: `const Qubit = () => { return <QubitChapter />; }; export default Qubit;`. Bad: `export default QubitChapter;` in `ui/qubit-chapter.tsx`; `const Page = QubitChapter; export default Page;`. Checked by: Biome `noDefaultExport`, `ts-no-default-alias`.
- Generated code is never edited by hand: `actions/`, `routes/`, `wayfinder/`, `types/generated.d.ts`, `types/typescript-transformer-manifest.json`. `types/global.d.ts` is handwritten. Checked by: review.

## Types

- The shared Inertia props `locale` and `appUrl` are declared once in `types/global.d.ts`; `usePage().props` is read without a generic.
  Good: `const { appUrl } = usePage().props;` in `shared/ui/page-meta.tsx`. Bad: `usePage<{ locale: string }>()`. Checked by: `bun run types:check`.
- Pages receive no props today: all content is on the client. If a page starts receiving server data, its shape comes from `types/generated.d.ts` and is used by its `App.*` name, with no alias and no handwritten copy; a handwritten type is never named `*Data`. Checked by: `types-generated-by-name`.
- The Russian file defines the shape: `ru.ts` exports `type <Chapter>Content = typeof ru`, the other languages are annotated with it. A missing or extra key is a compile error.
  Good: `export const en: QubitContent = { … };`. Bad: `export const en = { … };`. Checked by: `bun run types:check`.
- A type tells the truth: a field that always exists is not checked for `null` or emptiness.
  Good: `content.scene.lines.map(…)`. Bad: `content.scene?.lines ?? []`. Checked by: Biome `noUnnecessaryConditions`, review.
- `type`, not `interface`; `interface` appears only in module augmentation in `*.d.ts`. Checked by: Biome `useConsistentTypeDefinitions`.

## State

- Language and site URL come from the server as shared props; they are not copied into state or detected on the client.
  Good: `useLocale()` from `@/shared/i18n`. Bad: `useState(navigator.language)`. Checked by: review.
- Chapter state is `useState` in the component that owns it; state needed by both a figure and the text around it is owned by the chapter. A derived value is computed during render, never stored or synced by an effect.
  Good: `const [tilt, setTilt] = useState(60); const zero = zeroChance(tilt);` in `qubit-chapter.tsx`. Bad: `useEffect(() => { setZero(zeroChance(tilt)); }, [tilt]);`; a figure keeping the tilt while the text reads it from a store. Checked by: review.
- A store is only for reader state that lives in the browser and is needed by several pages. There is one: `useProgress` (zustand + `localStorage`) in `entities/chapter/model/progress.ts`. It is read in an effect after hydration (`hydrate()`) so server and client markup match; storage errors are swallowed.
  Good: `useProgress((state) => { return state.markRead; })`. Bad: a second store for one figure; reading `localStorage` during render. Checked by: review, `bun run smoke`.
- A prop reaches the child as is: the parent does not turn `undefined` into `null`. Checked by: `react-no-null-fallback-prop`.
- No debug `console.log`; `console.error`, `console.warn` and `console.info` are allowed (the tools use them). Checked by: Biome `noConsole`.

## Pages, text and scenes in one paragraph

Details are in `reference/pages.md` and `reference/i18n.md`; these are the rules most often broken.

- UI strings live only in `shared/i18n/ui/<lang>.ts`, chapter text only in `pages/<chapter>/content/<lang>.ts`. No prose in component markup.
- Text visible on load comes from server markup and does not wait for scripts: `Reveal` hides only blocks that start below the first screen, and nothing but a scene waits for `useMounted()`.
- A `Canvas` scene mounts only on the client, is loaded with `React.lazy` inside the `Suspense` that `Scrolly` provides, and draws no frames off-screen. Scene colours come from `shared/config/scene.ts`.
- Links between pages are Inertia `<Link>` with `localePath(locale, path)`; the language switch uses plain `<a>` because the server changes `lang` and `dir` on `<html>`.

Before finishing, run for the touched parts: `bun run fix && bun run check`, `bun run types:check`, `bun run lint:unused`, `bun run lint:duplication`, `bun test`, `bun run smoke`.
