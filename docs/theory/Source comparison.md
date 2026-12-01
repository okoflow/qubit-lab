---
tags: [summary]
---
# Source comparison

A summary of the six reviews in the `Sources` folder. Only what affects our table of contents and language is here; details and page numbers are in the notes themselves.

## What has been read

| Note | Level | Prerequisites | Main value |
| --- | --- | --- | --- |
| [[Wong — one qubit]] | from scratch | trigonometry | order and step size for chapters 1–4 |
| [[Wong — many qubits and algorithms]] | from scratch | the chapters on one qubit | the template “problem → classical → quantum”, chapters 7–12, 14 |
| [[Quantum Country]] | intermediate | linear algebra | tone, honesty, question format |
| [[Watrous — foundations]] | intermediate | linear algebra | the “coin vs. qubit” contrast, the CHSH game, teleportation |
| [[Watrous — algorithms and errors]] | intermediate | the foundations | phase kickback, honest comparisons, error correction |
| [[de Wolf]] | graduate | linear algebra | derivations instead of postulates, prologue, CHSH, Grover |

Paid books and videos were not included in the review: [[Not read yet]].

## Order of topics in each

| Topic | Wong | Quantum Country | Watrous | de Wolf | Us now |
| --- | --- | --- | --- | --- | --- |
| First step | a game, then ket and sphere in one paragraph | bit → column → ket | probabilistic bit | general state of $N$ amplitudes | the switch opens into a sphere |
| Bloch sphere | from the first page | none | none (only for mixtures, lesson 9) | none | chapter 1 |
| Relative phase | before measurement, as longitude | not as a concept | after circuits | in the gate $R_\varphi$ | chapter 4 |
| Complex numbers | before measurement, three pages | assumed known | from the first definition | assumed known | not introduced |
| Measurement | after superposition and phase | after X and H | right after the state | second step | chapter 2, before gates |
| General form $\alpha\lvert0\rangle+\beta\lvert1\rangle$ | late, after a dozen examples | after $0.6$ and $0.8$ | only in teleportation | immediately | not introduced |
| Gates | I, X, Y, Z, S, T, H, each as a rotation | X, H, then Y, Z | as a list of matrices | X, Z, $R_\varphi$, H | X, H, Z as rotations |
| Matrices | a separate chapter after gates | from the first gate | from the first step | from the first step | none |
| Interference | the word is absent | named only in the essay on Grover | the word is absent from the foundations | experiment with two H | chapter 5 |
| Two qubits | $\lvert00\rangle$, then $\otimes$ via columns | $\lvert00\rangle$ and expanding brackets | first a pair of ordinary bits | tensor product right away | chapter 7 |
| Entanglement | twice: “does not factor” and via measurement | after CNOT | via what you can do with it | “indistinguishable from a shared coin”, then the game | chapter 8 |
| Algorithms | Deutsch → Deutsch–Jozsa → Bernstein–Vazirani → Simon → Grover → Fourier → Shor | only Grover | Deutsch → … → Shor → Grover | Deutsch–Jozsa → Simon → Fourier → Shor → Grover | Deutsch–Jozsa → Grover → Shor |
| Error correction | bit, phase, Shor code | mentioned | repetition → syndrome → Shor → stabilizers → threshold | repetition → three obstacles → nine qubits → threshold | chapter 14 |

## Conclusions

1. **Our order “qubit → measurement → gates” is confirmed by Wong**, the only source for a reader with no background. There is no need to change it. Quantum Country puts measurement after gates, but there the reader already handles vectors.
2. **Only Wong gives the Bloch sphere from the first page.** The others do without it and pay for that with linear algebra. Our move “an arrow on a sphere, gates are rotations” is right and rare.
3. **No one names interference early.** Chapter 5 is our own place in the sequence; de Wolf has a ready experiment for it: H on $\lvert0\rangle$ gives 50/50, H on $\lvert1\rangle$ gives 50/50, and a second H returns the exact answer.
4. **The Elitzur–Vaidman bomb is in none of the sources.** Chapter 6 needs a separate one: the original paper by Elitzur and Vaidman (1993) and the experiment by Kwiat et al. (1995). Until it is reviewed, the chapter rests only on the calculation $HH=I$.
5. **The general formula comes after the numbers.** Both Wong and Quantum Country first show concrete states ($\tfrac{1}{\sqrt2}$, $0.6$ and $0.8$), and only then the letters $\alpha$, $\beta$. We adopt this as a rule.
6. **Complex numbers are the main fork.** Wong spends three pages on them before measurement; the others assume them known. We do not need them while the phase is $+$ or $-$. We introduce them in chapter 4 as a clock hand and use them right away in chapter 5.
7. **A matrix is better assembled from what is known.** In Wong the matrix of a gate is put together from two columns the reader has already seen: where the gate sends $\lvert0\rangle$ and where it sends $\lvert1\rangle$. This fits chapter 3.
8. **Normalization and unitarity can be derived.** In de Wolf: probabilities sum to one, so the length of the arrow is preserved, so a gate is a rotation. This ties chapters 2 and 3 together with one reason.
9. **Entanglement is clearer through a game than through “does not factor”.** Watrous and de Wolf both go this way: a shared coin gives 75%, an entangled pair about 85%. The winning probability reduces to $\cos^2$ of the angle between arrows, that is, to our chapter 2.
10. **Everyone's algorithms start with Deutsch**, and everyone shares one trick, phase kickback. Chapter 10 should start with the smallest problem (two queries versus one), not jump straight to Deutsch–Jozsa.
11. **For everyone, Grover is two reflections that make a rotation.** The “reflection about the mean” picture with bars that we planned is in none of the sources read; it is in 3Blue1Brown and in the paid books. We take the plane and rotation as the main picture and the bars as the second.
12. **After each algorithm the sources honestly count the advantage.** Deutsch–Jozsa gains little against a randomized algorithm, Grover does not solve NP, Shor is the only one with a practical consequence. This must stand in the text, not in a footnote.

## What we are missing

| Our chapter | What is missing in what we have read | Where to look |
| --- | --- | --- |
| 5 Amplitude clocks | clock hands and adding paths | Feynman, *QED* |
| 6 The bomb you must not touch | the whole experiment | the Elitzur and Vaidman paper, reviews |
| 11 Grover | bars and reflection about the mean | 3Blue1Brown, Nielsen and Chuang |
| 13 What it is made of | qubit construction, the cryostat, $T_1$ and $T_2$ times | reviews on superconducting qubits, IBM and Google documentation |
| 15 What comes next | recent numbers and plans | reports and papers from 2025–2026 |
