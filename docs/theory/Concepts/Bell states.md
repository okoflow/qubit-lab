---
tags: [concept]
chapter: 8
english: Bell states
---
# Bell states

**In one sentence.** The Bell states are the four most entangled states of two qubits: in two of them the answers always match, in two they always differ.

## Notation
$$\lvert\Phi^\pm\rangle=\tfrac{1}{\sqrt2}(\lvert00\rangle\pm\lvert11\rangle),\qquad \lvert\Psi^\pm\rangle=\tfrac{1}{\sqrt2}(\lvert01\rangle\pm\lvert10\rangle).$$

$\Phi$ (“phi”) means the answers match, $\Psi$ (“psi”) means they differ; the superscript sign is the sign between the terms. All four are made by one circuit, “H on the first qubit, then CNOT”:

| Input | Output |
| --- | --- |
| $\lvert00\rangle$ | $\lvert\Phi^+\rangle$ |
| $\lvert10\rangle$ | $\lvert\Phi^-\rangle$ |
| $\lvert01\rangle$ | $\lvert\Psi^+\rangle$ |
| $\lvert11\rangle$ | $\lvert\Psi^-\rangle$ |

## In the picture
A two-row circuit: H, then CNOT. On the bars, $\Phi$ has the outer two, $\Psi$ the middle two. The sign is not visible on the bars: it shows up if you run the circuit backwards.

## How the sources explain it
- [[Wong — many qubits and algorithms]] — four lines of “what went in — what came out” (§4.4.2, p. 158).
- [[Watrous — foundations]] — the course's first real circuit makes a Bell pair from $\lvert00\rangle$ (pp. 67–70).
- [[de Wolf]] — the same pair under the name EPR pair (§1.3, p. 8).

## Common mistake
“$\Phi^+$ and $\Phi^-$ are the same thing, the chances are identical.” The sign here is a relative phase. The reverse circuit (CNOT, then H) turns the four states into four different answers 00, 10, 01, 11 — teleportation and superdense coding run on this.

## Related
[[Entanglement]], [[CNOT]], [[H gate]], [[Phase]], [[Teleportation]], [[Superdense coding]], [[CHSH game]]; chapter [[08 Entanglement]].
