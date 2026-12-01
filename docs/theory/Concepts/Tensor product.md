---
tags: [concept]
chapter: 7
english: tensor product
---
# Tensor product

**In one sentence.** The tensor product is a way to write “the first qubit in this state, and the second next to it in that one” in a single line.

## Notation
The symbol $\otimes$ is read “tensor” or simply “next to”. The notation shrinks in three steps:

$$\lvert0\rangle\otimes\lvert1\rangle=\lvert0\rangle\lvert1\rangle=\lvert01\rangle.$$

It is computed like expanding brackets:

$$(\alpha\lvert0\rangle+\beta\lvert1\rangle)(\gamma\lvert0\rangle+\delta\lvert1\rangle)=\alpha\gamma\lvert00\rangle+\alpha\delta\lvert01\rangle+\beta\gamma\lvert10\rangle+\beta\delta\lvert11\rangle.$$

Example: $\lvert+\rangle\lvert0\rangle=\tfrac{1}{\sqrt2}\lvert00\rangle+\tfrac{1}{\sqrt2}\lvert10\rangle$. Amplitudes multiply just as the chances of independent events do.

## In the picture
Two spheres side by side, each with its own arrow; under them four bars, each one's height the product of two chances.

## How the sources explain it
- [[Wong — one qubit]] — three notations in a row before the reader's eyes; after that the symbol is hardly needed (p. 140).
- [[Quantum Country]] — the symbol is postponed until the fourth essay: people use numbers for years without a definition, too (QM, “The fourth postulate”).
- [[Watrous — foundations]] — the product as “independence”: the probabilities of a pair are products of probabilities (pp. 29–32).

## Common mistake
“Any state of a pair is a product of two states.” No: for a product $c_{00}c_{11}=c_{01}c_{10}$. For $\tfrac{1}{\sqrt2}(\lvert00\rangle+\lvert11\rangle)$ the left side is $\tfrac12$ and the right side is $0$ — this state does not factor.

## Related
[[Two qubits]], [[Entanglement]], [[Bell states]], [[Ket notation]]; chapter [[07 Two qubits]].
