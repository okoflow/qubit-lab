---
tags: [source]
author: Andy Matuschak, Michael Nielsen
title: "Quantum Country: Quantum computing for the very curious; How the quantum search algorithm works; How quantum teleportation works; Quantum mechanics distilled"
access: "https://quantum.country — free, CC BY-NC 3.0 license; essays from 2019–2020"
---
# Quantum Country

Abbreviations in this note: **QCVC** — “Quantum computing for the very curious” (March 2019), **Search** — “How the quantum search algorithm works” (April 2019), **Teleport** — “How quantum teleportation works” (November 2019), **QM** — “Quantum mechanics distilled” (March 2020). The source has no pages, so locations are given as “essay, section”. The essay text was written by Nielsen; the cards and the review environment were made by both authors together (footnote at the start of Teleport).

## In brief

Four connected essays for an adult reader who is ready to work with formulas. The authors explicitly require background: complex numbers, vectors and matrices, the classical gates AND, OR, NOT (QCVC, introduction); those without it are advised to take a video course in linear algebra first. This entrance is closed to our reader, so we cannot adopt the order of formulas: here the qubit is declared a vector from the first page, and the picture comes after the formula. The source's value for us lies elsewhere: it is a model of tone (serious, conversational, with honest admissions like “this is hard” and “I don't fully understand this myself”), a model of how every formula gets an explanation of “why it is there”, and a ready format of short review questions built into the text. Three moves are especially valuable: “guess what two H's in a row will do”, the derivation of Grover as a story of discovery with dead ends, and the Bell inequality explained without a single quantum symbol.

## Order of exposition

### QCVC

| No. | Section | Topic | What is introduced for the first time | What motivates it |
| --- | --- | --- | --- | --- |
| 1 | Introduction | Where computers come from | No formulas | The question “would aliens have computers”. Turing refined the notion of an algorithm; in 1985 Deutsch asked whether there is a single device that efficiently simulates any physical system. Ordinary computers simulate quantum systems poorly, hence the quantum computer |
| 2 | Introduction | Contract with the reader | No formulas | The promise: not a survey and not a retelling through analogies, but a complete model. Comparison: listening to basketball players talk does not mean being able to play |
| 3 | Part I, beginning | The bit and its carrier | $0$ and $1$ | A game on the screen: millions of pixels made of bits. A bit is stored in different ways (charge, magnet), but the programmer doesn't care |
| 4 | Part I, beginning | Qubit | The state of a qubit is a vector in a two-dimensional state space; example $\begin{bmatrix}1\\0\end{bmatrix}$ | By analogy with the bit: it also has a state, and it also doesn't matter what it is stored on. The author says right away that there will be no epiphany; understanding will build up from many details |
| 5 | Part I, first batch of questions | Card format | — | Three questions on what was just said |
| 6 | “A medium which makes memory a choice” | Why questions | — | A digression on memory and review at growing intervals |
| 7 | “Connecting qubits to bits” | Basis states | $\lvert 0\rangle := \begin{bmatrix}1\\0\end{bmatrix}$, $\lvert 1\rangle := \begin{bmatrix}0\\1\end{bmatrix}$; the words “ket”, “computational basis”, “classical bit” | A link between the qubit and the ordinary bit is needed. The reader is told to read $\lvert 0\rangle$ as a single symbol, like the digit $0$ |
| 8 | “How to use (or not use!) the questions”, “How to approach this essay?” | How to treat mistakes | — | A digression: a mistake on a card is useful information, scores are shown to no one |
| 9 | “General states of a qubit” | General state | $0.6\lvert 0\rangle + 0.8\lvert 1\rangle = \begin{bmatrix}0.6\\0.8\end{bmatrix}$ and a picture of an arrow on the plane | There are only two basis states, and far more possible states |
| 10 | Same | Complex amplitudes | $\frac{1+i}{2}\lvert 0\rangle + \frac{i}{\sqrt2}\lvert 1\rangle$ | Caveat: the picture on the plane must not be taken literally, the numbers are complex |
| 11 | Same | Why this is not obvious | — | Quantum mechanics took 25 years to build (1900–1925); the sentence about a two-dimensional complex vector compresses that path, so spending a few hours on it is normal |
| 12 | Same | Words | “Superposition” = linear combination; “amplitude” = coefficient | Two names for the same thing came from different traditions, like hello and hola |
| 13 | Same | Normalization | $0.6^2 + 0.8^2 = 1$, then $\lvert\alpha\rvert^2 + \lvert\beta\rvert^2 = 1$ for $\alpha\lvert 0\rangle + \beta\lvert 1\rangle$ | First a number, then letters. Geometrically: the length of the vector is 1. The reason (probabilities) is not given here; it will come in step 24 |
| 14 | Same | Notation trap | $\lvert 0\rangle \neq 0$ | $\lvert 0\rangle$ is not the zero vector |
| 15 | “What does the quantum state mean?” | Meaning of the state | No formulas | The phrase “0 and 1 at the same time” is called meaningless. The question of meaning is postponed: you first turn a Rubik's cube in your hands and only then build a theory |
| 16 | Part II, introduction | Gates | — | Gates as the vocabulary of a new language; the author warns that part of it will be tedious |
| 17 | “The quantum NOT gate” | NOT | $X\lvert 0\rangle = \lvert 1\rangle$, $X\lvert 1\rangle = \lvert 0\rangle$, then $X(\alpha\lvert 0\rangle+\beta\lvert 1\rangle) = \alpha\lvert 1\rangle + \beta\lvert 0\rangle$ | A generalization of the classical NOT. First the action on the basis, then “by linearity”. Historical note: the letter $X$ comes from Pauli (1927) |
| 18 | Same | Circuit | Wire, gate box, time runs left to right | A second representation of the same gate. Called “the first quantum computation” |
| 19 | Same | Matrix | $X = \begin{bmatrix}0&1\\1&0\end{bmatrix}$ and a check by multiplying by $\begin{bmatrix}\alpha\\\beta\end{bmatrix}$ | A third representation. Along the way it explains why one writes $X\lvert 0\rangle$ without parentheses |
| 20 | “Quantum wires” | Empty circuit | $\lvert\psi\rangle$ — an arbitrary state | A wire is mathematically empty and physically hard: the state is fragile. The neutrino example: easy to store, impossible to control |
| 21 | “A multi-gate quantum circuit” | Two X's in a row | $XX = I$ in two ways: by algebra and by matrix multiplication | “Stop for a minute and guess” |
| 22 | “The Hadamard gate” | H | $H\lvert 0\rangle = \frac{\lvert 0\rangle+\lvert 1\rangle}{\sqrt2}$, $H\lvert 1\rangle = \frac{\lvert 0\rangle-\lvert 1\rangle}{\sqrt2}$; $H = \frac{1}{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}$ | The first gate with no classical counterpart. Why it is needed: the analogy with a boat (the route from North Africa to Spain by sea is shorter than going around by land) and with a chess rook that has been allowed new moves |
| 23 | Same | Two H's in a row | $HH = I$; the terms with $\lvert 1\rangle$ cancel, the ones with $\lvert 0\rangle$ add up | First the reader is given the heuristic “H mixes things up” and asked to predict. The calculation refutes it. The word “interference” is not said here; it says “cancellation and reinforcement”; the general plan of algorithms is named: spread out, then gather at the end |
| 24 | “Measuring a qubit” | Measurement | Outcome 0 with probability $\lvert\alpha\rvert^2$, outcome 1 with probability $\lvert\beta\rvert^2$; after measurement the state is $\lvert 0\rangle$ or $\lvert 1\rangle$; the meter symbol and the double wire | Alice prepares a qubit and gives it to Bob without telling him $\alpha$ and $\beta$. Can Bob find them out? No. Comparison with a car mechanic whom the laws of physics forbid to look into the engine |
| 25 | Same | Why normalization | $\lvert\alpha\rvert^2 + \lvert\beta\rvert^2 = 1$ as “the probabilities add up to 1” | A return to step 13 with the real reason |
| 26 | “General single-qubit gates” | Any gate | $U^\dagger U = I$, $U^\dagger := (U^T)^*$ | The author lists the reader's questions himself: why unitary, what it means visually, are X and H unitary, are there other examples |
| 27 | Same | Y, Z, rotation | $Y = \begin{bmatrix}0&-i\\i&0\end{bmatrix}$, $Z = \begin{bmatrix}1&0\\0&-1\end{bmatrix}$, $\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}$ | Given “for variety”, with no motivating problem. The author admits that learning matrix entries without context is boring |
| 28 | “What does it mean for a matrix to be unitary?” | Meaning of unitarity | $\lVert U\lvert\psi\rangle\rVert = \lVert\lvert\psi\rangle\rVert$, proof with indices | Unitary matrices preserve length, like rotations and reflections. The chain: probabilities add up to 1 → the state has length 1 → a gate must preserve length |
| 29 | “Why are unitaries the only matrices which preserve length?” | The converse | Bra $\langle\psi\rvert$, $\langle\psi\vert\psi\rangle$, $(M\lvert\psi\rangle)^\dagger = \langle\psi\rvert M^\dagger$, $\lvert e_j\rangle$ | The section may be skipped. Dirac notation is introduced as a tool for the proof |
| 30 | “The controlled-NOT gate” | Two qubits | $\lvert 00\rangle, \lvert 01\rangle, \lvert 10\rangle, \lvert 11\rangle$; $\alpha\lvert 00\rangle+\beta\lvert 01\rangle+\gamma\lvert 10\rangle+\delta\lvert 11\rangle$ | One qubit is not enough; qubits must interact. Two-qubit states are given without the tensor product: “you can probably guess” |
| 31 | Same | CNOT | A table on four states; $\lvert x,y\rangle \to \lvert x, y\oplus x\rangle$; the dot-and-circle symbol | Analogy with an if-then statement |
| 32 | Same | Entanglement | $H$ on the first qubit, then CNOT: $\lvert 00\rangle \to \frac{\lvert 00\rangle+\lvert 11\rangle}{\sqrt2}$ | CNOT looks classical, but together with H it gives a nonclassical state. Entanglement gets one paragraph |
| 33 | Same | Product of states | $(\alpha\lvert 0\rangle+\beta\lvert 1\rangle)(\gamma\lvert 0\rangle+\delta\lvert 1\rangle) = \alpha\gamma\lvert 00\rangle+\dots$; $\lvert 0\rangle\lvert 0\rangle = \lvert 00\rangle$ | Expanding brackets; the $\otimes$ sign is not used |
| 34 | Same | CNOT in reverse | $\lvert +\rangle$, $\lvert -\rangle$; CNOT takes $\lvert{+}{-}\rangle$ to $\lvert{-}{-}\rangle$ | A warning: intuition from the computational basis is incomplete; the control qubit changes too |
| 35 | Part III, “The quantum computing model” | The whole model | Three steps: start in a basis state; apply CNOT and single-qubit gates; measure | A return to Deutsch's question. The claim “this set is enough for any quantum computation” is given without proof |
| 36 | Same | Global phase | $e^{i\theta}I$; $X$ and $-X$ are the same up to global phase | A common factor does not change the squared moduli of the amplitudes, so it does not change the probabilities |
| 37 | “What are quantum computers good for?” | Classical inside quantum | The Toffoli gate; AND as Toffoli with $z=0$ | A quantum computer must be no weaker than an ordinary one. AND is irreversible, so it cannot become a gate directly |
| 38 | “No, really, what are quantum computers good for?” | Applications | $2^n$ amplitudes for $n$ qubits | Simulating molecules: memory grows exponentially. Shor and code breaking are mentioned without how the algorithm works |
| 39 | “Are quantum computers really universal devices?” | Open question | No formulas | It is unknown whether a quantum computer simulates all of physics (there is no quantum gravity). The loop “laws of physics → computation → description of the laws of physics” |

### Search

| No. | Section | Topic | What is introduced for the first time | What motivates it |
| --- | --- | --- | --- | --- |
| 40 | Introduction | The search problem | $N$ checks versus roughly $\frac{\pi}{4}\sqrt{N}$ | You are the hero of an action movie: a note is encrypted with a 12-digit key, $10^{12}$ possibilities. Quantum search needs fewer than 800 thousand checks |
| 41 | “The building blocks” | Skeleton of the algorithm | $\lvert x\rangle\lvert 0\rangle \to \lvert x\rangle\lvert s(x)\rangle$; the black box $C_s$, also called the oracle | The traveling salesman problem with a length threshold, then decrypting the note and protein folding. The black box can recognize a solution, it does not know it in advance |
| 42 | “Getting a clean black box” | Clean computation | $\lvert x\rangle\lvert z\rangle \to \lvert x\rangle\lvert z\oplus s(x)\rangle$; “uncomputation” in three steps | Work qubits leave garbage. Why garbage is harmful is promised for later (step 50) |
| 43 | “Database search?” | Caveat | $\log_2 N$ versus $\sqrt N$ | Binary search beats it on a sorted database |
| 44 | “Details of the quantum search algorithm” | Attempts and dead ends | $\lvert E\rangle := \frac{1}{\sqrt N}\sum_x \lvert x\rangle$ | Reasoning about “how this could have been invented”: start with an equal superposition; apply the box once (useless), twice (back where we started), with new qubits (useless); “increase the good amplitudes” is impossible, gates are linear |
| 45 | Same | Geometry | Angle $\Delta$: $\sin\Delta = \frac{1}{\sqrt N}$; two reflections give a rotation by $2\Delta$ | Algebra didn't help, so a picture: the arrow $\lvert E\rangle$ is almost perpendicular to $\lvert s\rangle$. From school geometry: two reflections equal a rotation |
| 46 | Same | Number of steps | About $\frac{\pi}{4}\sqrt N$ repetitions of the Grover iteration | We need to rotate by $\frac{\pi}{2}-\Delta$ in steps of $2\Delta$ |
| 47 | “How to reflect about the $\lvert s\rangle$ and $\lvert E\rangle$ states?” | How to make a reflection | If/else pseudocode; an ancilla qubit; the phase trick: the ancilla in $\frac{\lvert 0\rangle-\lvert 1\rangle}{\sqrt2}$ | First the special case $\lvert 00\dots0\rangle$. The author tells how one might have stumbled on the trick |
| 48 | “Measuring the output” | Reliability | Probability of success at least $1-\frac1N$ | The answer can be checked with the same black box, and on failure the run is repeated |
| 49 | “Summary”, variations | Summary and limits | — | $\sqrt N$ cannot be improved (proved in 1997); extra iterations spoil the answer |
| 50 | “What can we learn” | Why it works | The words “destructive” and “constructive interference” appear for the first time in the whole series | An animation of amplitude bars over the iterations. A return to $HH$ from step 23. An explanation of why clean computation is needed |

### Teleport

| No. | Section | Topic | What is introduced for the first time | What motivates it |
| --- | --- | --- | --- | --- |
| 51 | Introduction | Teleportation | — | The legend of the soldier Gil Pérez, transported from Manila to Mexico City in 1593 |
| 52 | “The teleportation protocol” | What doesn't work | — | Three naive approaches: send the qubit (forbidden by the setup), dictate $\alpha$ and $\beta$ (Alice doesn't know them), measure (measurement gives almost nothing) |
| 53 | Same | Protocol | A shared pair $\frac{\lvert 00\rangle+\lvert 11\rangle}{\sqrt2}$; CNOT, H, two measurements; Bob applies $Z^z X^x$ | The steps are laid out at once, without derivation. The author warns: it is impossible to understand on first reading why it works |
| 54 | “How to remember the teleportation protocol” | On attention | — | Most readers fail to answer three very simple questions about what they have just read |
| 55 | “Does teleportation enable faster-than-light communication?” | Faster-than-light communication | — | No: without the two classical bits Bob has a mixture of four states |
| 56 | “How partial measurements work” | Measuring some of the qubits | $\lvert 0\rangle(a\lvert 0\rangle+b\lvert 1\rangle) + \lvert 1\rangle(c\lvert 0\rangle+d\lvert 1\rangle)$; probability $\lvert a\rvert^2+\lvert b\rvert^2$; dividing by its square root | The missing tool for the check. The rule: group the terms by the qubit being measured |
| 57 | “Verifying the teleportation protocol works” | Verification | Table: outcome 00, 01, 10, 11 → Bob has $\lvert\psi\rangle$, $X\lvert\psi\rangle$, $Z\lvert\psi\rangle$, $XZ\lvert\psi\rangle$, each with probability $\frac14$ | A direct calculation on eight terms. Then the guess “the bits carry information about the state” is refuted: the probabilities do not depend on $\alpha$ and $\beta$ |
| 58 | “Summary”, “Discussion” | Summary | Bennett's informal notation: 1 entangled pair + 2 bits ≥ 1 qubit | Alice's state disappears: this is a transfer, not a copy. Peres's answer to a journalist's question about body and soul: only the soul is transported |

### QM

| No. | Section | Topic | What is introduced for the first time | What motivates it |
| --- | --- | --- | --- | --- |
| 59 | Introduction | What quantum mechanics is | — | Theory as a spell that actually works. Everything has already been learned in QCVC; it only remains to put it together |
| 60 | “The first postulate” | State | An isolated system is described by a unit vector in a complex state space | Quantum mechanics as an operating system, with QED and the Standard Model as programs running on it |
| 61 | “The second postulate” | Dynamics | $\lvert\psi'\rangle = U\lvert\psi\rangle$; for reference $i\frac{d\lvert\psi\rangle}{dt} = H\lvert\psi\rangle$ | Gates were already examples. The Schrödinger equation is shown, but the reader is not asked to memorize it |
| 62 | “The third postulate” | Measurement in general form | Operators $M_m$, $p(m) = \langle\psi\rvert M_m^\dagger M_m\lvert\psi\rangle$, $\sum_m M_m^\dagger M_m = I$; measurement in the $\lvert\pm\rangle$ basis | First a replay of the Alice and Bob scene, then the general formula, then a check on a familiar case |
| 63 | “The fourth postulate” | Composite systems | $\otimes$; $\lvert 00\rangle = \lvert 0\rangle\lvert 0\rangle = \lvert 0\rangle\otimes\lvert 0\rangle$; $H\otimes I$ | The sign appears only here, after three essays of working with several qubits. The formal definition is deliberately omitted |
| 64 | “The Bell inequality” | Local realism | $Q := AC+BC+BD-AD = \pm2$; the average is at most 2 | A coin under the palm; polarization through sunglasses; Alice, Bob and Eve. The derivation uses no quantum mechanics. Aspect's experiment gave about 2.4 |
| 65 | “Using quantum mechanics to describe Bell inequality violations” | Quantum calculation | Observable, $\langle M\rangle$; $A=Z$, $B=X$, $C=\frac{X+Z}{\sqrt2}$, $D=\frac{X-Z}{\sqrt2}$; sum $2\sqrt2\approx2.8$ | The calculation is sketched; details are optional |
| 66 | “Why then are so many physicists so upset” | Open questions | No formulas | The measurement problem (two different dynamics), interpretation of the state |

## Notation ladder

1. **$0$, $1$** — step 3. The reader knows bits. About five paragraphs before the first quantum symbol.
2. **The column $\begin{bmatrix}1\\0\end{bmatrix}$** — step 4. Appears before the ket. Explained in one sentence (“a vector in a two-dimensional space”): knowledge of vectors is assumed.
3. **$\lvert 0\rangle$, $\lvert 1\rangle$** — step 7. The reader knows only that the state is a vector. Five paragraphs go to one symbol: the definition via a column, the advice to read it as a single symbol, the word “ket”, a caveat that the word is used loosely. This is the longest explanation of a symbol in the whole series.
4. **$0.6\lvert 0\rangle+0.8\lvert 1\rangle$** — step 9. The signs for addition and multiplication by a number are not explained; the expression is immediately turned into a column and shown as an arrow on the plane.
5. **Complex amplitudes, $i$** — step 10. One paragraph and a caveat about the picture.
6. **The words “superposition”, “amplitude”** — step 12, one paragraph each. Introduced after the object has already been shown.
7. **$\lvert\alpha\rvert^2+\lvert\beta\rvert^2=1$** — step 13. First $0.36+0.64$, then the letters $\alpha$, $\beta$. Four paragraphs. The modulus sign is not explained.
8. **$X\lvert 0\rangle=\lvert 1\rangle$** — step 17. The notation “gate to the left of the state”. The parentheses in $X(\dots)$ are explained after the fact in step 19.
9. **Circuit: wire and box** — step 18. Two paragraphs; the main point: time runs left to right.
10. **$2\times2$ matrix** — step 19. A four-line check. From here on every gate is given in three forms: action on the basis, circuit, matrix.
11. **$\lvert\psi\rangle$** — step 20, one sentence in parentheses.
12. **$I$, the matrix product $XX$** — step 21. Right away the order trap: in a circuit left to right, in a product right to left (exercise in step 23).
13. **$\frac{1}{\sqrt2}$, the minus sign before $\lvert 1\rangle$** — step 22. Where $\sqrt2$ comes from is not explained: the reader already knows normalization. The minus gets its meaning only in the $HH$ calculation.
14. **Measurement symbol, double wire, $m$** — step 24, after eight paragraphs of verbal description.
15. **$U$, $\dagger$, $^T$, $^*$** — step 26. A three-line definition with an example on a matrix of $a,b,c,d$.
16. **$Y$, $Z$, rotation matrix** — step 27, one paragraph each.
17. **$\lVert\cdot\rVert$, sums with indices, $\delta_{kl}$** — step 28. The densest place in QCVC: about ten formulas in a row.
18. **$\langle\psi\rvert$, $\langle\psi\vert\psi\rangle$, $\lvert e_j\rangle$** — step 29. The bra appears two thirds of the way through the essay, in an optional section.
19. **$\lvert 00\rangle$, four amplitudes $\alpha,\beta,\gamma,\delta$** — step 30. One paragraph.
20. **$\oplus$, the notation $\lvert x,y\rangle$ with a comma** — step 31. Two paragraphs.
21. **$\frac{\lvert 00\rangle+\lvert 11\rangle}{\sqrt2}$** — step 32. Obtained by a two-line calculation.
22. **$\lvert +\rangle$, $\lvert -\rangle$** — step 34. Mnemonic: the sign matches the sign before $\lvert 1\rangle$.
23. **$e^{i\theta}$** — step 36. The exponential is not explained. The word “phase” appears in QCVC only as “global phase”; relative phase is not named as a concept.
24. **Toffoli gate, $\wedge$** — step 37.
25. **$\sum_x \alpha_x\lvert x\rangle$, $N=2^n$, $\lvert E\rangle$** — steps 41 and 44 (Search).
26. **Angles $\Delta$, $\theta$, $\phi$ in the picture; $\arcsin$** — step 45. A separate paragraph on why radians.
27. **Filled and open control dots, the $-Z$ gate** — steps 42 and 47.
28. **$X^x$, $Z^z$** — step 53 (Teleport), explained in a footnote.
29. **$\lVert\lvert\psi_{00}\rangle\rVert^2$ as a probability** — step 56.
30. **$M_m$, $\lvert 0\rangle\langle 0\rvert$, $\langle M\rangle$, $\otimes$** — steps 62–65 (QM).

Conclusion from the ladder: the source does not climb from picture to formula. It starts with the formula, assuming ready linear algebra, and spends its words not on symbols but on meaning and reason. We take the sequence of reasons, but not the sequence of symbols.

## Explanatory moves worth taking

- [[Ket notation]] → The author explicitly forbids taking the notation apart into a bar and an angle bracket: $\lvert 0\rangle$ is one symbol, like a digit (QCVC, “Connecting qubits to bits”). The same place names the trap: $\lvert 0\rangle$ is not zero. It works because it removes the question the reader asks first and doesn't spend memory on it. → Chapter 1.
- [[Superposition]] → The word is introduced as a synonym for “linear combination”; the phrase “0 and 1 at the same time” is openly rejected, without replacing it with another metaphor (QCVC, “What does the quantum state mean?”). It works because the reader is allowed not to understand what physicists don't understand either. → Chapters 1 and 2.
- [[Qubit]] → The Rubik's cube analogy: first play with it, then reason about meaning (same place). It works as a justification of the order “actions first, interpretation later”. → Chapter 1, introduction to the book.
- [[Amplitude]] → First concrete numbers $0.6$ and $0.8$, only then the letters $\alpha$ and $\beta$ (QCVC, “General states of a qubit”). The pair $0.6$ and $0.8$ is convenient: the squares $0.36$ and $0.64$ can be worked out in your head. → Chapters 1 and 2.
- [[Measurement]] → The scene: Alice prepares a qubit and doesn't tell Bob the amplitudes; can he find them out? Comparison with a car mechanic (QCVC, “Measuring a qubit”). It works because measurement is presented as the answer to a natural question rather than as a rule. Next it shows why this matters: otherwise one qubit could hold infinitely many bits. → Chapter 2.
- [[Born rule]] → Normalization is introduced twice: in step 13 as geometry (length 1), in step 25 as a reason (probabilities add up to 1). It works because the second appearance closes the question “why exactly this”. → Chapter 2.
- [[X gate]] → Three representations of one gate in a row: action on the basis, circuit, matrix; then a check that they agree (QCVC, “The quantum NOT gate”). For us the first two representations are supplemented by a rotation of the arrow. → Chapter 3.
- [[Quantum circuit]] → The simplest circuit is an empty wire, and it is also the hardest in hardware; the neutrino example shows the conflict between “store” and “control” (QCVC, “Quantum wires”). It works because it ties the picture to a real difficulty in three paragraphs. → Chapters 3 and 13.
- [[H gate]] → “Guess what two H's in a row will do.” The reader is handed the plausible heuristic “H mixes things up”, the calculation breaks it, and the author draws attention precisely to the cancellation of terms (QCVC, “The Hadamard gate”). It works because a failed prediction is remembered better than a ready answer. For us this is an experiment in the scene. → Chapters 3 and 5.
- [[H gate]] → The analogy with a boat and a new rook move: the gate widens the set of available moves, and that is why short paths are possible (same place). The analogy is careful: it does not claim the computer “tries everything at once”. → Chapters 0 and 3.
- [[Interference]] → A return to $HH$ a whole essay later: in Search (“What can we learn”) the same cancellation is called interference and shown with amplitude bars. It works as a repeat of a familiar experiment with a new word. → Chapters 5 and 11.
- [[Unitarity]] → A chain of reasons in one line: probabilities add up to 1 → a vector of length 1 → a gate must preserve length → unitarity; comparison with rotations and reflections (QCVC, “What does it mean for a matrix to be unitary?”). The exercise with the matrix $J$ shows that a matrix “similar to H” cannot be a gate. We only need the verbal chain and $J$ as an example. → Chapter 3.
- [[CNOT]] → CNOT as if-then; then a warning via $\lvert{+}{-}\rangle$: the control qubit changes too (QCVC, “The controlled-NOT gate”). → Chapter 7.
- [[Two qubits]] → The state of a pair is obtained by expanding brackets, without the $\otimes$ sign (same place). It works because it relies on school algebra. → Chapter 7.
- [[Tensor product]] → The $\otimes$ sign is postponed until the fourth essay; the argument: people use natural numbers for years without seeing their definition (QM, “The fourth postulate”). → Chapter 7: we can do without the sign entirely or give it in a small note.
- [[Entanglement]] → Obtained as the result of the circuit H + CNOT from $\lvert 00\rangle$, not as a definition (QCVC, step 32). QM adds: a single qubit of an entangled pair has no state of its own. → Chapters 7 and 8.
- [[Phase]] → Global phase does not affect probabilities: a one-paragraph argument via squared moduli (QCVC, step 36). In Search a reader who is bothered by this is offered an exercise: redo the calculation without dropping the factor. → Chapter 4.
- [[Oracle]] → The oracle recognizes a solution, it doesn't know it; three different examples (route, cipher, protein); two misconceptions are named explicitly (Search, “The building blocks”). → Chapters 10 and 11.
- [[Grover's algorithm]] → Told as a story of discovery: the author goes through the obvious attempts, shows why each fails, and only then moves to the picture with two reflections (Search, “Details”). It works because the reader sees which ideas had to be abandoned, and the finished solution doesn't seem like a magic trick. → Chapter 11.
- [[Grover's algorithm]] → The geometry of a single picture: an arrow, two axes, a reflection, another reflection, the result is a rotation by $2\Delta$. The number of steps is derived by dividing angles (same place). Fits our arrow scene well. → Chapter 11.
- [[Grover's algorithm]] → The database section: the popular description is examined and rejected with numbers (Search, “Database search?”). → Chapter 11.
- [[Teleportation]] → First three approaches that don't work, then the protocol without derivation, then a check by calculation, then an examination of a wrong explanation (Teleport, sections 1–5). The table of four outcomes and four corrections is ready material for a scene. → Chapter 9.
- [[Teleportation]] → The probabilities of Alice's outcomes are $\frac14$ and do not depend on the state; eavesdropping Carol learns nothing (Teleport, “Verifying”). A strong move against the explanation “the bits carry the state”. → Chapter 9.
- [[No-cloning]] → Only a consequence: after the protocol Alice no longer has the state, it is a transfer (Teleport, “Summary”). The theorem itself is not in the source. → Chapter 9.
- [[CHSH game]] → The Bell inequality is derived without quantum mechanics: the numbers $\pm1$, the quantity $Q$, going through cases; the experiment gave more than 2 (QM, “The Bell inequality”). Comparison with a cake: we made an assumption, the cake didn't rise, so the assumption is wrong. In the source this is an inequality, not a game. → Chapter 8.
- [[Universal gate set]] → The model in three steps; classical circuits carry over via Toffoli (QCVC, Part III). → Chapters 7 and 15.
- [[Decoherence]] → Only a seed: the fragility of the state in the section on the wire. The word “decoherence” does not appear in the source. → Chapter 14.
- [[Hardware]] → The conflict “interacts weakly — stores well — is hard to control”; an optical computer via gate teleportation (Teleport, “Discussion”). → Chapter 13.

## Misconceptions and caveats

- “A qubit is 0 and 1 at the same time.” The author says he doesn't understand the meaning of this phrase and postpones the question of interpretation (QCVC, “What does the quantum state mean?”).
- $\lvert 0\rangle$ is taken for the zero vector. Removed by a direct comparison of columns (QCVC, step 14).
- The picture of the state on the plane is taken literally. Caveat: the amplitudes are complex (QCVC, step 10).
- The qubit in a circuit moves through space. No, time runs left to right (QCVC, step 18).
- Gates in a product are written in circuit order. The order is reversed (QCVC, exercise after H).
- “H mixes things up, so two H's will mix them up even more.” Refuted by calculation (QCVC, step 23).
- Amplitudes can be measured. They can't; otherwise a qubit would hold infinitely many bits (QCVC, step 24).
- CNOT acts only on the target qubit. In another basis the control qubit changes (QCVC, step 34).
- A quantum computer should know high-level abstractions. They haven't been discovered yet; current understanding is compared to the ENIAC level (QCVC, section on H).
- The oracle is magic. It is a subroutine that has to be built for each problem (Search, step 41).
- To build an oracle you need to know the answer. It is enough to be able to check it (same place).
- Grover searches a database. Binary search beats it on a sorted database (Search, step 43).
- A gate can “amplify the good amplitudes”. It can't: gates are linear and don't “see” amplitudes (Search, step 44).
- The more Grover iterations, the better. After the right number, the amplitude of the solution falls (Search, exercises at the end).
- Grover will solve NP-complete problems quickly. No, $\sqrt N$ is the limit (Search, step 49).
- Teleportation is faster than light. Two classical bits are needed (Teleport, step 55).
- The two bits “carry” the state. Their distribution does not depend on the state (Teleport, step 57).
- Teleportation copies or moves matter. The state is transferred and disappears from Alice; the name is acknowledged as good advertising and somewhat misleading (Teleport, “Discussion”).
- “A general understanding is enough, the details don't matter.” Comparison with someone who knows Spanish “in general terms” but doesn't know the word hola (Teleport, step 54).
- The Bell inequality is a consequence of quantum mechanics. On the contrary, it follows from local realism (QM, end of the Bell section).
- “Nobody understands quantum mechanics.” Tens of thousands of people know how to use it; it is the meaning that is unclear, not the rules (QM, beginning of Part II).
- $H$ in the Schrödinger equation is the Hadamard gate. No, the letters just coincide (QM, step 61).

## Problems and exercises

There are three kinds. The first is review cards (see the “Format” section). The second is exercises in the text: there are few, they are not repeated, and some of their results are later asked on cards. The third is requests to stop and predict before a calculation. Solutions to the exercises are not given, except for one (Teleport, partial measurement).

The best ones:

1. Predict the result of two H's in a row on $\lvert 0\rangle$, given the heuristic “H mixes things up”, then calculate (QCVC, “The Hadamard gate”).
2. The matrix $J = \frac{1}{\sqrt2}\begin{bmatrix}1&1\\1&1\end{bmatrix}$ resembles H. Apply it to $\frac{\lvert 0\rangle-\lvert 1\rangle}{\sqrt2}$ and explain why it can't be a gate (same place).
3. Explain why the circuit “first H, then X” is written as $XH\lvert\psi\rangle$ (same place).
4. The states $\frac{\lvert 0\rangle+\lvert 1\rangle}{\sqrt2}$ and $\frac{\lvert 0\rangle-\lvert 1\rangle}{\sqrt2}$ are indistinguishable under an ordinary measurement. Show that an H before the measurement distinguishes them with certainty (QCVC, “Measuring a qubit”).
5. Find a $2\times2$ unitary matrix other than $I$, $X$ and $H$ (QCVC, “General single-qubit gates”).
6. Find two-qubit states for which CNOT changes the control qubit (QCVC, “The controlled-NOT gate”).
7. Build NAND from a single Toffoli gate (QCVC, “What are quantum computers good for?”).
8. Explain what happens if, instead of measuring, you keep doing Grover iterations (Search, end of “Summary”).
9. For the state $\sqrt{0.8}\lvert 01\rangle+\sqrt{0.2}\lvert 10\rangle$, measure the first qubit: find the probabilities and the state of the second (Teleport, “How partial measurements work”).
10. Devise teleportation with the shared pair $\frac{\lvert 01\rangle+\lvert 10\rangle}{\sqrt2}$ (Teleport, “Discussion”).

For our matrix-free book, 1, 3 (as a question about order), 4, 6, 8 and 9 fit directly.

## Format

The authors call the form a *mnemonic medium*: an essay with spaced-repetition cards built into it.

**How it works.** After each meaningful chunk of text there is a batch of cards. The reader sees a question, answers in their head, reveals the answer and marks one of two options themselves: remembered or not. There is no checking; the score is just for oneself. After signing up, the same cards arrive on a schedule; the navigation shows the stages: in the text, 5 days, 2 weeks, 1 month, 2 months, long term. On a mistake the interval shrinks. A review session takes a few minutes and contains no essay text.

**How many and how often** (counted from the page data):

| Essay | Cards | Batches | Per batch | Question, words (median) | Answer, words (median) |
| --- | --- | --- | --- | --- | --- |
| QCVC | 112 | 18 | 1 to 13 | 13 | 3 |
| Search | 36 | 10 | 2 to 8 | 16 | 1 |
| Teleport | 23 | 5 | 2 to 9 | 15 | 2 |
| QM | 49 (7 of them “application” cards) | 15 | 1 to 9 | 14–15 | 6 |

In QCVC there is a batch for every section, on average every 5–8 paragraphs. The longest question is 39 words, the longest answer 57 words, but these are exceptions: a typical answer is one word, one symbol, one formula or a circuit drawing. Roughly every seventh card is a fill-in-the-blank sentence.

**What they ask about.**

- A term or notation: what it is called, how it is written.
- Translating between representations: ket ↔ column, gate ↔ matrix ↔ circuit.
- The action of a gate on a specific state.
- A small calculation of a probability and the state after measurement.
- “Why”: one reason in one sentence.
- A counterexample or caveat.
- The steps of a protocol one at a time: how many qubits, which gate comes first, how many bits are sent.
- Occasionally a drawing (“draw the simplest circuit”), an analogy (the boat), a quotation with blanks.

The same fact is deliberately asked several times in different wordings and directions: the authors explain that this way it is reinforced through different connections (QCVC, after the second batch; Teleport, “Summary”). A complex fact is broken up: the card “how many steps are in clean computation” comes before the card “what are these steps”.

**Example questions (paraphrased):**

1. How many dimensions does a qubit's state space have? — Two.
2. Write the column $\begin{bmatrix}\sqrt{0.7}\\\sqrt{0.3}\end{bmatrix}$ in terms of kets. — $\sqrt{0.7}\lvert 0\rangle+\sqrt{0.3}\lvert 1\rangle$.
3. What does moving left to right along a circuit wire mean? — The passage of time.
4. Why would a neutrino make a good wire and a bad qubit? — It interacts with almost nothing: the state is preserved, but there is nothing to control it with.
5. Circuit: first H, then X. Is the output $HX\lvert\psi\rangle$ or $XH\lvert\psi\rangle$? — The second.
6. The state $\frac{\lvert 0\rangle+\lvert 1\rangle}{\sqrt2}$ is measured. What is the probability of outcome 0, and what will the state be after it? — $\frac12$; $\lvert 0\rangle$.
7. Does the qubit stay in the state $\alpha\lvert 0\rangle+\beta\lvert 1\rangle$ after measurement? — No.
8. What do two reflections of the plane about different axes give? — A rotation.
9. Why is quantum search unlikely to be useful for databases? — They are sorted, and ordinary search over them is faster.
10. How many classical bits does Alice send Bob in teleportation? — Two.

**How the form evolved.** In QCVC the author himself doubts some of the cards: learning the entries of the matrix $Y$ without context is, in his words, hardly interesting to anyone, and they are included as an experiment (after the batch on the Pauli gates). Starting with the section on the wire, “fuzzy” “why” questions appear, and the reader is allowed to count an answer in their own words. Teleport says that a question with specific numbers actually tests the ability to calculate rather than the number. In QM the authors report the outcome of conversations with readers: remembering comes easily, but remembering is not the same as being able to apply. The response was “application” cards: each has 4–6 variants with different numbers, and each review shows a new variant, so the answer has to be computed rather than recalled. Examples: apply X or H to a given state, check normalization, find the probability of an outcome.

**What can be carried over without a repetition system.**

- Short “Check yourself” blocks after each spread: 3–5 questions, the answer hidden until clicked, self-assessment with two buttons. No server or account needed.
- A size rule: a question of one or two lines, an answer of a word, a symbol or one short sentence. If the answer is longer, the question should be split.
- One fact, two questions from different sides (ket → arrow and arrow → ket).
- “Why” questions marked “in your own words”.
- Variants with new numbers each time the page is opened: this reproduces the idea of “application” cards and needs no stored schedule. The states and probabilities are computed by the simulator core.
- Repetition inside the book itself: at the start of a chapter, 2–3 questions from previous chapters. A crude but workable substitute for growing intervals.
- The chapter summary as a list of the same questions gathered together.
- The tone of address: a wrong answer is information for the reader, not a grade.
- Optional: store the “remembered / not” marks in the browser and show on the cover which chapters are worth rereading.

What cannot be carried over: the guarantee of long-term memory. It rests on the schedule and email reminders, not on the questions themselves. We cannot promise the reader “you'll remember it forever”.

## Language and tone

**Overall impression.** It is written by a working scientist who talks to the reader as to a junior colleague. The text is serious in content and conversational in syntax. The authors don't flirt with the reader and don't dumb the subject down, but they constantly tell the reader where they are, how much is left and what can be skipped.

**Sentences.** Long explanatory ones (25–35 words) alternate with very short ones (2–6 words) that close a thought or give an assessment. A short sentence often follows right after a formula: after the unwieldy expression for $H(\alpha\lvert 0\rangle+\beta\lvert 1\rangle)$ comes “That’s a mess.” (QCVC, “The Hadamard gate”), and after the simplification an admission that it is better but still not pretty. Paragraphs of 3–6 sentences. Many contractions and conversational connectives at the start of paragraphs.

**Address.** “I” is the author, “we” is the author together with the reader, “you” is the reader; in Teleport this rule is spelled out in a footnote. A constant device: voice the reader's question or doubt for them, then answer it. In the section on unitarity the author writes out four questions in a row that it is “natural to ask” and promises to answer each one. In Search the reader is cast as the hero of an action movie; all the essays have “you may be surprised”, “you may be worried”.

**Honesty about what is hard.** This is the main feature of the tone, and it comes in several forms.

- Warning about the load in advance: “Part II is, frankly, a bit of a slog.” (QCVC, introduction to Part II). In QM, before the formula of the third postulate, it says this is the densest part of the essay and that it gets easier after it.
- Permission to skip: the section with the proof of the converse statement about unitarity is called the best candidate for skipping; the decomposition of Toffoli into simple gates is recommended to be taken on faith and not memorized.
- Admitting one's own lack of understanding: about why Grover works, “I wish I could write it in a clearer way, but I can’t” (Search, “What can we learn”). About the phrase “0 and 1 at the same time” the author says he doesn't understand what people mean. He describes his fear of the reflection about $\lvert E\rangle$ in the first person, then shows that the problem turned out to be simple.
- Admitting gaps in the exposition: “I glossed over this”, “I didn't say this explicitly, though it's true”, “the argument in the previous essay was not rigorous”.
- Admitting the limits of science: high-level abstractions for quantum computing have not been found; universality is not proved; physicists argue about the interpretation of the state.
- Doubt about his own method: the cards with matrix entries are included as an experiment that may not work.

The effect: a reader who is struggling doesn't conclude that they are stupid. The difficulty is attributed to the subject, and the author shares it.

**Attitude to getting stuck.** Before each “guess”, it explains why to guess: the goal is not the right answer but the habit of building rough models. The idea that being able to keep going when stuck is part of the craft is repeated several times (QCVC, “A multi-gate quantum circuit”; Teleport, answer to an exercise; QM, after measurement in the $\lvert\pm\rangle$ basis). QM adds an observation about people who were taught to value speed and who are therefore ashamed of getting stuck.

**Humor.** Dry and rare, about one joke per section. Examples in substance: physicists also make dad jokes (about the words “bra” and “ket”); laboratory polarizers are the same as sunglasses, only more precise, more expensive and less fashionable; yet another interpretation of quantum mechanics also promises to tidy up your living room; quantum search is not a free lunch but one costing billions and decades. Humor never replaces explanation and never sits inside a calculation.

**Analogies.** Everyday and short: the car mechanic, the boat, the rook, the Rubik's cube, a cake with an unknown amount of flour, basketball, the operating system, hola. Each has its limit stated: the picture on the plane “must not be taken literally”; the assumption “an atom is a qubit” comes with a note that it is not true but good enough for an estimate. An analogy never stands in for the model: the introduction explicitly contrasts the essays with popular retellings through analogies.

**How terms are introduced.** The order is always the same: first the object (an example, a formula), then the name, then a remark about the name. “Superposition” is named after three paragraphs of working with $0.6\lvert 0\rangle+0.8\lvert 1\rangle$ and explained as another word for something already known. About the ket: “a ket is just a vector” (QCVC, “Connecting qubits to bits”). Synonyms are listed right away (three names for the $\dagger$ operation; black box and oracle; work and ancilla qubit). The origin of a word is given in one sentence if it helps remember it ($X$ from Pauli; ancilla and ancillary). Poor notation is called poor: $\lvert 0\rangle$ looks like zero, $H$ is taken both by the gate and by the Hamiltonian.

**How linear algebra is introduced along the way.** It is not introduced from scratch: the reader is required to know it. But each tool appears at the moment it is needed and gets a short reminder.

- Column vector: no reminder, straight to an example (step 4).
- Linear combination: shown with numbers and immediately rewritten as a column (step 9).
- Linearity: not defined. It says the gate does “the simplest possible thing”, and shows it on $X$; for $H$ it repeats “as before, linearly” (steps 17, 22).
- Matrix-vector multiplication: done before the reader's eyes in four lines (step 19).
- Matrix product: appears as a second way to get the already known answer $XX=I$ (step 21). This is a general device: a new tool first confirms what the reader has already checked by hand.
- Adjoint matrix: “if you've forgotten, I'll remind you in a minute; for now just think of it as a matrix” (step 26), then the definition with a $2\times2$ example.
- Vector length and sums with indices: only inside a proof (step 28).
- Bra and inner product: in an optional section, with the caveat that the identities are “preloaded” for the sake of the proof (step 29).
- Tensor product: three essays get by with the notation $\lvert 00\rangle$ and expanding brackets; the sign and the name are given at the very end (step 63).
- Eigenvalues and the spectral theorem: mentioned in one sentence with a reference (step 65).

The strength of this order is “use first, name later”. The weakness is that without ready linear algebra the reader stops at step 4.

**How the need for a formula is explained.** Almost every formula has one of five supports.

1. A question before the formula. Measurement starts with the question of whether Bob can find out the amplitudes; unitarity with the reader's four questions.
2. A reason after the formula, sometimes delayed. Normalization is given in step 13 as a requirement, and in step 25 the author comes back and explains it with probabilities. In step 28 three requirements are linked into a chain, and the conclusion is wrapped up with the words “It all fits together.” (QCVC, “What does it mean for a matrix to be unitary?”).
3. A check on a special case. The matrix $H$ is checked on $\lvert 0\rangle$ and on $\lvert 1\rangle$ separately; the general third postulate is immediately applied to the familiar measurement and gives the familiar $\lvert\alpha\rvert^2$ and $\lvert\beta\rvert^2$.
4. An assessment of the formula in words. The author says the expression is unwieldy, that there is no need to memorize it, that in practice one looks it up, and that what is worth remembering is the short estimate $\frac{\pi}{4}\sqrt N$.
5. The story of “how one might come up with this”. The phase trick and the quantity $Q$ in the Bell inequality are first honestly called out of nowhere, and then the author tells what path could have led to them.

Where there is no reason, this is said: why gates are linear at all — “we simply accept this” (step 28).

**Picture and formula.** The order is the reverse of ours: formula, then picture as illustration. There are few pictures: a vector on the plane, circuits, a map with the boat's route, reflection diagrams, amplitude bars, polarizer glasses. The exception is Search, step 45: the algebra reaches a dead end, the author says so and moves to a picture from which the whole algorithm grows. This is the only place in the series where the picture leads, and it is also the most convincing.

**Formula density.** In QCVC roughly one display formula per 2–3 paragraphs in Part I, one per paragraph in the sections on gates, up to ten in a row in proofs; in Part III there are almost no formulas. In Search and in the first half of the Bell section (QM) formulas are rare; the text proceeds by reasoning.

**Digressions.** Long, several paragraphs each: on memory, on how to read the essay, on the future of quantum computing, on intelligence agencies and ciphers, on the author's personal involvement in teleportation experiments. They give voice and trust but break up the explanation: between the definition of $\lvert 1\rangle$ and the general state of a qubit stand two sections that are not about physics.

**What to adopt.**

- “I” and “we” with a clear division; addressing the reader directly.
- A short evaluative sentence after a hard spot.
- A warning about a hard part before it, and permission to skip what is optional.
- Admissions “we accept this without explanation” and “nobody knows this”.
- The order “object → name → remark about the name”.
- The habit of voicing the reader's question before the answer.
- Asking for a prediction before an experiment, with an explanation of why to predict.
- Returning to an earlier formula with a new reason.
- Analogies with their limits of applicability stated.
- Naming popular explanations and saying what is wrong with them.

**What not to adopt.**

- The math entry threshold and the order “formula → picture”.
- Matrices as the main language, proofs with indices.
- Long digressions about method and about oneself in the middle of an explanation.
- Probabilistic forecasts a hundred years ahead and estimates in the trillions.
- Coarse words in the author's voice.
- Length: QCVC is meant for an hour or two of continuous reading; our chapters are shorter.

## What the source lacks or does weakly

- [[Bloch sphere]] is absent entirely. The state is drawn only as an arrow on the real plane.
- [[Phase]] is not explained as a separate concept. There is global phase; relative phase is not named, although $\lvert +\rangle$ and $\lvert -\rangle$ depend on it.
- [[Z gate]] is given as one matrix and one sentence, with no motivation. [[Y, S, T gates]]: only $Y$ is there; there are no $S$ and $T$ gates.
- Gates are nowhere described as rotations of the qubit state. The plane rotation matrix is given as just another example of a gate.
- [[Interference]] is not named in QCVC; the word appears only at the end of Search. There are no interferometers, no experiments with light and no “clocks”. There is no Elitzur–Vaidman bomb.
- [[Tensor product]] without a definition, only the notation.
- [[Bell states]]: one state $\frac{\lvert 00\rangle+\lvert 11\rangle}{\sqrt2}$ is used, the other three are not named, and the term itself is absent.
- [[No-cloning]] as a theorem is absent. [[Superdense coding]] is absent.
- [[Deutsch–Jozsa algorithm]] is absent. [[Quantum Fourier transform]] is absent. [[Shor's algorithm]] is only mentioned as an application.
- [[Universal gate set]]: a claim without proof and without the notion of approximation by a finite set.
- [[Decoherence]], [[Error correction]], [[Hardware]]: one or two paragraphs of hints each (fragility of the state, neutrinos, photons, gate teleportation).
- Entanglement gets one paragraph in QCVC; its meaning is revealed only through the Bell inequality in QM.
- The author promises to explain why amplitudes are complex (QCVC, step 10), but the series gives no answer.
- No solutions to exercises. No interactive experiments: the only dynamic insert is the amplitude animation in Search.
- In the text available to us the figures were not preserved; their content was reconstructed from captions and surrounding paragraphs.

## What to take into our chapters

| Our chapter | What we take | Place in the source |
| --- | --- | --- |
| 0. Why a quantum computer | Deutsch's question about a device that simulates any physics; exponential growth in the number of amplitudes; the boat as an image of “new moves”; an honest “there is no general recipe for speedup” | QCVC: introduction; Part III, “No, really…”; “The Hadamard gate” |
| 1. Bit and qubit | The bit as an abstraction independent of its carrier; $\lvert 0\rangle$ as a single symbol; the trap “$\lvert 0\rangle$ is not zero”; the numbers $0.6$ and $0.8$ before letters; rejecting “0 and 1 at the same time”; the Rubik's cube | QCVC: all of Part I |
| 2. Measurement | The scene “Alice didn't tell Bob the amplitudes”; the car mechanic; amplitudes vanish after measurement; normalization as “probabilities add up to 1”; the problem of distinguishing $\lvert +\rangle$ and $\lvert -\rangle$ | QCVC: “Measuring a qubit” |
| 3. Gates are rotations | A gate in several representations with a check that they agree; the empty wire; “guess $XX$”; notation order versus circuit order; the chain of reasons for preserving length; the unsuitable matrix $J$ as an example in words | QCVC: Part II up to “General single-qubit gates”; “What does it mean for a matrix to be unitary?” |
| 4. Phase | Global phase doesn't change probabilities; the phase trick as an example of the sign doing work | QCVC: end of “The quantum computing model”; Search: “How to reflect…” |
| 5. Amplitude clocks | The “two H's in a row” experiment with a prediction; the words about cancellation and reinforcement; amplitude bars | QCVC: “The Hadamard gate”; Search: “What can we learn” |
| 6. The bomb you must not touch | Nothing: the topic is not in the source | — |
| 7. Two qubits | Four basis states without $\otimes$; CNOT as if-then; the notation $\lvert x,y\rangle\to\lvert x,y\oplus x\rangle$; CNOT changes the control qubit; the model in three steps | QCVC: “The controlled-NOT gate”; “The quantum computing model” |
| 8. Entanglement | The pair from H + CNOT; part of a pair has no state of its own; the Bell inequality on the numbers $\pm1$ without quantum mechanics; polarizer glasses; the cake; the result 2 versus $2\sqrt2$ | QCVC: step 32; QM: “The first postulate”, “The Bell inequality” |
| 9. Teleportation and no-cloning | Three unsuitable approaches; the protocol before the explanation; partial measurement via grouping; the table of four outcomes; independence of the outcomes from the state; “a transfer, not a copy”; Bennett's notation | Teleport: all of it |
| 10. The first advantage | Only the notion of the oracle and clean computation | Search: “The building blocks”, “Getting a clean black box” |
| 11. Grover | The story through failed attempts; two reflections give a rotation; the angle $\Delta$ and counting steps; checking the answer and repeating; caveats about databases, extra iterations and the $\sqrt N$ limit | Search: all of it |
| 12. Shor | Only the motive: factoring and ciphers | QCVC: “No, really…” |
| 13. What it is made of | The conflict “store or control”; neutrinos; photons and gate teleportation | QCVC: “Quantum wires”; Teleport: “Discussion” |
| 14. Noise and error correction | Only the fragility of the state as the original difficulty | QCVC: “Quantum wires” |
| 15. What comes next | Open questions: universality, the measurement problem, interpretation of the state; “understanding” as “knowing how to use” and as “knowing the meaning” | QCVC: “Are quantum computers really universal devices?”; QM: Part II |
| All chapters | Blocks of short questions after a spread; variants with new numbers; tone and devices from the “Language and tone” section | All four essays |
