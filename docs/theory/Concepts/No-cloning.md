---
tags: [concept]
chapter: 9
english: no-cloning theorem
---
# No-cloning

**In one sentence.** There is no circuit that takes one qubit in an unknown state and makes two identical ones.

## Notation
A copying machine would have to do $\lvert\psi\rangle\lvert0\rangle\to\lvert\psi\rangle\lvert\psi\rangle$ for every $\lvert\psi\rangle$. Let's try CNOT. It copies the poles: $\lvert0\rangle\lvert0\rangle\to\lvert00\rangle$, $\lvert1\rangle\lvert0\rangle\to\lvert11\rangle$. But a gate acts on each term separately, so

$$\lvert+\rangle\lvert0\rangle\ \to\ \tfrac{1}{\sqrt2}(\lvert00\rangle+\lvert11\rangle),$$

whereas two copies would look different: $\lvert+\rangle\lvert+\rangle=\tfrac12(\lvert00\rangle+\lvert01\rangle+\lvert10\rangle+\lvert11\rangle)$. Instead of a copy we got an entangled pair. The same happens with any gate: having copied $\lvert0\rangle$ and $\lvert1\rangle$ correctly, it can no longer copy their sum correctly.

## In the picture
A two-row circuit: the qubit and a blank sheet $\lvert0\rangle$. At the poles the second sphere repeats the first; on the equator the arrows in both spheres vanish.

## How the sources explain it
- [[Wong — many qubits and algorithms]] — three steps: measurement does not help; the known can be copied; the unknown cannot (§4.4.4, pp. 165–166; ex. 4.25).
- [[Watrous — foundations]] — three caveats after the theorem: only a perfect copy of the unknown is forbidden (pp. 88–89).
- [[de Wolf]] — an observation after teleportation: the qubit is moved, not multiplied (pp. 11–12).
- [[Watrous — algorithms and errors]] — $\alpha\lvert000\rangle+\beta\lvert111\rangle$ is not three copies (pp. 376–377).

## Common mistake
“A qubit cannot be copied at all.” A known state is easy to prepare again. What you cannot copy is what you do not know — and measurement gets in the way of finding out.

## Related
[[Measurement]], [[Unitarity]], [[CNOT]], [[Teleportation]], [[Error correction]]; chapter [[09 Teleportation and no-cloning]].
