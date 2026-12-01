---
tags: [summary]
---
# Formula ladder

The order in which symbols and formulas appear in the book. The rule from `docs/rethink/BOOK.md`: a formula comes after the picture, one at a time, and every new symbol is explained in words in the same paragraph. Once a notation has been introduced, it is used from then on without being explained again.

Three rules taken from the sources:

- **Number first, then letter.** A concrete state comes before the general form ([[Wong — one qubit]], [[Quantum Country]]).
- **Reason first, then notation.** A formula answers a question the reader has already asked themselves while looking at the scene.
- **Derive where we can.** Normalization follows from “the probabilities add up to 1”, rotation from preservation of length ([[de Wolf]]).

## Steps

| № | Chapter | What is introduced | What the reader has already seen in the scene | Where the move comes from |
| --- | --- | --- | --- | --- |
| 1 | 0 Why | $2^n$ | a grid of possibilities that doubles | our own |
| 2 | 1 Bit and qubit | $\lvert0\rangle$, $\lvert1\rangle$ — names of the poles | the arrow on the sphere, two poles | Wong 2.2.1 |
| 3 | 1 | $\lvert+\rangle$, $\lvert-\rangle$ — names of points on the equator | the arrow on the equator | Wong, formula 2.1 |
| 4 | 1 | angles $\theta$ (tilt) and $\varphi$ (turn) | the tilt and turn sliders | Wong 2.4 |
| 5 | 2 Measurement | $\tfrac{1}{\sqrt2}\lvert0\rangle+\tfrac{1}{\sqrt2}\lvert1\rangle$ and the word “amplitude” | a rain of 1000 measurements, split evenly | Wong 2.2.2, 2.3.1 |
| 6 | 2 | the rule: probability equals the square of the amplitude | probability bars at different tilts | Wong 2.3.1 |
| 7 | 2 | $0.6\lvert0\rangle+0.8\lvert1\rangle$, then $\alpha\lvert0\rangle+\beta\lvert1\rangle$ and $\alpha^2+\beta^2=1$ | 36% and 64% on the bars | Quantum Country; derivation — de Wolf |
| 8 | 2 | $\alpha=\cos\tfrac{\theta}{2}$, $\beta=\sin\tfrac{\theta}{2}$ | the link between tilt and probabilities from chapter 1 | our own: Wong does not explain $\theta/2$ |
| 9 | 3 Gates | $X\lvert0\rangle=\lvert1\rangle$, $X\lvert1\rangle=\lvert0\rangle$ — a gate as a rule | a half-turn of the arrow | Wong 2.6 |
| 10 | 3 | the column $\begin{pmatrix}\alpha\\\beta\end{pmatrix}$ — two amplitudes, one above the other | — | Wong, ch. 3 |
| 11 | 3 | a 2×2 matrix: the first column is where $\lvert0\rangle$ goes, the second is where $\lvert1\rangle$ goes; matrices $X$, $Z$, $H$ | the “Three letters” gate cards | Wong, ch. 3 |
| 12 | 3 | $HH=I$, writing a chain of gates right to left | a one-line circuit | Wong 2.6.3, 2.7 |
| 13 | 4 Phase | the minus sign before $\lvert1\rangle$: $\lvert+\rangle$ and $\lvert-\rangle$ give the same probabilities, but $H$ tells them apart | two arrows on the equator | Watrous, lessons 3–4 |
| 14 | 4 | the amplitude as a clock hand: length and angle $\varphi$; multiplying by a phase means turning the hand. The notation $e^{i\varphi}$ appears only in the “more detail” sidebar | the clock face | Feynman (not read), Wong 2.2.3 |
| 15 | 4 | probability equals the square of the hand's length; global and relative phase; gates $S$ and $T$ as a quarter and an eighth of a turn | longitude on the sphere | Wong 2.4.1, 2.6.3 |
| 16 | 5 Interference | adding amplitudes along paths: $\tfrac12+\tfrac12$ and $\tfrac12-\tfrac12$ | hands placed “tail to head” | de Wolf, p. 9 |
| 17 | 7 Two qubits | $\lvert00\rangle,\lvert01\rangle,\lvert10\rangle,\lvert11\rangle$ and four amplitudes | two spheres side by side | Wong 4.2 |
| 18 | 7 | CNOT: first a table on ordinary bits, then “swaps two amplitudes”, then the symbol in the circuit | a two-row circuit | Wong 4.4.2, Watrous |
| 19 | 7 | $\otimes$ as “the state of the first next to the state of the second”, expanding brackets | — | Quantum Country (brackets), Wong |
| 20 | 8 Entanglement | $\tfrac{1}{\sqrt2}(\lvert00\rangle+\lvert11\rangle)$ and the fact that it cannot be written as a product | the arrows in the spheres disappear | Wong 4.3, 6.1 |
| 21 | 8 | the probability that the answers match equals $\cos^2$ of half the angle between the devices on the sphere (the same rule as in chapter 2); 75% and ≈ 85% | the game with a referee | Watrous, lesson 4; de Wolf, ch. 17 |
| 22 | 9 Teleportation | the expansion into four terms and the correction table: nothing, $X$, $Z$, “$X$ and $Z$” | a three-row circuit | Wong 6.5, Quantum Country |
| 23 | 10 The first advantage | the oracle $\lvert x\rangle\to(-1)^{f(x)}\lvert x\rangle$ — phase kickback | the question box | Watrous, pp. 136–137 |
| 24 | 11 Grover | the angle $\theta$ with $\sin\theta=\tfrac{1}{\sqrt N}$, a rotation by $2\theta$, the number of steps $\approx\tfrac{\pi}{4}\sqrt N$ | the plane “target — the rest” | Wong 7.6, de Wolf, ch. 7 |
| 25 | 12 Shor | the period $r$: $a^r \bmod N = 1$; the Fourier transform as “splitting a chord into notes” | a spiral of phases and peaks | Wong 7.7–7.10 |
| 26 | 14 Noise and errors | $p\to3p^2$ for the repetition code; the syndrome as a parity check | three qubits instead of one | de Wolf, ch. 21; Watrous |

## What we deliberately do not introduce in the main text

- **The bra $\langle a\rvert$ and the inner product** — they go into the “more detail” sidebar; in the main text the “square of the amplitude” is enough.
- **The letter $i$, the notation $e^{i\varphi}$ and Euler's formula** — in the main text the amplitude remains a clock hand; the notation with $i$ is given in a sidebar so the reader will recognize it in other books.
- **Density matrices and channels** — chapter 14 makes do with the words “the arrow gets shorter”.
- **The derivation of the Fourier transform** — in Wong it is three pages of formulas; we have a picture and one definition.
