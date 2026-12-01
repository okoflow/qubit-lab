---
tags: [concept]
chapter: 14
english: decoherence
---
# Decoherence

**In one sentence.** Decoherence is the spoiling of a qubit's state because the environment little by little “peeks” at it; the arrow gets shorter as a result.

## Notation
A simple noise model: with chance $1-\varepsilon$ nothing happened to the qubit, with chance $\varepsilon$ an extra gate acted on it. Two kinds of error:

- bit flip — a random $X$ (the arrow slides toward the other pole);
- phase flip — a random $Z$ (the arrow slides along the equator).

Example: a qubit in $\lvert+\rangle$, a random $Z$ with $\varepsilon=0.1$. In 90% of cases it is $\lvert+\rangle$, in 10% $\lvert-\rangle$. On average the arrow along the $x$ axis has length $0.9-0.1=0.8$ instead of 1. We do not introduce the density matrices that other books use to write this.

## In the picture
The arrow in the sphere no longer reaches the surface and over time shrinks toward the center. The center is complete uncertainty: any measurement gives 50/50.

## How the sources explain it
- [[Wong — many qubits and algorithms]] — on the sphere: a bit has one error, a qubit's arrow can slide down or sideways (§4.7.1, pp. 189–190).
- [[Watrous — algorithms and errors]] — noise as a rare random error (10.1–10.2, pp. 293–305) and as a leaked copy: CNOT carries the value off to an extra qubit that is thrown away (Fig. 10.3); points inside the ball (9.3, pp. 273–274).
- [[Quantum Country]] — only a seed: the fragility of the state in the section on the wire; the word itself does not appear.

## Common mistake
“Decoherence is when the qubit breaks.” The qubit is intact; what is lost is the relative phase, and with it interference. The superposition turns into an ordinary “either 0 or 1, we don't know which”.

## Related
[[Measurement]], [[Phase]], [[Bloch sphere]], [[Entanglement]], [[Error correction]], [[Hardware]]; chapter [[14 Noise and error correction]].
