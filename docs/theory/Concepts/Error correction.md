---
tags: [concept]
chapter: 14
english: quantum error correction
---
# Error correction

**In one sentence.** Error correction is a way of storing one qubit in several so that an error can be found and removed without learning the state itself.

## Notation
The three-qubit code:

$$\alpha\lvert0\rangle+\beta\lvert1\rangle\ \to\ \alpha\lvert000\rangle+\beta\lvert111\rangle.$$

These are not three copies but one entangled state. We check not the qubits but two questions: “are the first and second the same?”, “are the second and third the same?”. The pair of answers is the **syndrome**: “yes, yes” — no error; “no, yes” — the first is flipped; “no, no” — the second; “yes, no” — the third. The syndrome says nothing about $\alpha$ and $\beta$.

If each qubit is spoiled with chance $p$, the code fails when two or three are spoiled:

$$p\ \to\ 3p^2-2p^3\approx3p^2.$$

At $p=1\%$ this is about $0.03\%$.

## In the picture
Three wires and two spare qubits that compare neighbors. The reader flips a qubit themselves and sees which syndrome light comes on. The nine-qubit code is a triple of triples.

## How the sources explain it
- [[de Wolf]] — a ladder: bit repetition (pp. 183–184) → three reasons why this cannot be done with qubits (p. 184) → two errors (p. 185) → nine qubits → syndrome.
- [[Watrous — algorithms and errors]] — the bad path and the good one, a table of syndromes from pictures (Figs. 13.3–13.5, pp. 377–379); any error reduces to a finite set (13.3, pp. 396–399).
- [[Wong — many qubits and algorithms]] — “ask only whether neighbors are the same” (§4.7.2, pp. 191–193); Shor's code as a matryoshka doll (§4.7.4, p. 201).

## Common mistake
“There are infinitely many kinds of errors, they cannot all be corrected.” Measuring the syndrome itself turns a small shift of the arrow into either “nothing” or a full flip — and there are finitely many of those.

## Related
[[Decoherence]], [[No-cloning]], [[Measurement]], [[CNOT]], [[X gate]], [[Z gate]]; chapter [[14 Noise and error correction]].
