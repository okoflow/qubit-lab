---
tags: [concept]
chapter: 13
english: quantum hardware
---
# Hardware

**In one sentence.** Hardware is the physical device a qubit lives in: any system with two distinguishable states that can be both shielded from the world and made to obey.

## Notation
The concept has no formula of its own. A machine is described in numbers: how many qubits, how often a gate errs (error rate $p$), how long a qubit keeps its state, which qubits are connected to each other. Example: if the qubits stand in a line, a CNOT between distant ones first requires swapping states along the chain — and every extra gate adds noise.

The reviewed sources have no exact numbers for chapter 13, see [[Source comparison]], section “What we are missing”.

## In the picture
A descent into a cryostat: from the room downward, colder stage by stage, to the chip with the qubits. Next to it, two histograms of the same circuit: ideal and from a real machine.

## How the sources explain it
- [[Wong — one qubit]] — seven platforms, a paragraph each, and the conclusion: for information they are all the same (2.5, p. 97).
- [[Wong — many qubits and algorithms]] — one circuit on a simulator and on a processor, two histograms (§5.1.3–5.1.4, pp. 215–219); qubits in a line and swaps (p. 212).
- [[Quantum Country]] — the contradiction: what is weakly coupled to the world stores well but is hard to control (QCVC, “Quantum wires”; Teleport, “Discussion”).

## Common mistake
“A machine's power is its number of qubits.” Many noisy qubits are worse than a few precise ones: what matters is how many gates the circuit can perform before noise eats the answer.

## Related
[[Qubit]], [[Decoherence]], [[Error correction]], [[Universal gate set]], [[Quantum circuit]]; chapters [[13 What it is made of]], [[15 What comes next]].
