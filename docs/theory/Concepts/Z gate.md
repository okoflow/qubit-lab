---
tags: [concept]
chapter: 3
english: Z gate (Pauli-Z, phase flip)
---
# Z gate

**In one sentence.** The Z gate changes the sign in front of $\lvert1\rangle$ and touches nothing else.

## Notation
Rule: $Z\lvert0\rangle=\lvert0\rangle$, $Z\lvert1\rangle=-\lvert1\rangle$.

$$Z(\alpha\lvert0\rangle+\beta\lvert1\rangle)=\alpha\lvert0\rangle-\beta\lvert1\rangle,\qquad Z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.$$

In the language of hands: the amplitude of $\lvert1\rangle$ turns by half a turn. Example: $Z\lvert+\rangle=\lvert-\rangle$, $Z\lvert-\rangle=\lvert+\rangle$. The chances of 0 and 1 do not change. $ZZ=I$.

## In the picture
A half turn of the sphere around the vertical axis. The poles stay in place, the equator turns: $\lvert+\rangle$ and $\lvert-\rangle$ swap places. The chance bars do not move.

## How the sources explain it
- [[Wong — one qubit]] — a family of turns around the vertical: Z by 180°, S by 90°, T by 45° (pp. 103–105).
- [[de Wolf]] — for each gate, one sentence in words, its action on $\lvert0\rangle$ and $\lvert1\rangle$, the matrix (§1.4, pp. 9–10).
- [[Watrous — algorithms and errors]] — Z as the “phase flip” error: the three-qubit code does not see it (pp. 380–381).

## Common mistake
“Z does nothing, since the chances are the same.” At the poles, yes: there the minus becomes a global phase. But on the equator Z turns $\lvert+\rangle$ into $\lvert-\rangle$, and the next $H$ tells them apart with certainty: $HZH=X$.

## Related
[[Phase]], [[X gate]], [[H gate]], [[Y, S, T gates]], [[Decoherence]], [[Error correction]]; chapters [[03 Gates are rotations]], [[04 Phase]].
