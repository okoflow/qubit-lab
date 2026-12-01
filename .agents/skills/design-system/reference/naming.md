# Naming

One row per kind of name, one word per concept. Layers and segments are named in `../../frontend-fsd/SKILL.md`.

| Kind | Rule | Good | Bad |
| --- | --- | --- | --- |
| Slice | kebab-case; `entities` - the subject in the singular, `widgets` - a noun for the block, `pages` - the page name (chapter slug) | `entities/chapter`, `widgets/qubit-stage`, `pages/measure` | `entities/chapters`, `pages/MeasurePage` |
| File and folder | kebab-case, named after the main export; closely related components may share a file. Biome `useFilenamingConvention` checks the case | `task-card.tsx` → `TaskCard`, `TaskSlider`; `dial.tsx` → `TiltDial`, `TurnDial` | `TaskCard.tsx`, `helpers.ts`, `utils.ts` |
| Component | PascalCase noun for what it draws | `LiveValue`, `ChanceBars`, `TiltFigure` | `Helper`, `Wrapper`, `RenderChances` |
| Chapter parts | `<slug>-chapter.tsx`, `<name>-section.tsx` (scroll-driven section), `<name>-scene.tsx` (three.js), `<name>-figure.tsx` (figure in the text), `tasks.tsx` | `unfold-section.tsx` + `unfold-scene.tsx` | `scene2.tsx`, `qubit-page.tsx` |
| Props type | `<Name>Props` above the component; a helper type by meaning | `TaskSliderProps`, `StageFrame`, `Readout` | `IProps`, `Props` |
| `type` vs `interface` | `type` everywhere; `interface` only for module augmentation in `types/global.d.ts` | `type FormulaProps = { … }` | `interface FormulaProps` |
| Hook | `use<Name>` in `use-<name>.ts`, one hook per file | `shared/lib/use-in-view.ts` | `lib/hooks.ts` with three hooks |
| Handler prop | `on<Event>`, the event named in the component's terms | `onChange` in `TaskSlider`, `onTilt` in `TiltFigure`, `onReadout` | `handleChange` as a prop, `callback` |
| Boolean prop or variable | a bare adjective or participle, like the DOM | `done`, `active`, `grabbable`, `solved` | `isDone`, `flag` |
| Module constant | `UPPER_SNAKE`, a noun for what is inside, declared at module level | `LOCALES`, `SCENE`, `CHECKS_PER_SECOND` | `DATA`, `const MAX = 3` inside a function |
| Function | camelCase that says what it returns or does: a noun phrase for a value, `<noun>Of`/`<noun>By<Key>`/`<noun>At` for a lookup, a verb for an action, `is<X>` for a predicate | `zeroChance`, `chapterBySlug`, `variantsOf`, `unfoldAt`, `measureSeries`, `isLocale` | `helper`, `doIt`, `process` |
| UI key | snake_case in `shared/i18n/ui/<lang>.ts`, the place first | `task_done`, `chapter_next_soon` | `taskDone`, `TEXT_1` |
| Content field | camelCase in `pages/<chapter>/content/<lang>.ts`, grouped by section; `ru.ts` defines the shape | `content.angle.title`, `content.scene.lines` | `content.text3` |
| Content markup tag | meaning, not colour: `<state>`, `<one>`, `<action>`, `<b>`, `<f>`; a slot is `{name}` | `<one>|1⟩</one>`, `{tilt}` | `<pink>`, `%s` |
| CSS token | meaning in one or two words; a meaning colour is `--w-<meaning>`, a window colour `--scene-<role>` | `--soft`, `--w-action`, `--scene-rule` | `--blue`, `--color2` |
| CSS class | block - the component name, part - `<block>-<part>`, state - a short word beside it; never equal to a Tailwind utility | `.task-head`, `.task.done`, `.cover-contents` | `.contents`, `.hidden`, `.taskHead` |

## Words

- Names are full words. Acronyms (`Id`, `Url`, `Html`, `Og`), the idioms `cn` and `t`, and physics symbols as in the book (`x`, `y`, `z`, `theta`, `phi`) stay.
  Good: `CHECKS_PER_SECOND`, `description`, `previous`, `index`. Bad: `desc`, `prev`, `idx`, `btn`, `ctx`, `POLL_MS`. Checked by: `ts-full-words` (a fixed dictionary of abbreviations), review for the rest.
- One concept, one word across the code: a measurement result is `outcome`, a probability shown to the reader is `chance`, a gate is `gate`, a chapter is `chapter`, the arrow's angles are `tilt` and `turn`. Do not introduce a synonym next to the accepted word. Checked by: review.
