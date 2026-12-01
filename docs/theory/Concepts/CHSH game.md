---
tags: [concept]
chapter: 8
english: CHSH game
---
# CHSH game

**In one sentence.** The CHSH game is a test of entanglement: two players with no communication answer a referee, and with an entangled pair they win more often than any agreed strategy allows.

## Notation
The referee gives Alice a bit $x$ and Bob a bit $y$. They answer with bits $a$ and $b$. Winning: when $x=y=1$ the answers must differ, in the other three cases they must match.

Without qubits the ceiling is 3 cases out of 4, that is 75%: the four conditions on answers chosen in advance contradict each other.

With a Bell pair each measures their own qubit along their own direction, and the answers match with chance $\cos^2$ of the angle between the directions. The angles are chosen so that in three cases the difference is $22.5^\circ$, in the fourth $67.5^\circ$:

$$\cos^2 22.5^\circ=\tfrac{2+\sqrt2}{4}\approx0.854.$$

In the fourth case the answers differ with chance $1-\cos^267.5^\circ$ — the same 85.4%.

## In the picture
Four directions on one circle, neighbors $22.5^\circ$ apart (on the Bloch sphere $45^\circ$ apart: its angles are twice as large). Next to it, a tally of wins over many rounds: 75% versus ≈ 85%.

## How the sources explain it
- [[Watrous — foundations]] — a game with a referee instead of an inequality, a table of rules (pp. 107–111); geometry of the angles (pp. 118–122).
- [[de Wolf]] — first the pair is indistinguishable from a shared coin (p. 145), then the game; the ceiling is proved with four equations summing to $0=1$ (§17.2, p. 147).
- [[Wong — many qubits and algorithms]] — the inequality with the sum $S$, measured on a processor: 2.62 (§6.2.2–6.2.3, pp. 241–248).
- [[Quantum Country]] — the Bell inequality without quantum mechanics (QM, “The Bell inequality”).

## Common mistake
“If they win more often, they must be exchanging signals.” There are no signals; what is refuted is something else — that the answers were written into the qubits in advance.

## Related
[[Entanglement]], [[Bell states]], [[Born rule]], [[Measurement]]; chapter [[08 Entanglement]].
