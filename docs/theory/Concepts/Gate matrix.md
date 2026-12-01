---
tags: [concept]
chapter: 3
english: gate matrix
---
# Gate matrix

**In one sentence.** A gate matrix is a table of two columns: the first records what the gate turns $\lvert0\rangle$ into, the second what it turns $\lvert1\rangle$ into.

## Notation
We write the state as a column of amplitudes $\begin{pmatrix}\alpha\\\beta\end{pmatrix}$. The gate acts like this: take $\alpha$ parts of the first column and $\beta$ parts of the second.

$$\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}\alpha\\\beta\end{pmatrix}=\begin{pmatrix}a\alpha+b\beta\\c\alpha+d\beta\end{pmatrix}.$$

Example with $H=\tfrac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ and the state $0.6\lvert0\rangle+0.8\lvert1\rangle$: we get $\tfrac{1.4}{\sqrt2}\approx0.99$ and $\tfrac{-0.2}{\sqrt2}\approx-0.14$. The chances are 98% and 2%, summing to 100.

A chain of gates is written right to left: in $HX\lvert0\rangle$, X acts first.

## In the picture
A gate card: on the left the rotation of the sphere, on the right two columns labeled “where $\lvert0\rangle$ goes” and “where $\lvert1\rangle$ goes”.

## How the sources explain it
- [[Wong — one qubit]] — the gate is described three times: rule and rotation (2.6.3), general law (2.6.4), and only then the matrix from two already known columns (3.3.1, p. 124); a table of six gates — 3.3.2, p. 127.
- [[Quantum Country]] — the matrix from the first gate, a four-line check (QCVC, step 19).
- [[Source comparison]] — conclusion 7: the matrix is better assembled from what is already known.

## Common mistake
“The matrix has to be memorized.” You can write it yourself, knowing the gate's two rules. And the order trap: in a circuit gates go left to right, in a product right to left.

## Related
[[X gate]], [[Z gate]], [[H gate]], [[Unitarity]], [[Quantum circuit]], [[Ket notation]]; chapter [[03 Gates are rotations]].
