---
tags: [concept]
chapter: 1
english: ket notation (Dirac notation)
---
# Ket notation

**In one sentence.** A ket is a frame made of a bar and an angle bracket, into which the name of a state is written so the state is not confused with a number.

## Notation
$\lvert0\rangle$ is read “ket zero”, $\lvert1\rangle$ “ket one”. Any name can stand inside: $\lvert+\rangle$, $\lvert-\rangle$, $\lvert\psi\rangle$ (“ket psi” — the usual name for an arbitrary state), $\lvert00\rangle$ for two qubits.

The number in front of a ket is an amplitude: in $0.6\lvert0\rangle+0.8\lvert1\rangle$ the frames say “which outcome” and the numbers say “with what weight”.

From chapter 3 on, a ket can be written as a column of amplitudes:

$$\lvert0\rangle=\begin{pmatrix}1\\0\end{pmatrix},\qquad \lvert1\rangle=\begin{pmatrix}0\\1\end{pmatrix}.$$

## In the picture
A ket is a label on a point of the sphere. $\lvert0\rangle$ stands at the top pole, $\lvert1\rangle$ at the bottom, $\lvert+\rangle$ and $\lvert-\rangle$ on the equator opposite each other.

## How the sources explain it
- [[Wong — one qubit]] — the ket as a label: “zero in a bracket”, not a word about columns until chapter 3 (2.2.1, p. 74; 3.1.1, p. 115).
- [[Quantum Country]] — the notation must not be taken apart: $\lvert0\rangle$ is a single symbol, like a digit (QCVC, “Connecting qubits to bits”).
- [[Watrous — foundations]] — the ket is tied to something familiar: a card's suit, a switch's position (pp. 6, 15–16).

## Common mistake
“$\lvert0\rangle$ is zero, so there is nothing there.” $\lvert0\rangle$ is a full-fledged state: the arrow points up. Zero is a number, while $\lvert0\rangle$ is a name.

## Related
[[Qubit]], [[Superposition]], [[Amplitude]], [[Gate matrix]], [[Two qubits]]; chapter [[01 Bit and qubit]].
