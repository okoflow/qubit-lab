---
tags: [concept]
chapter: 13
english: universal gate set
---
# Universal gate set

**In one sentence.** A universal set is a few gates from which any circuit can be assembled to any desired accuracy.

## Notation
The best-known set: $H$, $T$ and CNOT. What each one gives:

- $H$ — superposition (moves the arrow off the pole);
- CNOT — entanglement;
- $T$ — a turn by an eighth of a full turn, which cannot be assembled from $H$, $S$ and CNOT.

The rest are obtained from them: $S=TT$, $Z=SS$, $X=HZH$. There are infinitely many one-qubit gates (a turn by any angle), while a set has finitely many, so “any” means “arbitrarily close”.

## In the picture
A sphere with the points the arrow can reach in 1, 2, 3… gates. With $H$ and $S$ there are only six points; add $T$ — and they gradually fill the whole sphere.

## How the sources explain it
- [[Wong — one qubit]] — a list of what the set must be able to do, and which gate is responsible for what (4.6.2, pp. 185–186).
- [[de Wolf]] — there are infinitely many gates but finite accuracy; three sets in one list (§2.2, p. 16).
- [[Quantum Country]] — ordinary computation carries over through the Toffoli gate (QCVC, Part III).
- [[Watrous — algorithms and errors]] — the cost of a computation as a number of gates: column addition costs $21n-11$ (6.2, pp. 169–171).

## Common mistake
“The more different gates a machine can do, the more powerful it is.” Three are enough; what matters is not the number of kinds but the accuracy of each and how many are needed for a task.

## Related
[[H gate]], [[Y, S, T gates]], [[CNOT]], [[Quantum circuit]], [[Hardware]]; chapters [[07 Two qubits]], [[13 What it is made of]].
