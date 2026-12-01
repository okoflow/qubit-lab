---
tags: [concept]
chapter: 10
english: Deutsch–Jozsa algorithm
---
# Deutsch–Jozsa algorithm

**In one sentence.** The Deutsch–Jozsa algorithm finds out with a single question to the box whether it always answers the same or answers with zeros and ones in equal numbers.

## Notation
It is promised that a function $f$ of $n$ bits is either constant or balanced (half the answers 0, half 1). The circuit: H on all qubits, an oracle with the sign $(-1)^{f(x)}$, H on all again, measurement. The amplitude of the “all zeros” outcome equals the average of the signs:

$$\frac{1}{2^n}\sum_x(-1)^{f(x)}.$$

Constant function: all signs are the same, the average is $\pm1$ — “all zeros” comes up with certainty. Balanced: as many pluses as minuses, the average is 0 — “all zeros” never comes up. Example for $n=2$: $\tfrac{1+1-1-1}{4}=0$.

The smallest case, $n=1$, is Deutsch's problem: one question instead of two.

## In the picture
A question box between two rows of H. On the amplitude bars, pluses and minuses that either add up into one tall bar or cancel it.

## How the sources explain it
- [[Watrous — algorithms and errors]] — entry through a single bit: four functions, the parity problem (5.2, pp. 133–134); an honest count: $2^{n-1}+1$ questions for certainty, but 11 random questions err less than once in a thousand (5.3, pp. 141–142).
- [[Wong — many qubits and algorithms]] — first one qubit (§7.2, pp. 278–279), the ordinary solution in two variants (§7.3.2, pp. 282–283).
- [[de Wolf]] — we follow the state step by step and look at one amplitude (pp. 18–19).

## Common mistake
“This proves a quantum computer is exponentially faster.” Only against an algorithm that is not allowed to make mistakes. The problem was invented for the sake of the technique — phase kickback and cancellation — not for usefulness.

## Related
[[Oracle]], [[Interference]], [[H gate]], [[Phase]], [[Grover's algorithm]]; chapter [[10 The first advantage]].
