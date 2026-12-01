---
tags: [source]
author: John Watrous
title: "Understanding Quantum Information and Computation (Parts II–IV: algorithms, general formulation, error correction)"
access: "arXiv:2507.11536, IBM Quantum Learning course with video lectures; CC BY-SA 4.0 license"
---
# Watrous — algorithms and errors

This review covers lessons 5–16 (pp. 125–490 of the book). Lessons 1–4 (the basics) are reviewed in a separate note. Locations are given as “section, book page”; page numbers are taken from the running heads and the tables of contents of the parts.

## In brief

This is a university course for a reader who already knows linear algebra, complex numbers and Dirac notation; lessons 5–8 build on lessons 1–4, and the part on errors also relies on density matrices and channels. The author explains algorithms through a rigorous walk through the circuit: he draws the circuit, marks points in time on it and writes out the state vector at each point. For us the source is valuable not for its formulas but for its order: it builds the ladder “Deutsch → Deutsch–Jozsa → Bernstein–Vazirani → Simon → phase estimation → order finding → Shor → Grover”, and at each rung it says honestly how large the advantage is and where the catch lies. The most useful finds are the warm-up to phase estimation (one control qubit, then two), the picture of Grover as two reflections, and the chain “repetition code → syndrome → Shor code → discretization of errors”. The text has no picture-experiments or problems for the reader, and no popular language either: the moves will have to be translated into pictures by us.

## Order of exposition

### Part II. Algorithms (lessons 5–8)

| No. | Section, page | Topic | What is introduced for the first time | Motivation |
| --- | --- | --- | --- | --- |
| 1 | Lesson 5, introduction, p. 127 | Why the query model is needed | The words “query model” | The model is called artificial but convenient: algorithmic ideas are grown on it, including Shor's idea |
| 2 | 5.1, pp. 127–129 | The input is hidden in a function that can only be queried | $f:\Sigma^n\to\Sigma^m$, $\Sigma=\{0,1\}$; the words “oracle” and “black box”; the cost of an algorithm is the number of queries | Comparison with an ordinary “input → computation → output” circuit (figs. 5.1 and 5.2); the Delphic oracle, which answers only the question asked |
| 3 | 5.1, pp. 130–131 | Examples of query problems and the notion of a promise | The problems “OR”, “parity”, “minimum”, “unique search”; a promise is a guarantee about the input, outside of which the algorithm is not responsible for anything | To show that problems can be natural or deliberately contrived, and that contrived ones are useful too |
| 4 | 5.1, pp. 131–133 | The query gate | Classical gate $x\mapsto f(x)$; quantum $U_f\,\lvert y\rangle\lvert x\rangle=\lvert y\oplus f(x)\rangle\lvert x\rangle$; $\oplus$ is bitwise exclusive OR | The gate $x\mapsto f(x)$ is not unitary, so the answer is added to a second register; the result is a permutation matrix, which is unitary |
| 5 | 5.1, p. 133 | Caveat about the cost of the oracle | — | Building the oracle counts as preparing the input, not as part of the solution; the model is theoretical |
| 6 | 5.2, pp. 133–134 | Deutsch's problem | Table of the four functions of one bit; “constant” and “balanced”; the problem as the parity of two bits $f(0)f(1)$ | Classically both queries are needed: one bit says nothing about parity |
| 7 | 5.2, pp. 134–136 | Deutsch's circuit and its analysis | States $\lvert\pi_1\rangle,\lvert\pi_2\rangle,\lvert\pi_3\rangle$ at three points of the circuit; the formula $\lvert 0\oplus a\rangle-\lvert 1\oplus a\rangle=(-1)^a(\lvert 0\rangle-\lvert 1\rangle)$; the term “phase kickback” | The advantage “one query instead of two” is called a modest start |
| 8 | 5.2, pp. 136–137 | A second look at phase kickback | $\lvert b\oplus c\rangle=X^c\lvert b\rangle$; $U_f\lvert -\rangle\lvert a\rangle=(-1)^{f(a)}\lvert -\rangle\lvert a\rangle$; $X\lvert -\rangle=-\lvert -\rangle$, the words “eigenvector” and “eigenvalue” | To explain why the top qubit changes even though the gate writes to the bottom one; groundwork for lesson 7 |
| 9 | 5.3, pp. 138–139 | The Deutsch–Jozsa algorithm and problem | The circuit on $n+1$ qubits is shown before the problem; the promise “constant or balanced”; the answer is the OR of the measurement results | To extend Deutsch's advantage; an example of a two-bit function that is neither |
| 10 | 5.3, pp. 139–141 | Analysis through a layer of Hadamard gates | $H\lvert a\rangle=\frac{1}{\sqrt2}\sum_b(-1)^{ab}\lvert b\rangle$; $H^{\otimes n}\lvert x\rangle=\frac{1}{\sqrt{2^n}}\sum_y(-1)^{x\cdot y}\lvert y\rangle$; the probability of “all zeros” equals $\bigl\lvert\frac{1}{2^n}\sum_x(-1)^{f(x)}\bigr\rvert^2$ | Only one probability is needed — getting all zeros; for a constant function the terms add up, for a balanced one they cancel each other |
| 11 | 5.3, pp. 141–142 | How hard it is classically | Deterministically $2^{n-1}+1$ queries are needed; a randomized algorithm with $k$ queries errs with probability $2^{-k+1}$ | An honest estimate: against a randomized algorithm the advantage is modest again |
| 12 | 5.3, pp. 142–145 | The Bernstein–Vazirani problem | Binary dot product $x\cdot y=x_{n-1}y_{n-1}\oplus\dots\oplus x_0y_0$; the promise $f(x)=s\cdot x$; the formula $\frac{1}{2^n}\sum_x(-1)^{z\cdot x}=1$ for $z=0^n$ and $0$ otherwise | The same circuit, unchanged, outputs the hidden string $s$ with one query instead of $n$ |
| 13 | 5.3, pp. 145–146 | A remark on names | Recursive Fourier sampling (only mentioned) | Historical note on who proved what |
| 14 | 5.4, pp. 146–148 | Simon's problem | The promise $f(x)=f(y)\Leftrightarrow x=y$ or $x\oplus s=y$; the cases $s=0^n$ and $s\ne0^n$; an example table for $n=3$, $s=011$ | The problem is called artificial and made for a quantum computer; but the advantage is exponential and Shor's algorithm grew out of it |
| 15 | 5.4, pp. 148–152 | Simon's circuit and the probabilities | The bottom register enters in the state $\lvert 0^m\rangle$, no phase kickback; preimage $f^{-1}(\{z\})$; result: a random string $y$ with $y\cdot s=0$ comes out | Split the sum “into buckets” of equal function values |
| 16 | 5.4, pp. 152–154 | Classical post-processing | $k=n+10$ runs, a matrix $M$ from the results, $Mv=0$ modulo 2, Gaussian elimination; failure probability less than $2^{-10}$ | Each run gives one linear equation on $s$ |
| 17 | 5.4, p. 154 | Classical hardness | At least $2^{n/2-1}-1$ queries are needed | Idea: until two inputs with the same output are found, almost nothing is known about $s$ |
| 18 | 6, introduction and 6.1, pp. 155–160 | A hard and an easy problem side by side | The problems “factoring” and “GCD” in the “input — output” frame | Experiment in Python: `factorint` on 12, on a 46-digit number (noticeable delay), RSA1024 — never finishes; `gcd` on numbers longer than RSA1024 — instant |
| 19 | 6.2, pp. 160–163 | Input length | $\lg(N)=1+\lfloor\log_2 N\rfloor$ — the number of bits in the binary representation of $N$; encoding tables | The size of the problem is the length of the number's representation, not the number itself |
| 20 | 6.2, pp. 163–165 | Elementary operations | Default gate set: $X,Y,Z,H,S,S^\dagger,T,T^\dagger$, CNOT, measurement; the words “universal set”; for Boolean circuits AND, OR, NOT, FANOUT | The cost of a computation is the number of elementary steps |
| 21 | 6.2, pp. 165–166 | Deferred measurement | Replacing a measurement with a CNOT onto a spare qubit (fig. 6.2) | It is convenient to assume the circuit is unitary first, with measurements at the end |
| 22 | 6.2, pp. 166–168 | Circuit size and depth | $\mathrm{size}(C)$; depth as the number of layers | An XOR circuit of seven gates with depth 4; time and parallelism |
| 23 | 6.2, pp. 168–172 | Cost as a function of input length | A family of circuits $C_1,C_2,\dots$, $t(n)=\mathrm{size}(C_n)$; half adder, adder, $21n-11$ gates; the notation $O(\cdot)$ | Schoolbook column addition assembled from gates |
| 24 | 6.2, pp. 172–175 | Costs of arithmetic and of factoring | Multiplication and division $O(n^2)$, GCD $O(nm)$, modular exponentiation $O(n^3)$; trial division $O(n^2 2^{n/2})$; number field sieve $2^{O(n^{1/3}\lg^{2/3}n)}$; “polynomial” and “exponential” cost | To explain why RSA1024 resists |
| 25 | 6.2, pp. 176–177 | Which advantages are interesting | Exponential and quadratic advantage; uniformity of a circuit family | Grover's quadratic advantage is called in advance less convincing on today's hardware |
| 26 | 6.3, pp. 177–181 | A classical circuit on a quantum computer | Toffoli gate $\lvert c\rangle\mapsto\lvert c\oplus ab\rangle$; AND, OR, FANOUT via Toffoli and CNOT with a spare qubit; circuit $R$; “garbage” $g(x)$ | Classical computations are needed as subroutines of quantum ones |
| 27 | 6.3, pp. 181–183 | Cleaning up garbage | $R$, copying the answer with CNOT gates, then $R^\dagger$; $Q\,\lvert y\rangle\lvert0^k\rangle\lvert x\rangle=\lvert y\oplus f(x)\rangle\lvert0^k\rangle\lvert x\rangle$ | Garbage qubits spoil interference; after cleanup the circuit works exactly like a query gate |
| 28 | 6.3, pp. 183–184 | Invertible functions | $U\lvert x\rangle=\lvert f(x)\rangle$ is built from circuits for $f$ and $f^{-1}$ | Needed for modular multiplication in lesson 7 |
| 29 | 7.1, pp. 185–188 | The spectral theorem | Normal matrix; $M=\sum_k\lambda_k\lvert\psi_k\rangle\langle\psi_k\rvert$; eigenvalues of a unitary matrix lie on the unit circle, $\lvert\lambda\rvert=1$ | Examples: the identity matrix and $H$ |
| 30 | 7.1, pp. 189–190 | The phase estimation problem | $U\lvert\psi\rangle=e^{2\pi i\theta}\lvert\psi\rangle$, $0\le\theta<1$ | Three remarks: the input is a quantum state; precision is specified separately; $\theta$ runs around a circle, so 0.999 is close to 0 |
| 31 | 7.2, pp. 190–194 | Warm-up: one control qubit | Controlled $U$; $p_0=\cos^2(\pi\theta)$, $p_1=\sin^2(\pi\theta)$; plot of the probabilities against $\theta$ (fig. 7.4) | The same phase kickback as in Deutsch; the result is a guess of $\theta$ “to one bit of precision”; the role of each of the two $H$ gates is explained separately |
| 32 | 7.2, pp. 194–195 | Doubling the phase | Two $U$ in a row give $2\theta$; $\theta=0.a_1a_2a_3\dots$, $2\theta=a_1.a_2a_3\dots$ | Doubling shifts the binary point, and the measurement guesses the second bit |
| 33 | 7.2, pp. 196–200 | Two control qubits | The state $\frac12\sum_{x=0}^{3}e^{2\pi ix\theta}\lvert x\rangle$; the special case $\theta=y/4$; four orthogonal vectors $\lvert\phi_y\rangle$; a matrix $V$ that turns out to be $\mathrm{QFT}_4$ | How to combine two guesses into one; the Fourier transform appears as the answer to the question “how to distinguish four states”, not as a definition |
| 34 | 7.2, pp. 200–204 | The quantum Fourier transform | $\omega_N=e^{2\pi i/N}$; $\mathrm{QFT}_N=\frac{1}{\sqrt N}\sum_{x,y}\omega_N^{xy}\lvert x\rangle\langle y\rvert$; matrices for $N=1,2,3,4,8$; $\mathrm{QFT}_2=H$; unitarity via the sum of a geometric series | Generalize the two-qubit case; points on the circle sum to zero |
| 35 | 7.2, pp. 204–209 | A circuit for the Fourier transform | Phase gate $P_\alpha$ and its controlled version; recursive circuit (fig. 7.13); gate count $s_m=m^2$ | This is the fast Fourier transform written as a circuit |
| 36 | 7.2, pp. 209–214 | The general procedure and its precision | $m$ control qubits, powers $U^{2^k}$, inverse $\mathrm{QFT}_{2^m}$; the best $m$-bit answer with probability at least $4/\pi^2\approx0.405$; an answer off by more than $2^{-m}$ — at most $1/4$ | The “arc and chord on a circle” picture (fig. 7.15); repeat several times and take the most frequent answer |
| 37 | 7.3, pp. 214–217 | Modular arithmetic and order | $\mathbb{Z}_N$, $\mathbb{Z}_N^*$; addition and multiplication tables for $\mathbb{Z}_6$; the orders of all elements of $\mathbb{Z}_{21}^*$; the order-finding problem: the smallest $r$ with $a^r\equiv1\pmod N$ | Factoring reduces to order finding; the quantum part is needed only for that |
| 38 | 7.3, pp. 217–220 | Modular multiplication as a gate | $M_a\lvert x\rangle=\lvert ax\rangle$; example $N=15$, $a=2$; eigenvectors $\lvert\psi_j\rangle=\frac{1}{\sqrt r}\sum_k\omega_r^{-jk}\lvert a^k\rangle$ with eigenvalues $\omega_r^{\,j}$ | The gate only permutes basis states, so it is unitary; the order $r$ is hidden in the phase of the eigenvalue |
| 39 | 7.3, pp. 220–222 | How to build $M_a$ and its powers | A circuit in $O(n^2)$; $M_a^{k}=M_{a^k}$, and $a^k$ is computed classically by repeated squaring | Otherwise the cost of phase estimation would grow exponentially |
| 40 | 7.3, pp. 222–224 | Solution given a convenient eigenvector | $\theta=1/r$; rounding $2^m/y$; required precision $1/(2N^2)$, $m=2\lg(N)+1$ | Numerical example: $r=6$, five qubits give $5/32$ and the correct answer 6; four qubits give $3/16$ and the wrong answer 5 |
| 41 | 7.3, pp. 224–227 | The general solution | For $\lvert\psi_k\rangle$ one gets $k/r$; continued fractions (only the statement of the fact); least common multiple of the denominators; $\lvert1\rangle=\frac{1}{\sqrt r}\sum_k\lvert\psi_k\rangle$ | There is no need to prepare an eigenvector: it is enough to start from the number 1, which is an equal mixture of all the needed vectors |
| 42 | 7.3, p. 227 | Total cost | $O(n^3)$ | Comparison with lesson 6 |
| 43 | 7.3, pp. 227–229 | From order to factors | An algorithm for “splitting” a number; $(a^{r/2}-1)(a^{r/2}+1)=a^r-1$; success with probability at least $1/2$ | This part is entirely classical; even numbers and prime powers are handled separately |
| 44 | 8, introduction, pp. 231–232 | What Grover gives | The words “unstructured search”, “quadratic advantage” | It is said right away that there will be no practical benefit in the near term; comparison with quicksort and the fast Fourier transform |
| 45 | 8.1, pp. 232–234 | The search problem | $N=2^n$; solutions are strings with $f(x)=1$; the problems “search” and “unique search” | A needle in a haystack; classically about $N$ checks are needed |
| 46 | 8.2, pp. 234–235 | Phase queries | $Z_f\lvert x\rangle=(-1)^{f(x)}\lvert x\rangle$ via $U_f$ and a qubit in $\lvert-\rangle$; $Z_{\mathrm{OR}}$ flips the sign of all strings except $0^n$ | The phase kickback from lesson 5 is turned into a ready-made gate |
| 47 | 8.2, pp. 236–237 | The algorithm itself | $G=H^{\otimes n}Z_{\mathrm{OR}}H^{\otimes n}Z_f$, repeat $t$ times; circuits for seven qubits (figs. 8.2 and 8.3); checking the found string with one query | The number $t$ is not given yet; that is the question for the next sections |
| 48 | 8.3, pp. 238–239 | Solutions and non-solutions | Sets $A_0$, $A_1$; vectors $\lvert A_0\rangle$, $\lvert A_1\rangle$, $\lvert u\rangle$; $\lvert u\rangle=\sqrt{\tfrac{\lvert A_0\rvert}{N}}\lvert A_0\rangle+\sqrt{\tfrac{\lvert A_1\rvert}{N}}\lvert A_1\rangle$ | The whole state lives in the plane of two vectors with real coefficients |
| 49 | 8.3, p. 239 | An observation about sign | $Z_g=-Z_f$ for $g=\lnot f$ | The algorithm does not care which strings are called solutions; it only matters to tell the two groups apart |
| 50 | 8.3, pp. 240–243 | The action of $G$ in the plane | $Z_{\mathrm{OR}}=2\lvert0^n\rangle\langle0^n\rvert-I$; $H^{\otimes n}Z_{\mathrm{OR}}H^{\otimes n}=2\lvert u\rangle\langle u\rvert-I$; $\theta=\arcsin\sqrt{\lvert A_1\rvert/N}$; $G^t\lvert u\rangle=\cos((2t+1)\theta)\lvert A_0\rangle+\sin((2t+1)\theta)\lvert A_1\rangle$ | The matrix of $G$ in this plane is the square of a rotation matrix |
| 51 | 8.3, pp. 243–245 | The geometric picture | Lines $L_1$ and $L_2$; two reflections give a rotation by $2\theta$ (figs. 8.4–8.6) | The picture comes after the calculations and explains them |
| 52 | 8.4, pp. 245–248 | How many repetitions | $t=\lfloor\pi/(4\theta)\rfloor$; for one solution $t=\lfloor\tfrac{\pi}{4}\sqrt N\rfloor$; table of success probabilities $p(N,1)$; $p(N,1)\ge1-1/N$ | Need to hit the angle $\pi/2$ and not overshoot; for $N=4$ success is certain |
| 53 | 8.4, pp. 248–250 | Several solutions | $s=\lvert A_1\rvert$; table of failure with the “old” $t$ and four solutions; $p(N,s)\ge1-s/N$; number of queries $O(\sqrt{N/s})$ | The step angle is twice as large, so the arrow overshoots the target |
| 54 | 8.4, pp. 250–251 | Unknown number of solutions | A random $t$ from 1 to $\lfloor\pi\sqrt N/4\rfloor$ gives success with probability greater than 40%; growing $T$ by a factor of $5/4$ | A random rotation resembles a random vector in the plane |
| 55 | 8.4–8.5, pp. 251–252 | Edge cases and summary | $G\lvert u\rangle=\pm\lvert u\rangle$ if there are no solutions or all strings are solutions; optimality; amplitude amplification | The lower bound $\sqrt N$ was known before the algorithm |

### Part III. Density matrices, channels, general measurements (lessons 9–12) — briefly

Lessons 9 and 10.1–10.2 were read in full; the rest was skimmed by headings and the first paragraphs of sections.

| No. | Section, page | Topic | What is introduced for the first time | Motivation |
| --- | --- | --- | --- | --- |
| 56 | Lesson 9, introduction, p. 255 | Why a new language | The words “density matrix” | Need to describe noise, random choice of state, and part of an entangled system |
| 57 | 9.1, pp. 256–261 | Definition and relation to the vector | $\rho$, $\mathrm{Tr}(\rho)=1$, $\rho\ge0$; $\rho=\lvert\psi\rangle\langle\psi\rvert$, “pure state” | First four ready-made examples, then the conditions; the diagonal holds outcome probabilities, the off-diagonal elements hold superposition and relative phase; global phase disappears |
| 58 | 9.2, pp. 262–268 | Mixtures | $p\rho+(1-p)\sigma$; $\tfrac12 I$ — the completely mixed state | Vectors cannot be averaged (the half-sum of $\lvert0\rangle$ and $\lvert+\rangle$ does not have unit length), matrices can; two different “coins” give the same matrix |
| 59 | 9.3, pp. 269–274 | The Bloch sphere | $\lvert\psi\rangle\langle\psi\rvert=\tfrac12\,(I+\sin\theta\cos\varphi\,\sigma_x+\sin\theta\sin\varphi\,\sigma_y+\cos\theta\,\sigma_z)$; “Bloch ball” | Geometry only for one qubit; the angles are explained via latitude and longitude on Earth |
| 60 | 9.4, pp. 275–285 | Several systems | $\rho\otimes\sigma$; reduced state $\rho_A=\mathrm{Tr}_B(\rho)$ | Bob has flown away with his half of a Bell pair; Alice is left with $\tfrac12I$ |
| 61 | 10.1, pp. 288–296 | Channel and examples of noise | $\Phi(\rho)$; $U\rho U^\dagger$; reset $\Lambda$, dephasing $\Delta$ and $\Delta_\varepsilon$, depolarization $\Omega$ and $\Omega_\varepsilon$ | Any physically possible change of state, including noise |
| 62 | 10.2–10.3, pp. 296–320 | Three representations of a channel | Stinespring, Kraus $\sum_kA_k\rho A_k^\dagger$, Choi | How to write an arbitrary channel; proof of equivalence |
| 63 | Lesson 11, pp. 321–348 | General measurements | A set $\{P_a\}$ with $\sum_aP_a=I$; Naimark's theorem; state discrimination, tomography | Generalization of projective measurements |
| 64 | Lesson 12, pp. 349–372 | Purifications and closeness of states | Purification, Schmidt decomposition, $F(\rho,\sigma)$ | A mixed state as part of a larger pure one |

What is said about the Bloch sphere for mixed states (9.3, pp. 269–274). The author takes the pure state $\cos\frac\theta2\lvert0\rangle+e^{i\varphi}\sin\frac\theta2\lvert1\rangle$, computes its density matrix and expands it over $I,\sigma_x,\sigma_y,\sigma_z$; the three coefficients are the coordinates of a point on the unit sphere. Six examples: $\lvert0\rangle$ and $\lvert1\rangle$ at the poles, $\lvert\pm\rangle$ on the $x$ axis, $\lvert\pm i\rangle$ on the $y$ axis. Mixtures of pure states give points inside the sphere; the sphere together with its interior is called the Bloch ball. The center of the ball is $\tfrac12I$, and it is the midpoint of any diameter, because orthogonal states lie at opposite points. Figures: the sphere with angles (9.1), six states (9.2), real states on a great circle (9.3), a point inside the sphere obtained by two different mixtures (9.4). The section has no general formula $\rho=\tfrac12(I+x\sigma_x+y\sigma_y+z\sigma_z)$ with the condition $x^2+y^2+z^2\le1$ for an arbitrary mixed state; the source also lacks the words “Bloch vector”, the length of the arrow as a measure of purity, and a picture of the ball shrinking under noise.

Noise channels (10.1–10.2, pp. 293–305). Reset: $\Lambda(\rho)=\mathrm{Tr}(\rho)\lvert0\rangle\langle0\rvert$. Complete dephasing $\Delta$ zeroes the off-diagonal elements; it is called the extreme form of decoherence and is equal to a measurement whose result is discarded; two more representations are $\Delta(\rho)=\tfrac12\rho+\tfrac12\sigma_z\rho\sigma_z$ and the circuit “CNOT onto a spare qubit, discard the spare qubit”. Partial dephasing: $\Delta_\varepsilon(\rho)=(1-\varepsilon)\rho+\varepsilon\Delta(\rho)$. Complete depolarization: $\Omega(\rho)=\mathrm{Tr}(\rho)\tfrac I2=\tfrac14(\rho+\sigma_x\rho\sigma_x+\sigma_y\rho\sigma_y+\sigma_z\rho\sigma_z)$; partial: $\Omega_\varepsilon(\rho)=(1-\varepsilon)\rho+\varepsilon\Omega(\rho)$. The source has no amplitude damping.

### Part IV. Error correction (lessons 13–16)

| No. | Section, page | Topic | What is introduced for the first time | Motivation |
| --- | --- | --- | --- | --- |
| 65 | Lesson 13, introduction, p. 373 | Why correct errors | No formulas | A contradiction: qubits must be isolated from the environment and at the same time controlled precisely |
| 66 | 13.1, p. 374 | The classical repetition code | $0\mapsto000$, $1\mapsto111$, majority decision | The simplest code; works as long as errors are few |
| 67 | 13.1, p. 375 | Does the code help | Error probability after the code $3p^2(1-p)+p^3=3p^2-2p^3$ | The problem “send one bit through a channel that flips the bit with probability $p$”; plot of two curves (fig. 13.1), a gain for $p<1/2$ |
| 68 | 13.1, pp. 375–376 | Encoding a qubit | $\alpha\lvert0\rangle+\beta\lvert1\rangle\mapsto\alpha\lvert000\rangle+\beta\lvert111\rangle$; a circuit of two CNOTs | It is said right away that the code is weak, but it is a step toward the Shor code |
| 69 | 13.1, pp. 376–377 | This is not copying | $\lvert\psi\rangle\mapsto\lvert\psi\rangle\lvert\psi\rangle\lvert\psi\rangle$ is impossible | A reference to no-cloning right after the circuit |
| 70 | 13.1, p. 377 | A bit-flip error | $\alpha\lvert010\rangle+\beta\lvert101\rangle$ | An error is an $X$ gate on one qubit; “non-ideal” errors are deferred to 13.3 |
| 71 | 13.1, p. 377 | Why you can't just measure | Probabilities $\lvert\alpha\rvert^2$, $\lvert\beta\rvert^2$ | Measurement would show where the flip is but would destroy $\alpha$ and $\beta$ |
| 72 | 13.1, pp. 377–379 | Parity check | Two spare qubits, two CNOTs onto each (figs. 13.3–13.5) | The parity of a pair is measured, not the qubits themselves; the circuit is redrawn for each position of the error |
| 73 | 13.1, p. 378 | Syndrome | Two-bit syndrome 00, 01, 11, 10 and a correction table of the form $I\otimes X\otimes I$ | A “state — syndrome — what to apply” table |
| 74 | 13.1, pp. 380–381 | A phase flip is invisible | $(I\otimes Z\otimes I)(\alpha\lvert000\rangle+\beta\lvert111\rangle)=\alpha\lvert000\rangle-\beta\lvert111\rangle$; phase error probability $3p(1-p)^2+p^3>p$ | The result is a correct encoding of a different state, syndrome 00; three qubits give three places for an error, so the code makes things worse |
| 75 | 13.1, pp. 381–384 | A code for phase | $\alpha\lvert{+}{+}{+}\rangle+\beta\lvert{-}{-}{-}\rangle$, a layer of $H$ | $Z$ swaps $\lvert+\rangle$ and $\lvert-\rangle$; the same code “in a different basis” |
| 76 | 13.2, pp. 385–386 | The Shor code | $\lvert0\rangle\mapsto\frac{1}{2\sqrt2}(\lvert000\rangle+\lvert111\rangle)^{\otimes3}$, for $\lvert1\rangle$ — with minus signs; “inner” and “outer” code, “block” | Nest one code inside another: the outer one catches phase, the inner one catches bit |
| 77 | 13.2, pp. 386–387 | Errors and CNOT | Picture identities for $X$ and $Z$ passing through a CNOT (figs. 13.12–13.13) | A tool for analyzing circuits |
| 78 | 13.2, pp. 388–391 | Correction in the Shor code | The $Z$ syndrome points to a block, not a qubit; the word “degeneracy” | $X$ is searched for within each block, $Z$ between blocks; $Z$ on any qubit of a block acts the same |
| 79 | 13.2, pp. 391–393 | $X$ and $Z$ at once | $XZ=-ZX$ | The order gives only a global sign; the two checks are independent |
| 80 | 13.2, pp. 394–396 | Is the Shor code worth using | $1-(1-p)^9-9p(1-p)^8<p$; $Y=iXZ$; “logical” and “physical” qubit | Plot of the break-even point (fig. 13.20): about $p=0.0323$ |
| 81 | 13.3, pp. 396–397 | There are infinitely many errors | $U=\alpha I+\beta X+\gamma Y+\delta Z$ | A small rotation of the Bloch sphere is also an error; the objection is raised explicitly |
| 82 | 13.3, pp. 397–399 | Discretization | The state after the check is a sum of terms “syndrome $\otimes$ Pauli error on $\lvert\psi\rangle$” | Measuring the syndrome itself selects one of the errors $I,X,Y,Z$; the randomness goes into the spare qubits, which are reset |
| 83 | 13.3, pp. 399–400 | Arbitrary noise | $\Phi(\sigma)=\sum_jA_j\sigma A_j^\dagger$ | The same idea for any channel, details omitted |
| 84 | 14.1, pp. 401–406 | Pauli operations as measurements | $XY=-YX$, $XY=iZ$; weight of an operation; $Z=\lvert0\rangle\langle0\rvert-\lvert1\rangle\langle1\rvert$, outcomes $+1$ and $-1$; $Z\otimes Z$ | Measuring $Z\otimes Z$ does not destroy a Bell state, although measuring the qubits one at a time does |
| 85 | 14.1, pp. 406–408 | A circuit for non-destructive measurement | Spare qubit in $\lvert+\rangle$, a controlled operation, $H$ (figs. 14.1–14.4) | For $Z\otimes Z$ the circuit simplifies to the parity check from lesson 13 |
| 86 | 14.2, pp. 409–412 | The repetition code again | $(Z\otimes Z\otimes I)\lvert\psi\rangle=\lvert\psi\rangle$, $(I\otimes Z\otimes Z)\lvert\psi\rangle=\lvert\psi\rangle$; “stabilizer generators”; a $\pm1$ “generator — error” table | The syndrome depends only on whether the error commutes with the check; the state itself does not matter |
| 87 | 14.2, pp. 412–414 | Syndromes partition the space | 8 dimensions = 4 subspaces of 2 (fig. 14.6); $X\otimes X\otimes X$ as a logical $X$ | A 2×2 square diagram |
| 88 | 14.3, pp. 414–421 | Stabilizer codes | Three conditions; generators of the Shor, Steane and five-qubit codes; notation without $\otimes$ (strings like `ZZIIIIIII`); dimension $2^{n-r}$ | Each generator “takes away” one qubit |
| 89 | 14.3, pp. 422–431 | Clifford gates, distance, choice of correction | $UPU^\dagger=\pm Q$; the notation $[\![n,m,d]\!]$; minimum-weight correction, errors of weight up to $(d-1)/2$ are corrected | Three cases of an error: harmless, undetected, detected; finding the best correction in general is computationally hard |
| 90 | 15.1, pp. 434–445 | CSS codes | The classical Hamming code $[7,4,3]$; checks made only of $Z$ and only of $X$ | The Steane code is the Hamming code for bits plus the same code for phases |
| 91 | 15.2, pp. 445–458 | The toric code | An $L\times L$ lattice on a torus, $2L^2$ qubits on the edges; checks on four qubits each: around a plaquette and around a vertex; $[\![2L^2,2,L]\!]$ | The torus as the screen of an old video game; only the ends of an error chain are visible; a small loop is harmless, a loop around the torus is a logical error; correction connects the ends by shortest paths |
| 92 | 15.3, pp. 459–463 | Other families | Surface code, color code $[\![19,1,5]\!]$, gross code $[\![144,12,12]\!]$ | An overview with one or two sentences per family |
| 93 | 16.1, pp. 466–469 | What can break | Independent random noise as a model; “gadgets” and correction blocks | Example — the teleportation circuit: everything breaks except the classical computations; logical qubits are never decoded |
| 94 | 16.2, pp. 469–474 | Error propagation | CNOT identities, a chain of CNOTs (figs. 16.3–16.4); transversal gates; the Eastin–Knill theorem (without proof) | Even an ideal CNOT turns one error into two; a “qubit-to-qubit” gate between blocks does not multiply an error within a block |
| 95 | 16.2, pp. 475–480 | Magic states and syndrome measurement | $T\lvert+\rangle$; distillation; cat state $\frac{1}{\sqrt2}(\lvert0^n\rangle+\lvert1^n\rangle)$ | The $T$ gate is replaced by a state prepared in advance; the check circuit itself also makes errors |
| 96 | 16.3, pp. 480–484 | The threshold theorem | Threshold $p_{th}$; circuit size $O(N\log^cN)$; the series $p\to Cp^2\to(Cp)^3p\to\dots\to(Cp)^{2^k-1}p$ | The code is nested in itself $k$ times: below the threshold the error falls doubly exponentially; the threshold estimate for surface codes is on the order of 0.1–1% |

## Notation ladder

By the start of lesson 5, the source's reader knows kets, the tensor product, gate matrices, $\lvert\pm\rangle$, CNOT, the notation $\langle\psi\rvert$, and the Qiskit qubit ordering (the top wire is the rightmost ket). After that, symbols appear as follows.

1. $\Sigma=\{0,1\}$ and $f:\Sigma^n\to\Sigma^m$ (5.1, p. 129). One sentence; function notation is assumed known.
2. $\oplus$ for strings and the gate $U_f\lvert y\rangle\lvert x\rangle=\lvert y\oplus f(x)\rangle\lvert x\rangle$ (5.1, p. 132). Half a page and a figure; example $001\oplus101=100$.
3. $(-1)^{f(x)}$ as a factor in front of a ket (5.2, pp. 135–136). Introduced by a calculation on the page, then another page of the “second look” via $X^c$ and the eigenvector $\lvert-\rangle$.
4. $H^{\otimes n}$ and the sum $\sum_{y\in\Sigma^n}$ (5.3, p. 140). About a page: first one qubit, then a product of brackets, then the collapsed sum.
5. The binary dot product $x\cdot y$ (5.3, p. 142). Two definitions and a verbal interpretation (“the parity of the bits of $x$ at the positions where $y$ has ones”), a third of a page.
6. $0^n$ — the all-zeros string (5.3, p. 145). One sentence.
7. The preimage $f^{-1}(\{z\})$ and $\mathrm{range}(f)$ (5.4, p. 150). A paragraph with a warning not to confuse it with the inverse function.
8. $\lg(N)$, $\mathrm{size}(C)$, $t(n)$, $O(\cdot)$ (6.2, pp. 162–172). $O(\cdot)$ takes a page with a formal definition.
9. $R^\dagger$ for a circuit run backwards, and spare qubits $\lvert0^k\rangle$ (6.3, p. 181).
10. The spectral decomposition $M=\sum_k\lambda_k\lvert\psi_k\rangle\langle\psi_k\rvert$ and $\lvert\lambda\rvert=1$ (7.1, pp. 186–188). Three pages with two examples.
11. $e^{2\pi i\theta}$ with $\theta\in[0,1)$ — phase as a fraction of a turn (7.1, p. 189). A paragraph and a remark about the circle.
12. The binary fraction $\theta=0.a_1a_2a_3\dots$ (7.2, pp. 193–195).
13. $\omega_N=e^{2\pi i/N}$ with seven numerical examples (7.2, pp. 201–202), immediately followed by $\mathrm{QFT}_N$. Matrices are written out up to $8\times8$.
14. $P_\alpha$ and the controlled phase (7.2, p. 204).
15. $\mathbb{Z}_N$, $\mathbb{Z}_N^*$, congruence modulo $N$, order $r$ (7.3, pp. 216–218). Two pages with tables.
16. $M_a$, $\lvert\psi_j\rangle$, $\omega_r$ (7.3, pp. 218–220).
17. $Z_f$, $Z_{\mathrm{OR}}$, $G$ (8.2, pp. 234–236).
18. $\lvert A_0\rangle$, $\lvert A_1\rangle$, $\lvert u\rangle$, the notation $\lvert S\rangle$ for the equal superposition over a set (8.3, p. 238).
19. The projector-reflection $2\lvert u\rangle\langle u\rvert-I$ and the angle $\theta=\arcsin\sqrt{\lvert A_1\rvert/N}$ (8.3, pp. 240–242).

Part III (briefly):

20. $\rho$, $\mathrm{Tr}$, $\rho\ge0$, $\lvert\psi\rangle\langle\psi\rvert$ (9.1, pp. 256–261).
21. $p\rho+(1-p)\sigma$ and $\tfrac12I$ (9.2, pp. 262–264).
22. The angles $\theta,\varphi$ and the expansion over $\sigma_x,\sigma_y,\sigma_z$ (9.3, pp. 269–271).
23. The partial trace $\mathrm{Tr}_B$ (9.4, pp. 279–282).
24. The channel $\Phi$, the noise parameter $\varepsilon$ (10.1, pp. 288–296).

Part IV:

25. $0\mapsto000$ and majority decision (13.1, p. 374). One paragraph, no prior knowledge needed.
26. The error probability $p$ and $3p^2-2p^3$ (p. 375). Derivation in one paragraph and a plot.
27. $\alpha\lvert000\rangle+\beta\lvert111\rangle$ (p. 376). A paragraph and a circuit; relies on CNOT.
28. The syndrome as a two-bit string (p. 378). The term itself is introduced in one sentence, but it is surrounded by two pages of circuits.
29. $I\otimes X\otimes I$ as “$X$ on the middle qubit” appears in a table without separate explanation.
30. $\lvert{+}{+}{+}\rangle$, $\lvert{-}{-}{-}\rangle$ (p. 381).
31. The Shor encoding with the factor $\frac{1}{2\sqrt2}$; “block”, “inner” and “outer” code (p. 385).
32. $XZ=-ZX$ and $Y=iXZ$ (pp. 392, 394); “logical” and “physical” qubit (p. 395) — in passing.
33. $U=\alpha I+\beta X+\gamma Y+\delta Z$ (pp. 396–398). Density matrices and channels are already needed here; about three pages.
34. Outcomes $\pm1$ instead of 0 and 1, “observable”, weight (14.1, pp. 402–406). About five pages, with the spectral theorem.
35. $(Z\otimes Z\otimes I)\lvert\psi\rangle=\lvert\psi\rangle$ and “stabilizer generators” (pp. 409–410). By this point the reader has already seen the same check as a circuit.
36. Strings like `ZZIIIIIII` (p. 417), $2^{n-r}$ (p. 420), $[\![n,m,d]\!]$ (p. 426; the author's middle letter is $m$, not the usual $k$).
37. $[7,4,3]$ (p. 435), $[\![2L^2,2,L]\!]$ (p. 456).
38. $p_{th}$, $Cp^2$, $(Cp)^{2^k-1}p$ (16.3, pp. 480–483).

General observation: the author spares no space on intermediate calculations (every equality stands on its own line), but explains a new symbol in one or two sentences and counts on mathematical preparation. For our reader, each of rungs 3–5, 11–13 and 18–19 will have to be unfolded into a separate picture.

## Explanatory moves worth taking

### Algorithms

1. [[Oracle]] → the author first draws an ordinary “input → computation → output” circuit, and next to it a circuit where the input is hidden and accessible only through questions (figs. 5.1–5.2, pp. 128–129), and compares it to the Delphic oracle. Right there four simple question problems are listed (OR, parity, minimum, unique search, p. 130). It works because “number of questions” is an understandable measure, and the reader sees the problem before the quantum circuit. → Chapter 10, introduction; the same frame will be useful in chapter 11.
2. [[Oracle]] → a separate caveat: building the oracle does not count, the model is theoretical (p. 133); later it is shown that the oracle can be assembled from an ordinary classical circuit (6.3, pp. 181–183). It works because it removes the skeptic's main question, “who will build this black box?” → Chapter 10 (sidebar), chapter 11.
3. [[Deutsch–Jozsa algorithm]] → entry into the topic through the one-bit case: a table of the four functions, the problem as the parity of two bits $f(0)f(1)$, the argument “one bit says nothing about parity” (5.2, pp. 133–134). It works because the classical impossibility is proved in two lines. → Chapter 10, first scene.
4. [[Phase]] → “phase kickback”: the gate writes the answer into the bottom qubit, but the top one changes. The author first shows this by calculation and pauses on the surprise (“Something interesting just happened!”, 5.2, p. 136), then gives a second look: if the bottom qubit is in $\lvert-\rangle$, then $X$ merely multiplies it by $-1$, and the sign moves over to the top one (pp. 136–137). It works because the same trick later serves in Deutsch–Jozsa, phase estimation and Grover. → Chapter 10 (the main move), repeated in chapters 11 and 12.
5. [[Interference]] → in Deutsch–Jozsa a single probability is computed — “all zeros”. It equals the square of the average of the signs $(-1)^{f(x)}$: for a constant function the signs add up, for a balanced one they cancel (5.3, p. 141). It works because all of the interference is reduced to a sum of pluses and minuses, which can be shown with bars. → Chapter 10.
6. [[Deutsch–Jozsa algorithm]] → an honest estimate of the advantage: deterministically $2^{n-1}+1$ questions, but a randomized classical algorithm with 11 questions errs less than once in a thousand (pp. 141–142). It works because the reader is not promised too much. → Chapter 10, summary.
7. [[Deutsch–Jozsa algorithm]] → the same circuit, unchanged, solves the Bernstein–Vazirani problem: it finds the hidden string $s$ with one question instead of $n$ (5.3, pp. 142–145). It works like a “guess the number” game: the result is not “yes or no” but a whole string. → Chapter 10, second scene or a problem.
8. [[Shor's algorithm]] → Simon's problem as a bridge: the function glues inputs in pairs $x$ and $x\oplus s$; an eight-row example table (p. 148); each run gives a random string $y$ with $y\cdot s=0$, and $s$ is found classically from several runs (pp. 152–154). It works because here, for the first time, one sees the pattern “the quantum part gives hints, the classical part assembles the answer”, and the advantage is already exponential. → Chapter 12 (sidebar “where the idea comes from”) or “What comes next”.
9. [[Shor's algorithm]] → a hard and an easy problem side by side: factor a number and find a GCD. Experiment: 12 factors instantly, a 46-digit number with a noticeable delay, RSA1024 has still not been factored; the GCD of numbers longer than RSA1024 is computed instantly (6.1, pp. 156–160). It works because the hardness is shown by experiment, not by definition. → Chapter 12, introduction; partly chapter 0.
10. [[Universal gate set]] → the cost of a computation as the number of gates; schoolbook column addition is assembled from gates and gives $21n-11$ (6.2, pp. 169–171). It works because “polynomial or exponential” grows out of a familiar action. → Chapter 12 (sidebar on cost), chapter 15.
11. [[Quantum circuit]] → cleaning up garbage: compute, copy the answer with CNOT gates, run the circuit backwards (6.3, pp. 181–182). The reason is stated directly: extra qubits spoil interference. → Chapter 11 or 12 (sidebar); link to chapter 14 — garbage acts like noise.
12. [[Phase]] → the warm-up to phase estimation: one control qubit, probabilities $\cos^2(\pi\theta)$ and $\sin^2(\pi\theta)$, a plot against $\theta$ (fig. 7.4, p. 193) and the interpretation “the measurement guesses the first binary digit of $\theta$”. A separate list says why each of the two $H$ gates is needed (pp. 193–194). It works because this is Deutsch's circuit with an arbitrary phase instead of the sign $\pm1$. → Chapter 12, first scene: a $\theta$ slider and two bars.
13. [[Phase]] → doubling: two $U$ in a row give $2\theta$, and multiplying by two shifts the binary point, so the same circuit guesses the second digit (pp. 194–195). It works because it explains why the powers $U^{2^k}$ appear in the general circuit. → Chapter 12.
14. [[Quantum Fourier transform]] → it is not defined from above but discovered: with two control qubits and $\theta\in\{0,\tfrac14,\tfrac12,\tfrac34\}$ one gets four mutually perpendicular states; the gate that turns them into 00, 01, 10, 11 is the inverse Fourier transform (pp. 197–199). Then a plot of the probabilities of the four outcomes against $\theta$ (fig. 7.10). It works because the new gate appears as the answer to a question already posed. → Chapter 12.
15. [[Quantum Fourier transform]] → the number $\omega_N$ as a step of $1/N$ of a turn around the unit circle, with examples (p. 201); the sum of points evenly spaced on the circle is zero (p. 204). → Chapter 12; fits well with the “clocks” from chapter 5.
16. [[Shor's algorithm]] → the order of a number shown on tables: multiplication in $\mathbb{Z}_6$, the orders of all elements for $N=21$ (pp. 216–217); multiplication by 2 modulo 15 as a permutation of fifteen kets (p. 218). The image for an eigenvector is an already fully mixed mixture that stirring does not change (“it’s already completely stirred so nothing changes”, 7.3, p. 219). → Chapter 12, the “circle of remainders” scene.
17. [[Shor's algorithm]] → a numerical example of precision: order 6, five control qubits give $5/32$, $32/5=6.4$, rounding gives 6; four qubits give $3/16$, $16/3\approx5.33$ and the wrong answer 5 (p. 223). It works because it shows why many qubits of precision are needed. → Chapter 12 (problem).
18. [[Shor's algorithm]] → no need to prepare an eigenvector: the number 1 is an equal sum of all the needed eigenvectors, and the circuit “chooses” one of them by itself (p. 226). → Chapter 12, for the curious.
19. [[Shor's algorithm]] → the last part is entirely classical: $(a^{r/2}-1)(a^{r/2}+1)=a^r-1$ is divisible by $N$, so the GCD of one of the brackets with $N$ gives a divisor; success in at least half of the attempts (pp. 227–229). → Chapter 12, finale. The source has no numerical example; we will have to make one ourselves.
20. [[Grover's algorithm]] → an honest introduction: the quadratic advantage is unlikely to give practical benefit soon, but advantages of the same order are given by quicksort and the fast Fourier transform (pp. 231–232). → Chapter 11, introduction and summary.
21. [[Grover's algorithm]] → the whole state lives in the plane of two vectors: “all non-solutions equally” and “all solutions equally”; the initial equal superposition sits at a small angle $\theta$ to the first (pp. 238–239, 243). It works because $2^n$ dimensions are reduced to an arrow on a plane. → Chapter 11, main scene.
22. [[Grover's algorithm]] → a step of the algorithm is two reflections: about the axis of non-solutions (this is the query to the oracle) and about the initial arrow; together they give a rotation by $2\theta$ (figs. 8.4–8.6, pp. 243–245). → Chapter 11, main scene.
23. [[Grover's algorithm]] → “don't overshoot”: a table of success for one solution (for $N=4$ success is certain, p. 247) and a table of failure when there are four solutions but the number of steps is chosen as for one (p. 249). It works because it breaks the expectation “the more steps, the better”. → Chapter 11, second scene and problems.
24. [[Grover's algorithm]] → the remark $Z_{\lnot f}=-Z_f$: the algorithm does not care which group is called the solutions (p. 239). → Chapter 11, footnote.

### Noise and error correction

25. [[Error correction]] → the classical repetition code with voting, the formula $3p^2-2p^3$ and a plot of two curves (13.1, pp. 374–375). It works because one immediately sees for which $p$ the code helps. → Chapter 14, first scene.
26. [[No-cloning]] → right after the encoding circuit it is said that $\alpha\lvert000\rangle+\beta\lvert111\rangle$ is not three copies of the state (pp. 376–377). The question is removed before the reader asks it. → Chapter 14, link to chapter 9.
27. [[Measurement]] → first the bad path is shown (measure the three qubits and lose $\alpha$ and $\beta$), then the good one: measure only the parity of pairs via spare qubits. The same circuit is redrawn for each position of the error (figs. 13.3–13.5, pp. 377–379), so the syndrome table is assembled from pictures. → Chapter 14, main scene: the reader flips a qubit and sees the syndrome.
28. [[Z gate]] → the blind spot: a phase flip on any of the three qubits turns the code into a correct encoding of a different state, the syndrome stays silent, and the code even does harm (pp. 380–381). The cure is the same code wrapped in a layer of $H$ (p. 381). → Chapter 14.
29. [[Error correction]] → the Shor code as nesting: three blocks of three qubits, bit flips are searched for within a block, phase flips between blocks (13.2, pp. 385–391). → Chapter 14.
30. [[Error correction]] → the running question “is it worth it?”: for each code the failure probability with and without the code is compared; for the Shor code the gain starts only below $p\approx0.0323$ (pp. 394–396). The same question leads to the threshold in lesson 16. → Chapter 14, the backbone of the chapter.
31. [[Error correction]] → discretization: the objection “there are infinitely many errors” is raised explicitly, then any error is decomposed into $I,X,Y,Z$, and the syndrome measurement selects one of them (13.3, pp. 396–399). → Chapter 14; we show this on the sphere: a small rotation of the arrow becomes, after the check, either “nothing” or a full flip.
32. [[Error correction]] → lesson 14 retells lesson 13 in another language: a parity check is a measurement of $Z\otimes Z$; the $\pm1$ table shows that the syndrome depends only on the error, not on the state (pp. 409–412). → Chapter 14, for the curious.
33. [[Error correction]] → the toric code in pictures: qubits on the edges of a lattice, only the ends of an error chain light up, a small loop is harmless, a loop around the torus is a logical error (15.2, pp. 445–458). An almost ready-made interactive scene. → Chapter 14 or 15.
34. [[CNOT]] → an ideal CNOT multiplies errors: two circuit identities and a chain of CNOTs (16.2, pp. 469–471). → Chapter 14, sidebar “why this is hard”.
35. [[Error correction]] → the threshold in three steps of arithmetic: $p\to Cp^2\to(Cp)^3p\to(Cp)^7p$ (16.3, pp. 482–483). Below the threshold each level of nesting sharply improves things; above it, makes them worse. → Chapter 14, finale.
36. [[Decoherence]] → mixture versus superposition: the half-sum of vectors is not a valid state, but the half-sum of matrices is; a coin between $\lvert0\rangle$ and $\lvert1\rangle$ and a coin between $\lvert+\rangle$ and $\lvert-\rangle$ are indistinguishable (9.2, pp. 262–264). → Chapter 14, without matrices: through an experiment with measurements.
37. [[Bloch sphere]] → a mixed state is a point inside the ball; the center of the ball is complete uncertainty and the midpoint of any diameter (9.3, pp. 273–274). → Chapter 14: the arrow gets shorter. The shrinking picture itself we will have to build ourselves.
38. [[Decoherence]] → noise as a rare random error: with probability $1-\varepsilon$ nothing, with probability $\varepsilon$ damage; dephasing is a random $Z$, depolarization is a random $X$, $Y$ or $Z$ (10.1–10.2, pp. 293–305). A direct bridge to codes. → Chapter 14.
39. [[Decoherence]] → noise as a leaked copy: a CNOT transfers the qubit's value to a spare qubit, the spare is discarded, the superposition disappears (10.2, fig. 10.3). → Chapter 14; link to chapters 2 and 7.
40. [[Entanglement]] → half of a Bell pair is complete uncertainty: Bob has flown away, Alice is left with $\tfrac12I$ (9.4, pp. 279–280). Links entanglement with noise without new math. → Chapter 14 (or the end of chapter 8).

## Misconceptions and caveats

Algorithms:

- The query model does not describe practical computation; it is a laboratory of ideas (“like a Petri dish for quantum algorithmic ideas”, lesson 5, p. 127).
- The number of queries is not the running time: the cost of building the oracle and the other gates is not counted (5.1, pp. 129, 133).
- The Deutsch–Jozsa advantage is exponential only against deterministic algorithms; a randomized classical algorithm solves the problem with a few questions (5.3, p. 142).
- The “Bernstein–Vazirani algorithm” is the same Deutsch–Jozsa algorithm; what was new was the problem (p. 145).
- Simon's problem has no practical meaning and was contrived for a quantum computer; the author says so directly (5.4, p. 147).
- Fast computers do not solve every problem; but the impossibility of factoring quickly on a classical computer has not been proved either (6.1, pp. 156, 160).
- Input size is the length of the number's representation, not the number itself (6.2, p. 162).
- “Polynomial” does not mean “practical”; it is a rough approximation (p. 175).
- Universality of a gate set says nothing about cost; most unitary operations are very expensive (p. 164).
- A quantum circuit for a classical function neither speeds it up nor inverts it: the reversible version also needs a circuit for $f^{-1}$ (6.3, p. 184).
- The phase $\theta$ lives on a circle: 0.999 is close to 0 (7.1, p. 190).
- Phase estimation is not always cheap: in general the cost grows exponentially with the number of control qubits; in Shor it is saved by classical exponentiation (pp. 209–210, 222).
- Shor himself did not describe the algorithm via phase estimation; it is a way of explaining it (7.3, p. 214). The quantum part is needed only for order finding.
- A single run may not give an answer: the case $k=0$, common divisors of $k$ and $r$, and an odd order get in the way (pp. 225, 228).
- Grover does not “check all options at once”: it is a repeated rotation, and extra repetitions spoil the result (8.4, p. 249).
- Grover gives a quadratic, not an exponential, advantage, and faster is impossible — this is proved (8.5, p. 252).

Noise and errors:

- Encoding a qubit is not copying it (13.1, pp. 376–377).
- An error cannot be found by direct measurement: the state would be destroyed (p. 377).
- A code can do harm: the repetition code for phase errors, the Shor code above the break-even point (pp. 380–381, 394–396).
- Errors need not be exactly $X$ or $Z$; correcting $X$ and $Z$ nevertheless covers any error (13.3, pp. 396–399).
- The syndrome does not always name the error uniquely, and that does no harm (p. 390).
- Measuring $Z\otimes Z$ is not the same as measuring each qubit (14.1, p. 406).
- Independent noise is a simplification; real errors are correlated (16.1, pp. 467–468).
- Even an ideal gate spreads errors (16.2, p. 470).
- The threshold theorem is theoretical: the proof does not give a practical recipe (16.3, p. 481).
- The same density matrix is produced by different mixtures, and they cannot be told apart; a diagonal matrix does not mean the system is “classical” (9.2, pp. 264–268).
- The Bloch sphere works only for one qubit (9.3, p. 269).

## Problems and exercises

The reviewed lessons have no exercises or self-check questions. There are worked examples and short Python code snippets (only in 6.1). Below are examples that are easy to turn into problems.

1. The four functions of one bit: which are constant, which are balanced; why one classical question is not enough (5.2, pp. 133–134).
2. A two-bit function equal to 1 only on input 11: show that it is neither constant nor balanced (5.3, p. 139).
3. How many random questions are needed to tell a constant function from a balanced one with error below 0.1%? The source's answer: 11 (p. 142).
4. From the table of Simon's function on eight inputs, find the hidden string $s$ (5.4, p. 148).
5. Count the gates in an adder of two $n$-bit numbers (6.2, pp. 169–171).
6. Find the order of each number coprime to 21 (7.3, p. 217); write out where multiplication by 2 modulo 15 sends the numbers 0–14 (p. 218).
7. The order is 6. What answer will phase estimation give with five and with four control qubits, and what comes out after rounding (p. 223)?
8. Grover: find the number of steps for $N=4,8,16$ and the success probability; explain why success is certain for $N=4$ (8.4, p. 247). Follow-up: what happens if there are four solutions but the number of steps is chosen as for one (p. 249).
9. Derive $3p^2-2p^3$ and find for which $p$ the repetition code helps (13.1, p. 375). From the syndrome 00, 01, 11, 10, name the flipped qubit (p. 378).
10. Continue the series $Cp^2,\ (Cp)^3p,\ (Cp)^7p,\dots$ and explain what happens when $Cp<1$ and when $Cp>1$ (16.3, p. 483).

## Language and tone

The author writes in the first person plural (“we will consider”, “let's”) and leads the reader in an even lecturer's voice. Sentences are of medium length, often with a caveat at the end. Humor is rare and dry: the name of the function $g$ is explained as “it’s short for garbage” (6.3, p. 181); there is advice not to run the factoring of RSA1024 because it will not finish in our lifetime (p. 158). The lessons on errors have even fewer lively moments: a donut and the screen of an old video game in the section on the torus, and in the introduction “you can literally ruin it just by looking at it” (lesson 13, p. 373).

Terms are introduced at the moment of first use, in one sentence, without preparation. Each section opens with a plan and says in advance what is bad about the next step and why it is needed anyway. There are many formulas: in the analyses of algorithms, 5–10 displayed formulas per page; in lesson 6 and lesson 16 there are almost none — there it is text and circuits. Problems are framed as “Input — Promise — Output”.

The transition from picture to formula works like this: first the circuit, with points in time marked on it, then the state vector for each point. Illustrative pictures (plots of probabilities against $\theta$, Grover's two reflections, the arc and chord) come after the calculations and explain a result already obtained. The exception is phase estimation: there the plots stand in the middle of the warm-up and drive the reasoning.

What to adopt: the ladder from the small case to the general one; the habit of asking after each algorithm “how is this done classically, and is the advantage large?”; honest caveats about practical benefit; the “bad path → good path” order in the lesson on errors; numerical tables instead of general estimates. What not to adopt: the order “calculation, then picture” (we need the reverse); the density of formulas; the Qiskit qubit ordering, which makes the top wire the rightmost ket; the reliance on the spectral theorem and density matrices.

## What the source lacks or does weakly

- No exercises and no experiments for the reader; the whole text is a lecture.
- No physics: the lessons on algorithms and errors do not name noise sources, $T_1$ and $T_2$ times, gate fidelities, devices, or the number of physical qubits per logical one. The word “decoherence” appears only a handful of times and only as an explanation.
- No amplitude damping, and no noise evolving in time at all; channels are applied in one step.
- No picture of the Bloch ball shrinking under noise, and no general formula for a point inside the ball.
- Shor: not a single complete numerical example from the number to its factors (no familiar “15 = 3 · 5”); continued fractions are given only as a ready-made fact; there is almost no “period of a function” intuition — the author goes through eigenvalues, not through the periodicity of $a^x \bmod N$.
- Grover: no popular picture of “amplitude bars, reflection about the mean”; the phrase “inversion about the mean” does not appear in the text. No example of a meaningful search problem.
- Deutsch–Jozsa: no picture of interference, only sums of signs.
- No variational algorithms, simulation of quantum systems, or overview of applications; when algorithms will become useful is discussed in two paragraphs (pp. 176, 231–232).
- The years when algorithms and codes were discovered are hardly mentioned in the main text (the exception is the toric code, 1997, p. 445).
- Error correction: no everyday analogy for the syndrome; repeated rounds of checks and errors of the measurement itself are touched on in one section (pp. 479–480).
- For our reader, lessons 14 and 9–12 are too heavy: ideas are taken from them, but not the exposition.

## What to take into our chapters

| Our chapter | What we take | Place in the source |
| --- | --- | --- |
| 0 Why a quantum computer | The pair “GCD is easy, factoring is hard” and the RSA1024 story as an example of a problem an ordinary computer is powerless against | 6.1, pp. 156–160 |
| 8 Entanglement | Half of a Bell pair on its own looks like a completely random qubit | 9.4, pp. 279–280 |
| 10 Deutsch–Jozsa | The frame “the input is hidden, we count questions” and the four simple problems; the one-bit case with the table of four functions; phase kickback as the main move; the probability of “all zeros” as a sum of signs; an honest comparison with a randomized algorithm; the Bernstein–Vazirani problem as a second scene | 5.1–5.3, pp. 127–145 |
| 10 (sidebar) or 15 | Simon's problem as the first exponential advantage and the ancestor of Shor's algorithm | 5.4, pp. 146–154 |
| 11 Grover | An honest introduction about usefulness; the sign-flipping oracle; the “solutions — non-solutions” plane; two reflections give a rotation by $2\theta$; the number of steps $\lfloor\frac{\pi}{4}\sqrt N\rfloor$; tables of success and of failure with extra steps; the case of several solutions; optimality | Lesson 8, pp. 231–252 |
| 11, 12 (sidebar) | The oracle can be assembled from an ordinary circuit; garbage must be cleaned up, or it spoils interference | 6.3, pp. 177–183 |
| 12 Shor | An introduction through the hardness of factoring; cost as the number of gates and “polynomial versus exponential”; the warm-up to phase estimation (one qubit, doubling, two qubits); the Fourier transform as a gate that distinguishes four phases; $\omega_N$ as a step around the circle; the order of a number on the tables for $\mathbb{Z}_{21}$ and $N=15$; the example with order 6 and precision; the classical finale via GCD | 6.1–6.2, pp. 156–176; lesson 7, pp. 185–229 |
| 13 Hardware | Almost nothing; only the argument for why fault tolerance needs gates between neighbors and small checks (toric and surface code) | 15.2–15.3, pp. 445–463 |
| 14 Noise and error correction | Noise as a rare random $X$, $Z$ or both; dephasing as a leaked copy; the arrow inside the ball and the center of the ball; the repetition code with the plot of $3p^2-2p^3$; “this is not copying”; a parity check instead of measurement and the syndrome table; blindness to phase flips and the code in the $\lvert\pm\rangle$ basis; the Shor code as three blocks of three; the break-even point of 3.23%; discretization of errors; the threshold via the series $p\to Cp^2\to\dots$ and the 0.1–1% estimate | 9.2–9.3, pp. 262–274; 10.1–10.2, pp. 288–305; lesson 13, pp. 373–400; 16.2–16.3, pp. 469–484 |
| 14 (for the curious) or 15 | Checks as measurements of $Z\otimes Z$; the toric code in pictures; why CNOT multiplies errors; magic states in one sentence | 14.1–14.2, pp. 401–414; 15.2, pp. 445–458; 16.2, pp. 469–480 |
| 15 What comes next | Which advantages count as interesting (exponential versus quadratic); amplitude amplification as a generalization of Grover; code families | 6.2, p. 176; 8.5, p. 252; 15.3, pp. 459–463 |
