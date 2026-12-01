---
tags: [source]
author: Thomas G. Wong
title: Introduction to Classical and Quantum Computing (2022), chapters 1–4 (up to section 4.6.3)
access: free PDF from the author, thomaswong.net; reviewed lines 1–8900 of the text export (pp. 1–186 of the book)
---
# Wong — one qubit

This reviews the first half of the book: the preface, the table of contents, chapter 1 (classical computing), chapter 2 (one qubit), chapter 3 (linear algebra for one qubit), and chapter 4 up to the middle of section 4.6.3 (multiple qubits, gates, no-cloning, the adder, universal sets). The second half (error correction, programming, protocols, algorithms) is reviewed in a separate note.

Page numbers are taken from the running headers in the text. Sections 1.2.3–1.4 (gates as electrical circuits, adders and Verilog, Boolean algebra) were read selectively, by headings and first paragraphs; everything else was read in full, except the middle of 4.5 (the quantum adder), which was skimmed through the text without the circuits.

## In brief

A textbook for high-school seniors and first-year undergraduates who are considering quantum computing as a profession. The only math required up front is trigonometry; the author introduces complex numbers, vectors, and matrices himself, as they are needed (preface, p. v). This is not a popular overview: the reader is taught to calculate by hand and then check themselves in the Quirk simulator.

For us the source is valuable for three things. First, the order: the Bloch sphere appears before the formulas and carries the whole one-qubit chapter, while matrices are postponed by an entire chapter. Second, every gate is first defined by its action on $|0\rangle$ and $|1\rangle$ and by a rotation of the sphere, and only then by a matrix. Third, a board game in which six points of the sphere and gate cards work as an “experiment before the formula.”

The weak spot for us: the explanation goes through calculation, not through experiment. There are no physical experiments, and interference is not named even once in the reviewed part.

## Order of exposition

| # | Section, p. | Topic | What is introduced for the first time | What motivates it |
| --- | --- | --- | --- | --- |
| 1 | Preface, p. v | Who the book is for | — | Promise: only trigonometry is needed, the rest will be explained |
| 2 | Ch. 1, introduction, pp. 1–2 | Why classical before quantum | Table of “classical — quantum” pairs: bit — qubit, logic gates — unitary gates, {NAND} — {H, T, CNOT}, Boolean algebra — linear algebra, repetition code — Shor code, P — BQP | Topics of chapter 1 were chosen by whether they have a quantum counterpart |
| 3 | 1.1.1–1.1.3, pp. 2–5 | Coins, dice, encoding | $n$ coins give $2^n$ states | The seven colors of the rainbow are encoded by three coins or two dice; conclusion: a two-state system carries the smallest unit of information |
| 4 | 1.1.4–1.1.6, pp. 5–10 | Physical bits, binary notation, ASCII | 0 and 1 as common names for any two states | A coin, a switch, pits on a DVD (an atomic force microscope image), 0 V and 5 V |
| 5 | 1.2.1–1.2.2, pp. 11–15 | One- and two-bit gates | Truth table; NOT, AND, OR, XOR ($\oplus$ as addition mod 2), NAND, NOR | Enumeration: there are only four one-bit gates and sixteen two-bit gates |
| 6 | 1.2.3–1.2.5, pp. 15–26 | Gates as circuits, composite circuits, universal sets | {NOT, AND, OR}, {NAND}, {NOR} | A battery, two switches, and a light bulb; then relays, vacuum tubes, transistors |
| 7 | 1.3–1.4, pp. 27–44 | Adder, Verilog, Boolean algebra | Half adder, full adder, ripple-carry adder; $5n-3$ gates | The first real computation assembled from gates |
| 8 | 1.5, pp. 44–52 | Reversible gates | Reversibility: the input can be recovered from the output. The Toffoli gate $(A, B, C) \to (A, B, AB \oplus C)$. General trick: add an extra input and XOR the result into it | NOT is reversible, AND is not: information is lost |
| 9 | 1.6, pp. 52–58 | Errors and their correction | Repetition code, parity as a sign of an error, threshold $p < 1/2$ for three bits | Cosmic rays flip bits (an exercise based on the Veritasium video about the election in Belgium) |
| 10 | 1.7–1.8, pp. 58–71 | Complexity, Turing machine, Church–Turing thesis | $O(n)$, classes P, NP, PSPACE, BQP | What is expected of a quantum computer: factoring, Google's 2019 random circuits, boson sampling; caveat that these are not proofs |
| 11 | 2.1, pp. 73–75 | The game Qubit Touchdown | Six positions on the field: 0, 1, +, −, i, −i; cards X, Y, Z, H, S, I, $\sqrt{X}$, “measurement” | Remove the fear of the “quantum”: first the rules of the game, then the reveal that all of them come from quantum computing |
| 12 | 2.2.1, pp. 74–76 | Zero or one | $\lvert 0\rangle$, $\lvert 1\rangle$; the Bloch sphere with poles at $(0,0,1)$ and $(0,0,-1)$ | A qubit resembles a bit: it also has two values. The ket is introduced in one sentence with a promise that the notation will be useful later |
| 13 | 2.2.2, pp. 76–79 | Superposition | $\frac{1}{\sqrt2}(\lvert0\rangle+\lvert1\rangle)$ as a point on the equator; then with a minus sign, with a factor $i$, with $-i$; names $\lvert+\rangle$, $\lvert-\rangle$, $\lvert i\rangle$, $\lvert -i\rangle$ (formula 2.1); the term “relative phase”; examples off the equator | “Equal parts zero and one” means “midway between the poles.” The six points of the sphere coincide with the six positions of the game. Boxed summary: a qubit is any point on the sphere |
| 14 | 2.2.3, pp. 80–83 | Review of complex numbers | $z = x + iy = re^{i\theta}$, Euler's formula, the conjugate $z^*$, modulus, $\lvert z\rvert^2 = z^* z$ | The imaginary unit was just needed for a point on the $y$ axis |
| 15 | 2.3.1, pp. 83–85 | Measurement in the Z basis | The word “amplitude”; probability equals the squared modulus of the amplitude; collapse | First the answer is read off the sphere (on the equator means 1/2 and 1/2; closer to the south means one is more likely), then it is calculated. Repeated measurement gives the same answer. In the game: a 0/1 die roll |
| 16 | 2.3.2, pp. 85–86 | Normalization | Total probability equals 1; constant $A$ | Example $A(\sqrt2\lvert0\rangle + i\lvert1\rangle)$ |
| 17 | 2.3.3, pp. 86–90 | Measurement in other bases | A basis as a pair of opposite points on the sphere; Z, X, Y bases; rewriting a state in terms of $\lvert+\rangle$, $\lvert-\rangle$ by substitution | The sphere has no preferred poles. The same state $\frac{\sqrt3}{2}\lvert0\rangle+\frac12\lvert1\rangle$ is measured in four bases, each time first an estimate from the picture, then the calculation |
| 18 | 2.3.4, p. 90 | Successive measurements | — | Alternating Z and X: 50/50 each time |
| 19 | 2.4.1, pp. 91–92 | Global and relative phase | A global factor $e^{i\theta}$ does not change probabilities in any basis | Calculation on the same state in Z and X. Counterexample: $\lvert+\rangle$ and $\lvert i\rangle$ are indistinguishable in Z but distinguishable in X |
| 20 | 2.4.2, pp. 92–94 | Spherical coordinates | General form $\lvert\psi\rangle=\alpha\lvert0\rangle+\beta\lvert1\rangle$, $\lvert\alpha\rvert^2+\lvert\beta\rvert^2=1$; parametrization $\cos\frac\theta2\lvert0\rangle+e^{i\varphi}\sin\frac\theta2\lvert1\rangle$ (2.8); the sign $\equiv$ “equal up to a global phase” | Since the global phase does not matter, $\alpha$ can be made real. A worked example of bringing a state to the form (2.8) |
| 21 | 2.4.3, pp. 95–96 | Cartesian coordinates | $x=\sin\theta\cos\varphi$, $y=\sin\theta\sin\varphi$, $z=\cos\theta$ | Two right triangles on the picture of the sphere |
| 22 | 2.5, pp. 97–98 | Physical qubits | — | A list of seven platforms, one paragraph each: photons, ions, cold atoms, NMR, quantum dots, defects in diamond, superconductors |
| 23 | 2.6.1, pp. 98–99 | A gate as a linear map | $U$; linearity $U(\alpha\lvert0\rangle+\beta\lvert1\rangle)=\alpha U\lvert0\rangle+\beta U\lvert1\rangle$; the requirement to preserve total probability | An arbitrary gate is defined by its action on $\lvert0\rangle$ and $\lvert1\rangle$; preservation of probability is checked by directly expanding the brackets. The word “unitary” is named, the explanation is postponed |
| 24 | 2.6.2, pp. 100–101 | Classical reversible gates work as quantum ones | — | NOT swaps the amplitudes, the sum of squares does not change. An irreversible gate adds amplitudes, and the total probability stops being 1 |
| 25 | 2.6.3, pp. 102–108 | Basic one-qubit gates | In order: I, X, Y, Z, S, T, H. Each one: action on $\lvert0\rangle$, $\lvert1\rangle$, the axis and angle of the sphere rotation, the card in the game. Identities $X^2=I$, $S^2=Z$, $T^2=S$, $H^2=I$. The chain $HSTH\lvert0\rangle$ | From familiar to new: “do nothing,” the classical NOT, then gates with no classical counterpart. More in the section on moves below |
| 26 | 2.6.4, pp. 108–110 | General one-qubit gate | Any gate is a rotation of the sphere; formula (2.10): $U=e^{i\gamma}\left[\cos\frac\theta2 I - i\sin\frac\theta2(n_xX+n_yY+n_zZ)\right]$, given without derivation | Observation: all gates in the list turned out to be rotations. Check on H |
| 27 | 2.7, pp. 111–112 | Circuits and Quirk | A circuit is read left to right; the measurement symbol | The same $HSTH\lvert0\rangle$ drawn as a circuit and run in Quirk: 85.4% matched the hand calculation |
| 28 | Ch. 3, introduction, p. 115 | Why linear algebra | — | Expanding brackets is tedious. Parallel: linear algebra is to quantum computing what Boolean algebra is to classical |
| 29 | 3.1, pp. 115–117 | States as columns and rows | $\lvert0\rangle=\binom10$, $\lvert1\rangle=\binom01$, $\lvert\psi\rangle=\binom\alpha\beta$; transpose, $\dagger$; the bra $\langle\psi\rvert$ | A superposition is convenient to write as a column |
| 30 | 3.2, pp. 118–124 | Inner product | $\langle\psi\vert\varphi\rangle=\alpha^*\gamma+\beta^*\delta$; the origin of the words “bra” and “ket”; normalization $\langle\psi\vert\psi\rangle=1$; orthogonality; $\alpha=\langle a\vert\psi\rangle$ | The same four measurements from 2.3.3 recalculated more briefly |
| 31 | 3.3.1–3.3.2, pp. 124–128 | Gates as matrices | The matrix $U$: columns are the images of $\lvert0\rangle$ and $\lvert1\rangle$; the rule for multiplying a matrix by a column; table of matrices I, X, Y, Z, S, T, H | The matrix comes from placing two already known columns side by side. A custom gate is entered as a matrix in Quirk |
| 32 | 3.3.3–3.3.4, pp. 128–131 | Gate sequences, circuit identities | Matrix multiplication; $HXH=Z$ | Repeat of $HSTH\lvert0\rangle$ with matrices; the same in Mathematica and SageMath |
| 33 | 3.3.5–3.3.6, pp. 131–133 | Unitarity and reversibility | $U^\dagger U=I$; $U^{-1}=U^\dagger$ | Derived from preservation of the norm: $\langle U\psi\vert U\psi\rangle=\langle\psi\rvert U^\dagger U\lvert\psi\rangle$ |
| 34 | 3.4, pp. 133–136 | Outer product, completeness | $\lvert\psi\rangle\langle\varphi\rvert$ is a matrix; $X=\lvert1\rangle\langle0\rvert+\lvert0\rangle\langle1\rvert$; $\lvert a\rangle\langle a\rvert+\lvert b\rangle\langle b\rvert=I$ | A second way to multiply a bra and a ket |
| 35 | 4.1, pp. 137–140 | The game Entanglion | Planets Zero, One, Plus, Minus and eight “entangled” planets; cards H, X, CNOT, SWAP | Ships are qubits, planets are states; in the entangled galaxy the ships move only together; detection by the defense is measurement |
| 36 | 4.2.1–4.2.2, pp. 140–144 | Multi-qubit states | $\lvert0\rangle\otimes\lvert0\rangle=\lvert0\rangle\lvert0\rangle=\lvert00\rangle$; $c_0\lvert00\rangle+c_1\lvert01\rangle+c_2\lvert10\rangle+c_3\lvert11\rangle$; qubits numbered right to left; $N=2^n$ amplitudes; the Kronecker product | 300 qubits require more amplitudes than there are atoms in the observable universe; caveat that this is an argument, not a proof. There is no Bloch sphere for two qubits |
| 37 | 4.2.3–4.2.4, pp. 144–147 | Measuring some of the qubits | Probability is the sum of squares of the matching amplitudes; the remainder is renormalized | One numerical example; a check that measuring one at a time gives the same as measuring all at once |
| 38 | 4.3, pp. 147–150 | Product and entangled states | $\lvert+\rangle\lvert-\rangle$; $\lvert\Phi^+\rangle=\frac{1}{\sqrt2}(\lvert00\rangle+\lvert11\rangle)$ | Definition via factorability: a system of four equations either has a solution or not |
| 39 | 4.4.1, pp. 150–153 | A one-qubit gate in a multi-qubit system | $H\otimes I$ as a $4\times4$ matrix; $H^{\otimes n}$ | One-qubit gates do not create entanglement |
| 40 | 4.4.2, pp. 153–163 | Two-qubit gates | CNOT: $\lvert a\rangle\lvert b\rangle\to\lvert a\rangle\lvert a\oplus b\rangle$, matrix, symbol; the four Bell states from CNOT; controlled $U$; SWAP from three CNOTs | CNOT is called the quantum XOR. CNOT swaps two amplitudes. The identity with four H's is proved twice: at length by expanding brackets and briefly with matrices |
| 41 | 4.4.3, pp. 163–164 | Toffoli | $8\times8$ matrix | Back to 1.5.3: since Toffoli is universal for classical computing and reversible, a quantum computer can do everything a classical one can (P is contained in BQP) |
| 42 | 4.4.4, pp. 165–166 | No-cloning | $U\lvert\psi\rangle\lvert0\rangle=\lvert\psi\rangle\lvert\psi\rangle$ is impossible for an unknown $\lvert\psi\rangle$ | A known state is easy to copy. Two arguments: a matrix one and a short one, “copying is quadratic, while gates are linear” |
| 43 | 4.5, pp. 166–184 | Quantum adder | Ancilla qubits, uncomputation; $4n-2$ Toffolis and $4n$ CNOTs | The same task as in 1.3. At the end, addition in superposition and a warning about “parallelism” |
| 44 | 4.6.1–4.6.3, pp. 185–186 | Universal sets | Needed: superposition, entanglement, complex amplitudes, and going beyond the Clifford group; {CNOT, H, T} | Echoes 1.2.5. No proofs, a reference to Nielsen and Chuang |

## Notation ladder

1. **Truth table, $\oplus$, $AB$, $A+B$** (ch. 1, pp. 11–14). The reader knows only coins and binary numbers. The sign $\oplus$ is explained in a separate paragraph via remainders and degrees on a circle. Later it carries over unchanged into CNOT.
2. **$|0\rangle$, $|1\rangle$** (2.2.1, p. 74). The explanation is three sentences: this is notation from quantum physics, it is called a “ket,” it looks strange, it will be useful later. The meaning of the bracket is not revealed until chapter 3.
3. **The Bloch sphere, axes $x$, $y$, $z$, points $(0,0,\pm1)$** — in the same section, right after the ket. All that is required of the reader is three-dimensional coordinates.
4. **$\frac{1}{\sqrt2}(|0\rangle+|1\rangle)$** (2.2.2, p. 76). The first expression with a number in front of a ket. The word “coefficient” is used; the word “amplitude” is not there yet. Where $\sqrt2$ comes from is not said until the section on measurement.
5. **A minus sign, $i$, $-i$, $e^{i\pi/6}$ in front of $|1\rangle$; the term “relative phase”** (pp. 77–79). Four pictures of the sphere in a row, one per state. This takes about three pages, most of them pictures.
6. **$|+\rangle$, $|-\rangle$, $|i\rangle$, $|-i\rangle$** (formula 2.1, p. 78). Introduced as names for frequently occurring points.
7. **$z=x+iy=re^{i\theta}$, $z^*$, $|z|$, $|z|^2=z^*z$** (2.2.3, pp. 80–83). Three pages, with proofs both geometric and via Euler's formula. Euler's formula itself the reader is asked to memorize.
8. **Amplitude and the rule “probability equals $|\text{amplitude}|^2$”** (2.3.1, p. 84). By this point the reader can compute $|z|^2$. The rule is given as a fact, in a box, with two numerical examples.
9. **The normalization constant $A$** (2.3.2, pp. 85–86). Half a page.
10. **Curly braces for a basis $\{|0\rangle,|1\rangle\}$, the names Z, X, Y basis** (2.3.3, p. 86). One definition: a basis is a set of distinguishable measurement outcomes.
11. **$|\psi\rangle=\alpha|0\rangle+\beta|1\rangle$ and $|\alpha|^2+|\beta|^2=1$** (2.4.2, p. 92). The general form appears late: 18 pages after the first ket, when the reader has already worked through a dozen specific states. The letter $\psi$ is explained: it is Greek, pronounced “psi,” and it is customary to name an arbitrary state this way.
12. **$\theta$, $\varphi$, the half angle $\theta/2$, the sign $\equiv$** (2.4.2, pp. 92–94). Why the formula has $\theta/2$ rather than $\theta$ is not explained: it is only said that this notation gives the needed properties.
13. **$U$, the notation $U|0\rangle=\dots$, linearity** (2.6.1, pp. 98–99). At first a gate exists only as a pair of lines: “what happened to $|0\rangle$, what happened to $|1\rangle$.”
14. **$X$, $Y$, $Z$, $S$, $T$, $H$, $I$, powers of gates $X^2$, $X^{1001}$** (2.6.3). That a product of gates is written right to left is not specifically pointed out; the left-to-right reading order of a circuit is pointed out in 2.7.1.
15. **$\hat n=(n_x,n_y,n_z)$, the rotation formula (2.10)** (2.6.4, p. 109). Given without derivation.
16. **Circuit: wire, gate box, measurement symbol** (2.7.1, p. 111).
17. **Column $\binom\alpha\beta$, transpose, $\dagger$, the bra $\langle\psi|$** (3.1, pp. 115–117). By this point the reader fully masters one qubit without vectors.
18. **$\langle\psi|\varphi\rangle$** (3.2.1, p. 118). Here it is finally explained where the words “bra” and “ket” come from.
19. **A $2\times2$ matrix, multiplication by a column, matrix multiplication** (3.3.1–3.3.4). The multiplication rule is not postulated but “guessed” from the requirement that the matrix must give the already known $U|0\rangle$ and $U|1\rangle$.
20. **$U^\dagger U=I$, $U^{-1}=U^\dagger$** (3.3.5–3.3.6, pp. 131–133).
21. **$|\psi\rangle\langle\varphi|$, the completeness relation** (3.4, pp. 133–136).
22. **$\otimes$, $|0\rangle|0\rangle$, $|00\rangle$, $c_j$, $|j\rangle$ with a decimal index, $\sum$, $|0\rangle^{\otimes n}$** (4.2.1, pp. 140–141). Three notational shorthands are introduced in a row within half a page. The meaning of $\otimes$ as an operation on columns is given in the next section (the Kronecker product).
23. **$|\Phi^\pm\rangle$, $|\Psi^\pm\rangle$** (4.3.2 and ex. 4.13, pp. 149–153; called Bell states on p. 158).
24. **CNOT: dot and $\oplus$ in a circuit, indices $\text{CNOT}_{ij}$, a $4\times4$ matrix** (4.4.2, pp. 153–155).

Matrices of six gates:

$$
X=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad
Y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad
Z=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\quad
S=\begin{pmatrix}1&0\\0&i\end{pmatrix},\quad
T=\begin{pmatrix}1&0\\0&e^{i\pi/4}\end{pmatrix},\quad
H=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}
$$

(table in 3.3.2, p. 127; next to it is a column “action on the basis”).

## Explanatory moves worth taking

**[[Ket notation]]** → The ket is introduced as a label, not as a vector: “zero in a bracket,” without a single word about columns until chapter 3 (2.2.1, p. 74; 3.1.1, p. 115). → The reader gets used to the sign in pictures and calculations before learning its formal meaning; when columns appear, they break nothing. → Chapter 1.

**[[Bloch sphere]]** → The sphere appears in the same paragraph as $|0\rangle$, $|1\rangle$: first only the poles, then the equator, then four named points on the axes, then an arbitrary point. Coordinates are promised “later” and arrive 16 pages on (2.2.1–2.2.2, pp. 74–79; 2.4, pp. 90–96). → The picture grows one point at a time, and each new notation is immediately tied to a place on the sphere. → Chapters 1 and 3; we already have a qubit scene with the sphere, so the order “poles — equator — six points — everything else” can be taken directly.

**[[Superposition]]** → There are no words like “both zero and one at once.” Superposition is a “combination” of $|0\rangle$ and $|1\rangle$, and the “equal parts” state lies midway between the poles (2.2.2, p. 76). → The geometric “midway” does not invite mysticism. → Chapter 1.

**[[Phase]]** → Relative phase is introduced as a way to reach other points on the equator: plus is the $x$ axis, minus is the $-x$ axis, $i$ is the $y$ axis, $-i$ is the $-y$ axis (pp. 77–78). → Phase gets the visual meaning of “longitude on the sphere” before the words “complex number” have a chance to scare anyone. → Chapter 4.

**[[Phase]] (global and relative)** → Global phase is dismissed by calculation: the same state with a factor $e^{i\theta}$ is measured in Z and X, and the probabilities do not change. Immediately after comes a counterexample with relative phase: $|+\rangle$ and $|i\rangle$ are indistinguishable in the Z basis and distinguishable in the X basis (2.4.1, pp. 91–92). → The pair “changes nothing” and “changes something, but it shows only in another basis” sit side by side, and the difference sticks. → Chapter 4.

**[[Measurement]] and [[Born rule]]** → Every probability calculation begins with an estimate from the picture: a point on the equator means half and half; a point closer to the south means one is more likely. Then the calculation, then a comparison with the estimate (2.3.1, pp. 83–84; 2.3.3, pp. 86–89). → The formula confirms what the reader already sees, rather than falling from the sky. → Chapter 2.

**[[Measurement]] (other bases)** → The motivation in one sentence: the sphere has no preferred “up,” so any two opposite points can be designated as poles (2.3.3, p. 86). Then one state is measured in four bases in a row. → The basis stops being an abstraction: it is the choice of the axis along which we ask. → Chapter 2, possibly a separate spread “let's rotate the instrument.”

**[[Amplitude]]** → The word appears only when the coefficient has found a job — probability is obtained from it (p. 84). Before that it is a “coefficient.” → The term is introduced at the moment it is needed. → Chapters 2 and 5.

**[[Gate matrix]]** → A gate is described three times by different means, from simple to complex: the rule “where $|0\rangle$ and $|1\rangle$ go” and a rotation of the sphere (2.6.3), then the general law “every gate is a rotation” (2.6.4), and only a chapter later the matrix, assembled from two already known columns (3.3.1, p. 124). → By the time the matrix appears, the reader knows everything about the gate, and the matrix turns out to be just a compact notation. → Chapter 3; confirms our title “Gates are rotations.”

**[[X gate]]** → A bridge from the classical: a reversible classical gate swaps amplitudes, so the sum of squares is preserved; an irreversible one adds them, and the total probability stops being one (2.6.2, pp. 100–101). X is NOT, a 180° rotation about the $x$ axis; $|+\rangle$ and $|-\rangle$ stay in place; $X^2=I$ because two half-turns make a full turn (p. 102). → The familiar NOT becomes the first quantum gate, and geometry explains the algebra. → Chapter 3.

**[[Z gate]] and [[Y, S, T gates]]** → A family of rotations about the $z$ axis: Z by 180°, S by 90°, T by 45°. Hence the “obvious” identities $S^2=Z$, $T^2=S$, $T^4=Z$, $S^4=I$ (pp. 103–105). In exercise 2.28 all three are combined into $R_z(\theta)$. → Three gates are remembered as one with different angles. → Chapters 3 and 4.

**[[H gate]]** → H is defined as $|0\rangle\to|+\rangle$, $|1\rangle\to|-\rangle$, then shown as a half-turn about an axis lying midway between $x$ and $z$, and this is checked algebraically for all six points, including $H|+\rangle=|0\rangle$ (pp. 105–107). → It is clear that H is a rotation just like the others, not a special “superposition gate.” → Chapter 3. For chapter 5: in the calculation $H|+\rangle=|0\rangle$ the amplitudes of $|1\rangle$ cancel each other, but the author does not comment on it — this is where we can put the word “interference.”

**[[Quantum circuit]]** → The same chain $HSTH|0\rangle$ runs through the book four times: calculation by expanding brackets (p. 107), a circuit (p. 111), the Quirk simulator (p. 112), calculation with matrices (p. 128). → A running example shows that each new tool gives the same answer faster. → Chapter 3 and the problem tails.

**[[Unitarity]]** → First the requirement in words: a gate is linear and preserves total probability (p. 99). The word “unitary” is named but postponed. The formula $U^\dagger U=I$ is derived from this requirement a chapter later (pp. 131–132), reversibility is a consequence (p. 133). → The property is first understood by its meaning, then gets a name and a formula. → Chapter 3 (in words), chapter 15 or an appendix (the formula).

**[[Tensor product]]** → The notation is compressed in three steps before the reader's eyes: $|0\rangle\otimes|0\rangle$, then $|0\rangle|0\rangle$, then $|00\rangle$ (p. 140). → The sign $\otimes$ can be shown once and then hardly written again. → Chapter 7.

**[[Two qubits]]** → Measuring one qubit of two: the probability is the sum of squares of the amplitudes of the matching terms, the remaining terms are renormalized. The template “outcome — probability — what it collapsed into” is first written out with blanks, then filled in (4.2.3, pp. 144–145). → A table with blanks makes the reader ask themselves what goes there. → Chapters 7 and 8.

**[[Entanglement]]** → A definition by contradiction and without metaphors: a state is entangled if it cannot be factored into a product of two one-qubit states. An attempt to factor $|\Phi^+\rangle$ leads to a contradiction in a system of four equations (4.3, pp. 147–149). In the game — ships that move only as a pair. → A precise definition without “spooky action at a distance.” → Chapter 8.

**[[CNOT]]** → Three descriptions in a row: a table on the four basis states, the formula $|a\rangle|b\rangle\to|a\rangle|a\oplus b\rangle$ (“quantum XOR”), the action on a superposition — a swap of two amplitudes. Right after that: CNOT makes $|\Phi^+\rangle$ from $|+\rangle|0\rangle$ (pp. 153–158). → From classical behavior to something that has no classical counterpart in one step. → Chapters 7 and 8.

**[[Bell states]]** → All four are obtained by one CNOT operation from the four products $|\pm\rangle|0\rangle$, $|\pm\rangle|1\rangle$ (p. 158). → A 2×2 table “what went in — what came out.” → Chapter 8.

**[[No-cloning]]** → First it is shown that a known state is easy to copy. The difficulty is only with an unknown one. The short argument: copying turns $\psi$ into $\psi^2$, while gates are linear (4.4.4, pp. 165–166). → The caveat “a known one can be copied” defuses a typical objection in advance. → Chapter 9.

**[[Universal gate set]]** → A list of what a set must be able to do: create superposition, entanglement, complex amplitudes, and go beyond the Clifford group; for each item it is said which gate provides it and which does not (4.6.2, pp. 185–186). → The reader sees why each gate of the set is needed. → Chapter 15 or a sidebar in chapter 7.

**[[Hardware]]** → Seven platforms, one paragraph each, and a conclusion: from the information point of view they are all the same, two distinguishable states (2.5, p. 97). → Separates the carrier from the information in the same way chapter 1 separated the bit from the coin and the switch. → Chapter 13, one sentence in chapter 1.

**[[Error correction]]** → The classical chapter stresses in advance: a parity check finds a flipped bit without revealing the codeword itself (1.6.3, p. 55). The author says directly that this will be needed in the quantum case. → The quantum idea is prepared on a classical example. → Chapter 14.

**The game as experiment before the formula** ([[Qubit]], [[Measurement]]) → Qubit Touchdown is described before the first ket: six positions, cards move the ball along arrows, the measurement card rolls a 0/1 die if the ball is not at 0 or 1 (2.1, pp. 73–74). Later each rule of the game is closed off with a reference: “in the game this is such-and-such card.” → The reader first acts by the rules, then learns that those were gates. Matches our principle “experiment first, notation after.” → Chapters 1–3: our scene with the arrow can play the role of the field.

## Misconceptions and caveats

- **The Bloch sphere is not a globe.** It has no preferred poles and does not rotate, so one can measure along any axis: “the Bloch sphere is not a planet, and it is not spinning” (2.3.3, p. 86).
- **A qubit is not “0 and 1 at once.”** The author does not refute this phrase directly; he simply does not use it. The summary box: “A qubit can be any point on the Bloch sphere.” (2.2.2, p. 79).
- **Measurement is not peeking.** It changes the state: “Measurement collapses the qubit.” (2.3.1, p. 85). The argument: repeated measurement gives the same outcome with probability 1.
- **Global phase is not a property of the state.** “Global phases are physically irrelevant.” (2.4.1, p. 91). Mathematically $X|-\rangle=-|-\rangle$, but on the sphere it is the same point (p. 102). Relative phase, however, matters.
- **Identical statistics in one basis do not mean identical states** ($|+\rangle$ and $|i\rangle$, p. 92).
- **Gates are not arbitrary operations.** “One-qubit quantum gates are rotations on the Bloch sphere.” (2.6.4, p. 108). Irreversible classical gates are not quantum gates (p. 101).
- **A quantum computer is not a massively parallel classical one.** An adder on a superposition of two addends gives a superposition of two sums, but measurement returns only one. The author advises not saying “parallel” at all (4.5.8, p. 184).
- **$2^n$ amplitudes are an argument, not a proof of superiority.** It is unknown whether a quantum computer needs all those amplitudes (4.2.1, p. 141).
- **Examples of “quantum supremacy” are not proofs.** Hardness for classical machines is not proven; proven speedups are only polynomial (1.8.3, pp. 68–69).
- **A quantum computer does not compute the uncomputable.** It does not violate the ordinary Church–Turing thesis; only the strong one is in question (p. 68).
- **Only an unknown state cannot be copied** (4.4.4, p. 165).
- **Two conventions for qubit order.** The author numbers qubits right to left and draws the rightmost qubit as the top wire, like Quirk and IBM; Nielsen and Chuang do the opposite (pp. 140–141, 150–151). For us this is a warning: pick one convention and state it out loud.
- **There is no Bloch sphere for two qubits** (pp. 141–142).
- **SWAP acts on two qubits but does not create entanglement** (pp. 161, 185).

## Problems and exercises

The reviewed part has 157 exercises: 64 in chapter 1, 36 in chapter 2, 23 in chapter 3, 34 in chapter 4 (up to 4.34). Answers are at the back of the book. Exercises come right after each subsection, not at the end of the chapter.

Types:

- direct calculation following the pattern just shown (probabilities, normalization, conversion to another basis, coordinates on the sphere);
- “is this a valid gate” — from a truth table, from the action on the basis, from a matrix;
- powers and chains of gates;
- proving a circuit identity in two ways;
- drawing and mentally rotating the sphere without calculation;
- checking in Quirk;
- “read an article or watch a video and fill in the blanks” (the Veritasium video, the Ladd et al. article, the Qubit Zoo site, an Aaronson article);
- proving the rules of the board game.

The most useful for us:

1. **Ex. 2.3, p. 79.** Draw the sphere and mark where the qubit is exactly zero, exactly one, equal parts, “more zero than one,” “more one than zero.” No numbers; works as a first interactive task with the arrow.
2. **Ex. 2.1–2.2, p. 74.** The ball is at position 0 (then at position $i$); where does each card send it? The task is solved from the field diagram before any theory.
3. **Ex. 2.7, p. 85.** A qubit was measured and gave zero. What is the probability of zero and of one on a second measurement?
4. **Ex. 2.12, p. 90.** A qubit in $|0\rangle$ is measured in the X basis, then in the Z basis. What is the probability of getting zero? Shows that an intermediate measurement destroys definiteness.
5. **Ex. 2.13, p. 92.** Three pairs of states; for each, say whether there is a measurement that distinguishes them, and which one. Tests the difference between global and relative phase.
6. **Ex. 2.24–2.25, p. 101.** Given truth tables; which of them define a valid quantum gate and why.
7. **Ex. 2.26 and 2.31, pp. 104 and 108.** Compute the action of a chain with large powers, such as $Z^{217}X^{101}Y^{50}$. Solved not by calculation but by knowing that two half-turns cancel each other.
8. **Ex. 2.32, p. 108.** Show that $HXH=Z$ by checking the action on $|0\rangle$ and $|1\rangle$. In chapter 3 the same identity is proved with matrices.
9. **Ex. 2.35, p. 110.** A half-turn about the axis equidistant from $x$, $y$, and $z$: first show in a picture where the poles go, without calculation, then check with the formula.
10. **Ex. 4.11, p. 150**, and **ex. 4.25, p. 166.** Is a state entangled or does it factor; which pairs of states can a single gate copy (answer: only orthogonal or identical ones).

## Language and tone

The author addresses the reader as “you” and says “we” about joint work; he occasionally refers to himself as “I” (he “made” his game, a student “imaged” a DVD under a microscope). Sentences are short, often one claim per sentence. Paragraphs run three to six sentences.

Terms are introduced at the moment of first use, set in a distinct typeface, and immediately get an everyday explanation or a hint on how to read them: “psi,” “ASCII is pronounced such-and-such,” “together they are called Mike and Ike.” Synonyms are named right away (CNOT, CX, controlled-X; Bell states, EPR pairs).

The main claims are set in boxes of one line each. Chapter 2 has six such boxes: a qubit is a point on the sphere; probability is the squared modulus of the amplitude; measurement collapses; global phase does not matter; a gate is a linear map that preserves probability; a one-qubit gate is a rotation. Reading only the boxes gives a summary of the chapter.

The humor is restrained and rare: Mike and Ike candies, Super Mario levels in the class PSPACE, “not Steve” in the exercise about a qubit's name. There is almost no philosophy or history.

There are many formulas. In chapter 2 there are three to six display formulas per page, in chapter 3 more, and in places a page consists entirely of derivations. Derivations are not abbreviated: every expansion of brackets is written out. Checking the unitarity of an arbitrary gate on p. 99 takes half a page of algebra.

The transition from picture to formula is organized uniformly: a picture of the sphere with a point — the phrase “geometrically we expect such-and-such” — the calculation — the phrase “as expected.” The reverse transition (from formula to a point on the sphere) is given as a separate section 2.4 and requires trigonometry.

Promises of “we'll explain later” are used often and are kept: coordinates on the sphere, the meaning of the word “unitary,” the origin of the word “ket,” a second way to change the basis.

What to adopt:

- boxes with a single claim;
- the cycle “estimate from the picture — calculation — comparison”;
- a running example that passes through several tools;
- the late appearance of the general form $\alpha|0\rangle+\beta|1\rangle$, after a dozen specific states;
- a gate first as a rule and a rotation, the matrix later;
- an exercise right after each portion of text.

What not to adopt:

- solid derivations with complex fractions: our reader will not endure them, the numbers need to be simpler;
- “it can be shown that” references where a picture must show it (the author asserts the sphere rotations but does not derive them);
- “fill in the blanks in a quote from an article” exercises;
- Mathematica and SageMath code;
- textbook dryness: the motivation is almost everywhere “you will need this,” not “here is an experiment that cannot be explained otherwise.”

## What the source lacks or does weakly

- **No physical experiment.** No polarizers, no Stern–Gerlach, no interferometer. Photon polarization is mentioned in one line in the list of platforms (p. 97). The Born rule and collapse are introduced as rules of the game: at the start of chapter 2 the reader is invited to understand “quantum” simply as a different set of rules (p. 73).
- **The word “interference” does not appear in the reviewed part** (checked by searching lines 1–8900). Mutual cancellation of amplitudes happens in the calculations of $H|+\rangle$ and $HSTH|0\rangle$, but it is not named or discussed. For our chapter 5 the source provides no material.
- **No Elitzur–Vaidman bomb**, and no one-qubit problems “without a classical explanation” at all.
- **It is not explained why the parametrization has $\theta/2$**, nor why opposite points of the sphere correspond to mutually exclusive outcomes. The latter is proved only in exercise 3.8 via the inner product.
- **Where $1/\sqrt2$ comes from** is not said at its first appearance; normalization arrives nine pages later.
- **The sphere rotations for X, Y, Z, S, H are asserted with the words “it can be shown”**; the general formula (2.10) is given without derivation. The connection “phase angle in the amplitude — rotation angle about $z$” the reader has to see on their own.
- **The $\sqrt{X}$ gate is on the game cards but is not defined in the text of chapter 2.**
- **Why amplitudes are complex** is not discussed: complex numbers are simply “used.” (Section 4.6.5 on computing without complex numbers lies outside my range.)
- **Probability as frequency** is not discussed: there is no talk of many repetitions of an experiment and histograms; there are only percentages in Quirk.
- **Entanglement in chapter 4 is a purely algebraic property.** Outcome correlations, Bell, and CHSH are postponed to chapter 6 (outside the range).
- **The classical chapter is long** (72 pages of the 186 reviewed) and excessive for our reader: Verilog, Boolean algebra, asymptotic notation, the Turing machine.
- **The sphere illustrations are static**; the author compensates with the Quirk simulator. Our sphere is live, and that is our advantage over the source.

## What to take into our chapters

| Our chapter | What we take | Place in the source |
| --- | --- | --- |
| 0 Why a quantum computer | The table of “classical — quantum” pairs as a map of the book. Honest caveats: supremacy is not proven, the uncomputable stays uncomputable, “parallelism” is the wrong word | Ch. 1, introduction, p. 2; 1.8.3, pp. 68–69; 4.5.8, p. 184 |
| 1 Bit and qubit | A bit is a name for any two states (a coin, a switch, a pit on a disc). The ket as a label without vectors. Order: poles — equator — six points — any point. Superposition as “between the poles.” The general form with $\alpha$, $\beta$ — at the very end | 1.1.3–1.1.4, pp. 4–6; 2.2.1–2.2.2, pp. 74–79; 2.4.2, p. 92 |
| 2 Measurement | The cycle “estimate from the sphere — calculation — comparison.” Collapse via repeated measurement. A basis as the choice of an axis, one state in several bases. Alternating Z and X. Simpler numbers than the author's | 2.3.1–2.3.4, pp. 83–90 |
| 3 Gates are rotations (X, H, Z) | A gate as a rule for $\lvert0\rangle$, $\lvert1\rangle$ plus a rotation; the matrix later. X as the familiar NOT; a reversible gate swaps amplitudes. H as a half-turn about the axis between $x$ and $z$, checked on all six points. $X^2=I$, $H^2=I$ from geometry. $HXH=Z$ as a problem. A running chain of gates, worked by hand and in the scene | 2.6.1–2.6.4, pp. 98–110; 2.7, pp. 111–112; 3.3.1–3.3.4, pp. 124–131 |
| 4 Phase | Relative phase as longitude on the equator. Z, S, T as one rotation about $z$ by 180°, 90°, 45°. Global phase is invisible in any basis; the pair $\lvert+\rangle$ and $\lvert i\rangle$ as an example of something visible only in another basis. A brief primer on complex numbers | 2.2.2, pp. 77–78; 2.4.1, pp. 91–92; 2.6.3, pp. 103–105; 2.2.3, pp. 80–83 |
| 5 Amplitude clocks (interference) | Almost nothing: only the ready-made calculations $H\lvert+\rangle=\lvert0\rangle$ and $HSTH\lvert0\rangle$, in which we can show and name the cancellation ourselves | pp. 106–108 |
| 6 The Elitzur–Vaidman bomb | Nothing | — |
| 7 Two qubits (CNOT) | Compressing the notation $\lvert0\rangle\otimes\lvert0\rangle\to\lvert00\rangle$. The 300-qubit argument with its caveat. Measuring one qubit of two using the template with blanks. CNOT in three forms: a table, “quantum XOR,” a swap of amplitudes. A warning about qubit order | 4.2.1, pp. 140–141; 4.2.3, pp. 144–145; 4.4.2, pp. 153–155 |
| 8 Entanglement (Bell) | Definition via non-factorability and the attempt to factor $\lvert\Phi^+\rangle$. The four Bell states from a single CNOT. The image of ships that move only as a pair. One-qubit gates and SWAP do not create entanglement | 4.3, pp. 147–149; p. 158; 4.1, pp. 137–139; pp. 153, 161 |
| 9 Teleportation and no-cloning | A known state can be copied, an unknown one cannot. The argument “copying is quadratic, gates are linear.” Problem: which pairs of states can be copied by a single gate | 4.4.4, pp. 165–166; ex. 4.25 |
| 10–12 Algorithms | From this half only the groundwork: a reversible version of any function via an extra bit and XOR (the future oracle), Toffoli, uncomputing ancilla qubits | 1.5.3–1.5.4, pp. 46–51; 4.4.3, p. 163; 4.5.2, pp. 168–170 |
| 13 Hardware | The list of seven platforms and the idea that from the information point of view they are the same | 2.5, p. 97 |
| 14 Noise and error correction | Classical groundwork: repetition code, majority voting, parity finds an error without revealing the codeword, threshold $p<1/2$ | 1.6, pp. 52–58 |
| 15 What comes next | The four requirements for a universal set and the example {CNOT, H, T}. Unitarity as the formula $U^\dagger U=I$ for those who want to go deeper. Bra, inner product, completeness — as the “next step” | 4.6.1–4.6.3, pp. 185–186; 3.3.5, pp. 131–132; 3.2–3.4, pp. 118–136 |
| Throughout | Boxes with one claim per spread; an exercise right after each portion of text; a game field with six points and gate cards as a format for problems | Ch. 2 in full; 2.1, pp. 73–75 |
