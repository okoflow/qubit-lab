---
tags: [concept]
chapter: 10
english: oracle (query, black box)
---
# Oracle

**In one sentence.** An oracle is a question box: it is given an input $x$, it answers $f(x)$, and you cannot look inside; an algorithm's work is counted in the number of questions.

## Notation
The reversible form: the answer is added to the second qubit,

$$\lvert x\rangle\lvert y\rangle\to\lvert x\rangle\lvert y\oplus f(x)\rangle.$$

If the second qubit is set to $\lvert-\rangle$ in advance, the answer goes into the sign — this is **phase kickback**:

$$\lvert x\rangle\to(-1)^{f(x)}\lvert x\rangle.$$

Read: “if $f(x)=1$, the amplitude of $x$ changes sign”. Example: $f(2)=1$, the rest zeros; the four amplitudes $\tfrac12,\tfrac12,\tfrac12,\tfrac12$ become $\tfrac12,\tfrac12,-\tfrac12,\tfrac12$.

## In the picture
In the circuit — a wide block across all wires. On the amplitude bars the marked bar flips downward; the chances do not change.

## How the sources explain it
- [[Watrous — algorithms and errors]] — an ordinary circuit next to a circuit with a hidden input (Figs. 5.1–5.2, pp. 128–129); building the oracle does not count (p. 133); phase kickback from two viewpoints (5.2, pp. 136–137).
- [[Wong — many qubits and algorithms]] — two ways of counting work: gates and questions (§7.1.1–7.1.2, pp. 273–275); the answer goes into the sign (§7.1.4, pp. 276–277).
- [[Quantum Country]] — the oracle recognizes the solution rather than knowing it (Search, “The building blocks”).
- [[de Wolf]] — the oracle as memory: give an address, get a bit (§2.4, pp. 17–18).

## Common mistake
“The oracle already knows the answer, so the problem is solved in advance.” It can only check a proposed option — like a lock checking a key without hinting which key is right.

## Related
[[Phase]], [[CNOT]], [[Deutsch–Jozsa algorithm]], [[Grover's algorithm]], [[Interference]]; chapter [[10 The first advantage]].
