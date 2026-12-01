---
tags: [concept]
chapter: 7
english: two-qubit state
---
# Two qubits

**In one sentence.** A pair of qubits is described by four amplitudes — one for each of the outcomes 00, 01, 10 and 11 — not by two pairs of two.

## Notation
$$c_{00}\lvert00\rangle+c_{01}\lvert01\rangle+c_{10}\lvert10\rangle+c_{11}\lvert11\rangle,$$

the sum of the squares of the four amplitudes is 1. In the ket $\lvert10\rangle$ the first digit refers to the first qubit, the second to the second.

Example: $\tfrac12\lvert00\rangle+\tfrac12\lvert01\rangle+\tfrac{1}{\sqrt2}\lvert11\rangle$. The chances of the outcomes are 25, 25, 0 and 50%. Measure only the first qubit: zero comes up with chance $\tfrac14+\tfrac14=\tfrac12$, leaving $\tfrac{1}{\sqrt2}\lvert00\rangle+\tfrac{1}{\sqrt2}\lvert01\rangle$ — the matching terms, stretched to a total length of 1.

$n$ qubits have $2^n$ amplitudes.

## In the picture
Four bars instead of two and a two-row circuit. Two spheres side by side work only as long as the qubits are not entangled.

## How the sources explain it
- [[Wong — many qubits and algorithms]] — a board game as a map of states before the formulas (§4.1, pp. 137–140); “300 qubits — more amplitudes than atoms in the universe”, with a caveat right away (§4.2.1, p. 141).
- [[Wong — one qubit]] — an “outcome — probability — what remains” table, first with blanks (4.2.3, pp. 144–145).
- [[Quantum Country]] — the state of a pair is obtained by expanding brackets, with no new symbol (QCVC, “The controlled-NOT gate”).

## Common mistake
“Two qubits are two arrows; four numbers are just another notation.” Two arrows give only some of the possible quadruples of amplitudes; the rest are entangled, and they have no separate arrows.

## Related
[[Tensor product]], [[CNOT]], [[Entanglement]], [[Measurement]], [[Quantum circuit]]; chapters [[00 Why a quantum computer]], [[07 Two qubits]].
