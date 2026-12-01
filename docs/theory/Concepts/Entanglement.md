---
tags: [concept]
chapter: 8
english: entanglement
---
# Entanglement

**In one sentence.** Two qubits are entangled if their joint state cannot be described as “the first has its own arrow, the second has its own”.

## Notation
The main example:

$$\tfrac{1}{\sqrt2}\lvert00\rangle+\tfrac{1}{\sqrt2}\lvert11\rangle.$$

Outcomes 00 and 11 come up 50% each, while 01 and 10 never do: the answers always match. The “does it factor” test: for a product of two separate states $c_{00}c_{11}=c_{01}c_{10}$. Here $\tfrac12\ne0$ — it does not factor.

It is obtained in two steps from $\lvert00\rangle$: H on the first qubit, then CNOT.

## In the picture
The arrows in both spheres disappear: neither qubit has an arrow on its own, there is only the joint state. Of the four bars, the outer two are standing. The difference from a pair of identical coins is seen not here but in the game with a referee.

## How the sources explain it
- [[Wong — many qubits and algorithms]] — two definitions: “does not factor” (§4.3, pp. 147–149) and “measuring one changes the other” (§6.1, pp. 237–239).
- [[Watrous — foundations]] — two matching coins versus a Bell pair; it is said honestly that by the coincidences they are indistinguishable, the difference is in what you can do with the pair (pp. 28, 46, 94–95).
- [[de Wolf]] — the anchor “a shared tossed coin”, only with amplitudes instead of probabilities (footnote 9, p. 10).
- [[Quantum Country]] — entanglement as the result of a circuit, not a definition (QCVC, step 32).

## Common mistake
“Entangled qubits instantly send signals to each other.” The answers match, but each one is random and cannot be controlled — you cannot send a message this way.

## Related
[[Bell states]], [[CHSH game]], [[Tensor product]], [[CNOT]], [[Teleportation]], [[Decoherence]]; chapter [[08 Entanglement]].
