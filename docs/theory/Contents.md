---
tags: [summary, accepted]
---
# Contents

The book's new table of contents, based on the review of sources ([[Source comparison]]). Formulas by chapter are in [[Formula ladder]]. Status: **accepted 2026-11-11**. For each chapter a note is written in the `Chapters` folder, and the text in `resources/js/pages/<chapter>/content/ru.ts` is written from that note.

## What changes

| # | Change | Why |
| --- | --- | --- |
| 1 | The order of chapters 0–9 stays as it was | It matches Wong's order — the only source aimed at a reader with no background |
| 2 | Formulas are added to the finished chapters 1–3 | New rule: formulas in portions in the main text |
| 3 | Chapter 4 “Phase” takes on complex numbers: the amplitude as a clock hand | Before it, the signs $+$ and $-$ are enough; right after it, the hands are needed for interference |
| 4 | Chapter 8 is built around a game with a referee rather than around a definition | This is how Watrous and de Wolf explain entanglement; the calculation reduces to the half-angle rule from chapter 2 |
| 5 | Chapter 9 gets superdense coding as the mirror problem | In Wong the two are a pair with a shared correction table; each explains the other |
| 6 | Chapter 10 starts with Deutsch's problem; the main hero is phase kickback | This trick recurs in Grover and Shor; in every source the ladder starts with Deutsch |
| 7 | Grover's main picture is a rotation in a plane; the bars come second | That's how all the sources we read do it; the formula for the number of steps can be read straight off the picture |
| 8 | Toffoli and the universal gate set go into margin notes in chapters 7 and 13; there is no separate chapter | An adder built from gates is the dullest part of Wong, and he himself admits that a quantum adder is worse than an ordinary one |
| 9 | At the end of each section, 2–3 short check questions | Quantum Country's format without the spaced-repetition system |

There are no new chapters: numbers and titles stay the same as in `docs/rethink/BOOK.md`.

## Chapters

| Part | # | Chapter | Opening question | New notation | Main experiment | Basis |
| --- | --- | --- | --- | --- | --- | --- |
| Prologue | 0 | Why a quantum computer | Why are 300 switches already too many? | $2^n$ | doubling | de Wolf, introduction; Wong 4.2.1 |
| I. One qubit | 1 | Bit and qubit | How much do you need to know about the arrow to know everything about it? | $\lvert0\rangle$, $\lvert1\rangle$, $\lvert+\rangle$, $\lvert-\rangle$, angles $\theta$, $\varphi$ | the switch opens out into a sphere | Wong 2.2, 2.4 |
| | 2 | Measurement | What is left of the arrow once you look at it? | amplitude, squared amplitude, $\alpha\lvert0\rangle+\beta\lvert1\rangle$, $\alpha^2+\beta^2=1$ | 1000 measurements; a coin under the palm as a contrast | Wong 2.3; Watrous, lesson 1 |
| | 3 | Gates are rotations | Why can't a gate be just anything? | the gate's rule, column, 2×2 matrix, $HH=I$ | a one-line circuit | Wong 2.6, ch. 3; de Wolf, p. 7 |
| | 4 | Phase | Two arrows give the same chances. How do you tell them apart? | the minus sign, the clock hand (length and angle), global and relative phase, $S$, $T$ | $H$ tells $\lvert+\rangle$ from $\lvert-\rangle$ | Watrous, lesson 3; Wong 2.2.2, 2.4.1 |
| II. Interference | 5 | Amplitude clocks | Where did half the outcomes go after the second $H$? | adding amplitudes along paths | two paths, one detector goes dark | de Wolf, p. 9; Feynman (not read) |
| | 6 | The bomb you must not touch | Can you find out that a bomb is live without setting it off? | — (counting with what is already known) | interferometer with a bomb | source needed |
| III. Many qubits | 7 | Two qubits | How many numbers describe two qubits — four, or two times two? | $\lvert00\rangle\ldots\lvert11\rangle$, CNOT, $\otimes$ | two-row circuit editor | Wong 4.2–4.4; Quantum Country |
| | 8 | Entanglement | Can you win more often than any agreed strategy allows? | Bell state, $\cos^2$ of half the angle, 75% and ≈ 85% | game with a referee | Watrous, lesson 4; de Wolf, ch. 17; Wong 6.1–6.3 |
| | 9 | Teleportation and no-cloning | How do you send an arrow that can be neither measured nor copied? | four terms, correction table | three-row circuit; superdense coding | Wong 4.4.4, 6.4–6.5; Quantum Country |
| IV. Algorithms | 10 | The first advantage | Can you learn a property of a box by looking inside once instead of twice? | oracle, phase kickback | Deutsch, then Deutsch–Jozsa | Watrous, lesson 5; Wong 7.1–7.3 |
| | 11 | Grover | How do you find one name in a phone book faster than by leafing through in order? | rotation by $2\theta$, $\tfrac{\pi}{4}\sqrt N$ | plane and bars | Wong 7.6; de Wolf, ch. 7; Quantum Country |
| | 12 | Shor | What do breaking a cipher and a musical chord have in common? | period, Fourier transform | spiral of phases, working through $N=15$ | Wong 7.7–7.10; Watrous, lesson 7 |
| V. Reality | 13 | What it is made of | Why does a qubit live in a fridge? | — | descent into the cryostat | source needed |
| | 14 | Noise and error correction | How do you fix an error without looking at what you are fixing? | $p\to3p^2$, syndrome | three qubits instead of one, the nine-qubit code | de Wolf, ch. 21; Watrous, lessons 13–16; Wong 4.7 |
| | 15 | What comes next | What of all this already works? | — | — | source needed |

## What we do with the finished chapters

| Chapter | What to add | What stays as it is |
| --- | --- | --- |
| 1 Bit and qubit | the names $\lvert0\rangle$, $\lvert1\rangle$, $\lvert+\rangle$, $\lvert-\rangle$ in the main text; unfold the “show the math” sidebar into the text of chapter 2 | the scene, pictures, problems |
| 2 Measurement | the amplitude, the square rule, the general form and normalization; a coin under the palm as a contrast | the collapse scene, convergence to the chances |
| 3 Gates | each gate's rule, column and matrix in the “Three letters” cards; the “why a rotation” derivation | the scene, the one-line circuit |

## Decisions (2026-11-11)

| Question | Decision |
| --- | --- |
| A “Circuit as a program” chapter | No separate chapter. Toffoli is a margin note in chapter 7 (“qubits can do ordinary computation too”), the universal set is one sentence in chapter 13. Reason: the chapter would have no experiment and no idea of its own, and an adder reveals nothing to the reader. |
| Complex numbers in chapter 4 | In the main text the amplitude is a clock hand with a length and an angle, and phase is written as an angle. The letter $i$ and the notation $e^{i\varphi}$ go into a “more detail” sidebar marked “this is how other books write it”. Reason: the main requirement is clarity; everything needed later (adding hands, cancellation) is done on the clock face without $i$. |
| Check questions | We do them: 2–3 short questions at the end of each section. |
