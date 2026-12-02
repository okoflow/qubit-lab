# Qubit Lab → an interactive book about quantum computers

Status: **accepted concept document.** This file is the main one; the documents of the earlier lesson course it replaced have been removed. The MVP described in §8 is built: the cover, the prologue and chapters 1–3, in four languages (Russian,
English, Korean, Hebrew). The book is called "How a Quantum Computer Thinks".

## 1. What is wrong now

I read the code (`resources/js`, ~6k lines), all the plans and all four earlier design attempts (since removed). Conclusion: the skin changed three times while the
format stayed the same, and the problem is the format.

1. **It is a slide show with subtitles, not reading.** A lesson is a chain of "line + Next button"
   (`lesson-player`, `beat-controls`). One sentence under a scene explains nothing, and clicking 8 times to read
   8 sentences is tedious. You cannot skim, go back, or reread.
2. **An instrument panel instead of a page.** Panel, gate palette, circuit strip, histogram, HUD: the reader sees
   the console before understanding what it is for. There is almost no text that leads.
3. **Wow is forbidden by our own rules.** The old design and MVP documents methodically removed everything that could
   impress: shadows, glow, post-processing, dark backgrounds, moving the camera with a finger. What is left is a
   sphere in a light window.
4. **More scaffolding than content.** A course map, gate unlocking, stars, points, streaks, three levels of hints —
   for six lessons about a single qubit. Each new concept (course → episodes on an optical table → a guide with
   tasks) added mechanics and no material.
5. **The "phone 9:16 and videos first" requirement dictated the layout:** the scene no taller than 45% of the
   screen, two lines of text. For a textbook this is a ceiling, and everything hit it.

What is good and stays: the simulator core `shared/quantum` (up to 8 qubits, gates, measurement, seeded RNG, 400
lines of tests), the Bloch sphere math and arc animations (`entities/qubit-view/model`), goal checking
(`features/lab-model`), Laravel + Inertia SSR and all the checks tooling. From the earlier concepts we take the
strong ideas: Feynman's clock arrows as the single image of amplitudes, the "Bomb" episode, the "predict before the
experiment" bet, colored words in the text as the figure's legend, and the optical table morphing into a circuit.

## 2. The new idea in one sentence

**A book in which every figure is alive.** You read it like a good series of articles — connected text, chapters
from simple to complex — but instead of pictures there are real simulations: you can spin them, break them and test
what the text says on them. References: Bartosz Ciechanowski's articles, Distill, Quantum Country, 3Blue1Brown —
but in Russian first and with shot composition on the level of a good popular-science film.

The difference from everything before: **the text leads, the scene proves it.** Before, the scene led and the text
was a caption.

## 3. How a chapter works

A chapter is one long page, 10–15 minutes of reading. Three kinds of live figures:

| Kind | What it is | When |
| --- | --- | --- |
| **Spread scene** | A full-screen scene sticks, the text scrolls over it as a column; scrolling drives the scene (turns the arrow, fires a photon, adds qubits). At key points scrolling lets go of control and waits for your action. | 1–2 per chapter — the main "wow" moments |
| **Inline figure** | A simulation the width of the column with one or two controls right under it. | the main working format, 4–6 per chapter |
| **Live word** | A number or word in a paragraph that you can drag: "let's turn the arrow by *60°*" — you drag the number, the figure next to it responds. | where there is a single parameter |

Reading rules:

- Words in the text are colored in the color of the object in the figure: the text works as a legend.
- **A bet before the experiment**: "what will 1000 measurements show?" — you answer, then run it. Nothing blocks.
- **Margin notes**: history, caveats, "common misconception" (on a phone they expand on tap).
- **Formulas in portions**: the book is not only popular science, it has some science in it too. Formulas stand in
  the main text, but they enter one at a time and always after a figure: first the reader sees the phenomenon in
  the scene, then gets the notation that names it. Each new symbol is explained in words in the same paragraph and
  colored in the color of its object in the figure. Notation introduced once is used afterwards without being
  explained again. Order: `|0⟩` and `|1⟩` → `α|0⟩ + β|1⟩` and the probability rule → a 2×2 gate matrix → two qubits
  and the tensor product.
- **"More" aside**: only derivations and calculations that the text can be read without go under an expandable
  aside. The notation itself and the main formulas are not hidden there.
- **At the end of a chapter**: a three-line summary, 2–4 tasks on the same simulation ("get this state", "save more
  bombs") and a bridge question to the next chapter.
- Reading is not locked: every chapter is open, progress is the place where you stopped plus read marks. Stars,
  points, streaks and gate unlocking are removed.
- **Sandbox** — a separate page with the full set of gates; from any chapter you can carry the current circuit
  into it.

## 4. Wow effects: ten staged moments

Wow is not glow on everything, but a few moments where the picture makes the idea itself visible. Each chapter has
one such moment; it is also the chapter's cover and the frame for sharing.

| Chapter | Moment |
| --- | --- |
| Cover | A live interference field across the whole screen: amplitude waves spread from the cursor, cancel and reinforce each other; the title assembles out of them. |
| Why | Doubling: each scroll adds a switch, the grid of possibilities doubles, overflows the screen, the camera pulls back — and it keeps growing, up to "more than there are atoms". |
| Qubit | The switch "unfolds" into a sphere: the two points 0 and 1 stretch into a ball, and an arrow appears that you can grab. |
| Measurement | Collapse: the arrow snaps to a pole with a flash, 1000 measurements pour down as a rain of dots and stack into a histogram. |
| Interference | Clocks travel along two paths, line up "tail to head" at the detector — and one detector goes dark. You can rewind the photon. |
| Bomb | An interferometer, a bomb on one path, a counter "found, not touched". |
| Two qubits | Two spheres; after CNOT the arrows in them disappear — the state no longer lives in either of them, it is in the thread between them. |
| Grover | Amplitude bars: the oracle flips one, "reflection about the mean" pulls it up — step by step, by scrolling. |
| Shor | Periodicity: a spiral of phases that folds into sharp peaks after the Fourier transform. |
| Hardware | Descent into a cryostat: scrolling = temperature dropping from 300 K to 15 mK, stage by stage, down to the chip. |

The technology behind it: shaders for fields and flashes, post-processing (glow, depth of field) in dark scenes,
GPU particles, spring physics for transitions, a camera that flies to a detail. All with a fallback mode for weak
devices and `prefers-reduced-motion`.

## 5. Contents

Each chapter introduces one new concept and builds on the previous ones.

| Part | No. | Chapter | New concept |
| --- | --- | --- | --- |
| Prologue | 0 | Why a quantum computer | the exponential, honest limits |
| I. One qubit | 1 | Bit and qubit | state as a direction |
| | 2 | Measurement | probability, statistics, collapse |
| | 3 | Gates are rotations | X, H, Z; H·H = I |
| | 4 | Phase | what measurement cannot see |
| II. Interference | 5 | Amplitude clocks | adding and cancelling paths |
| | 6 | The bomb you must not touch | interaction-free measurement |
| III. Many qubits | 7 | Two qubits | 4 amplitudes, CNOT |
| | 8 | Entanglement | Bell states, the "beat Einstein" game |
| | 9 | Teleportation and no-cloning | a three-qubit protocol |
| IV. Algorithms | 10 | The first advantage | Deutsch–Jozsa: one question instead of two |
| | 11 | Grover | amplitude amplification |
| | 12 | Shor | period, Fourier transform, RSA |
| V. Reality | 13 | What it is made of | cryostat, chip, pulses |
| | 14 | Noise and error correction | decoherence, logical qubit |
| | 15 | What comes next | where we are now, honestly |

## 6. Look

I propose **a light page and dark scenes**: the text is read on calm "paper" (long reading on dark is tiring), and
the spread scenes are full-screen dark windows where light can be used for real. The page turning into a dark
scene as you scroll works as a cut by itself.

- Bookish typography: a large serif for the text (with Cyrillic), a sans-serif for captions, a monospace for
  notation. A ~680 px column, margins for notes.
- Three meaningful colors: state/outcome 0, outcome 1, your action. Everything else is neutral.
- 3D only where volume is the point (sphere, table, cryostat). Histograms, circuits, clocks are flat and crisp.
- Phone: text at full width, the spread scene takes the top half of the screen, the text runs under it.

The specifics (fonts, palette, materials) are chosen **not with mockups but by eye on live code**: see stage 0.

## 7. Technology

| Stays | Changes | Goes away |
| --- | --- | --- |
| Laravel 13 + Inertia SSR (SSR matters for a book: the text is indexed and opens instantly) | Engine: instead of "lesson → steps → lines" — "chapter → sections → figures" | `widgets/lesson-player`, the course map, lines, gate unlocking |
| `shared/quantum`, tests | One shared WebGL canvas per page, figures are windows into it (not ten contexts) | The 9:16 requirement as the main frame |
| FSD, checks, i18n for the interface | Figures mount as they approach the viewport and sleep outside it | Stars, points, HUD |
| three + R3F | Added: scroll timeline (`motion`), post-processing, custom shaders | The `machine` module as a separate page (becomes chapter 13) |

New entities: `entities/chapter` (contents, reading progress), `widgets/figure` (figure frame, lazy mounting,
fallback mode), `widgets/scrolly` (spread scene), `features/sandbox`, per-chapter scenes in `scenes/*`.
The simulator core still does not import React, three or the DOM.

## 8. Order of work

**MVP — the cover, the prologue "Why a quantum computer" and chapter 1 "Bit and qubit".** The prologue answers "why
should I read this", chapter 1 shows the format at full strength. Together they are a finished thing that can be
shown.

0. **Choosing the visual language on live code.** The cover + one figure from chapter 1 (the switch unfolds into a
   sphere) in three visual variants within the accepted direction "light page, dark scenes". Real code, not
   mockups. You look in the browser and choose.
1. **The book engine.** Chapter layout, three kinds of figures, shared canvas, scrolling, contents, progress, phone.
   The old lesson engine, the map and the `machine` page are deleted.
2. **Chapter 1 "Bit and qubit" in full**, polished: text, all figures, the wow moment, tasks. This is the
   reference. Stop: we read it and adjust the format. If it is not "wow" and not interesting, we change the
   approach before the prologue.
3. **The prologue "Why a quantum computer"** on the finished engine: the doubling scene, honest limits, a bridge to
   chapter 1.
4. **The cover in final form** and the contents with future chapters (marked "coming soon"). The MVP is done.
5. Next: chapters 2–4 (end of part I), then parts II–V; the sandbox comes with part III.

### On "not interesting"

Beauty is decided by stage 0, interest by the text, and that is a separate requirement for every chapter:

- A chapter opens with **a question or a paradox**, not a definition. Chapter 1: "How much do you need to know about
  an arrow to describe it — and how much of that will it give you when you ask?"
- In the first 30 seconds of reading there is something to **do by hand**, and the result is not obvious.
- Each section ends with something that does not add up — the next one explains it.
- Not a single paragraph "for completeness": if a paragraph cannot be checked on the figure next to it, or does not
  move toward the next question, it is not there.
- The chapter text gets a separate "boring" pass before the scenes are drawn for it.

## 9. Decisions made (2026-11-11)

| Question | Decision |
| --- | --- |
| Reading format | A long page, scenes stick and are driven by scrolling. Lines with "Next" are cancelled. |
| Look | A light page, full-screen dark scenes. |
| Reader | A curious adult and a high-school student. |
| Formulas (2026-11-11, revised) | The earlier decision "no formulas in the main text, math behind a button" is cancelled. Formulas are given in the main text in portions: after a figure, one at a time, with every symbol explained. Only derivations stay behind the button. Not just popular science, but a little science too. |
| Tasks | At the end of a chapter, optional, no points; all chapters are open. |
| Videos and 9:16 | Not a requirement. The book first; videos later, made from finished scenes. |
| MVP | The cover + the prologue + chapter 1 "Bit and qubit". |
| Chapter text | A separate file per chapter and language (`content/ru/01-qubit.tsx`); the interface stays in `shared/i18n/ru.ts`. The rule in `AGENTS.md` is refined at stage 1. [Now: `resources/js/pages/<chapter>/content/<lang>.ts`; interface strings in `shared/i18n/ui/<lang>.ts`.] |
| Languages (2026-11-11, default changed 2026-12-02) | Russian is the original text; English is the default language at unprefixed addresses, Russian, Korean and Hebrew live under `/ru`, `/ko`, `/he`. A card offers the browser's language; nothing redirects by language. Chapter text lives in one file per language, and the layout also works right-to-left. |
| Finished chapters | Prologue, 1 "Bit and qubit", 2 "Measurement", 3 "Gates are rotations". |
| Circuits (2026-11-11) | Chapter 3 has a one-qubit circuit: gates are placed on a single line, tapping a gate removes it. A multi-row circuit editor (several qubits, CNOT) appears in chapter 7 "Two qubits", not earlier. |
| Theory hub (2026-11-11) | Theory is collected in the Obsidian vault `docs/theory` (entry point `Home.md`): source reviews, contents with a formula per chapter (`Contents.md`; the order of symbols is in `Formula ladder.md`), language rules (`Language.md`), notes on chapters and concepts (`Chapters/`, `Concepts/`, `Sources/`). Chapter texts are written from these notes. There is no separate chapter on the universal gate set; complex numbers in the main text are a clock hand without the letter `i`; after sections there are short check questions; the reader is addressed informally (Russian «ты»). |
