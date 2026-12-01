---
tags: [concept]
chapter: 9
english: quantum teleportation
---
# Teleportation

**In one sentence.** Teleportation moves an unknown qubit state from Alice to Bob using an entangled pair shared in advance and two ordinary bits.

## Notation
Alice has the qubit $\alpha\lvert0\rangle+\beta\lvert1\rangle$ and half of the pair $\tfrac{1}{\sqrt2}(\lvert00\rangle+\lvert11\rangle)$. She does a CNOT from her qubit to her half of the pair, then H on her qubit. The joint state of the three qubits regroups into four terms:

$$\tfrac12\big[\lvert00\rangle(\alpha\lvert0\rangle+\beta\lvert1\rangle)+\lvert01\rangle(\alpha\lvert1\rangle+\beta\lvert0\rangle)+\lvert10\rangle(\alpha\lvert0\rangle-\beta\lvert1\rangle)+\lvert11\rangle(\alpha\lvert1\rangle-\beta\lvert0\rangle)\big].$$

Alice measures her two qubits and reports the result. Bob corrects:

| Alice's bits | 00 | 01 | 10 | 11 |
| --- | --- | --- | --- | --- |
| Bob's correction | nothing | X | Z | X, then Z |

Each of the four outcomes comes up with chance $\tfrac14$, whatever $\alpha$ and $\beta$ are.

## In the picture
A three-row circuit: the top two are Alice, the bottom one is Bob; double lines run down from the measurements to the X and Z gates. The arrow in Bob's sphere appears only after the correction.

## How the sources explain it
- [[Watrous — foundations]] — the order: conditions, why it can't be done otherwise, the protocol in words, the analysis, the cost (pp. 96–101); “Bob's qubit already knows $\alpha$ and $\beta$” is an illusion created by the notation (p. 100).
- [[Wong — many qubits and algorithms]] — the key is the regrouping into four terms (§6.5.3, p. 258).
- [[Quantum Country]] — three ways that don't work, then the protocol; Alice's outcomes say nothing about the state (Teleport, “Verifying”).
- [[de Wolf]] — a qubit cannot be dictated: the amplitudes may need infinitely many digits (p. 10).

## Common mistake
“Teleportation is instantaneous.” Without the two bits sent over an ordinary channel, Bob has a useless random qubit. And no copy arises: Alice no longer has the state.

## Related
[[No-cloning]], [[Bell states]], [[Superdense coding]], [[Measurement]], [[CNOT]]; chapter [[09 Teleportation and no-cloning]].
