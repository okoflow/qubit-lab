---
name: design-system
description: The book's visual system and React component code style - light page with dark windows, tokens and fonts in resources/css/book.css, the three meaning colours in text and scenes, semantic CSS classes (no Tailwind utilities, no name clashes with them), logical properties for RTL, motion, shared components in shared/ui, component and hook code style, naming of files, props, classes and tokens, accessibility. Use when creating or editing any .tsx component or hook in resources/js, any CSS in resources/css, a colour, font, class name or any new identifier. Layers, imports, pages, i18n and scene wiring are in the frontend-fsd skill.
---

# Look and components

The book is light "paper" for reading and dark windows for everything alive: scenes, figures, tasks, the cover. The look is one file, `resources/css/book.css`; `resources/css/app.css` only imports Tailwind (for its reset), the fonts and the page background. Shared components are in `resources/js/shared/ui`.

Read on demand:

- `reference/tokens.md` - tokens of `book.css`, fonts per language, scene colours, windows, widths, breakpoints. Open before any style change.
- `reference/naming.md` - names of files, components, props, hooks, CSS classes, tokens. Open before any new name.
- `reference/accessibility.md` - focus, button names, live regions, figures, contrast, motion.
- `../frontend-fsd/SKILL.md` - where a file goes, imports, pages, text and translations, scene wiring.

## Look

- The page is light; everything alive sits in a dark window: the scroll-driven scene, a figure `.figure`, a task `.task`, the cover. There is no dark mode and no theme switch.
  Good: a new figure inside `<figure className="figure">`. Bad: a dark background on a paragraph; `@media (prefers-color-scheme: dark)`. Checked by: review.
- Three colours carry meaning: the state and outcome 0 (`state`), outcome 1 (`one`), the reader's action (`action`). Everything else is neutral: `--ink`, `--soft`, `--rule`. A word in the text has the colour of its object in the drawing, so the text works as the legend. The one exception is task feedback: a correct answer and a solved task are green, `--scene-right`.
  Good: `<state>|0⟩</state>` in a chapter string and `SCENE.state` for the arrow on the sphere. Bad: a fourth accent colour; `|0⟩` cyan in the text and white in the scene. Checked by: review.
- Colour comes from a token: `--w-*` on the light page, `--scene-*` in a dark window, `SCENE` from `shared/config/scene.ts` in scene code. No colour literal in a component or a shader call site; a new value is added to `scene.ts` and, if CSS needs it, mirrored in `book.css`.
  Good: `new Color(SCENE.one)`; `color: var(--scene-soft)`. Bad: `new Color("#ff5fa8")` in `sparks.tsx`; `style={{ color: "#6fe3ff" }}`. Checked by: review.
- 3D only where volume is the point (the sphere, the scroll-driven scene). A histogram, a circuit or a scale is flat SVG and CSS (`entities/qubit-view`, `.chances`, `.circuit`).
- No shadows: a window is separated by background and radius, text by the rule `--rule`. Checked by: `styles-no-shadow-css` (CSS), `styles-no-shadow` (class strings).

## Styles

- Styles are written in `book.css` as semantic classes; markup has no Tailwind utilities. A block is a class named after the component (`.task`), a part is hyphenated (`.task-head`), a state is a short class beside it (`.task.done`, `.locale-link.current`).
  Good: `className={cn("task", done && "done")}`. Bad: `className="flex gap-4 rounded-xl bg-slate-900"`. Checked by: review.
- A class name must not equal a Tailwind utility: Tailwind scans the sources and generates the utility for any such word. A class `.contents` once became `display: contents`.
  Good: `.cover-contents`, `.toc-list`. Bad: `.contents`, `.hidden`, `.grid`, `.block`, `.fixed`, `.truncate`, `.flex`, `.static`. Checked by: review (look at the element in the browser).
- Classes are joined by `cn` from `shared/lib/cn.ts`, a condition as `cond && "class"` inside it. `clsx`, `classnames` and `tailwind-merge` are not imported.
  Good: `cn("script-line", index === stop && "current")`. Bad: `` className={`script-line ${current ? "current" : ""}`} ``. Checked by: Biome `noRestrictedImports` (the packages), review.
- Inline style is only for a value computed at render: a share, a shift, a height from the number of lines. Use the logical name there too.
  Good: ``style={{ inlineSize: `${zero}%` }}`` on `.chance-fill`; `insetInlineStart` on `.wait-mark`. Bad: `style={{ color: … }}`, `style={{ width: … }}`. Checked by: review.
- Logical properties only: `inline-size`, `block-size`, `margin-inline`, `padding-block`, `inset-inline-start`, `border-end-start-radius`, `float: inline-end`. Hebrew is right-to-left and a logical property flips by itself; what does not flip (an arrow glyph, a `transform`, a fill direction) is mirrored by a `[dir="rtl"]` rule at the end of `book.css`. A formula is always `dir="ltr"`.
  Good: `[dir="rtl"] .wait-fill { … }`. Bad: `margin-left`, `left: 0`, `width` on a text block. Checked by: review; open the page under `/he`.
- Motion never carries meaning alone, and it respects `prefers-reduced-motion`: a transition is declared under `no-preference`, or the animation is switched off under `reduce`.
  Good: `.reveal.armed:not(.shown)` inside `@media (prefers-reduced-motion: no-preference)`; `.cover-contents::after { animation: none; }` under `reduce`. Bad: an `infinite` animation with no `reduce` rule. Checked by: review.
- Layout works from 360px wide without horizontal scroll. Reuse the existing breakpoints (`reference/tokens.md`); fluid sizes use `clamp()` rather than extra media queries.

## Shared components

`shared/ui` holds what more than one chapter needs:

| Component | File | Purpose |
| --- | --- | --- |
| `Rich` | `rich.tsx` | a content string with `<state>`, `<one>`, `<action>`, `<b>`, `<f>` and `{name}` slots |
| `Formula`, `Matrix` | `formula.tsx` | a formula block (always LTR), a gate matrix or amplitude column |
| `LiveValue` | `live-value.tsx` | a number in a paragraph that follows a control |
| `Reveal` | `reveal.tsx` | fade-in on scroll; hides only blocks below the first screen |
| `TaskCard`, `TaskSlider`, `ChoiceTask` | `task-card.tsx` | task window, slider with step buttons, multiple-choice task |
| `LocaleSwitch`, `PageMeta` | `locale-switch.tsx`, `page-meta.tsx` | language links, document head |

The chapter frame, the scroll-driven scene and the qubit sphere are the widgets `chapter-frame`, `scrolly`, `qubit-stage`.

- Reuse before writing: a slider is `TaskSlider`, a figure window is `.figure`, a coloured word is `Rich`. A new shared component appears when a second chapter needs it.
- A `shared/ui` component knows no chapter: text comes through props or `useT()`, content as a string for `Rich`.
  Good: `<TaskCard done={done} number={1} title={content.tasks[0].title}>`. Bad: a `shared/ui` file importing from `@/pages/…`. Checked by: Biome `noRestrictedImports`.
- Markup has no prose and no hand-formatted numbers; the rules are in `../frontend-fsd/reference/i18n.md`.

## Component code

- A component is an arrow function with a `<Name>Props` type above it; no `React.FC`. Every arrow has a block body with `return`.
  Good: `export const LiveValue = ({ children }: LiveValueProps) => { return <span className="live-value">{children}</span>; };`. Bad: `items.map((item) => <li key={item} />)`. Checked by: Biome `useConsistentArrowReturn`, `useConsistentTypeDefinitions`.
- Order inside a component: refs and hooks, state, derived values, handlers, effects, JSX. A hook follows the same order without JSX. A blank line separates the groups.
  Good: `shared/ui/reveal.tsx`. Bad: a `useEffect` between two `useState`. Checked by: review.
- A comment is in English and explains meaning or reason, not the code: what a prop means, its unit, why it is done this way. One comment above each exported component says what it is in the book.
  Good: `// how much the "−" and "+" buttons change the value` above `step`. Bad: `// join classes` above `cn(…)`. Checked by: review.
- A handler prop is `on<Event>`. A handler longer than a line or two is a named function above the JSX.
  Good: `const move = (delta: number) => { … }` and `onClick={() => { move(-step); }}` in `TaskSlider`. Bad: ten lines of logic inside `onClick`. Checked by: review.
- Control flow is early return. `&&`, `??` and the ternary choose a value, they do not run an action; no nested ternary; at most one `??` per expression.
  Good: `if (!element) { return; }`. Bad: `ready && start()`; `a ?? b ?? c`. Checked by: Biome `noUnusedExpressions`, `noNestedTernary`, `ts-no-coalesce-chain`.
- Conditional render is a ternary with `null`.
  Good: `{factor ? <span>{factor}</span> : null}`. Bad: `{factor && <span>{factor}</span>}`. Checked by: Biome `noLeakedRender`.
- React Compiler memoises: no `useMemo`, `useCallback`, `memo` or `forwardRef`; `ref` is an ordinary prop. Checked by: `react-no-manual-memo`, Biome `noReactForwardRef`.
- A DOM element gets explicit attributes; a props object is not spread into it. Spreading into a component is fine.
  Good: `<input max={max} min={min} step={step} type="range" value={value} />`. Bad: `<div {...props} />`. Checked by: `react-no-dom-prop-spread`.
- A prop exists while someone passes it, a default while someone relies on it. A prop without a consumer is removed together with its branch. Checked by: `bun run lint:unused` (exports), review.
- A value is computed during render, not in an effect. A value from the window (`matchMedia`, sizes, `getBoundingClientRect`, `localStorage`) is read in an effect after hydration, so server and client markup match.
  Good: `useMounted()`; `getBoundingClientRect` inside `useEffect` in `Reveal`. Bad: `typeof window !== "undefined"` in a component body. Checked by: `bun run smoke`, review.
- Code does not branch on environment: `import.meta.env` is not read. Checked by: `ui-no-environment-branch`.
- A list key is a stable value (`key={line}`); an index key needs a `biome-ignore` with the reason. Checked by: Biome `noArrayIndexKey`.
