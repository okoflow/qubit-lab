---
tags: [concept]
chapter: 11
english: Grover's algorithm
---
# Grover's algorithm

**In one sentence.** Grover's algorithm finds the one wanted option among $N$ in about $\sqrt N$ questions to the box instead of $N/2$.

## Notation
The whole state is one arrow in a plane with axes “the rest” and “the target”. At the start it almost lies flat: its angle $\theta$ to the “the rest” axis is such that

$$\sin\theta=\tfrac{1}{\sqrt N}.$$

One step — two reflections (a question to the oracle and a reflection about the initial arrow) — turns it by $2\theta$. After $k$ steps the chance of success is $\sin^2\big((2k+1)\theta\big)$; you need about

$$k\approx\tfrac{\pi}{4}\sqrt N\ \text{steps}.$$

Example: $N=4$, $\theta=30^\circ$, one step gives $90^\circ$ — the answer with certainty. With $N$ a million — about 785 steps versus half a million attempts on average.

## In the picture
The main picture is the plane, with the arrow rising step by step toward the “target” axis. The second is the amplitude bars: the target grows, the rest sink. A slider for the number of steps shows that after the peak the chance falls again.

## How the sources explain it
- [[Wong — many qubits and algorithms]] — the phone book and the turn by $2\theta$ (§7.6.3, pp. 299–301).
- [[de Wolf]] — three pictures of the two reflections (Fig. 7.2, p. 55) and a warning about extra steps (p. 56).
- [[Quantum Country]] — the story of the discovery: which attempts do not work and why (Search, “Details”); a review of the words “database search” (Search, “Database search?”).
- [[Watrous — algorithms and errors]] — an honest introduction about usefulness (pp. 231–232); “don't overshoot” tables (pp. 247, 249).

## Common mistake
“Grover checks all options at once, instantly.” Many steps are needed, just fewer than for brute force; and the longer you keep turning after the peak, the worse it gets.

## Related
[[Oracle]], [[Interference]], [[Amplitude]], [[Deutsch–Jozsa algorithm]], [[Shor's algorithm]]; chapter [[11 Grover]].
