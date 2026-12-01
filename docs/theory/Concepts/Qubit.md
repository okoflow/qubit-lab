---
tags: [concept]
chapter: 1
english: qubit
---
# Qubit

**In one sentence.** A qubit is the smallest portion of quantum information: an arrow that can point to any point of a sphere, but when measured answers only “0” or “1”.

## Notation
The arrow is given by two angles: the tilt $\theta$ from the top and the turn $\varphi$ around the vertical. Up is $\lvert0\rangle$, down is $\lvert1\rangle$. From chapter 2 on, the same thing is written with two amplitudes:

$$\alpha\lvert0\rangle+\beta\lvert1\rangle,\qquad \alpha=\cos\tfrac{\theta}{2}.$$

The length of the amplitude hand at $\lvert1\rangle$ is $\sin\tfrac{\theta}{2}$, its angle on the clock face is $\varphi$. Other books write this as $\beta=e^{i\varphi}\sin\tfrac{\theta}{2}$.

Example: $\theta=90^\circ$, $\varphi=0$ gives $\tfrac{1}{\sqrt2}\lvert0\rangle+\tfrac{1}{\sqrt2}\lvert1\rangle$, chances 50/50.

## In the picture
A two-position switch opens up into a sphere: the two poles are the old “off” and “on”, everything else is new. The closer the arrow is to a pole, the taller that pole's chance bar.

## How the sources explain it
- [[Wong — one qubit]] — first a board game: a ball moves among six positions, and only then do the rules get the names of gates (2.1, pp. 73–74).
- [[Quantum Country]] — the Rubik's cube comparison: first play with it, then reason about meaning (QCVC, “What does the quantum state mean?”).
- [[Wong — one qubit]] — there are seven carriers but one information: any two distinguishable states (2.5, p. 97).
- [[de Wolf]] — the qubit arrives as the seventh step, after the general theory (§1.3, p. 7); we need the reverse order.

## Common mistake
“A qubit holds infinitely much information, since there are infinitely many points on the sphere.” Only one bit can be extracted from one qubit: a measurement gives 0 or 1.

## Related
[[Ket notation]], [[Superposition]], [[Bloch sphere]], [[Amplitude]], [[Measurement]], [[Hardware]]; chapter [[01 Bit and qubit]].
