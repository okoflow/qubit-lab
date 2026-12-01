---
tags: [concept]
chapter: 3
english: X gate (NOT, Pauli-X)
---
# X gate

**In one sentence.** The X gate flips a qubit: it makes zero into one and one into zero.

## Notation
Rule: $X\lvert0\rangle=\lvert1\rangle$, $X\lvert1\rangle=\lvert0\rangle$. For any state it swaps the amplitudes:

$$X(\alpha\lvert0\rangle+\beta\lvert1\rangle)=\beta\lvert0\rangle+\alpha\lvert1\rangle,\qquad X=\begin{pmatrix}0&1\\1&0\end{pmatrix}.$$

Example: $0.6\lvert0\rangle+0.8\lvert1\rangle$ turns into $0.8\lvert0\rangle+0.6\lvert1\rangle$; the chances of 36% and 64% swap places. Two X in a row change nothing: $XX=I$.

## In the picture
A half turn of the sphere around the horizontal $x$ axis, on which $\lvert+\rangle$ and $\lvert-\rangle$ lie. The poles swap places, the points on the axis stay put. Two half turns make a full turn. In a circuit — a square with the letter X on the wire.

## How the sources explain it
- [[Wong — one qubit]] — a bridge from the ordinary NOT: a reversible gate swaps the amplitudes, and the sum of squares is preserved (2.6.2, pp. 100–101); geometry explains $X^2=I$ (p. 102).
- [[Quantum Country]] — three views of one gate in a row: rule, circuit, matrix, and a check that they agree (QCVC, “The quantum NOT gate”).
- [[de Wolf]] — gates are reversible, measurement is not (p. 7).

## Common mistake
“X flips any arrow to the opposite point.” It flips only around its own axis: $\lvert+\rangle$ stays $\lvert+\rangle$, and $\lvert-\rangle$ only gets a global sign, which cannot be seen.

## Related
[[Z gate]], [[H gate]], [[Gate matrix]], [[CNOT]], [[Bloch sphere]]; chapter [[03 Gates are rotations]].
