---
tags: [concept]
chapter: 4
english: phase (global and relative)
---
# Phase

**In one sentence.** Phase is the angle of the amplitude hand: the chances do not depend on it, but what the next gate does to the state does.

## Notation
An amplitude is a clock hand: a length and an angle. Multiplying by a phase $\varphi$ means turning the hand by the angle $\varphi$ without changing its length. The simplest case is a half turn, the “minus” sign:

$$\lvert+\rangle=\tfrac{1}{\sqrt2}\lvert0\rangle+\tfrac{1}{\sqrt2}\lvert1\rangle,\qquad \lvert-\rangle=\tfrac{1}{\sqrt2}\lvert0\rangle-\tfrac{1}{\sqrt2}\lvert1\rangle.$$

Both have chances of 50/50, but $H\lvert+\rangle=\lvert0\rangle$, while $H\lvert-\rangle=\lvert1\rangle$.

- **Relative phase** — the angle between the hands of $\lvert0\rangle$ and $\lvert1\rangle$. It can be detected.
- **Global phase** — a turn of both hands at once. It cannot be detected by anything: $-\lvert1\rangle$ and $\lvert1\rangle$ are the same state.

Other books write a turn by $\varphi$ as a factor $e^{i\varphi}$; a quarter turn is $i$.

## In the picture
On the sphere, relative phase is longitude: the arrow moves along the equator. On the clock faces, it is the angle between the two hands.

## How the sources explain it
- [[Watrous — foundations]] — a puzzle in two steps: $\lvert+\rangle$ and $\lvert-\rangle$ are indistinguishable by measurement (pp. 17–18), yet after $H$ they differ with certainty (p. 21).
- [[Wong — one qubit]] — phase as a way to reach other points of the equator (pp. 77–78); global and relative side by side, by calculation (2.4.1, pp. 91–92).
- [[Quantum Country]] — global phase disappears in the squares (QCVC, step 36).
- [[Watrous — algorithms and errors]] — phase kickback: the answer goes into the sign (5.2, pp. 136–137).

## Common mistake
“Since phase does not change the chances, it affects nothing.” Relative phase is invisible in this measurement but visible after a rotation — all algorithms are built on it.

## Related
[[Amplitude]], [[Z gate]], [[Y, S, T gates]], [[Interference]], [[Oracle]]; chapter [[04 Phase]].
