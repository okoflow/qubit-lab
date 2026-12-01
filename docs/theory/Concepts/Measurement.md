---
tags: [concept]
chapter: 2
english: measurement
---
# Measurement

**In one sentence.** Measurement is the question “0 or 1?”, after which the arrow ends up at whichever pole came up.

## Notation
$$\alpha\lvert0\rangle+\beta\lvert1\rangle\ \longrightarrow\ \begin{cases}\lvert0\rangle & \text{with chance } \alpha^2,\\ \lvert1\rangle & \text{with chance } \beta^2.\end{cases}$$

Example: $0.6\lvert0\rangle+0.8\lvert1\rangle$ gives 0 in 36 cases out of 100 and 1 in 64. Measuring the same qubit again shows the same answer. In a circuit, measurement is drawn as a meter symbol with a needle; after it comes a double line — an ordinary bit.

## In the picture
The arrow jumps to a pole and stays there — this is “collapse” (an image, not a term). A rain of 1000 measurements of freshly prepared qubits fills the two bars.

## How the sources explain it
- [[Watrous — foundations]] — a coin under the palm: not looked — “half and half”, looked — one side (p. 7). This is the ordinary part of measurement; next you need to show how a qubit differs.
- [[Quantum Country]] — Alice prepared a qubit and says nothing; can Bob find out the amplitudes? (QCVC, “Measuring a qubit”).
- [[Wong — one qubit]] — the sphere has no privileged top: any two opposite points can be assigned as poles (2.3.3, p. 86).
- [[de Wolf]] — gates are reversible, measurement is not (p. 7).

## Common mistake
“Measurement shows where the arrow was.” It shows one bit and erases the rest: one measurement cannot reveal the amplitudes, you need many identically prepared qubits.

## Related
[[Born rule]], [[Amplitude]], [[No-cloning]], [[Decoherence]], [[Error correction]]; chapter [[02 Measurement]].
