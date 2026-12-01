---
tags: [source]
author: Ronald de Wolf (QuSoft, CWI, University of Amsterdam)
title: "Quantum Computing: Lecture Notes"
access: arXiv:1907.09415 (our file is version v6, dated August 2026); free PDF, about 200 pages of main text plus appendices. On the copyright page the author explicitly forbids translations of the notes — we take only the order and the moves, and write our own text.
---
# de Wolf — Quantum Computing: Lecture Notes

## In brief

These are master's-level lecture notes for a course aimed at theoretical computer scientists: one chapter is one 2×45-minute lecture, with exercises after each chapter (preface, p. iii). Prerequisites are linear algebra (vectors, complex numbers, unitary matrices, the tensor product — all moved to appendix A), probability and O-notation. There is almost no physics or hardware, no Bloch sphere in the main text, and few figures. The source is valuable to us for three things: a very short and rigorous order of introducing concepts in chapter 1 (11 pages from superposition to teleportation), ready-made “honest” caveats about what a quantum computer does not give, and clean walkthroughs of algorithms (Deutsch–Jozsa in one page, Grover as two reflections, CHSH as a game). The level is far above ours: take the moves and the caveats, not the exposition.

Chapters 1, 2, 4, 5, 7, 17, 21 and their exercises are reviewed in detail. The remaining chapters are listed one line each at the end of the “Order of exposition” section — from the table of contents and the opening paragraphs; I did not read them in full.

## Order of exposition

Pages follow the numbers at the bottom of the notes' pages.

### Chapter 1. Quantum Computing (pp. 1–12)

| № | Section, p. | Topic | What is introduced for the first time | What motivates it |
| --- | --- | --- | --- | --- |
| 1 | §1.1, p. 1 | What limits a classical computer | Words only: superposition, interference, entanglement, “non-local” effects without faster-than-light communication | Contrast: classical machines are built on classical physics, but the world works differently |
| 2 | §1.1, p. 1 | History of the field | No formulas | Chronology (see the separate list for the prologue below) |
| 3 | §1.1, pp. 1–2 | Three reasons to study quantum computers | No formulas | Miniaturization, speedup, “the most powerful machine nature allows” |
| 4 | §1.1, pp. 2–3 | Will large machines be built | No formulas | A sober assessment: too early to judge; noise, decoherence, error correction; analogy with the difficulties of early classical machines |
| 5 | §1.2, p. 3 | A one-sentence summary of all of quantum mechanics | No formulas | A state is a superposition of classical states, a vector of amplitudes; two things can be done with it: measure it or apply a unitary operation |
| 6 | §1.2.1, p. 3 | Superposition | The general case straight away: $\lvert\phi\rangle = \alpha_0\lvert 0\rangle + \dots + \alpha_{N-1}\lvert N-1\rangle$, the word “amplitude”, the column of amplitudes, ket and bra, $\langle\phi\vert\psi\rangle$, and right there the tensor product of spaces $H_A \otimes H_B$ | No experiment at all. A “classical state” is defined as what the system can be found in when observed |
| 7 | §1.2.2, p. 4 | Measurement in the computational basis | The Born rule: outcome $j$ with probability $\lvert\alpha_j\rvert^2$; hence $\sum_j \lvert\alpha_j\rvert^2 = 1$; collapse; the global phase $e^{i\theta}$ is not observable | Normalization is derived from the requirement that probabilities add up to one, not postulated |
| 8 | §1.2.2, pp. 4–6 | General measurements | Projectors $P_j$, measurement in another basis, observables (Hermitian matrices, Paulis with outcomes $\pm 1$), POVMs | The author himself marks this as skippable on first reading; the POVM example is error-free discrimination of $\lvert 0\rangle$ and $\lvert +\rangle$ with a “don't know” answer |
| 9 | §1.2.3, pp. 6–7 | Unitary evolution | $\lvert\psi\rangle = U\lvert\phi\rangle$, linearity, $U^{-1} = U^*$ | Unitarity is derived: after an operation the probabilities must again add up to one, so the length of the vector is preserved. Consequence: operations are reversible, measurement is not |
| 10 | §1.3, p. 7 | Qubit | $\alpha_0\lvert 0\rangle + \alpha_1\lvert 1\rangle$, $\lvert\alpha_0\rvert^2 + \lvert\alpha_1\rvert^2 = 1$, vectors $(1,0)^T$ and $(0,1)^T$ | Comparison with a bit; the qubit appears as the special case $N = 2$ only after the general theory |
| 11 | §1.3, p. 7 | Several qubits | $\lvert 1\rangle \otimes \lvert 0\rangle = \lvert 1\rangle\lvert 0\rangle = \lvert 10\rangle$, a register of $n$ qubits with $2^n$ basis states, writing basis states as numbers $\lvert 0\rangle \dots \lvert 2^n - 1\rangle$ | No example experiment; the shorthand notations are introduced back to back in two sentences |
| 12 | §1.3, p. 8 | Measuring part of a register | Measuring just the first qubit, the state after it | A numerical example with amplitudes $1/\sqrt{3}$ and $\sqrt{2/3}$ |
| 13 | §1.3, p. 8 | Entanglement | The EPR pair $\tfrac{1}{\sqrt 2}\lvert 00\rangle + \tfrac{1}{\sqrt 2}\lvert 11\rangle$; definition: the state does not decompose as $\lvert\phi_A\rangle \otimes \lvert\phi_B\rangle$ | Measure the first qubit and the second is determined too, even though the qubits may be far apart |
| 14 | §1.3, p. 8 | Amplitudes versus probabilities | Counting parameters: a product needs $2^n + 2^m$ numbers, a general state $2^{n+m}$ | Analogy: an unentangled state resembles independent random variables. Difference: amplitudes can be negative, hence interference |
| 15 | §1.4, p. 9 | Single-qubit gates | Matrices $X$ and $Z$, the phase gate $R_\phi$ ($\lvert 1\rangle \to e^{i\phi}\lvert 1\rangle$), $Z = R_\pi$, $T = R_{\pi/4}$ | Analogy with the logic gates AND, OR, NOT; $X$ is called “bitflip”, $Z$ “phaseflip” |
| 16 | §1.4, p. 9 | Hadamard and interference | $H\lvert 0\rangle$, $H\lvert 1\rangle$, the matrix $H$; the calculation $H\big(\tfrac{1}{\sqrt2}\lvert 0\rangle + \tfrac{1}{\sqrt2}\lvert 1\rangle\big) = \lvert 0\rangle$ | First: $H$ on $\lvert 0\rangle$ and on $\lvert 1\rangle$ gives 50/50. Then $H$ on the superposition gives a definite answer — the amplitudes of $\lvert 1\rangle$ cancelled each other; comparison with light and sound waves |
| 17 | §1.4, pp. 9–10 | CNOT | Action on $\lvert 0\rangle\lvert b\rangle$ and $\lvert 1\rangle\lvert b\rangle$, the 4×4 matrix, the block matrix of a controlled $U$ | Definition only, no example of use |
| 18 | §1.5, pp. 10–11 | Teleportation | The three-qubit state after CNOT and $H$, expanded into four terms “what Alice has — what Bob has”; corrections $X$ if $b=1$ and $Z$ if $a=1$ | The task: send a qubit over a classical channel; it cannot be done directly, because the amplitudes may require infinitely many bits |
| 19 | §1.5, p. 11 | No-cloning | Statement only, the proof is moved to ex. 12 | Observation: Alice's qubit is destroyed — teleportation moves, it does not copy |

### Chapter 2. The Circuit Model and the Deutsch-Jozsa Algorithm (pp. 13–21)

| № | Section, p. | Topic | What is introduced for the first time | What motivates it |
| --- | --- | --- | --- | --- |
| 20 | §2.1.1, pp. 13–14 | Classical circuits | AND/OR/NOT, circuit families, the classes P and BPP | The quantum circuit is presented as a generalization of the familiar classical one |
| 21 | §2.1.2, p. 14 | Quantum circuit, Toffoli | The Toffoli gate (CCNOT); parallel gates are a tensor product, sequential ones a matrix product | Toffoli can do AND and NOT, so any classical computation can be done reversibly |
| 22 | §2.1.2, p. 14 | Hadamard on all qubits | $H^{\otimes n}\lvert 0^n\rangle = \tfrac{1}{\sqrt{2^n}}\sum_j \lvert j\rangle$ and the general formula (2.1): $H^{\otimes n}\lvert i\rangle = \tfrac{1}{\sqrt{2^n}}\sum_j (-1)^{i\cdot j}\lvert j\rangle$ | Example $H^{\otimes 2}\lvert 01\rangle$; remark that $H$ is its own inverse |
| 23 | §2.1.2, pp. 15–16 | How circuits are drawn | Time runs left to right, a qubit is a wire, a dot on the control wire, $\oplus$ on the target; fig. 2.1: $H$, CNOT, $Z$ turn $\lvert 00\rangle$ into $\tfrac{1}{\sqrt2}(\lvert 00\rangle - \lvert 11\rangle)$ | The rule for inverting a circuit: gates in reverse order, each replaced by its inverse. The class BQP |
| 24 | §2.2, p. 16 | Universal sets | Three sets: all single-qubit gates + CNOT; CNOT, $H$, $T$ (approximately); $H$ and Toffoli (for real unitaries) | The argument: there are infinitely many gates, and an experimenter cannot make them with infinite precision; the Solovay–Kitaev theorem in one sentence |
| 25 | §2.3, pp. 16–17 | Quantum parallelism | $U: \lvert z\rangle\lvert 0\rangle \to \lvert z\rangle\lvert f(z)\rangle$ on a superposition of all $z$ | An immediate caveat: measurement yields one random pair, no better than flipping a coin; interference and entanglement are needed |
| 26 | §2.4, p. 17 | Queries (oracle) | $O_x: \lvert i, b\rangle \to \lvert i, b \oplus x_i\rangle$; input $x$ of $N = 2^n$ bits, an address of $n$ bits | Analogy with random-access memory: at address $i$ we get bit $x_i$. It is explained why $\oplus$ is there: otherwise the map is not unitary |
| 27 | §2.4, pp. 17–18 | Phase query | $\lvert -\rangle = H\lvert 1\rangle$; $O_x(\lvert i\rangle\lvert -\rangle) = (-1)^{x_i}\lvert i\rangle\lvert -\rangle$ | A one-line calculation; the name “phase kick-back” in a footnote |
| 28 | §2.4.1, pp. 18–19 | Deutsch–Jozsa | The algorithm $H^{\otimes n} O_{x,\pm} H^{\otimes n}$, fig. 2.2 for $n=3$; the amplitude of $\lvert 0^n\rangle$ at the end equals $\tfrac{1}{2^n}\sum_i (-1)^{x_i}$, that is $\pm 1$ or $0$ | A promise problem: all $x_i$ are equal or exactly half are ones. The state is traced step by step |
| 29 | §2.4.1, p. 19 | Comparison with classical | $N/2 + 1$ queries deterministically; two random queries with error | An honest caveat: the advantage exists only against algorithms without error |
| 30 | §2.4.2, p. 19 | Bernstein–Vazirani | $x_i = i\cdot a \bmod 2$, the same algorithm outputs $\lvert a\rangle$ | The same circuit, a different problem; classically $n$ queries are needed, because one query gives one bit |

### Chapters 4–5. The Fourier transform and Shor (pp. 29–43)

| № | Section, p. | Topic | What is introduced for the first time | What motivates it |
| --- | --- | --- | --- | --- |
| 31 | §4.1, p. 29 | The classical discrete Fourier transform | $\omega_N = e^{2\pi i/N}$, the matrix $F_N$ with entries $\tfrac{1}{\sqrt N}\omega_N^{jk}$ | Starting from the familiar: for $N = 2$ it is exactly Hadamard |
| 32 | §4.2–4.3, pp. 30–31 | The fast transform and polynomial multiplication | The recursion $T(N) = 2T(N/2) + O(N)$ | A classical application: multiplying polynomials and numbers |
| 33 | §4.4, pp. 31–32 | The quantum Fourier transform | The same matrix, applied to amplitudes | Key caveat: the result is not “written on paper”, it exists only as the amplitudes of the state |
| 34 | §4.5, pp. 32–33 | Circuit | Gates $R_s$ with phase $e^{2\pi i/2^s}$; $F_N\lvert k\rangle$ is a product of single-qubit states; fig. 4.1 for three qubits, about $n^2$ gates | Examples for $n=2$ and $n=3$ before the general case; binary fractions of the form $0.k_2k_3$ |
| 35 | §4.6, pp. 33–34 | Phase estimation | $U\lvert\psi\rangle = e^{2\pi i\phi}\lvert\psi\rangle$, four steps, fig. 4.2 | A subroutine for many algorithms |
| 36 | §5.1, p. 37 | Why factoring | Time around $(\log N)^2$ versus $2^{(\log N)^\alpha}$ for the best classical ones | RSA rests on the hardness of factoring; the strong Church–Turing thesis |
| 37 | §5.2, pp. 37–38 | Reduction to period finding | The sequence $x^0, x^1, x^2, \dots \pmod N$, period $r$; $(x^{r/2}+1)(x^{r/2}-1) = kN$; factors via GCD | A purely classical part. It is separately explained why one cannot simply enumerate: the period may be huge |
| 38 | §5.3, pp. 39–40 | Quantum period finding | The circuit “Fourier — compute $f$ — Fourier” (fig. 5.1); after measuring the second register, the first is left with $\lvert s\rangle, \lvert r+s\rangle, \lvert 2r+s\rangle, \dots$; after Fourier, only multiples of $q/r$ have nonzero amplitudes | First the “easy case” ($r$ divides $q$), then the “hard” one |
| 39 | §5.3–5.4, pp. 41–42 | Finishing touches | A ratio of sines, continued fractions | Classical post-processing; we do not need it |

### Chapter 7. Grover's Search Algorithm (pp. 53–62)

| № | Section, p. | Topic | What is introduced for the first time | What motivates it |
| --- | --- | --- | --- | --- |
| 40 | p. 53 | Grover's place | No formulas | Second in importance after Shor: the speedup is only quadratic, but it applies much more widely |
| 41 | §7.1, p. 53 | The problem | A string $x$ of $N$ bits, find $i$ with $x_i = 1$; $t$ is the number of solutions; $\sqrt N$ queries versus order $N$ | An unordered database of $N$ cells |
| 42 | §7.2, pp. 53–54 | The iteration | $G = H^{\otimes n} R_0 H^{\otimes n} O_{x,\pm}$ (7.1); fig. 7.1 | In words before the calculation: each iteration moves part of the amplitude from zeros to ones |
| 43 | §7.2, p. 54 | Good and bad state | $\lvert G\rangle$, $\lvert B\rangle$, $\lvert U\rangle = \sin\theta\,\lvert G\rangle + \cos\theta\,\lvert B\rangle$, $\theta = \arcsin\sqrt{t/N}$ | Reducing the $N$-dimensional problem to a plane with two axes |
| 44 | §7.2, pp. 54–55 | Two reflections | $O_{x,\pm}$ is a reflection about $\lvert B\rangle$; $H^{\otimes n} R_0 H^{\otimes n} = 2\lvert U\rangle\langle U\rvert - I$ is a reflection about $\lvert U\rangle$; the angle $\theta \to 3\theta$ | Fig. 7.2 of three pictures: start, after the first reflection, after the second |
| 45 | §7.2, p. 55 | How many iterations | $P_k = \sin^2((2k+1)\theta)$, $k \approx \tfrac{\pi}{4\theta} - \tfrac12 \le \tfrac{\pi}{4}\sqrt{N/t}$ | Example: for $t = N/4$ the angle is $\pi/6$, one iteration suffices |
| 46 | §7.2, pp. 55–56 | Algebraic derivation and variants | Recurrence formulas for the amplitudes $a_k$, $b_k$ | “For those who don't like geometry”. Caveat: with too many iterations the success probability drops again |
| 47 | §7.3, pp. 56–58 | Amplitude amplification | $A\lvert 0^m\rangle = \sqrt p\,\lvert\psi_1\rangle + \sqrt{1-p}\,\lvert\psi_0\rangle$; reflection $A R_0 A^{-1}$ | Generalization: $1/\sqrt p$ repetitions instead of $1/p$ |
| 48 | §7.4, p. 58 | Application and limit | The oracle via $U_\phi$, $Z$, $U_\phi^{-1}$ with “cleanup” of the work qubits | Satisfiability of formulas: $\sqrt{2^n}$ instead of $2^n$. The traveling salesman example: a clever classical algorithm ($2^n$) is faster than Grover's brute-force search ($\sqrt{n!}$) |

### Chapter 17. Entanglement and Non-Locality (pp. 145–153)

| № | Section, p. | Topic | What is introduced for the first time | What motivates it |
| --- | --- | --- | --- | --- |
| 49 | §17.1, p. 145 | Einstein's objection | Only the EPR pair; the words “local” and “realistic” are defined separately | History: “spooky action at a distance”, the hope for a local-realist theory |
| 50 | §17.1, p. 145 | A single EPR pair proves nothing yet | No formulas | Measuring the pair in the computational basis is indistinguishable from a shared coin flip; no information is transmitted |
| 51 | §17.1, p. 146 | Bell and Aspect | Setting up the “game”: inputs $x$, $y$, outputs $a$, $b$, no communication allowed (fig. 17.1) | Bell (1960s) devised the experiments, Aspect (early 1980s) carried them out. Caveats in footnotes: the experiments do not prove quantum mechanics but refute local realism; what collapses is the combination “locality and realism”, not necessarily locality |
| 52 | §17.2, p. 147 | CHSH, the classical limit | The condition $a \oplus b = x \wedge y$; four equations (17.2) whose sum gives $0 = 1$ | A two-player game. A probabilistic strategy is a mixture of deterministic ones, hence the ceiling of 3/4 |
| 53 | §17.2, pp. 147–148 | CHSH, the quantum strategy | The state $\tfrac{1}{\sqrt2}(\lvert 00\rangle - \lvert 11\rangle)$; rotations $R(-\pi/16)$ and $R(3\pi/16)$; the probability of $a \oplus b = 0$ equals $\cos^2(\theta_A + \theta_B)$; result $\cos^2(\pi/8) \approx 0.85$ | The calculation reduces to a sum of two angles. The Tsirelson bound — you cannot get more |
| 54 | §17.3, pp. 148–150 | The magic square | A 3×3 table of products of Pauli matrices | A game where the quantum strategy always wins, and the classical one at most 8/9 of the time |
| 55 | §17.4, pp. 150–151 | A non-local version of Deutsch–Jozsa | $\log n$ EPR pairs | Classically you need not just “some” communication but a lot |

### Chapter 21. Error-Correction and Fault-Tolerance (pp. 183–191)

| № | Section, p. | Topic | What is introduced for the first time | What motivates it |
| --- | --- | --- | --- | --- |
| 56 | §21.1, p. 183 | The skeptics of 1994 | No formulas | After Shor, physicists thought errors would kill the computation; the answer is the theory of error correction: with an error of around 1% per operation and weak correlations, one can compute for as long as one likes |
| 57 | §21.2, pp. 183–184 | The classical repetition code | $b \to bbb$, majority vote; the error falls from $p$ to less than $3p^2$; concatenation: $3^k$ bits, error $\tfrac13(3p_0)^{2^k}$ | Early computers made errors too. The number of bits grows exponentially, the error falls doubly exponentially |
| 58 | §21.3, p. 184 | Three obstacles | No formulas | Copying is impossible; there are infinitely many errors (the world is continuous); checking by measurement destroys the state |
| 59 | §21.3, pp. 184–185 | Any error is a combination of Paulis | $E = \alpha_0 I + \alpha_1 X + \alpha_2 Y + \alpha_3 Z$; example of a small phase: $e^{i\phi/2}\cos(\phi/2) I - i e^{i\phi/2}\sin(\phi/2) Z$ | If we can fix a bit flip and a phase flip, we can fix everything |
| 60 | §21.4, p. 185 | Shor's nine-qubit code | $\lvert 0\rangle \to \tfrac{1}{\sqrt8}(\lvert 000\rangle + \lvert 111\rangle)^{\otimes 3}$, $\lvert 1\rangle \to \tfrac{1}{\sqrt8}(\lvert 000\rangle - \lvert 111\rangle)^{\otimes 3}$ | Logical and physical qubits |
| 61 | §21.4, pp. 186–187 | Syndrome | A bit flip is found by the minority in a triple, a phase flip by the sign of a block; the syndrome is written into 6 ancilla qubits and measured | What is measured is not the data but “where the error is”; measuring the syndrome turns a continuous error into one from a finite set |
| 62 | §21.4, p. 187 | The cost | 1 qubit → 9 (15 with ancillas), fresh ancilla qubits for each cycle | Comparison with a refrigerator: noise is pumped out and thrown away together with the ancilla qubits. The best code for one error has five qubits |
| 63 | §21.5, pp. 187–188 | Fault tolerance | Transversal gates in Steane's seven-qubit code | You cannot decode before an operation; a footnote about a leaky boat and a leaky bucket |
| 64 | §21.6, pp. 188–189 | The threshold theorem | $p' \approx (CD)^2 p^2$; threshold around $1/(CD)^2$ | The main answer to the skeptics: proven threshold estimates are around 0.1%, numerically perhaps a few percent; the threshold is not a single number, it depends on the noise model and the code |

### Other chapters (one line each; from the table of contents and opening paragraphs)

- Chapter 3 — Simon's algorithm: the first problem with an exponential advantage over probabilistic algorithms, the direct predecessor of Shor.
- Chapter 6 — the hidden subgroup problem: a common framework for Simon and Shor, group theory.
- Chapter 8 — quantum walks, finding collisions and triangles in a graph.
- Chapter 9 — Hamiltonian simulation; it also says that this is exactly why Feynman came up with the quantum computer (p. 71).
- Chapter 10 — the HHL algorithm for linear systems.
- Chapter 11 — lower bounds on the number of queries (including the optimality of Grover).
- Chapter 12 — the generalized adversary bound.
- Chapter 13 — complexity classes, BQP; §13.3 quotes Feynman's argument that a classical machine cannot simulate a quantum system.
- Chapter 14 — the class QMA and the local Hamiltonian problem.
- Chapter 15 — mixed states, general measurements, limits of quantum encoding; the comment on ex. 1 contains the only description of the Bloch sphere in the notes (p. 133).
- Chapter 16 — quantum communication complexity.
- Chapter 18 — quantum cryptography: the BB84 protocol, the impossibility of perfect bit commitment.
- Chapter 19 — quantum machine learning.
- Chapter 20 — stabilizer states, Clifford circuits, the Gottesman–Knill theorem, one-way computation.
- Appendices A, B — linear algebra (tensor product, Pauli matrices, Dirac notation) and useful inequalities; appendix C — hints for the exercises.

### Historical notes and motivations for the prologue (§1.1, pp. 1–3)

- Quantum computing is presented as the joining of two lines of 20th-century science: quantum mechanics (Planck, Einstein, Bohr, Heisenberg, Schrödinger, 1900–1925) and computer science (Turing's 1936 paper).
- Chronology: early 1980s — ideas of analog quantum computers from Manin, Feynman and Benioff; 1985 — Deutsch's universal quantum Turing machine; then a lull with the first algorithms (Deutsch–Jozsa, Simon) and complexity theory (Bernstein–Vazirani); 1994 — Shor, after whom interest grew sharply; the author stresses that Shor was inspired by Simon's work.
- The consequence of Shor: almost all classical cryptography is under threat, RSA first of all; on the other hand, Bennett and Brassard's quantum cryptography is secure even against a quantum computer.
- Three reasons to work on the topic: miniaturization has already reached scales where quantum effects show up, and chip makers suppress them, whereas they could be used; quantum effects speed up some computations, sometimes exponentially; theoretical computer science should study the most powerful machine that nature permits.
- **Moore's law is not named.** There is only a general argument about miniaturization (the first of the three reasons). If the prologue needs Moore, it has to come from another source.
- The state of practice: the first two-qubit computer — 1997; in 2001 a five-qubit one factored the number 15; now superconducting qubits and trapped ions, 100–200 qubits; Google's 53-qubit experiment is described as a hard but useless sampling task. The author updates the numbers in this paragraph from version to version — check them before publishing.
- The answer to skeptics: the difficulties are enormous, but classical computers went through similar ones (noise, error correction); teleportation and key distribution already work, and the latter is sold commercially.
- A fallback argument: even if a large computer is never built, the idea has already enriched both physics and complexity theory.
- Feynman's motive (simulating quantum systems) is only named with a reference in the introduction; it is developed in §9.1 (p. 71) and §13.3 (p. 112).
- “What it cannot do” is not given as a separate list in the introduction. The caveats are scattered across chapters: parallelism by itself is useless (§2.3); the Deutsch–Jozsa advantage is only against error-free algorithms (§2.4.1); advantages in the query model do not automatically carry over to ordinary circuits (§2.4, p. 17); Grover gives only a quadratic speedup, including for NP-complete problems (§7.4); entanglement does not transmit information (§17.1).

## Notation ladder

1. $\lvert 0\rangle, \dots, \lvert N-1\rangle$ and $\lvert\phi\rangle = \sum_i \alpha_i \lvert i\rangle$ — §1.2.1, p. 3, the very first formula in the notes. At this point the reader knows only the words from the introduction. The ket symbol gets one sentence; the word “amplitude” gets one sentence plus the intuitive phrase “in all states at once”.
2. The column of amplitudes, the bra $\langle\phi\rvert$, the inner product $\langle\phi\vert\psi\rangle$ — same place, three sentences for all of it. Complex conjugation and transposition are assumed known.
3. $\otimes$ for spaces and states of the form $\sum \alpha_{ij}\lvert i\rangle \otimes \lvert j\rangle$ — same place, one paragraph, before measurement and before the qubit.
4. $\lvert\alpha_j\rvert^2$ as a probability, $\sum_j \lvert\alpha_j\rvert^2 = 1$, collapse, the global phase $e^{i\theta}$ — §1.2.2, p. 4, one paragraph.
5. Projectors $P_j$, $\lvert j\rangle\langle j\rvert$, trace, observables, POVMs — §1.2.2, pp. 4–6, two pages; marked as optional.
6. The matrix $U$, the condition $U^{-1} = U^*$ — §1.2.3, pp. 6–7, half a page.
7. The qubit $\alpha_0\lvert 0\rangle + \alpha_1\lvert 1\rangle$ with the normalization condition, column vectors for $\lvert 0\rangle$ and $\lvert 1\rangle$ — §1.3, p. 7. This is already the seventh step: the qubit appears after the general theory.
8. $\lvert 1\rangle\lvert 0\rangle = \lvert 1,0\rangle = \lvert 10\rangle$, $\lvert b_1 \dots b_n\rangle$, $0^n$, basis states as numbers — §1.3, p. 7, one paragraph for all the shorthands.
9. The EPR pair $\tfrac{1}{\sqrt2}\lvert 00\rangle + \tfrac{1}{\sqrt2}\lvert 11\rangle$ — §1.3, p. 8.
10. The matrices $X$, $Z$, $R_\phi$, $T$, $H$, CNOT — §1.4, pp. 9–10; for each gate: one sentence in words, the action on basis states, the matrix. $Y$ is not covered in the main text of chapter 1 (reference to appendix A.9), $S$ is not mentioned.
11. $\lvert +\rangle$ and $\lvert -\rangle$ — first in the POVM example (p. 6), established as working notation in §2.4 (p. 17).
12. $H^{\otimes n}$, the sum $\sum_{j \in \{0,1\}^n}$, the sign $(-1)^{i\cdot j}$ — §2.1.2, p. 14.
13. The circuit drawing (wires, dot, $\oplus$) — §2.1.2, pp. 15–16, one paragraph and fig. 2.1. The teleportation circuit is not drawn at all in chapter 1.
14. $O_x$, $\oplus$ as addition modulo 2, $O_{x,\pm}$ — §2.4, pp. 17–18.
15. $\omega_N = e^{2\pi i/N}$, $F_N$, binary fractions $0.k_1k_2k_3$, gates $R_s$ — chapter 4, pp. 29–33.
16. $x^a \bmod N$, the period $r$, GCD — §5.2, pp. 37–38.
17. $\lvert G\rangle$, $\lvert B\rangle$, $\lvert U\rangle$, the angle $\theta$, the reflection $2\lvert U\rangle\langle U\rvert - I$ — §7.2, p. 54.
18. $a \oplus b = x \wedge y$, the rotation $R(\theta)$ with cosines and sines — §17.2, p. 147.
19. Logical $\lvert \bar 0\rangle$, $\lvert \bar 1\rangle$, errors $X_i$, $Z_j$, syndrome — §21.4, pp. 185–186.

Main observation: the whole ladder from ket to teleportation takes 9 pages, and the first six steps are in the general $N$-dimensional form without a single figure. For our reader the order has to be reversed (qubit and experiment first, the general case never or at the very end), but the sequence itself — “state → measurement → operation → qubit → two qubits → gates → first protocol” — is logically clean.

## Explanatory moves worth taking

- [[Unitarity]] and [[Born rule]] → the author does not postulate normalization and unitarity but derives them: probabilities must add up to one, so the length of the vector is 1; the same holds after an operation, so the operation preserves length (§1.2.2–1.2.3, pp. 4, 7). It works because two “rules out of nowhere” become a single common-sense requirement. For chapters 2 and 3.
- [[Measurement]] and [[X gate]] → a consequence from the same place: operations are reversible, measurement is not (p. 7). A short contrast that later explains both teleportation and error correction. For chapters 2, 3.
- [[Interference]] and [[H gate]] → three steps: $H$ on $\lvert 0\rangle$ gives 50/50; $H$ on $\lvert 1\rangle$ also gives 50/50; $H$ on their superposition gives exactly $\lvert 0\rangle$ (§1.4, p. 9). It works because “random plus random” unexpectedly gives something definite, and the reason is visible in one line: the plus and minus at $\lvert 1\rangle$ cancel. This is a ready-made first experiment for chapter 5, and $H$ applied twice is the basis of the interferometer in chapter 6.
- [[Amplitude]] → comparison with a probability distribution: the same number of parameters, independence resembles non-entanglement, but amplitudes can be negative (§1.3, p. 8). It works because it separates “quantum” from “merely random” by a single property — the sign. For chapters 5 and 8.
- [[Entanglement]] and [[Bell states]] → footnote 9 (p. 10): an EPR pair is not “Alice has $\lvert 00\rangle$, Bob has $\lvert 11\rangle$”; the right grounding is a shared coin flip, with a copy of the result for each, except that instead of probabilities 1/2 there are amplitudes $1/\sqrt2$. For chapter 8.
- [[CHSH game]] → the two-stage move of chapter 17: first show that a single EPR pair measured in the ordinary basis is no different from a shared coin (p. 145), and only then give the game in which the coin loses (p. 147). It works because the reader has time to think “but that's just a coin” — and gets the answer. For chapter 8.
- [[CHSH game]] → the classical ceiling is proven by four equations whose sum gives $0 = 1$ (§17.2, p. 147). A school student can manage this, and it requires no inequalities with averages. The quantum part is reduced to a single formula $\cos^2(\theta_A + \theta_B)$ and three angles. For chapter 8.
- [[Teleportation]] → the motivation for “why you can't just dictate the qubit”: the amplitudes may require infinitely many digits (p. 10). Then the state of three qubits is written out in four lines “what Alice has — what Bob has”, and the correction is read straight off the table. For chapter 9.
- [[No-cloning]] → introduced not as a separate theorem but as an observation after teleportation: Alice's qubit has disappeared, it was moved, not multiplied (p. 11); the proof is an exercise with the hint “look at what $U$ must do to $\lvert 0\rangle$, to $\lvert 1\rangle$ and to their superposition” (pp. 12, 203). For chapter 9.
- [[Superdense coding]] → given only as exercise 14 of chapter 1 in two steps (p. 12): what you get after Alice's $X$ and $Z$, and how Bob reads two bits. Suitable as a problem at the end of chapter 9.
- [[Oracle]] → the memory analogy: from an address of $n$ bits we get one of $N = 2^n$ bits (§2.4, p. 17). It is separately explained why the $\oplus$ is needed in $\lvert i, b \oplus x_i\rangle$. For chapter 10.
- [[Phase]] and [[Oracle]] → the phase query: the target qubit is in state $\lvert -\rangle$, and the oracle's answer goes into the sign (pp. 17–18). One line of calculation. For chapter 10; links it to chapter 4.
- [[Deutsch–Jozsa algorithm]] → “let's trace the state step by step”: three states in a row, then we look at the amplitude of a single outcome $\lvert 0^n\rangle$ (pp. 18–19). It works because the whole answer is read off one number: $\pm 1$ or $0$. Immediately after it — an honest comparison with classical. For chapter 10.
- [[Grover's algorithm]] → a plane with “bad” and “good” axes, two reflections give a rotation by $2\theta$, three pictures (fig. 7.2, p. 55). Before the calculation — verbal intuition about moving amplitude. The example $t = N/4$ with one iteration. For chapter 11; the picture maps directly onto our arrow scene.
- [[Grover's algorithm]] → the warning about “overshooting”: extra iterations reduce the probability again (p. 56). A good interactive: a slider for the number of iterations. For chapter 11.
- [[Quantum Fourier transform]] → entry through the familiar: for $N = 2$ it is Hadamard (p. 29); and the caveat that the answer is not written down but hidden in the amplitudes (pp. 31–32). For chapter 12.
- [[Shor's algorithm]] → the split into two parts: the classical reduction to the period (pp. 37–38) and quantum period finding, with the “easy case” first, where the period fits a whole number of times (p. 40). For chapter 12 the easy case is exactly what we need.
- [[Error correction]] → a ladder: triple repetition of a bit and the count $p \to 3p^2$ (pp. 183–184) → three reasons why this cannot be done in the quantum world (p. 184) → any error decomposes into a bit flip and a phase flip (p. 185) → nine qubits (p. 185) → syndrome. It works because each obstacle is named before it is removed. For chapter 14.
- [[Error correction]] and [[Decoherence]] → two images: a refrigerator pumping the noise out (p. 187), and a leaky boat with a leaky bucket (footnote on p. 187). For chapter 14.
- [[Universal gate set]] → the argument “there are infinitely many gates, but precision is finite” and the three sets in one list (§2.2, p. 16). For chapter 3 or 15, in one paragraph.
- [[Quantum circuit]] → the rule “to invert a circuit, read it right to left and replace each gate with its inverse” (p. 15). A short rule, useful for problems. For chapters 3 and 7.

## Misconceptions and caveats

- “A quantum computer tries all options at once and outputs the answer.” Dispelled in §2.3 (pp. 16–17): yes, one application of $U$ computes $f$ on all inputs, but measurement will show one random pair; the author's words — "by itself this is not very useful" (p. 17). Interference and entanglement are needed.
- “Amplitudes are the same as probabilities.” Dispelled in §1.3 (p. 8): "Amplitudes only become probabilities when we square them." Before squaring they have a sign.
- “In an EPR pair Alice has one half of the sum and Bob the other.” Footnote 9, p. 10 — the shared coin analogy.
- “Measuring one qubit of a pair instantly tells the other something.” §17.1, p. 145: Bob cannot tell whether Alice measured or not; no information is transmitted.
- “Bell experiments proved quantum mechanics” and “non-locality refutes locality”. Footnotes on p. 146: the experiments refute local realism; at least one of the two assumptions must be given up.
- “Teleportation copies the qubit” — p. 11: the original qubit is destroyed.
- “Deutsch–Jozsa shows exponential superiority.” P. 19: only over algorithms without error; two random queries solve the problem with a small error. And also p. 17: advantages in the query model do not by themselves give an advantage for ordinary circuits.
- “Grover solves NP-complete problems fast.” §7.4, p. 58: the speedup is quadratic, not exponential; and a good classical algorithm may turn out faster than Grover's brute-force search (the traveling salesman example).
- “The more Grover iterations, the better.” P. 56: the success probability drops again after the optimum.
- “The quantum Fourier transform is just a very fast Fourier transform.” §4.4, pp. 31–32: the coefficients cannot be read out, they remain amplitudes.
- “Errors will make a large quantum computer impossible.” Chapter 21: the threshold theorem; the author also notes that the threshold is not a single number and that independence of errors is an assumption (footnote on p. 189).
- “Work qubits can be left as they are.” Ex. 2.11 (p. 21) and §7.4: an uncleaned work qubit gets entangled with the answer and destroys interference.
- Terminology footnotes for students: don't say “we measured $j$” (it is unclear whether that is a state or an outcome, p. 4); don't call a register of several qubits a “qubit” (p. 7); don't confuse the $N$ bits of input with the $n$ bits of address (p. 17).

## Problems and exercises

Types: short calculations with matrices and states; “show that”; circuit identities; building a protocol step by step; “run the algorithm on a specific input”; estimation problems about cost. Problems with a hint in appendix C are marked with the letter (H); references to original sources were deliberately removed from the problem statements (preface, p. iv). There are no problems on reading figures.

The best ones for us:

1. Ch. 1, ex. 3 (p. 11): show that $HXH = Z$ — a bit flip between two Hadamards becomes a phase flip. For our chapters 3–4; on the sphere this can be seen with the eye.
2. Ch. 1, ex. 6 (p. 11): given a matrix, show that it is unitary and explain why it is called the “square root of NOT”. For chapter 3.
3. Ch. 1, ex. 8 (p. 11): prove that an EPR pair cannot be written as a product of two separate qubits. For chapter 8 — a direct check of the definition.
4. Ch. 1, ex. 12–13 (p. 12): no-cloning and its companion, the impossibility of “erasing” a qubit with a unitary operation. For chapter 9.
5. Ch. 1, ex. 14 (p. 12): superdense coding in two steps. For chapter 9.
6. Ch. 1, ex. 4, and ch. 2, ex. 2–3 (pp. 11, 20): Hadamards around a CNOT swap the control and target qubits; CNOT from two $H$ and a controlled $Z$; swapping two qubits with three CNOTs. For chapter 7.
7. Ch. 2, ex. 11 (p. 21): the single-qubit circuit $H$ — phase query — $H$; then the same, but the query leaves “garbage” in the second qubit, and the interference vanishes. For chapters 5 and 10; also a first hint of decoherence.
8. Ch. 2, ex. 12 (p. 21): devise a classical probabilistic algorithm for the Deutsch–Jozsa problem with two queries. For chapter 10 — a problem about the fairness of the comparison.
9. Ch. 7, ex. 1 and 3 (p. 59): run Grover with four elements and one solution, one iteration and two; show that for $t = N/4$ one iteration finds the solution with certainty. By the formula from §7.2, after two iterations the probability drops to 1/4 — a vivid “overshoot”. For chapter 11.
10. Ch. 7, ex. 2 (p. 59): a quantum operation costs $C$, a classical one $c$, $C \gg c$; at what input size are $\sqrt N$ expensive steps better than $N$ cheap ones? For chapters 11 and 15.
11. Ch. 5, ex. 2 (p. 42): find the period of $7^a \bmod 10$ and run the period-finding algorithm with $q = 128$. For chapter 12 the first half (the period by hand) works as is.
12. Ch. 17, ex. 4 and 5 (p. 152): a classical strategy for CHSH winning with 3/4 on every input; Mermin's (GHZ) three-player game, where the quantum strategy always wins. For chapter 8.
13. Ch. 21, ex. 4 (pp. 189–190): a four-qubit code that does not correct but only detects a bit or phase flip. For chapter 14 — simpler than the nine-qubit one.

## Language and tone

Sentences of medium length, narration in the “we” form; the author addresses the reader directly rarely, mostly in cautionary footnotes (“don't fall for this”, p. 17). Little humor, dry and pointed: the critters that crawled into early machines (p. 183), the refrigerator — "error correction acts like a refrigerator" (p. 187), Alice who “doesn't believe in quantum computing” (ex. 5.3, p. 42), “hocus-pocus” in a Feynman quote. Terms are introduced inline, in quotes, right after the formal definition; there are many historical names, but each gets one subordinate clause.

Lots of formulas: in chapter 1, roughly 5–10 displayed formulas per page plus inline formulas. There are eight figures in the reviewed chapters: 2.1, 2.2, 4.1, 4.2, 5.1, 7.1, 7.2, 17.1; chapters 1 and 21 have none at all. A transition “from picture to formula” exists only for Grover, and it runs opposite to ours: first the formula for the state in terms of $\sin\theta$ and $\cos\theta$, then the figure. The author's typical order is “definition → formula → one sentence of intuition → short example”. Proofs are often replaced with the words “easy to check” or sent to the exercises.

What to adopt:
- A summary sentence before a section (as at the start of §1.2): say in one sentence what is coming.
- The habit of saying honestly, right after an impressive result, what it does not give (parallelism, Deutsch–Jozsa, Grover and NP).
- The “let's trace the state step by step” technique, writing out the state after each gate.
- Cautionary footnotes about typical beginner mistakes — for us these can be sidebars.
- Short everyday images in places where there are already many formulas (refrigerator, boat).

What not to adopt:
- The order “general $N$-dimensional case before the qubit”.
- Introducing three symbols in one paragraph (ket, bra, tensor product — on one page).
- The pointer “for linear algebra see the appendix”.
- The language of complexity classes and O-notation in the main text.
- The density: an 8–10-page chapter-lecture is designed to be worked through with a teacher.

## What the source lacks or does weakly

- **There is no Elitzur–Vaidman bomb.** A search for the words “Elitzur”, “Vaidman”, “bomb”, “interaction-free” gave no matches; the words “interferometer”, “beam splitter”, “Mach-Zehnder” are not in the text either. For chapter 6, the only thing to take from here is the $H$–$H$ calculation from §1.4.
- **There is no Bloch sphere in the main text.** The only mention is the comment on ex. 1 of chapter 15 (p. 133), via the density matrix. Gates as rotations of the sphere are not covered; instead there is a real rotation of the amplitude vector $R_\theta$ (ex. 1.5; §17.2).
- Moore's law is not named (see above).
- Gates $Y$, $S$: $Y$ only in the appendix and in chapter 21 as an error, $S$ is not named (there is $R_2 = \mathrm{diag}(1, i)$ in §4.5 without a name).
- Phase is not singled out as a separate topic: global phase gets one sentence (p. 4), relative phase comes via $Z$ and $R_\phi$ (p. 9), with no picture.
- No physics: what a qubit is physically, how a gate is made, what decoherence essentially is. Hardware gets three sentences in the introduction; the author himself writes that he did not write up the lecture on implementations (preface, p. iii).
- The teleportation circuit is not drawn; there is no double-slit experiment, polarization, Stern–Gerlach, or Schrödinger's cat.
- Deutsch's algorithm for a single bit ($n = 1$) is not covered separately — only the general case; the one-bit version is hidden in ex. 2.11.
- The surface code is only mentioned in chapter 21, with a reference to a survey.
- CHSH has no derivation of the state formula after the rotations (“easy to compute”, p. 147) and no table over the four inputs — we will have to make them ourselves.
- Decoherence as a concept is not defined; chapter 21 considers only unitary errors, with one footnote on non-unitary ones (p. 185).

## What to take into our chapters

| Our chapter | What we take | Place in the source |
| --- | --- | --- |
| 0 Why a quantum computer | The chronology from Manin and Feynman to Shor; the three reasons; the sober paragraph on practice; the fallback argument “the idea is valuable in itself”; Feynman's motive about simulation | §1.1, pp. 1–3; §9.1, p. 71; §13.3, p. 112 |
| 1 Bit and qubit | The comparison “a bit is 0 or 1, a qubit is a superposition”; the caveat that a “classical state” is what is seen on observation | §1.2.1, p. 3; §1.3, p. 7 |
| 2 Measurement | Deriving normalization from “probabilities add up to one”; the contrast between a reversible operation and irreversible measurement; the measurement example with probabilities 1/3 and 2/3 | §1.2.2, p. 4; §1.2.3, p. 7; §1.3, p. 8 |
| 3 Gates are rotations | The presentation of a gate: a word, the action on $\lvert 0\rangle$ and $\lvert 1\rangle$, then the matrix; unitarity as preservation of length; the problems $HXH = Z$ and “square root of NOT” | §1.4, p. 9; ex. 1.3, 1.6, p. 11 |
| 4 Phase | $Z$ and $R_\phi$ as “a phase turn at $\lvert 1\rangle$”, $Z = R_\pi$; the remark on the unobservable global phase | §1.2.2, p. 4; §1.4, p. 9 |
| 5 Amplitude clocks | The three-step experiment with $H$; the comparison of amplitudes with probabilities; the problem about the garbage qubit that kills interference | §1.4, p. 9; §1.3, p. 8; ex. 2.11, p. 21 |
| 6 The Elitzur–Vaidman bomb | Nothing direct. Only the calculation $HH = I$ as a model of the interferometer and the idea from ex. 2.11 (the second qubit “peeked” — interference vanished) | §1.4, p. 9; ex. 2.11, p. 21 |
| 7 Two qubits (CNOT) | The shorthand $\lvert 1\rangle\lvert 0\rangle = \lvert 10\rangle$; the definition of CNOT via $\lvert 0\rangle\lvert b\rangle$ and $\lvert 1\rangle\lvert b\rangle$; the rules for drawing circuits; the $H$ + CNOT circuit giving an entangled pair; problems about CNOT and swapping | §1.3, p. 7; §1.4, pp. 9–10; §2.1.2, pp. 15–16; ex. 1.4, 2.2, 2.3 |
| 8 Entanglement (Bell) | The shared coin analogy and its limit; the two-stage move “the coin explains everything → a game where it doesn't”; CHSH with the $0 = 1$ proof and the angles; the footnotes about “locality and realism”; Mermin's game as a problem | §1.3, p. 8; footnote 9, p. 10; §17.1–17.2, pp. 145–148; ex. 17.4, 17.5 |
| 9 Teleportation and no-cloning | The motivation about infinitely many digits; the four “Alice — Bob” lines; the correction rule; “a move, not a copy”; the no-cloning proof via the hint; superdense coding as a problem | §1.5, pp. 10–11; ex. 1.12–1.14, p. 12; hint, p. 203 |
| 10 Deutsch–Jozsa | The oracle as addressed memory; the phase query via $\lvert -\rangle$; tracing the state and the amplitude of $\lvert 0^n\rangle$; the honest comparison with classical; Bernstein–Vazirani as “the same circuit with a different question”; the caveat about parallelism | §2.3–2.4, pp. 16–19; ex. 2.12 |
| 11 Grover | The “good — bad” plane, two reflections, three pictures; the formula $\sin^2((2k+1)\theta)$; the example $t = N/4$; the “overshoot”; the caveat about NP and the traveling salesman; the problem about the cost of operations | §7.1–7.2, pp. 53–56; §7.4, p. 58; ex. 7.1–7.3 |
| 12 Shor | Why: RSA; the split into classical and quantum parts; the sequence of powers and the period; the “easy case”; the caveat that Fourier leaves the answer in the amplitudes; the example $7^a \bmod 10$ | §5.1–5.3, pp. 37–40; §4.1, §4.4, pp. 29, 31; ex. 5.2 |
| 13 Hardware | Almost nothing: two types of qubits and the numbers from the introduction (check against fresh data); the argument about infinitely many gates and finite precision | §1.1, p. 2; §2.2, p. 16 |
| 14 Noise and error correction | The whole ladder of chapter 21: skeptics → triple repetition and $3p^2$ → three obstacles → two errors instead of infinitely many → nine qubits → syndrome → refrigerator → threshold; the four-qubit code as a problem | Chapter 21, pp. 183–189; ex. 21.4 |
| 15 What comes next | One line each on the topics of the other chapters: simulating quantum systems, BB84 cryptography, limits (lower bounds), the threshold as an engineering problem | Chapters 9, 11, 18; §21.6, p. 189 |
