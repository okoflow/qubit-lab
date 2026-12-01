---
tags: [concept]
chapter: 3
english: unitarity
---
# Unitarity

**In one sentence.** Unitarity is the requirement that a gate not change the arrow's length: after the gate the chances must still sum to 100%.

## Notation
In words: the sum of the squares of the amplitudes before the gate equals the sum after. It follows that a gate is a rotation and that it can be undone.

Check for $X$: it was $0.6$ and $0.8$, it became $0.8$ and $0.6$; $0.64+0.36=1$. Counterexample: a “reset” that sends both $\lvert0\rangle$ and $\lvert1\rangle$ to $\lvert0\rangle$. From $\lvert-\rangle$ it would make $\tfrac{1}{\sqrt2}\lvert0\rangle-\tfrac{1}{\sqrt2}\lvert0\rangle$ — nothing at all. It cannot be a gate.

Other books write the condition as the formula $U^\dagger U=I$: the matrix reflected across the diagonal (and with the hands' angles taken with the opposite sign) undoes the original.

## In the picture
The arrow in the sphere always reaches the surface. Any gate moves it over the sphere but neither shortens nor lengthens it.

## How the sources explain it
- [[de Wolf]] — a derivation instead of a postulate: probabilities sum to one, so the length is 1 both before and after the operation (§1.2.2–1.2.3, pp. 4, 7).
- [[Quantum Country]] — the same chain in one line, and a matrix $J$ that looks like H but is not a gate (QCVC, “What does it mean for a matrix to be unitary?”).
- [[Wong — one qubit]] — first the requirement in words (p. 99), the formula a chapter later (pp. 131–133).
- [[Watrous — foundations]] — “matrices that take valid states to valid states” (p. 19).

## Common mistake
“You can invent any gate you like.” You cannot: only reversible, length-preserving transformations qualify. The only irreversible thing in a quantum computer is measurement.

## Related
[[Born rule]], [[Gate matrix]], [[Measurement]], [[No-cloning]], [[Decoherence]]; chapter [[03 Gates are rotations]].
