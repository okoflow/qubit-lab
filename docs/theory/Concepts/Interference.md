---
tags: [concept]
chapter: 5
english: interference
---
# Interference

**In one sentence.** Interference is the adding up of amplitudes that reached the same outcome by different paths: they can reinforce each other or cancel.

## Notation
Several paths lead to an outcome; each has its own amplitude hand. We place the hands tail to head and compute the chance from the length of the sum. Example: two $H$ in a row on $\lvert0\rangle$. Each $H$ contributes a factor $\tfrac{1}{\sqrt2}$, and the path through $\lvert1\rangle$ to $\lvert1\rangle$ gets a minus:

$$\text{to }\lvert0\rangle:\ \tfrac12+\tfrac12=1,\qquad \text{to }\lvert1\rangle:\ \tfrac12-\tfrac12=0.$$

The chance of zero is 100%, one has vanished. If chances added instead of amplitudes, we would get $\tfrac14+\tfrac14=\tfrac12$ for each outcome.

Other books add the hands as complex numbers.

## In the picture
Two paths meet at two detectors. At one, the hands point the same way and give a long sum; at the other, they point at each other and give zero: the detector goes dark.

## How the sources explain it
- [[de Wolf]] — random plus random gives something definite: the plus and minus at $\lvert1\rangle$ cancel (§1.4, p. 9).
- [[Quantum Country]] — the cancellation in $HH$ is noticed right away but named interference later (Search, “What can we learn”).
- [[Wong — many qubits and algorithms]] — in Deutsch–Jozsa the amplitude of “all zeros” is the average of the signs (§7.3.3, p. 286).
- [[Watrous — algorithms and errors]] — the same: for a constant function the signs add, for a balanced one they cancel (5.3, p. 141).

## Common mistake
“A quantum computer tries all options at once.” It arranges things so that the paths to wrong answers cancel each other while those to the right one add up.

## Related
[[Amplitude]], [[Phase]], [[H gate]], [[Deutsch–Jozsa algorithm]], [[Grover's algorithm]]; chapters [[05 Amplitude clocks]], [[06 The bomb you must not touch]].
