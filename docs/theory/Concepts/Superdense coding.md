---
tags: [concept]
chapter: 9
english: superdense coding
---
# Superdense coding

**In one sentence.** Superdense coding is teleportation in reverse: Alice sends one qubit and Bob receives two ordinary bits, because they shared an entangled pair in advance.

## Notation
The shared pair is $\lvert\Phi^+\rangle=\tfrac{1}{\sqrt2}(\lvert00\rangle+\lvert11\rangle)$. Alice touches only her own qubit:

| Wants to send | Her gate | The pair becomes |
| --- | --- | --- |
| 00 | nothing | $\lvert\Phi^+\rangle$ |
| 01 | X | $\lvert\Psi^+\rangle$ |
| 10 | Z | $\lvert\Phi^-\rangle$ |
| 11 | X, then Z | $\lvert\Psi^-\rangle$ (with a global minus) |

Then she sends her qubit to Bob. Bob does CNOT (Alice's qubit is the control), then H on Alice's qubit, and measures both: out come exactly the two intended bits. Check for the row “10”: $\lvert\Phi^-\rangle\to\lvert-\rangle\lvert0\rangle\to\lvert10\rangle$.

## In the picture
A two-row circuit, the mirror image of the Bell pair creation circuit: H and CNOT on the left, Alice's gate in the middle, CNOT and H on the right. The correction table is the same as in teleportation.

## How the sources explain it
- [[Wong — many qubits and algorithms]] — a pair of mirror problems with one table I, X, Z, XZ (§6.4–6.5, pp. 255–259).
- [[Watrous — foundations]] — the point in one sentence: Alice chooses which of the four Bell states they share, Bob finds out which (p. 106).
- [[de Wolf]] — only a two-step exercise (ex. 14 of chapter 1, p. 12).

## Common mistake
“Two bits were written into one qubit.” One qubit still holds one bit; the second “arrived” in advance in the other half of the pair. Two qubits traveled, it's just that one did so before Alice chose the message.

## Related
[[Teleportation]], [[Bell states]], [[Entanglement]], [[X gate]], [[Z gate]]; chapter [[09 Teleportation and no-cloning]].
