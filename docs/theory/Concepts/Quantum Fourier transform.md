---
tags: [concept]
chapter: 12
english: quantum Fourier transform (QFT)
---
# Quantum Fourier transform

**In one sentence.** The quantum Fourier transform turns a repeating pattern of amplitudes into peaks from which you can read how often it repeats — like breaking a chord into notes.

## Notation
Let there be $N$ outcomes. The state $\lvert j\rangle$ goes to an equal mix of all $\lvert k\rangle$, where the amplitude of $\lvert k\rangle$ is a hand of length $\tfrac{1}{\sqrt N}$ turned by the fraction of a turn $\tfrac{jk}{N}$. Example: $N=4$, $j=1$ — four hands of length $\tfrac12$ at angles $0^\circ$, $90^\circ$, $180^\circ$, $270^\circ$.

Other books write it like this:

$$\lvert j\rangle\to\frac{1}{\sqrt N}\sum_{k=0}^{N-1}e^{2\pi i\,jk/N}\lvert k\rangle.$$

For $N=2$ this is just the H gate.

## In the picture
The hands of neighboring outcomes are twisted into a spiral: the larger $j$, the steeper the step. In the reverse direction the spiral gathers into one tall bar, because hands spread evenly around a circle sum to zero, while coinciding ones add up.

## How the sources explain it
- [[Wong — many qubits and algorithms]] — entry through sound: a chord and a spectrum with three peaks (§7.7.1, pp. 306–310).
- [[Watrous — algorithms and errors]] — the transform is not announced but found as the answer to a question (pp. 197–199); a step of $1/N$ of a turn and the zero sum around the circle (pp. 201, 204).
- [[de Wolf]] — for $N=2$ it is Hadamard (p. 29); the answer is not written out but hidden in the amplitudes (pp. 31–32).

## Common mistake
“It computes the ordinary Fourier transform, only faster.” The result is amplitudes, and you cannot read them all: a measurement gives one outcome. It is useful only when one peak is needed, as in period finding.

## Related
[[Phase]], [[Interference]], [[H gate]], [[Shor's algorithm]], [[Amplitude]]; chapter [[12 Shor]].
