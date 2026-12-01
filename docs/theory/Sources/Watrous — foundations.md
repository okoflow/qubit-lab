---
tags: [source]
author: John Watrous
title: "Understanding Quantum Information and Computation, Unit I: Basics of Quantum Information (lessons 1–4)"
access: "arXiv:2507.11536v1 (July 2025), free; the same text is the IBM Quantum Learning course and videos on the Qiskit channel. License CC BY-SA 4.0: may be adapted with attribution and under the same license"
---
# Watrous — foundations

Reviewed: the preface and Unit I (pp. 1–123): lessons 1 “Single Systems”, 2 “Multiple Systems”, 3 “Quantum Circuits”, 4 “Entanglement in Action”. Units II–IV (algorithms, density matrices, codes) are reviewed in another note.

## In brief

This is a university theory course for upper-level undergraduates and early master's students (preface), written so that it can be worked through on one's own. The reader is silently expected to know linear algebra: complex numbers, matrix multiplication, basis, dimension, summation and set notation — none of this is explained, only used. There is no physics, no experiments and no pictures of a qubit in the unit at all: a qubit is a column vector, a gate is a matrix. For us the source is valuable not for its notation but for one move: the author first shows every quantum oddity on an ordinary coin and random bits, and only then on qubits, so you can see exactly what is quantum about it and what is not. The second valuable part is lesson 4: three problems in which entanglement is defined by what you can do with it, and the CHSH game with an honest count of 75% versus 85%.

## Order of exposition

Page numbers follow the arXiv PDF.

| No. | Section, p. | Topic | What is introduced for the first time | What motivates it |
| --- | --- | --- | --- | --- |
| 1 | Preface | Why the course, for whom | — | The author taught for 20 years and wants to give the course to those who did not get into a university |
| 2 | 1.1, pp. 3–4 | Why we start with the classical case | — | A direct explanation: the descriptions are similar, the classical case gives a foothold and analogies; Dirac notation is introduced on it along the way |
| 3 | 1.1, pp. 4–5 | Classical states | System $X$, set of states $\Sigma$ | Examples: a bit, a die, a DNA letter, a fan switch |
| 4 | 1.1, pp. 5–6 | Probabilistic state | $\Pr(X=0)=\tfrac34$, column $\begin{pmatrix}3/4\\1/4\end{pmatrix}$; two conditions: the numbers are nonnegative, the sum equals 1 | Our knowledge of a bit can be incomplete |
| 5 | 1.1, pp. 6–7 | Measuring a probabilistic state | $\lvert a\rangle$ as a column with a single one; $\lvert0\rangle,\lvert1\rangle$; $\tfrac34\lvert0\rangle+\tfrac14\lvert1\rangle$ | A coin under your palm: you looked, the state became $\lvert\text{tails}\rangle$, looking again gives the same |
| 6 | 1.1, p. 7 | Caveat | — | The probability vector describes knowledge, not the coin itself; two observers may have different ones |
| 7 | 1.1, p. 8 | Deterministic operations | Four functions of a bit (two constant, identity, NOT); matrix $M\lvert a\rangle=\lvert f(a)\rangle$ | Tables of function values |
| 8 | 1.1, pp. 9–10 | Bra and bracket | $\langle a\rvert$ is a row; $\lvert b\rangle\langle a\rvert$ is a matrix with a single one; $\langle a\vert b\rangle$ equals 1 or 0; $M=\sum_a \lvert f(a)\rangle\langle a\rvert$ | A convenient way to assemble a matrix piece by piece; the origin of the words bra and ket is explained |
| 9 | 1.1, pp. 10–11 | Probabilistic operations | Stochastic matrix: the columns are probability vectors | Example: leave 0 alone, reset 1 to 0 with probability 1/2. Such an operation is a random choice among deterministic ones |
| 10 | 1.1, pp. 11–12 | Composition | $M_2M_1$; order matters | Example of two matrices that do not commute |
| 11 | 1.2, pp. 12–13 | Quantum state | The same column, but the numbers are complex and the sum of squared absolute values equals 1; norm $\lVert v\rVert$ | “We change one choice”: a different type of vector. It is stated that all quantum advantages grow out of this substitution |
| 12 | 1.2, pp. 13–14 | Qubit and examples | $\tfrac{1}{\sqrt2}\lvert0\rangle+\tfrac{1}{\sqrt2}\lvert1\rangle$, an example with $\tfrac{1+2i}{3}$; the word “superposition” = linear combination; $\lvert+\rangle,\lvert-\rangle,\lvert\psi\rangle$ | Checking the normalization condition on numbers |
| 13 | 1.2, pp. 14–16 | Bra of an arbitrary vector, other systems | $\langle\psi\rvert$ is the conjugate row; the state of a “quantum fan”, of a decimal digit, of card suits; uniform superposition $\tfrac{1}{\sqrt{\lvert\Sigma\rvert}}\sum_a\lvert a\rangle$ | Dirac notation is shorter than a column and does not require an ordering of states |
| 14 | 1.2, pp. 17–18 | Measurement | Born rule: $\Pr(a)=\lvert\langle a\vert\psi\rangle\rvert^2$ | By analogy with the coin: the observer sees a classical state. Example: $\lvert+\rangle$ and $\lvert-\rangle$ give the same 50/50 — why tell them apart? |
| 15 | 1.2, pp. 18–19 | Unitary operations | $UU^\dagger=U^\dagger U=I$; a unitary matrix preserves the norm | The question “why not just write down probabilities?” — answer: the set of allowed operations is different. Parallel: stochastic matrices preserve probability vectors, unitary ones preserve quantum ones |
| 16 | 1.2, pp. 19–20 | List of gates | $I, X, Y, Z$; $H$; $P_\theta$, $S$, $T$ — directly as matrices | No motivation, a reference list; unitarity of $H$ checked by multiplication |
| 17 | 1.2, pp. 20–21 | $H$ on four states | $H\lvert0\rangle=\lvert+\rangle$, $H\lvert+\rangle=\lvert0\rangle$, $H\lvert-\rangle=\lvert1\rangle$ | Answer to the question in step 14: after $H$ the states $\lvert+\rangle$ and $\lvert-\rangle$ are distinguished with certainty. The word “phase” appears here for the first time |
| 18 | 1.2, pp. 21–23 | Computing by linearity, composition | $T\lvert+\rangle$ without matrices; $R=HSH$, $R^2=X$ | “Square root of NOT”: no classical operation on one bit has this property |
| 19 | 1.2, p. 23 | Larger systems | Permutation matrices; the 4×4 QFT matrix | Only permutations are both stochastic and unitary |
| 20 | 2.1, pp. 25–27 | Classical: several systems | Cartesian product $\Sigma\times\Gamma$, bit strings; Qiskit qubit ordering (right to left) | “Two systems side by side can be treated as one” |
| 21 | 2.1, pp. 28–31 | Correlation | $\tfrac12\lvert00\rangle+\tfrac12\lvert11\rangle$ for two bits; independence $p_{ab}=q_a r_b$ | Two random bits that always agree. Proof by contradiction that they are not independent |
| 22 | 2.1, pp. 31–34 | Tensor product | $\lvert\phi\rangle\otimes\lvert\psi\rangle$, $\lvert a\rangle\otimes\lvert b\rangle=\lvert ab\rangle$; bilinearity | Introduced as a compact notation for the independence of two probabilistic states |
| 23 | 2.1, pp. 34–37 | Measuring part of a system | Marginal probability, conditional probability, normalization by dividing by the sum | If measuring $Y$ changed the probabilities of $X$, we would get a faster-than-light signal. A numerical example with factoring out $\lvert0\rangle\otimes(\dots)$ |
| 24 | 2.1, pp. 37–43 | Operations on a pair | Classical CNOT as a table and a 4×4 matrix; $M\otimes N$ for independent operations; “do nothing” = $I$ | CNOT as “if $X=1$, flip $Y$” |
| 25 | 2.2, pp. 43–45 | Quantum states of a pair | A vector of four amplitudes; notation variants $\lvert0\rangle\lvert1\rangle$, $\lvert0\rangle_X\lvert1\rangle_Y$; product state | Everything by analogy with 2.1 |
| 26 | 2.2, pp. 46–47 | Entanglement | $\tfrac{1}{\sqrt2}\lvert00\rangle+\tfrac{1}{\sqrt2}\lvert11\rangle$ is not a product | Word for word the same proof by contradiction as in step 21 |
| 27 | 2.2, pp. 47–48 | Named states | The four Bell states $\lvert\phi^\pm\rangle,\lvert\psi^\pm\rangle$ and the Bell basis; GHZ, W | A reference list |
| 28 | 2.2, pp. 49–56 | Partial measurement | $\lvert\psi\rangle=\sum_a\lvert a\rangle\otimes\lvert\phi_a\rangle$; probability $\lVert\lvert\phi_a\rangle\rVert^2$; normalization by dividing by the norm; the word “collapses” in quotation marks | The same factoring-out trick as in step 23. Examples: two qubits, five “card” systems, GHZ, W |
| 29 | 2.2, pp. 52–53 | Caveat about the model's limit | — | A part of an entangled system has no state vector of its own; this is fixed by density matrices (lesson 9) |
| 30 | 2.2, pp. 56–62 | Unitary operations on a pair | $U\otimes I$, $H\otimes I$ as a 4×4 matrix; SWAP; controlled operation $\lvert0\rangle\langle0\rvert\otimes I+\lvert1\rangle\langle1\rvert\otimes U$; CNOT, CZ, Fredkin, Toffoli | Not every operation is a product, just as not every state is |
| 31 | 3.1, pp. 63–66 | Circuits in general | A Boolean XOR circuit from AND, OR, NOT; an arithmetic circuit | A model familiar to a programmer reader; time runs left to right |
| 32 | 3.1, pp. 67–72 | Quantum circuit | Wire = qubit, square = gate; the circuit $H$, CNOT creates $\lvert\phi^+\rangle$; double line = classical bit; measurement symbol; gate symbols | The first substantive circuit is producing a Bell pair. A separate box about Qiskit qubit ordering |
| 33 | 3.2, pp. 73–79 | Inner product | $\langle\psi\vert\phi\rangle$, orthogonality, orthonormal basis, connection with unitarity (the columns form an orthonormal basis) | “Will be needed for limitations” |
| 34 | 3.2, pp. 79–85 | Projections | $\Pi=\lvert\psi\rangle\langle\psi\rvert$; projective measurement $\sum_a\Pi_a=I$; implementation via an auxiliary system | Generalization of measurement in the standard basis |
| 35 | 3.3, pp. 85–87 | Global phase | $\lvert\phi\rangle=\alpha\lvert\psi\rangle$, $\lvert\alpha\rvert=1$ — the same state; relative phase — a different one | $-\lvert-\rangle$ and $\lvert-\rangle$ are indistinguishable, $\lvert+\rangle$ and $\lvert-\rangle$ are distinguishable |
| 36 | 3.3, pp. 87–89 | No-cloning | Theorem: there is no $U$ with $U(\lvert\psi\rangle\otimes\lvert\phi\rangle)=\lvert\psi\rangle\otimes\lvert\psi\rangle$ for all $\lvert\psi\rangle$ | A one-idea proof: copying is not linear. Three caveats, including a classical analogue |
| 37 | 3.3, pp. 89–92 | Non-orthogonal states | Only orthogonal states can be perfectly distinguished | Proof via a circuit with workspace qubits |
| 38 | 4, pp. 93–95 | Alice, Bob, e-bit | “e-bit” — one pair $\lvert\phi^+\rangle$ as a unit of resource | Comparison with step 21: the usual explanations of entanglement fit two agreeing bits just as well; the difference shows only in use |
| 39 | 4.1, pp. 96–104 | Teleportation | Circuit: CNOT, $H$, two measurements, corrections $X$ and $Z$; walkthrough of the states $\lvert\pi_0\rangle,\lvert\pi_1\rangle,\lvert\pi_2\rangle$ with $\alpha\lvert0\rangle+\beta\lvert1\rangle$ | The problem: transmit a qubit having only ordinary communication. It is first shown that without a pair this is impossible (otherwise cloning) |
| 40 | 4.2, pp. 104–107 | Superdense coding | $(I\otimes Z)\lvert\phi^+\rangle=\lvert\phi^-\rangle$, etc. | The mirror problem: two bits with one qubit. Alice picks one of the Bell states, Bob identifies it |
| 41 | 4.3, pp. 107–111 | CHSH game, classical | Winning rule $a\oplus b=x\wedge y$; limit 3/4 | A referee and two players in separate rooms, like suspects under interrogation |
| 42 | 4.3, pp. 111–118 | Quantum strategy | $\lvert\psi_\theta\rangle=\cos\theta\lvert0\rangle+\sin\theta\lvert1\rangle$; rotations $U_\theta$; angles $0,\pi/4,\pm\pi/8$; result $\cos^2(\pi/8)=\tfrac{2+\sqrt2}{4}\approx0.85$ | The four question cases are worked through one by one |
| 43 | 4.3, pp. 118–122 | Geometry of CHSH | $\Pr(a=b)=\cos^2(\alpha-\beta)$; drawings of two bases in the plane | The only geometric pictures in the unit: in three cases the angle is $\pi/8$, in the fourth $3\pi/8$ |
| 44 | 4.3, p. 123 | Summary | Tsirelson's inequality, Bell tests, the 2022 Nobel Prize | CHSH is an experimentally testable way to see entanglement |

### The “classical first” move in detail

The author does this twice and symmetrically: sections 1.1 and 2.1 are classical, 1.2 and 2.2 are quantum. The classical part takes about 9 pages out of 21 in lesson 1 and 18 out of 38 in lesson 2, that is, almost half.

What exactly carries over from classical to quantum unchanged:

1. A state is a column of numbers, one per classical state (step 4 → step 11).
2. Measurement shows one classical state, not the vector itself, and afterwards the vector is updated (step 5 → step 14).
3. An operation is a matrix that preserves the “validity” of the vector; several operations in a row are a product of matrices (steps 9–10 → step 15).
4. A pair of systems is one system whose states are pairs; independence is the tensor product; partial measurement is factor out and normalize (steps 20–24 → steps 25–30).
5. Dirac notation in full: $\lvert a\rangle$, $\langle a\rvert$, $\lvert b\rangle\langle a\rvert$, $\otimes$ are introduced on probabilities.

What changes is exactly two lines of the definition (step 11): the numbers may be complex, and it is the sum of squared absolute values that equals one, not the sum of the numbers. Another substitution follows from this: stochastic matrices → unitary ones. The author says directly that all the differences grow out of this.

Where the move pays off:

- Measurement stops looking like mysticism: “you looked and the state changed” is true for a coin under your palm too (p. 7).
- Entanglement gets a precise background: two always-agreeing random bits are already “linked” and already cannot be described separately (pp. 30–31, 94–95). So the popular descriptions of entanglement say nothing quantum.
- No-cloning turns out not to be purely quantum: an unknown probabilistic state cannot be duplicated either (pp. 88–89).
- The arguments in CHSH about probabilistic strategies rely on step 9 (a probabilistic operation is a random choice of a deterministic one).

Where the move does not pay off or gets in the way:

- The difference between a coin and a qubit is explained weakly in lesson 1. The author himself raises the question “why not just store probabilities” (p. 18) and answers: the operations are different. The only demonstration is that $H$ distinguishes $\lvert+\rangle$ and $\lvert-\rangle$, plus the square root of NOT. The word “interference” does not appear in Unit I.
- The caveat “the probability vector is knowledge, not a thing” (p. 7) is not repeated or contrasted for the qubit. The reader can easily come away with the conclusion “a qubit is a coin under your palm”, that is, the hidden-value misconception. It is removed only in CHSH, a hundred pages later.
- The entry cost: to reach the first qubit you have to accept columns, matrices, bra, ket and the summation sign on material that is not interesting to the reader in itself.

Assessment for our reader. The apparatus does not fit: a high-school student does not multiply matrices, and for us a state is an arrow on the sphere, not a column. The idea itself fits and is worth taking selectively, in four places:

- chapter 2: the “coin under your palm” experiment as a contrast — first show what is ordinary about measurement, and right away show with an experiment (two $H$ in a row) how a qubit is not a coin;
- chapter 7: CNOT first on ordinary bits with the table “if the first is 1, flip the second”;
- chapter 8: “two coins that always agree” before the Bell pair, with the question “how is this different?”;
- chapter 9: “you can't copy a random number either” next to no-cloning.

A separate “classical information” chapter before the qubit is not worth making.

## Notation ladder

At the start the reader must know: fractions and probabilities, complex numbers and absolute value, columns and matrices, their multiplication, the signs $\in$ and $\sum$. None of this is explained.

1. $\Sigma$, $X$ — p. 4. Explanation: one paragraph.
2. $\Pr(X=0)$ and the probability column — p. 5. Half a page and two conditions as a list.
3. $\lvert a\rangle$ — p. 6. One sentence: a column with a one in position $a$; the name “ket” is promised to be explained later. Right after it — $\tfrac34\lvert0\rangle+\tfrac14\lvert1\rangle$ as a “linear combination”, without explaining the term.
4. $f:\Sigma\to\Sigma$ and $M\lvert a\rangle=\lvert f(a)\rangle$ — p. 8.
5. $\langle a\rvert$, $\lvert b\rangle\langle a\rvert$, $\langle a\vert b\rangle$, $\sum_{a\in\Sigma}$ — pp. 9–10. A page with one numerical example per sign.
6. Complex amplitudes and $\sum\lvert\alpha_k\rvert^2=1$, norm $\lVert v\rVert$ — pp. 12–13. A two-line definition, then a check on three examples. The author does not use the word “amplitude”; he says “entries”.
7. $\lvert+\rangle,\lvert-\rangle,\lvert\psi\rangle$ — p. 14. It is explained that any name can go inside a ket.
8. $\langle\psi\rvert$ with conjugation — pp. 14–15. The reason for conjugation is postponed to lesson 3.
9. $\lvert\langle a\vert\psi\rangle\rvert^2$ — p. 17. The rule in one sentence and three worked examples.
10. $U^\dagger$, $UU^\dagger=I$ — pp. 18–19. A definition with no visual meaning; the meaning is given as “preserves length”.
11. Matrices $X,Y,Z,H,P_\theta,S,T$ — pp. 19–20, all at once, one line per gate. $e^{i\theta}$ is not explained.
12. $\Sigma\times\Gamma$, strings $a_{n-1}\dots a_0$ — pp. 26–27.
13. $\otimes$ for vectors, $\lvert ab\rangle$, the sign-free notation $\lvert\phi\rangle\lvert\psi\rangle$ — pp. 31–33. Three pages, including bilinearity.
14. $\Pr(Y=b\mid X=a)$ — p. 35.
15. $\mapsto$, $\otimes$ for matrices — pp. 38, 41.
16. Subscripts on kets $\lvert0\rangle_X$ — pp. 44, 53.
17. $\lvert\phi^\pm\rangle,\lvert\psi^\pm\rangle$ — p. 47.
18. Circuit symbols: wire, square, dot with $\oplus$, double line, meter — pp. 67–73.
19. General $\langle\psi\vert\phi\rangle$, $\Pi$ — pp. 73–81.
20. $e^{i\theta}$ as a global phase — p. 85.
21. e-bit — p. 95. $\alpha\lvert0\rangle+\beta\lvert1\rangle$ with letters instead of numbers — for the first time only on p. 99, in teleportation.
22. $\lvert\psi_\theta\rangle=\cos\theta\lvert0\rangle+\sin\theta\lvert1\rangle$, $U_\theta$, $R_y$ — pp. 111–113.

Observations. Dirac notation appears before the qubit and before the word “quantum”. The general form $\alpha\lvert0\rangle+\beta\lvert1\rangle$ and the condition $\lvert\alpha\rvert^2+\lvert\beta\rvert^2=1$ in letters come late; instead there is a general definition for any number of states and numerical examples. Complex numbers enter with the very first definition. There is no Bloch sphere in Unit I (it is in lesson 9, out of range). Formula density is high: on average 5–10 displayed formulas per page, more in the CHSH analysis.

## Explanatory moves worth taking

- [[Measurement]] → a coin under your palm: until you look, it is “half and half”; you look, it is a definite side; you look again, the same side (p. 7). It works because it separates what is ordinary about measurement from what is quantum. For chapter 2, but always with the follow-up “and here is how a qubit differs”.
- [[Ket notation]] → the ket is introduced as a label for “it is known for sure that $a$”, on card suits and switch positions (pp. 6, 15–16). It works because the sign is first tied to an understandable thing, not to a formula. For chapter 1: $\lvert0\rangle$ is just the name of a state.
- [[Phase]] and [[H gate]] → a two-step puzzle: $\lvert+\rangle$ and $\lvert-\rangle$ are indistinguishable under measurement (pp. 17–18); then $H$ turns them into $\lvert0\rangle$ and $\lvert1\rangle$, and they are distinguished with certainty (p. 21). It works like a small detective story: first the question “then why the minus sign?”, then the answer by experiment. For chapters 3–4.
- [[Superposition]] → it is said directly that this is a linear combination and nothing more (p. 14). It works as a vaccine against “both 0 and 1 at the same time”. For chapter 1.
- [[Gate matrix]] → the square root of NOT: $HSH$ applied twice gives $X$; an ordinary bit has no such operation (pp. 22–23). A short and surprising fact. For chapter 3 or 4 as a “half a flip” experiment.
- [[Unitarity]] → “matrices that take valid states to valid states”, paired with stochastic ones (p. 19). For us this is the phrase “a gate does not change the length of the arrow”. For chapter 3.
- [[CNOT]] → first on ordinary bits, in words “if the first is 1, flip the second” and with a four-row table (p. 38), then the same gate on qubits. For chapter 7.
- [[Tensor product]] → introduced as “independence”: the probabilities of a pair are products of probabilities (pp. 29–32). It works because multiplying probabilities of independent events is familiar to the reader. For chapter 7, without the $\otimes$ sign or with it in one line.
- [[Entanglement]] → two agreeing coins versus a Bell pair (pp. 28, 46, 94–95). First it is proved that the coins “do not decompose into two separate ones”, then by the same reasoning the Bell pair. Then an honest admission: by these features they are indistinguishable; the difference is in what you can do with the pair. For chapter 8; this is the main move of the unit.
- [[Bell states]] and [[Quantum circuit]] → the first real circuit of the course — $H$, then CNOT — makes a Bell pair from $\lvert00\rangle$ (pp. 67–70). For chapter 8.
- [[No-cloning]] → three caveats after the theorem (pp. 88–89): only perfect copying is forbidden; the known states $\lvert0\rangle$ and $\lvert1\rangle$ are copied by CNOT, but $\lvert+\rangle$ is not copied the same way; an unknown random state cannot be copied either. For chapter 9.
- [[Teleportation]] → order of presentation (pp. 96–101): first the conditions of the problem and why a qubit cannot simply be sent; then the argument “ordinary communication alone is not enough, otherwise Charlie would get a copy”; then the protocol in words in three steps; then the walkthrough; then the cost accounting — the pair is “burned”, Alice has no original left, her measurements say nothing about the state. For chapter 9.
- [[Teleportation]] → removing the “magic” (p. 100): after regrouping it seems that Bob's qubit already depends on $\alpha$ and $\beta$; the author calls this an illusion of notation. For chapter 9, a must.
- [[Superdense coding]] → a one-sentence meaning: Alice chooses which of the four Bell states they share by touching only her qubit; Bob finds out which (p. 106). For chapter 9 as a sidebar mirroring teleportation.
- [[CHSH game]] → a game with a referee instead of an inequality (pp. 107–111): the rules in a four-row table; by exhaustion or a short argument it is shown that you cannot win more than 3 out of 4; randomness does not help, because an average is not greater than the maximum. It works because the reader can try to win themselves. For chapter 8 as an interactive.
- [[CHSH game]] → geometry (pp. 118–122): each player chooses an angle; the probability that the answers agree is $\cos^2$ of the angle difference; in three cases the difference is $\pi/8$, in the fourth $3\pi/8$. This maps directly onto our arrow. For chapter 8.

## Misconceptions and caveats

- Measurement is not a purely quantum oddity: updating the state after a look happens with a coin too (p. 7).
- A probabilistic state is the observer's knowledge, not a property of the coin; different people have different ones (p. 7). The author makes no such caveat for the qubit.
- A qubit is not a new entity: it is a bit that is allowed to be in a quantum state (p. 13).
- Superposition is a synonym for linear combination (p. 14).
- “Since the probabilities are the same, the states are the same” — false: $\lvert+\rangle$ and $\lvert-\rangle$ (pp. 18, 21).
- The opposite mistake: $\lvert-\rangle$ and $-\lvert-\rangle$ are one state; global phase is not observable, relative phase is (pp. 85–87).
- Partial measurement does not allow sending a signal: the probabilities for $X$ do not depend on whether $Y$ was measured (pp. 35, 50).
- Half of an entangled pair has no state vector of its own (pp. 52–53).
- Dirac notation is not always better than a matrix (p. 57).
- Qiskit qubit ordering is the reverse of the usual one and often confuses (p. 68).
- Reordering subscripted kets is a notational trick; it does not make the tensor product commutative (p. 54).
- No-cloning: it does not forbid approximate copies, does not forbid copying known basis states, and is not purely quantum (pp. 88–89).
- Popular descriptions of entanglement (“measure one and the other changes instantly”, “cannot be described separately”, “they remember each other”) are not false, but they are also true for a pair of agreeing random bits (p. 95).
- Teleportation transfers information, not matter (p. 96); it does not create a copy (p. 98); it is not faster than light, because two ordinary bits are needed; it is not an “application” but a means of communication (p. 104).
- The apparent dependence of Bob's qubit on $\alpha,\beta$ before the bits are sent is an illusion of notation (p. 100).
- Superdense coding is less interesting in practice than teleportation, but shows a doubling of capacity (p. 105).
- The CHSH game is not entertainment but an abstraction; originally it is an experiment, not a game (p. 107).

## Problems and exercises

There are no problems for the reader in Unit I: no exercises, no questions at the end of lessons. Occasionally there is “check the remaining cases the same way”. Below are examples worked by the author that are easy to turn into problems.

1. The four functions of one bit: write them all out, name the constant and the “balanced” ones (p. 8). Later these same four functions serve as strategies in CHSH and will be useful for Deutsch.
2. A coin under your palm: what is the state before the look, after the look, after a second look; what does a person who did not look consider it to be (p. 7).
3. Check that a given set of numbers is a valid qubit state, and find the probabilities of the outcomes (pp. 13–14, 18).
4. Measure $\lvert+\rangle$ and $\lvert-\rangle$ directly, then after $H$; explain the difference (pp. 17, 21).
5. Find an operation that gives NOT when applied twice (pp. 22–23).
6. Prove that “two always-agreeing bits” cannot be described as two independent bits (pp. 30–31); repeat for the Bell pair (p. 46).
7. One qubit out of two is measured: find the probabilities and the state of the second by factoring out the measured qubit (pp. 51–52); the same for GHZ and W — compare what remains (pp. 55–56).
8. Run the circuit $H$ + CNOT on all four inputs and get the four Bell states (pp. 69–70).
9. Try to copy $\lvert0\rangle$, $\lvert1\rangle$ and $\lvert+\rangle$ with a CNOT gate and see what comes out (p. 88).
10. CHSH: go through the deterministic strategies and make sure the best one wins 3 times out of 4 (p. 110); then for the angles $0,\pi/4,\pm\pi/8$ compute $\cos^2$ of the difference in each of the four cases (pp. 118–122).

## Language and tone

A lecturer's tone: even, friendly, first person plural (“we'll begin”, “let us suppose”). Almost no humor; rare dry remarks — a quantum fan switch is “possible in principle”, the phrase “Director's Cut” in the preface. Sentences are medium to long, with caveats set off by dashes. Each section opens with a “what is coming and why” paragraph and often closes with a “what this means” paragraph.

Terms are introduced in italics at their first use, with one definition, without etymology (the exception is bra and ket). The definitions are precise and final from the first time: the author does not give a simplified version to refine later, but states the limits right away (“we'll return to this in lesson 9”).

The order is almost always the same: definition → numerical example → general case → remark. There is no experiment before the formula. There are few pictures: circuits and, at the very end, bases in the plane for CHSH. There is no transition “from picture to formula” in our sense anywhere except CHSH, and there it is reversed: first four pages of calculation, then a picture that explains everything.

Characteristic phrasings:

- "a qubit is really just a bit" (1.2, p. 13);
- "Simply put, Dirac notation is not always the best choice." (2.2, p. 57);
- "Scalars float freely through tensor products" (4.1, p. 100);
- "not everyone who wants to learn this stuff can be here" (preface).

What to adopt: honest caveats right after a strong claim; the habit of posing a naive question on the reader's behalf and answering it (“why not just write down probabilities?”, “can't we do without an entangled pair?”); the cost accounting at the end of a protocol; calmly removing the mysticism; defining entanglement through what it does.

What not to adopt: starting with definitions and matrices; the general case “for any $\Sigma$” before the particular one; complex numbers from the first page; reference lists of gates without motivation; four pages of repetitive calculation in CHSH before the picture; examples for the sake of generality (five card systems, a 6×6 matrix).

## What the source lacks or does weakly

- No physics: no photons, no spin, no polarization, not a single experiment. The qubit is never shown as a thing.
- No Bloch sphere and no single-qubit geometry at all in Unit I; gates are not treated as rotations. Rotations appear only in CHSH, in the real plane.
- No word “interference” and no experiment with two $H$ in a row as a separate story (there is only the line $H\lvert+\rangle=\lvert0\rangle$).
- No Elitzur–Vaidman bomb, interferometer, or double slit.
- No “why a quantum computer” chapter: the motivation is packed into the preface and one sentence saying that the advantages come from changing the type of vector.
- No exercises.
- How a qubit differs from a coin under your palm is explained weakly until lesson 4.
- Complex numbers, $e^{i\theta}$, conjugation, matrix multiplication and basis are not explained.
- There is a typo in the description of the CHSH strategy: the pair of qubits is called $(X,Y)$ instead of $(A,B)$ (p. 114).
- Hardware, noise and algorithms are outside the range of this note.

## What to take into our chapters

| Our chapter | What we take | Place in the source |
| --- | --- | --- |
| 0 Why a quantum computer | Almost nothing. One idea: the whole difference is a different rule for the numbers of a state | 1.2, p. 12 |
| 1 Bit and qubit | A qubit is a bit allowed quantum states; $\lvert0\rangle$ as a label “definitely zero”; superposition is a weighted sum, not “both at once”; examples of systems with several states | 1.1, pp. 4–6; 1.2, pp. 13–14 |
| 2 Measurement | A coin under your palm as a contrast; the Born rule on three numerical examples; repeated measurement gives the same | 1.1, p. 7; 1.2, pp. 17–18 |
| 3 Gates are rotations | $X$ as NOT, $Z$ as a sign change on $\lvert1\rangle$; four equalities for $H$; a gate preserves length; the square root of NOT as an experiment | 1.2, pp. 19–23 |
| 4 Phase | The puzzle of $\lvert+\rangle$ versus $\lvert-\rangle$ and its solution via $H$; global versus relative phase on the pair $\lvert-\rangle$ and $-\lvert-\rangle$ | 1.2, pp. 17–18, 21; 3.3, pp. 85–87 |
| 5 Amplitude clocks | Only the trick of computing “by linearity”: substitute what the gate does to $\lvert0\rangle$ and $\lvert1\rangle$, and add | 1.2, pp. 21–22 |
| 6 Elitzur–Vaidman bomb | Nothing; it is not in the source | — |
| 7 Two qubits (CNOT) | A pair as one system with four states; CNOT first on ordinary bits; independence = multiplication; measuring one of two by factoring out; circuit symbols | 2.1, pp. 26–38; 2.2, pp. 49–52; 3.1, pp. 67–72 |
| 8 Entanglement (Bell) | Two agreeing coins versus a Bell pair; the circuit $H$ + CNOT; entanglement as a resource (e-bit); the CHSH game: rules, limit 3/4, angles, 85%, drawing of two bases; the 2022 Nobel Prize | 2.1, pp. 28–31; 2.2, pp. 46–47; 3.1, pp. 69–70; 4, pp. 94–95; 4.3, pp. 107–123 |
| 9 Teleportation and no-cloning | No-cloning with three caveats and CNOT-copying of basis states; order of presentation of teleportation; the Charlie argument; cost accounting; removing the “magic”; superdense coding as a sidebar | 3.3, pp. 87–89; 4.1, pp. 96–104; 4.2, pp. 104–107 |
| 10 Deutsch–Jozsa | Groundwork: the four functions of one bit, constant and balanced | 1.1, p. 8 |
| 11–12 Grover, Shor | From this range only the mention of the 4×4 QFT matrix | 1.2, p. 23 |
| 13–15 | Nothing from this range | — |
