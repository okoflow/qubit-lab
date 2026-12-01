---
tags: [concept]
chapter: 7
english: CNOT (controlled-NOT)
---
# CNOT

**In one sentence.** CNOT is a two-qubit gate: if the first (control) qubit is 1, it flips the second, otherwise it does nothing.

## Notation
Table: $\lvert00\rangle\to\lvert00\rangle$, $\lvert01\rangle\to\lvert01\rangle$, $\lvert10\rangle\to\lvert11\rangle$, $\lvert11\rangle\to\lvert10\rangle$. In short: $\lvert a\rangle\lvert b\rangle\to\lvert a\rangle\lvert a\oplus b\rangle$, where $\oplus$ is addition without carry ($1\oplus1=0$).

On a superposition, CNOT swaps two amplitudes — those of $\lvert10\rangle$ and $\lvert11\rangle$:

$$\text{CNOT}=\begin{pmatrix}1&0&0&0\\0&1&0&0\\0&0&0&1\\0&0&1&0\end{pmatrix}.$$

Example: $\lvert+\rangle\lvert0\rangle=\tfrac{1}{\sqrt2}(\lvert00\rangle+\lvert10\rangle)$ turns into $\tfrac{1}{\sqrt2}(\lvert00\rangle+\lvert11\rangle)$.

## In the picture
In a two-row circuit — a dot on the control wire, a circle with a cross $\oplus$ on the second, and a vertical line between them. On the bars, the two right-hand bars swap places.

## How the sources explain it
- [[Wong — many qubits and algorithms]] — five notations for one gate in a row; the key one is “swaps two amplitudes” (§4.4.2, pp. 153–155).
- [[Watrous — foundations]] — first on ordinary bits, in words and a table (p. 38).
- [[Quantum Country]] — “if–then” and a warning about $\lvert{+}{-}\rangle$ (QCVC, “The controlled-NOT gate”).
- [[Watrous — algorithms and errors]] — an ideal CNOT spreads errors (16.2, pp. 469–471).

## Common mistake
“The control qubit only looks and does not change.” CNOT turns $\lvert+\rangle\lvert-\rangle$ into $\lvert-\rangle\lvert-\rangle$: it is precisely the control that changed. Phase kickback is built on this.

## Related
[[Two qubits]], [[Entanglement]], [[Bell states]], [[X gate]], [[Oracle]], [[No-cloning]]; chapter [[07 Two qubits]].
