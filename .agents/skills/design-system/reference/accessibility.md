# Accessibility

The book is read with a keyboard, a screen reader and on a phone. A live drawing must never be the only carrier of a thought.

## Markup

- Interaction lives on native elements: `button`, `a`, `input`, `summary`. A button declares `type="button"`.
  Good: `<button className="task-step" type="button">`. Bad: `<div onClick={…} tabIndex={0}>`. Checked by: Biome `useButtonType`, `noStaticElementInteractions`.
- Focus is visible on every interactive element. `book.css` keeps the browser outline; a custom one is `:focus-visible` with `outline`, never `outline: none` without a replacement and never a shadow.
  Bad: `.locale-link { outline: none; }`. Checked by: review (tab through the page); `styles-no-shadow-css` for the shadow.
- A button that shows only a sign has a name; a decorative icon is hidden from the reader.
  Good: ``aria-label={`${label} −${step}`}`` on the `TaskSlider` step button; `<svg aria-hidden="true" className="circuit-meter">`. Bad: a "−" button with no name. Checked by: Biome `noSvgWithoutTitle` (an `svg` needs a title or `aria-hidden`), review.
- A label is tied to its control: the slider sits inside its `label`.
  Good: `<label className="task-slider-label"><span>{label}</span><input type="range" … /></label>`. Bad: a sibling `span` as the caption. Checked by: Biome `noLabelWithoutControl`.
- A toggle or chosen option is marked `aria-pressed`, the current language `aria-current`, a navigation block is named.
  Good: `aria-pressed={picked === index}` in `ChoiceTask`; `<nav aria-label={t("language")}>` in `LocaleSwitch`. Bad: a choice shown by colour only. Checked by: review.
- A response to the reader's action is announced by a live region that is in the markup from the first render.
  Good: `<p aria-live="polite" className="task-verdict">` rendered empty until an answer is picked. Bad: the `aria-live` element appearing together with the verdict. Checked by: review.
- No autofocus; tab order is the document order. Checked by: Biome `noAutofocus`, `noPositiveTabindex`.
- Heading level follows the place in the document, size comes from the class: the chapter title is `h1` (`.chapter-title`), a section `h2` (`.section-title`), a block inside a section `h3`. One `h1` per page. Checked by: review.
- `<html>` carries `lang` and `dir` set by the server; that is why the language switch uses plain links, not Inertia visits. A fragment in another language carries its own `lang` (`<a lang={locale}>` in `LocaleSwitch`).

## Figures and scenes

- Everything a scene shows is also said in the text beside it or in the `figcaption`: the number, the outcome, the direction of the arrow. A reader without WebGL or with a screen reader gets the same thought.
  Good: outcome percentages in `.chances` and in the paragraph's `LiveValue`. Bad: a measurement outcome visible only as a flash on the sphere. Checked by: review.
- A decorative SVG or canvas is `aria-hidden="true"`; a meaningful drawing has its text equivalent beside it.
- Dragging is never the only way to reach a result: the same quantity has a `TaskSlider` with step buttons in a figure nearby.
  Good: `TiltFigure` after the unfold scene, where the arrow is dragged. Bad: a task that can be solved only by dragging the sphere. Checked by: a keyboard pass.
- Colour is never the only carrier of meaning: outcomes are labelled (`|0⟩`, `|1⟩`, `t("chance_zero")`), not just coloured.

## Contrast and motion

- Text on its background is at least 4.5:1, control lines and icons at least 3:1. Secondary text is `--soft` or `--scene-soft`, not the primary colour with opacity. A new `--w-*` shade is checked on `--paper`, a new `--scene-*` on `--scene-base`. Checked by: review.
- Under `prefers-reduced-motion: reduce` blocks are visible at once and infinite animations stop (rule in `../SKILL.md`, Styles). Checked by: review.
