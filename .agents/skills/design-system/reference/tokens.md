# Tokens and fonts

Tokens are declared on `.book` in `resources/css/book.css` (the root element of every page). There are no `--ui-*` roles and no Tailwind palette: component classes read the tokens below.

## Page

| Token | Sets |
| --- | --- |
| `--paper` | page background; the same value is the `html`/`body` background in `app.css` |
| `--ink` | body text and headings |
| `--soft` | secondary text: `.kicker`, margin notes, captions |
| `--rule` | rules and dividers on paper |
| `--w-state` | the word `<state>`: the state and outcome 0 |
| `--w-one` | the word `<one>`: outcome 1 |
| `--w-action` | the word `<action>`: the reader's action |

Page colours are OKLCH. `Rich` gives a meaning word the class `.w-state`, `.w-one` or `.w-action` (weight 600).

## Dark window

| Token | Sets |
| --- | --- |
| `--scene-base` | background of the cover, a figure, a task, a scene |
| `--scene-state`, `--scene-one`, `--scene-action` | the same three meanings inside a window; inside `.scrolly` the `.w-*` classes use them |
| `--scene-right` | a correct answer and a solved task: `.task-choice.right`, the border, state and verdict of `.task.done`. CSS only, no pair in `SCENE`; not a meaning colour, never used in text or scenes |
| `--scene-text`, `--scene-soft` | primary and secondary text in a window |
| `--scene-rule` | rules in a window |

- `--scene-base`, `--scene-state`, `--scene-one`, `--scene-action` repeat `SCENE.base`, `SCENE.state`, `SCENE.one`, `SCENE.action` from `resources/js/shared/config/scene.ts`. Change one, change its pair. The rest of `SCENE` are three.js parameters: grid line colour, width and opacity, bloom, sphere shell, spin.
- A window is `.figure`, `.task` or a scene: `--scene-base` under a radial gradient, radius 26px, no border, no shadow. The cover is rounded only at the bottom, 34px (`border-end-start-radius`, `border-end-end-radius`).
- Text in a window uses `--scene-text` and `--scene-soft`, never `--ink` or `--soft`.

## Fonts

| Token | Latin and Cyrillic | Hebrew | Korean |
| --- | --- | --- | --- |
| `--font-text` - body | Geologica, weight 300 | Rubik | Noto Sans KR |
| `--font-head` - headings | Unbounded | Rubik | Noto Sans KR |
| `--font-label` - labels, numbers, `.kicker` | JetBrains Mono | Rubik | Noto Sans KR |
| `--font-formula` - `.formula`, `.formula-block` | JetBrains Mono | JetBrains Mono | JetBrains Mono |

- Languages with their own script override the first three tokens and the heading tracking `--head-tight`, `--head-snug` in `.book:lang(he)` and `.book:lang(ko)`. A class writes `font-family: var(--font-head)`, never a font name, or Hebrew and Korean get no glyphs.
  Good: `font-family: var(--font-label)`. Bad: `font-family: "JetBrains Mono"` in a new class.
- Fonts are loaded in `vite.config.ts` (`bunny(...)` from `laravel-vite-plugin/fonts`) with an explicit list of weights and subsets; only the first-screen faces are preloaded (Geologica 300, Unbounded 800). A class uses only a loaded weight; a new font, weight or subset is added there, then Vite is restarted.
- `@theme` in `app.css` declares the same families for Tailwind's `font-sans`, `font-display`, `font-mono`; book classes do not use them.
- Body size is `--text-size`, fluid through `clamp()`. Small caps labels (`.kicker`, `.cover-mark`) are `text-transform: uppercase` in CSS; translation strings are not written in upper case.

## Widths and breakpoints

- The text column `.prose` is up to 800px. A margin note `.margin-note` moves into the margin from 1360px (`float: inline-end`) and stays in the flow below that. From 1100px a `.figure` extends 70px beyond the column on each side.
- Breakpoints in `book.css`: `max-width: 600px` and `800px` (phone, narrow tablet), `min-width: 1100px` and `1360px` (wide column, margins). A new block uses the same values. On a phone the scroll-driven scene takes the top of the screen and the text goes below it.
- Window padding and the cover frame use `clamp(…)` of the viewport width instead of a set of media queries.
