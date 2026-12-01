---
tags: [chapter]
number: 12
part: IV. Algorithms
status: not written
---
# 12. Shor (Russian: «Шор»)

## Chapter question

What do breaking a cipher and a musical chord have in common?

At first glance, nothing: one is about numbers and locks, the other about sound. The reader has no ready answer, because the connection runs through a concept that never comes up in talk about ciphers: the period, that is, repetition. The cipher breaks if you find the step at which a certain sequence of numbers repeats, and finding the step of a repetition is exactly what the ear does with a chord.

## Grounding

- [[Phase]]: an amplitude is a clock hand with a length and an angle; multiplying by a phase turns the hand (chapter 4).
- [[Interference]]: hands are added “tail to head”; hands pointing the same way give a long hand, hands pointing in different directions cancel each other (chapter 5).
- [[Born rule]]: the chance equals the square of the hand's length (chapters 2 and 4).
- [[Two qubits]] and [[Entanglement]]: measuring one part leaves of the other only what agrees with the result (chapters 7–9).
- [[Oracle]]: a box that is asked a question in superposition (chapter 10).
- From chapter 11: an algorithm does not read all the answers; it moves amplitude toward the desired outcomes.

## What the reader takes away

1. Powers of a number modulo something go around in a circle. The length of the circle is the period $r$; if you know it, the factors of the number are found in three steps.
2. In [[Shor's algorithm]] the quantum computer is needed for exactly one thing: finding the period. It prepares a “comb” with step $r$, and the [[Quantum Fourier transform|Fourier transform]] turns the step into something that can be measured, just as the ear turns the trembling of the air into notes.
3. This is the only algorithm in the book with a large practical consequence: the RSA cipher rests on the difficulty of factoring. A machine of the required size does not exist yet, but replacement ciphers are already being deployed.

## Line of exposition

| Step | What is in the scene or picture | What we say | What notation appears |
| --- | --- | --- | --- |
| 1 | Two numbers multiply instantly; the reverse arrow “factor” spins a counter of trials | Multiplying is easy, factoring back is hard, and the cipher stands on this | $N=p\cdot q$ |
| 2 | Trial division for 15, then for a 20-digit number, then a strip “617 digits” | The usual way is to try divisors; for long numbers even the best known methods do not finish in time | — |
| 3 | A clock with 15 marks. The hand is at 1; a button “multiply by 7” | We count around the circle: after 14 comes 0 again, just as after 12 o'clock comes 1 again | $49 \bmod 15=4$ |
| 4 | **Bet.** Press “multiply by 7” again and again: 1, 7, 4, 13… What comes next? | The sequence returned to 1 and went around the circle | table of $7^x \bmod 15$ |
| 5 | Table of powers: every fourth row is highlighted | The number of steps until the return is called the period | $a^r \bmod N=1$, period $r$ |
| 6 | Breakdown: $r=4$, half is 2, $7^2 \bmod 15=4$, neighbors 3 and 5 | The factors come out of the period in three steps | $(4-1)(4+1)=15$ |
| 7 | Slider $a$ for $N=15$ and $N=21$: where the period is even and the breakdown works, and where it does not | Not every $a$ works; then another one is taken | — |
| 8 | Table of powers for a long $N$: the scrollbar runs off the screen | All the difficulty is in finding the period: the table can be almost as long as the number itself | — |
| 9 | Oscillogram of a chord → three peaks on a scale of notes | The ear pulls notes out of one complex wave; this is the Fourier transform | the words “Fourier transform” |
| 10 | Two registers. The first holds all $x$ from 0 to 15, the second $7^x \bmod 15$. We measure the second: we get 4. The first is left with 2, 6, 10, 14 | What remains is a comb: the teeth go with a step equal to the period | $\tfrac12\bigl(\lvert2\rangle+\lvert6\rangle+\lvert10\rangle+\lvert14\rangle\bigr)$ |
| 11 | **Bet.** Let us measure the comb right now. Will we learn the period? 1000 runs: a new shift each time, a single tooth | One measurement gives one tooth, and the shift is different each time, so the step is not visible | — |
| 12 | Phase spiral: for a trial number $k$ each tooth is given a clock hand turned by $\tfrac{x\cdot k}{16}$ of a turn; the hands are added tail to head. Slider $k$ | For a “hitting” $k$ all hands point the same way; for the others they cancel | a turn of $\tfrac{x\cdot k}{16}$ of a turn |
| 13 | Probability bars after the transform: peaks at 0, 4, 8, 12, 25% each | The peaks stand with step $\tfrac{16}{r}$; from the position of a peak we find $r$ | $\tfrac{k}{16}=\tfrac{\text{integer}}{r}$ |
| 14 | An RSA lock and a scale: “longest factored by ordinary means: 829 bits”, “keys today: 2048”, “quantum: 15 and 21” | The threat is real, but the machine does not exist yet; ciphers are already being changed | — |

## Formulas in order

### 1. Counting around a circle: $49 \bmod 15=4$

- **Read as:** “forty-nine modulo fifteen equals four”.
- **Symbols:** $\bmod$ means “the remainder after division by”; 15 is the number of marks on the clock.
- **Scene:** step 3, a clock with 15 marks.
- **What it means:** we counted 49 marks around a circle of 15 and stopped at the fourth.
- **Example:** $49=3\cdot15+4$. On an ordinary clock: $15 \bmod 12=3$, fifteen hundred hours is three in the afternoon.

### 2. Table of powers

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $7^x \bmod 15$ | 1 | 7 | 4 | 13 | 1 | 7 | 4 | 13 | 1 |
| $2^x \bmod 7$ | 1 | 2 | 4 | 1 | 2 | 4 | 1 | 2 | 4 |

- **How to compute:** each next number is the previous one multiplied by $a$, taking the remainder. $7\cdot7=49\to4$; $4\cdot7=28\to13$; $13\cdot7=91\to1$ (because $91=6\cdot15+1$).
- **Scene:** steps 4–5.

### 3. Period: $a^r \bmod N=1$

- **Read as:** “a to the power r modulo N equals one”.
- **Symbols:** $N$ is the number we are factoring; $a$ is a number we choose that has no common divisors with $N$; $r$ is the period: the smallest number of steps after which the sequence of powers returns to 1.
- **Scene:** step 5, highlighted table rows.
- **What it means:** after $r$ multiplications everything starts over.
- **Example:** $7^4 \bmod 15=1$, period $r=4$. $2^3 \bmod 7=1$, period $r=3$.

### 4. From the period to the factors

$$\bigl(a^{r/2}-1\bigr)\bigl(a^{r/2}+1\bigr)\ \text{is divisible by}\ N$$

- **Read as:** “a to the power r over two minus one, times a to the power r over two plus one, is divisible by N”.
- **Symbols:** $a^{r/2}$ is the number halfway around the circle (an even $r$ is needed).
- **Scene:** step 6.
- **What it means:** the number $N$ divides the product of the two neighbors of the “half power”, which means its factors are hidden in these neighbors.
- **Where it comes from:** $a^r-1$ is divisible by $N$ by the definition of the period, and $a^r-1=(a^{r/2}-1)(a^{r/2}+1)$ is a difference of squares.
- **Example ($N=15$, $a=7$):**
  1. The period $r=4$ is even.
  2. Half power: $7^2 \bmod 15=4$.
  3. Neighbors: $4-1=3$ and $4+1=5$. Product $3\cdot5=15$.
  4. The common divisor of 3 and 15 is 3; the common divisor of 5 and 15 is 5. Answer: $15=3\cdot5$.
- **When it fails:** the period is odd, or the half power equals $N-1$. Example: $a=14$, sequence $1,14,1,\ldots$, $r=2$, half power $14=15-1$; the neighbors 13 and 15 give divisors 1 and 15, nothing new. Then another $a$ is taken. For $N=15$ the values $a=2,4,7,8,11,13$ work, and only $14$ does not.

### 5. The comb

$$\tfrac12\bigl(\lvert2\rangle+\lvert6\rangle+\lvert10\rangle+\lvert14\rangle\bigr)$$

- **Read as:** “one half times the sum of ket two, ket six, ket ten, ket fourteen”.
- **Symbols:** the numbers in the kets are values of $x$ written with four qubits (from 0 to 15); $\tfrac12$ is the amplitude of each.
- **Scene:** step 10.
- **What it means:** the first register is left with those $x$ for which $7^x \bmod 15=4$; they go in steps of four, that is, in steps of the period.
- **Example:** if the second register gave 13, the comb would be $3,7,11,15$: the same step, a different shift.

### 6. The hand rule for the Fourier transform

$$\text{turn the hand of tooth } x \text{ by } \frac{x\cdot k}{16} \text{ of a turn; add the hands}$$

- **Read as:** “for a trial number k, we turn the hand of each tooth by x times k sixteenths of a turn and add them”.
- **Symbols:** $k$ is the outcome whose amplitude we compute (from 0 to 15); 16 is the number of register values; a turn is a full circle of the clock face.
- **Scene:** step 12, the phase spiral with slider $k$.
- **What it means:** the amplitude of outcome $k$ is the sum of the hands of all the teeth, each turned more the farther the tooth is.
- **Example (teeth 2, 6, 10, 14):**

| $k$ | Hand turns, in turns | Where they point | Sum | Chance |
| --- | --- | --- | --- | --- |
| 4 | $\tfrac12,\ 1\tfrac12,\ 2\tfrac12,\ 3\tfrac12$ | all at “half a turn” | long | 25% |
| 1 | $\tfrac18,\ \tfrac38,\ \tfrac58,\ \tfrac78$ | four directions, in a cross | zero | 0 |
| 2 | $\tfrac14,\ \tfrac34,\ 1\tfrac14,\ 1\tfrac34$ | two at “a quarter turn”, two at “three quarters”, opposite each other | zero | 0 |
| 0 | $0,\ 0,\ 0,\ 0$ | all at “zero” | long | 25% |

Peaks: $k=0,4,8,12$, 25% each; the other twelve outcomes have zero chance.

### 7. Reading the period

$$\frac{k}{16}=\frac{\text{integer}}{r}$$

- **Read as:** “k divided by sixteen equals an integer divided by r”.
- **Scene:** step 13.
- **What it means:** the peaks are spaced $\tfrac{16}{r}$ apart; reducing the fraction $\tfrac{k}{16}$, we read the period in the denominator.
- **Example:** $k=4$: $\tfrac{4}{16}=\tfrac14$, $r=4$. $k=12$: $\tfrac{12}{16}=\tfrac34$, $r=4$. $k=8$: $\tfrac{8}{16}=\tfrac12$, denominator 2; the check $7^2 \bmod 15=4\ne1$ fails, so we try doubling: 4 works. $k=0$: we learned nothing, run again.

## Theory

### Multiplying is easy, factoring is hard

Multiply 3 by 5 and you get 15. Now the other way around: given 15, find the factors. Also easy. And if the number has six hundred digits?

[scene: multiplication is instant; factoring shows a counter of trials]

The usual way is to try divisors one by one. There are far cleverer methods, but they also run out of time: with each new digit the work grows too fast. The RSA cipher rests on this. The lock in it is the product of two large primes, and it is shown to everyone. The key is the factors themselves. Whoever can factor opens the lock.

In 1994 Peter Shor showed that a quantum computer would be able to factor. How it does this is surprising: it does not look for the factors at all. It looks for a period.

### Powers go around in a circle

Take a clock that has 15 marks instead of 12. Counting on it is simple: when you reach 15, you start again from zero. It is written like this: $49 \bmod 15=4$. Read as “forty-nine modulo fifteen”. It is the remainder after division.

Let us put the hand at 1 and keep multiplying by 7.

[scene: a clock with 15 marks, a button “multiply by 7”]

First 7. Then $7\cdot7=49$, which on the clock is 4. Then $4\cdot7=28$, which is 13. Place your bet: what comes next? $13\cdot7=91$, and $91=6\cdot15+1$. The hand has returned to 1, and everything will go around the circle: 1, 7, 4, 13, 1, 7, 4, 13…

The number of steps until the return is called the period and is written $r$. Here $r=4$:

$$7^4 \bmod 15=1$$

### From the period to the factors

Why do we need the period? Let us go halfway around the circle: $7^2 \bmod 15=4$. Now take the two neighbors of this number: $4-1=3$ and $4+1=5$. These are the factors: $3\cdot5=15$.

A coincidence? No. Since a full circle returns to 1, the square of the “half-way” four is one more than a multiple of 15. And $4^2-1=(4-1)(4+1)$. So the product of the neighbors is divisible by 15, and the factors of fifteen sit inside them.

[more detail: in general the neighbors are not equal to the factors but share a common divisor with $N$. It is found quickly by Euclid's algorithm, which is more than two thousand years old.]

Not every number works in place of the seven: the period can be odd, and the neighbors useless. Then another one is taken. At least half of the choices work.

So the whole task has come down to the period. For 15 we found it by hand. But for a number with six hundred digits, the table of powers can be almost as long as the number itself. No one could write it out.

### Chord and notes

A digression. Press three piano keys at once. The air trembles in one complex wave, yet you hear three notes. The ear breaks the wave into simple repetitions and tells you at what frequency each one goes. In mathematics this is called the Fourier transform.

[picture: the chord's wave on the left, three peaks on a scale of notes on the right]

The Fourier transform answers the question “with what step does something repeat here?”. That is exactly the answer we need. The analogy goes no further: there is no sound in the computer, and the “wave” will be made of amplitudes.

### The comb

Take two sets of qubits. In the first we prepare all $x$ from 0 to 15 with equal amplitudes. A box built from ordinary gates computes $7^x \bmod 15$ in the second set. The sets are now entangled: each $x$ has its own value.

Let us measure the second set. Suppose we get 4. Then the first set is left with only those $x$ for which the answer is 4:

$$\tfrac12\bigl(\lvert2\rangle+\lvert6\rangle+\lvert10\rangle+\lvert14\rangle\bigr)$$

[scene: sixteen bars, four remain: a comb]

The teeth go in steps of four. The period is right in front of us, and we cannot get at it. A measurement will show one tooth, say 10. Next time the second set will give a different number, the comb will shift, and we will see 7. The step is the same, but one tooth says nothing about the step.

### How the hands find the step

This is the hardest part of the chapter. If it does not click, read the last paragraph of the section.

The quantum Fourier transform is a circuit of gates. It does the following. For each outcome $k$ it takes the hand of each tooth $x$, turns it by $\tfrac{x\cdot k}{16}$ of a turn, and adds the hands, as in chapter 5.

[scene: phase spiral, slider $k$]

Let us try $k=4$. Tooth 2 is turned by half a turn, tooth 6 by one and a half, tooth 10 by two and a half. All the hands point the same way and add up to a long one.

Let us try $k=1$. The turns: one eighth, three, five and seven eighths of a turn. The hands point in four directions and cancel each other.

It always works out this way: the hands line up only when a whole number of turns accumulates from tooth to tooth. Shifting the comb turns all the hands at once and does not affect the length of the sum.

[scene: probability bars, peaks at 0, 4, 8, 12]

Now a measurement gives one of the peaks, and the peaks are spaced $\tfrac{16}{r}$ apart. We got 12: we reduce $\tfrac{12}{16}=\tfrac34$ and read the period in the denominator: 4.

### Locks

Today RSA keys are usually 2048 bits long, which is 617 decimal digits. The longest number of this kind factored by ordinary computers is 829 bits. Quantum computers have so far factored by Shor's method only tiny numbers like 15 and 21.

Breaking it is still far off: by a 2025 estimate it would take a machine with almost a million qubits, which also make errors. But the estimates keep falling, and what is encrypted today can be stored and opened later. That is why ciphers are being changed already: in 2024 the first post-quantum cryptography standards were accepted, built on problems with no period for Shor to grab onto.

## Check questions

**Multiplying is easy, factoring is hard**
- What serves as the lock in the RSA cipher? — The product of two primes.
- What does Shor's algorithm look for instead of the factors? — A period.

**Powers go around in a circle**
- What is $28 \bmod 15$? — Thirteen.
- What is the period of powers of seven modulo 15? — Four.
- What is the period of powers of two modulo 7? — Three.

**From the period to the factors**
- What is $7^2 \bmod 15$? — Four.
- Which two numbers are taken next to the “half power”? — One less and one more.
- What do you do if the period turns out odd? — Take another number.

**Chord and notes**
- What does the Fourier transform find in the sound of a chord? — The notes, that is, the frequencies.
- What question does the Fourier transform answer? — With what step something repeats.

**The comb**
- With what step do the teeth of the comb go? — With a step equal to the period.
- Why can't the period be read by simply measuring the comb? — Only one tooth is visible.

**How the hands find the step**
- What happens to the teeth's hands for a “hitting” outcome? — They point the same way.
- How far apart are the peaks if there are 16 values and the period is 4? — Four apart.
- The outcome was 12 out of 16. What period does the fraction give? — Four.

**Locks**
- How many bits are in a typical RSA key today? — 2048.
- Which numbers have already been factored by Shor's algorithm on real machines? — 15 and 21.

## Misconceptions

| What people think | How it really is | Where in the chapter we address it |
| --- | --- | --- |
| A quantum computer tries all divisors at once | It does not try divisors at all. It finds the period of the sequence of powers, and ordinary arithmetic gets the factors out of the period | Section “Multiplying is easy…”, steps 5–6 |
| We computed $7^x \bmod 15$ for all $x$, so we know the whole table | A measurement gives one row of the table. The period becomes visible only after the Fourier transform | Step 11, section “The comb” |
| The quantum Fourier transform is just a very fast ordinary one | Its result cannot be read: it stays in the amplitudes. A measurement gives one peak | Section “How the hands find the step” |
| Shor speeds up any computation | It exploits a feature of one problem, the period. Most problems have no such feature | Introduction, section “Locks” |
| RSA has already been broken | On real machines Shor's method has factored 15 and 21. A 2048-bit key needs a machine that does not exist yet | Step 14, section “Locks” |
| After Shor, encryption is impossible | The ciphers at risk are those built on factoring and related problems. Replacements for them are already standardized | Section “Locks” |
| [[Shor's algorithm]] always gives the answer on the first try | Sometimes a useless peak (0) or an unlucky $a$ comes up; then the run is repeated. Checking the answer is easy: multiply | Formula 7, problem 4 |

## Problems

1. **Period by hand.** Given: a clock with 15 marks, a button “multiply by $a$”, a choice of $a$ from 2, 4, 7, 8, 11, 13, 14. Do: find the period for each $a$. Understand: the period depends on $a$ (2 or 4), but the sequence always returns to 1.
2. **From the period to the factors.** Given: $N=21$, $a=2$. Do: write out the powers ($1,2,4,8,16,11$, then 1 again), find the period (6), the half power ($2^3=8$), the neighbors (7 and 9) and their common divisors with 21 (7 and 3). Understand: the three steps work not only for 15. Second part: $N=15$, $a=14$, see that the neighbors 13 and 15 give nothing.
3. **Comb and shift.** Given: the scene with two registers for $N=15$, $a=7$. Do: 20 times, measure the second register and then immediately the first; write down the pairs. Understand: there is one tooth each time and the shift is random, so the period cannot be found this way.
4. **Phase spiral.** Given: the comb 2, 6, 10, 14 and a slider $k$ from 0 to 15. Do: before running, predict for which $k$ the hands will add up; check; then change the comb to 3, 7, 11, 15. Understand: the peaks stand at 0, 4, 8, 12 for any shift; the shift only turns the resulting hand.
5. **Black box.** Given: a closed box “multiply by a secret $a$ modulo 15” and a ready period-finding circuit. Do: run the circuit until a useful peak comes up; read the period from the fraction $\tfrac{k}{16}$; then open the box, learn $a$ and check the period with a table of powers. Understand: the circuit finds the period without knowing $a$ and without writing out the table; runs with outcome 0 make up a quarter of the cases.

## Counting the advantage

| | Ordinary computer | Quantum computer |
| --- | --- | --- |
| What it does | tries divisors or applies the best known method, the number field sieve | finds the period; the rest is ordinary arithmetic |
| How the work grows with the length of the number $n$ (in bits) | faster than any power of $n$ (though slower than full search) | roughly like $n^3$ gates with schoolbook multiplication |
| $N=15$ | two trials | a few runs of the circuit |
| 829 bits (RSA-250) | done in 2020, about 2700 CPU-years | — |
| 2048 bits (RSA key) | out of reach for known methods | 2019 estimate: 20 million noisy qubits, 8 hours; 2025 estimate: fewer than a million noisy qubits, less than a week |

- **In what sense it is an advantage:** this is the only algorithm in the book where the difference is not “several times” and not “a square root”, but between “never” and “in days”. For a problem with $n$ bits, ordinary work grows almost exponentially, quantum work like a power of $n$.
- **In what sense it is not:**
  - It is not proven that no fast ordinary way to factor numbers exists; it simply has not been found in decades.
  - There is no machine. On real quantum computers Shor's method has factored only 15 (2001) and 21 (2012), and with circuit simplifications that rely on knowing the answer in advance.
  - The advantage rests on a feature of the problem, the period. It does not carry over to problems without such structure.
  - The algorithm is probabilistic: repeats are needed, but the answer is easy to check by multiplication.

### Numbers and links

| Claim | Status | Link |
| --- | --- | --- |
| 2025 estimate: RSA-2048 is factored in less than a week by a machine with fewer than a million noisy qubits (Gidney) | checked against the abstract | [arXiv:2505.15917](https://arxiv.org/abs/2505.15917) |
| Assumptions of this estimate: square grid with nearest-neighbor connections, gate error 0.1%, code cycle 1 µs | checked against the abstract | same |
| 2019 estimate: about 20 million noisy qubits (Gidney and Ekerå) | checked (mentioned in the abstract of the 2025 paper) | [arXiv:1905.09749](https://arxiv.org/abs/1905.09749) |
| “8 hours” in the 2019 estimate | from the paper's title, from memory; **link not opened** | same |
| In 2026 estimates below 100,000 physical qubits appeared: Iceberg Quantum (February, qLDPC codes, about a month of running), Alice & Bob (October, about 22,600 “cat” qubits, about three days) | **secondary sources only**, original papers not read; do not put into the chapter text without checking | [postquantum.com](https://postquantum.com/quantum-research/pinnacle-architecture-break-rsa-2048-critical/), [thequantuminsider.com](https://thequantuminsider.com/2026/10/29/alice-bob-22593-qubits-break-rsa-2048/) |
| On real machines Shor's method has factored 15 (2001, NMR, 7 qubits) and 21 (2012); for 21 knowledge of the answer was used. The review says “numbers no larger than 35”, so the text says “tiny numbers like 15 and 21” | checked against the review; what exactly was done with 35 is **not checked** | [arXiv:2308.05047](https://arxiv.org/pdf/2308.05047) |
| RSA-250 is 829 bits, the record for ordinary factoring | 829 bits checked against the same review; the year 2020 and “2700 CPU-years” **not checked**, from memory | same |
| 2048 bits = 617 decimal digits | computed: $2048\cdot\log_{10}2\approx616.5$ | — |
| NIST standards FIPS 203 (ML-KEM), 204 (ML-DSA), 205 (SLH-DSA) were accepted in August 2024 | checked against secondary sources | [nist.gov](https://www.nist.gov/node/1919116), [pqshield.com](https://pqshield.com/nist-recommends-timelines-for-transitioning-cryptographic-algorithms/) |
| Deadlines for phasing out RSA per the NIST IR 8547 report (2030 and 2035) | **not checked**: sources differ in wording, the report text is needed | [quantumcomputingreport.com](https://quantumcomputingreport.com/nist-releases-final-ir-8547-establishing-definitive-post-quantum-cryptography-transition-timeline-and-deprecation-schedules/) |
| “Post-quantum ciphers are built on problems without a period” (lattices, hash functions) | general claim; ML-KEM and ML-DSA are lattice-based, SLH-DSA is hash-based; **from memory** | — |

## To verify

- **Simplification: the easy case.** In the walkthrough the period 4 divides the register size 16 exactly, so the peaks are sharp and stand exactly on multiples of $\tfrac{16}{r}$. Usually the period does not divide the register size: the peaks are blurred, and the period is recovered from the nearest fraction (continued fractions). The chapter gives this one sentence or a sidebar; [[de Wolf]] does the same (“easy case”, p. 40).
- **Simplification: the size of the first register.** By the algorithm it must be at least $N^2$ (for 15, eight qubits, 256 values). We take four qubits and 16 values; for $r=4$ the result is the same, the peaks would be at 0, 64, 128, 192 out of 256.
- **Simplification: measuring the second register.** It need not be measured; the peak chances are the same. The measurement is kept because with it the comb is visible in the scene.
- **Simplification: “turn by $\tfrac{x\cdot k}{16}$ of a turn and add”.** Omitted are the overall factor $\tfrac14$ in front of the sum (it turns the sum of four hands of length $\tfrac12$ into amplitude $\tfrac12$, chance $\tfrac14$) and the direction of the turn (clockwise or counterclockwise depends on convention and does not affect the chances). The “more detail” sidebar can give the notation as other books write it: $\lvert x\rangle\to\tfrac{1}{\sqrt Q}\sum_k e^{2\pi i\,xk/Q}\lvert k\rangle$. The main text has no letters $i$ and $e^{i\varphi}$.
- **The “where they point” column in the hand table** is a verbal stand-in for a picture; replace it with clock faces in the layout.
- **“At least half of the choices of $a$ work”** is true for odd $N$ that is not a prime power; taken as a standard fact; Wong gives the success probability with a reference to Nielsen and Chuang. Computed for $N=15$: 6 of 7 choices work ($a=14$ does not).
- **“Roughly $n^3$ gates”** is for schoolbook multiplication; de Wolf, with fast multiplication, has about $n^2$ with logarithmic factors. Do not put exact gate counts into the text.
- **“The table of powers can be almost as long as the number itself”**: the period does not exceed $N$ and for composite $N=pq$ is at most $\tfrac{(p-1)(q-1)}{2}$; “almost as long as the number itself” is in order of magnitude.
- **The $a^x \bmod N$ box from gates** is not built in the chapter (Wong does not either, p. 334). It is the most expensive part of the circuit; mention it in one sentence with a reference to the note on Toffoli in chapter 7.
- **Phase estimation.** Wong and Watrous lead to Shor through phase estimation and eigenvectors; we take de Wolf's short route (comb and Fourier). It is the same circuit, but our reader will not meet the words “phase estimation”; give them in the margin as the name used in other books.
- **History:** 1994 (Shor) per de Wolf. The year RSA was created (1977) and the authors' names are not used in the draft; **not checked**.
- **Shor breaks not only RSA** but also elliptic-curve ciphers (the discrete logarithm problem is also period finding). The draft says “related problems”; refine when writing.
- **All numbers in the “Locks” section go out of date.** Recheck them against the “Numbers and links” table before publication; the 2026 estimates are deliberately not in the text.
- **The chord.** Wong gives specific frequencies for C major (262, 330, 392 Hz); our text names no frequencies. If the picture shows them, cross-check.

## Sources

- [[Wong — many qubits and algorithms]] — §7.7.1, pp. 306–310: entry into the Fourier transform through a recording of a chord and its spectrum; §7.9.1, pp. 327–328: clocks and tables of powers modulo a number; §7.10.3, pp. 341–344: three steps from the period to the factors using 15 as the example, ending on post-quantum cryptography; §6.6.2: RSA; ex. 7.45: factor another number by hand.
- [[de Wolf]] — §5.1–5.2, pp. 37–38: the split into a classical and a quantum part, why the period cannot simply be searched for; §5.3, pp. 39–40: after measuring the second register, the first is left with values spaced by the period (“easy case”); §4.4, pp. 31–32: the result of the transform stays in the amplitudes; ex. 5.2: period by hand.
- [[Watrous — algorithms and errors]] — lesson 7: Shor's honest place among algorithms; the route through phase estimation (not used by us, mentioned in “To verify”).
- Web search (2026-11-11): key sizes, qubit-count estimates, factoring records, NIST standards; links in the “Numbers and links” table.
- Our own: the example $a=7$ (Wong uses $a=2$) with the exact equality $(4-1)(4+1)=15$; the hand rule instead of the transform formula; a toy register of 16 values; recomputation of the peaks and of the failing case $a=14$.
