---
tags: [concept]
chapter: 3
english: Hadamard gate
---
# H gate

**In one sentence.** The H gate (Hadamard gate) moves a pole to the equator and back: it turns a definite answer into “half and half”, and “half and half” into a definite answer.

## Notation
Rule: $H\lvert0\rangle=\lvert+\rangle$, $H\lvert1\rangle=\lvert-\rangle$, and back: $H\lvert+\rangle=\lvert0\rangle$, $H\lvert-\rangle=\lvert1\rangle$.

$$H=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix},\qquad HH=I.$$

The first column is where $\lvert0\rangle$ goes, the second where $\lvert1\rangle$ goes; the minus in the second column is exactly the difference between $\lvert+\rangle$ and $\lvert-\rangle$. Example: $H\lvert+\rangle$ gives $\lvert1\rangle$ the amplitude $\tfrac12-\tfrac12=0$, and $\lvert0\rangle$ the amplitude $\tfrac12+\tfrac12=1$.

## In the picture
A half turn of the sphere around a tilted axis lying midway between the $x$ axis and the vertical. The top pole goes to $\lvert+\rangle$, the bottom to $\lvert-\rangle$. A second identical turn brings everything back.

## How the sources explain it
- [[Wong — one qubit]] — H is a rotation just like the others, checked on all six points of the sphere (pp. 105–107).
- [[Quantum Country]] — “guess what two H in a row will do”: the guess “H scrambles” is broken by calculation (QCVC, “The Hadamard gate”).
- [[de Wolf]] — three steps: H on $\lvert0\rangle$ — 50/50, on $\lvert1\rangle$ — 50/50, on their sum — exactly $\lvert0\rangle$ (§1.4, p. 9).
- [[Watrous — foundations]] — H tells $\lvert+\rangle$ and $\lvert-\rangle$ apart with certainty (p. 21).

## Common mistake
“H creates randomness.” H tosses nothing: it turns the arrow in a strictly definite way. Only the measurement after it is random.

## Related
[[Superposition]], [[Phase]], [[Interference]], [[X gate]], [[Z gate]], [[Bell states]]; chapters [[03 Gates are rotations]], [[05 Amplitude clocks]].
