---
tags: [concept]
chapter: 3
english: quantum circuit
---
# Quantum circuit

**In one sentence.** A quantum circuit is how a program is written down: qubit lines on which gates and measurements are placed from left to right.

## Notation
Each horizontal line (a “wire”) is one qubit. The initial state is labeled on the left, usually $\lvert0\rangle$. A square with a letter is a gate. A meter symbol is a measurement, after which comes a double line: an ordinary bit. Time flows from left to right.

Example: the circuit “$\lvert0\rangle$ — H — H — measurement” always gives 0, because $HH=I$. As a formula the same circuit is written right to left: $HH\lvert0\rangle$.

To undo a circuit, read it from the end and replace each gate with its inverse.

## In the picture
In chapter 3 — one line; from chapter 7 on — two: a two-qubit gate joins the lines with a vertical stroke. Under the circuit — the sphere and the bars for the chosen spot on the wire.

## How the sources explain it
- [[Wong — one qubit]] — one chain $HSTH\lvert0\rangle$ is gone through four times: with brackets (p. 107), as a circuit (p. 111), in a simulator (p. 112), with matrices (p. 128).
- [[Quantum Country]] — the simplest circuit is an empty wire, and in hardware it is also the hardest (QCVC, “Quantum wires”).
- [[de Wolf]] — the rule for reversing a circuit (p. 15).
- [[Watrous — foundations]] — the first real circuit: H, then CNOT, a Bell pair comes out of $\lvert00\rangle$ (pp. 67–70).

## Common mistake
“A wire is a conductor along which the qubit runs.” A wire is time: the qubit stays in place, and the line shows what is done to it in turn.

## Related
[[Gate matrix]], [[CNOT]], [[Measurement]], [[Universal gate set]], [[Bell states]]; chapters [[03 Gates are rotations]], [[07 Two qubits]].
