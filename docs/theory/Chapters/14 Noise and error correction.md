---
tags: [chapter]
number: 14
part: V. Reality
status: not written
---
# 14. Noise and error correction (Russian: «Шум и исправление ошибок»)

## Chapter question

**How do you fix an error without looking at what you are fixing?** The reader knows two prohibitions: the arrow cannot be measured without spoiling it (chapter 2), and it cannot be copied (chapter 9). Ordinary computers fight errors exactly that way: they keep copies and compare them. So both familiar tools are taken away, and it seems the quantum computer is doomed. The reader has no ready answer; the answer is “ask not the qubits, but whether neighbors are the same.”

## Grounding

- The arrow on the sphere; the tilt $\theta$ and the amplitudes $\cos\tfrac\theta2$, $\sin\tfrac\theta2$ (chapters 1–2).
- [[Measurement]] leaves only 0 or 1 of $\alpha\lvert0\rangle+\beta\lvert1\rangle$ (chapter 2).
- [[X gate]] swaps $\lvert0\rangle$ and $\lvert1\rangle$; [[Z gate]] puts a minus in front of $\lvert1\rangle$; [[H gate]] swaps the pairs $\lvert0\rangle,\lvert1\rangle$ and $\lvert+\rangle,\lvert-\rangle$ (chapters 3–4).
- [[CNOT]]: flips the second qubit if the first is one (chapter 7).
- [[Entanglement]]: a state that does not split into separate arrows (chapter 8).
- [[No-cloning]] (chapter 9).
- A qubit on a chip lives for tens of microseconds; gates err a few times per thousand (chapter 13).

## What the reader takes away

1. Noise is not a “click” but a slow drift of the arrow: it slides toward $\lvert0\rangle$ and loses its direction on the equator. Two times, $T_1$ and $T_2$, say how fast.
2. One qubit is hidden in several, and we ask only “are the neighbors the same?” The answer is called the syndrome: it shows where the error is and says nothing about the state itself. Along the way, such a question turns a small error into either “nothing” or a full flip.
3. A code helps only if the underlying error is below the threshold. Below the threshold, the more qubits, the more reliable; above it, the worse. In 2024 an experiment showed the former for the first time.

## Line of exposition

| Step | What is in the scene or picture | What we say (one sentence) | What notation appears |
| --- | --- | --- | --- |
| 1 | Sphere with an arrow, nobody touches it; a stopwatch. The arrow slides from $\lvert1\rangle$ to $\lvert0\rangle$ | A qubit left alone does not stay put: it loses energy | the word $T_1$ |
| 2 | Arrow on the equator; 50 semi-transparent repeats fan out, the average arrow gets shorter | In each run the arrow drifts sideways in its own way; the “short arrow” is our ignorance of exactly where | the word $T_2$ |
| 3 | **Bet.** Buttons “make three copies” and “measure and check”, both crossed out | How would you protect a qubit if you can neither copy nor look? | — |
| 4 | Three ordinary bits, noise flips each with chance $p$; a vote. A slider for $p$, two curves | First ordinary bits: three instead of one and a majority decision | $0\to000$, $1\to111$; $p\to3p^2-2p^3\approx3p^2$ |
| 5 | Circuit: a qubit and two spares in $\lvert0\rangle$, two CNOTs | The same for a qubit: this is not three copies but one entangled state | $\alpha\lvert000\rangle+\beta\lvert111\rangle$ |
| 6 | **Reader action (gold).** A “flip the qubit” button on any of the three; a “measure all three” button | The bad way: we looked and found the error, but $\alpha$ and $\beta$ are gone | — |
| 7 | Two spare “question” qubits between neighbors; “same / different” lamps | The good way: we ask not “what do you have?” but “are you and your neighbor the same?” | syndrome: a four-row table |
| 8 | The reader flips a qubit, reads the lamps, fixes it with gate $X$; “opening up” shows $\alpha$ and $\beta$ are intact | Two answers point to the culprit and reveal nothing about the state | — |
| 9 | One qubit's arrow is tilted by 10°. After the question it either returns or falls over entirely | After the check, a small error becomes one of two: “nothing” or “full flip” | numbers: 99.2% and 0.8% |
| 10 | **Bet.** The reader applies $Z$ to one qubit: the lamps stay silent | This the code does not see at all: a minus in front of $\lvert111\rangle$ | $\alpha\lvert000\rangle-\beta\lvert111\rangle$ |
| 11 | The same circuit, wrapped in a layer of $H$ | The same code, only on pluses and minuses: now it catches a phase flip but not a bit flip | $\alpha\lvert{+}{+}{+}\rangle+\beta\lvert{-}{-}{-}\rangle$ |
| 12 | Nesting doll: three signs, each sign replaced by a triple of qubits. Nine qubits, eight lamps | Nest one code inside the other and get protection against any single error | the nine-qubit code (in words; notation in the sidebar) |
| 13 | Slider for $p$ and a “1 / 3 / 9 / 27 qubits” switch; the curves cross at one point | There is a threshold: below it a big code beats a small one, above it it is worse | $p\to3p^2\to27p^4$ |
| 14 | Three square grids 3×3, 5×5, 7×7 and error bars: each half as high | In 2024 this was seen on a real chip | numbers: 2.14 times; 0.143% per cycle |

## Formulas in order

### 1. The repetition code

$$0\to000,\qquad 1\to111$$

Reads: “zero is written as three zeros, one as three ones.” The arrow means “replace with.” Scene: three lamps instead of one, step 4. Meaning: one message is repeated three times, and the receiver trusts the majority. Example: $010$ arrived — the majority are zeros, so it was $0$.

### 2. What the vote gives

$$p\ \longrightarrow\ 3p^2(1-p)+p^3=3p^2-2p^3\approx3p^2$$

Reads: “the error chance $p$ becomes three $p$ squared minus two $p$ cubed.” Here $p$ is the chance that noise flips one bit. $3p^2(1-p)$ is exactly two of the three bits flipped (there are three pairs, hence the three), $p^3$ is all three. The sign $\approx$ means “approximately”: for small $p$ the cube is much smaller than the square. Scene: slider for $p$ and two curves, step 4. Meaning: the vote loses only if two err at once, and that happens much more rarely.

Numerical example (checked by calculation):

| $p$ without code | with code, $3p^2-2p^3$ | result |
| --- | --- | --- |
| 0.6 | 0.648 | worse |
| 0.5 | 0.5 | no difference |
| 0.4 | 0.352 | slightly better |
| 0.1 | 0.028 | 3.6 times better |
| 0.01 | 0.000298 | 34 times better |
| 0.001 | 0.000003 | 330 times better |

**When it pays off.** $3p^2-2p^3<p$ is equivalent to $2p^2-3p+1>0$, that is, $(2p-1)(p-1)>0$; for $p$ from 0 to 1 this holds when $p<\tfrac12$. The code helps if a bit errs less than half the time. The rough formula $3p^2<p$ would give $p<\tfrac13$ — it understates the threshold because the term $-2p^3$ was dropped.

### 3. A qubit hidden in three

$$\alpha\lvert0\rangle+\beta\lvert1\rangle\ \longrightarrow\ \alpha\lvert000\rangle+\beta\lvert111\rangle$$

Reads: “alpha ket zero-zero-zero plus beta ket one-one-one.” The amplitudes $\alpha$ and $\beta$ are the same as the single qubit had. Scene: a circuit of two CNOTs, step 5. Meaning: three qubits together hold one arrow; none of them has it individually. Example: $0.6\lvert0\rangle+0.8\lvert1\rangle\to0.6\lvert000\rangle+0.8\lvert111\rangle$; after an error on the middle qubit — $0.6\lvert010\rangle+0.8\lvert101\rangle$.

### 4. The syndrome

| First and second | Second and third | Who flipped | How we fix it |
| --- | --- | --- | --- |
| same | same | nobody | nothing |
| different | same | first | $X$ on the first |
| different | different | second | $X$ on the second |
| same | different | third | $X$ on the third |

Reads as a table of questions and answers. The syndrome is the pair of “same / different” answers. Scene: two lamps between neighbors, steps 7–8. Meaning: the answers point to the location of the error and do not depend on $\alpha$ and $\beta$. Example: in $0.6\lvert010\rangle+0.8\lvert101\rangle$, in both the first and the second term the neighbors in both pairs are different — the answer is the same, so the superposition is intact; the second qubit is to blame.

### 5. The threshold

$$p\ \to\ 3p^2\ \to\ 3\,(3p^2)^2=27p^4$$

Reads: “a code inside a code: first three $p$ squared, then that number fed into the formula again.” Scene: the code-size switch, step 13. Meaning: if one layer of code improves things, a second improves them even more; if it makes things worse, a second makes them even worse. Example: $p=0.01\to0.0003\to0.00000027$; nine qubits instead of one, and the error is 37,000 times rarer.

## Theory

Draft of the chapter text; concepts — [[Decoherence]] and [[Error correction]].

### The arrow nobody touched

In the previous chapter we left the qubit at the bottom of the cryostat and saw that it does not last forever. Let us look more closely at what happens to it.

[scene: sphere with an arrow and a stopwatch; no gates]

Set the arrow to $\lvert1\rangle$ and wait. It slides toward $\lvert0\rangle$: the qubit gives up energy and drops to the lower step. The time after which roughly a third of many such qubits remain in $\lvert1\rangle$ is called $T_1$.

Now put the arrow on the equator. Here the trouble is different. The arrow slowly drifts sideways, along the equator, and in each run a little differently. After a hundred runs we no longer know where it points. In the picture this is drawn as a short arrow: the less we know about the direction, the shorter it is. The time over which the arrow on the equator noticeably shortens is called $T_2$. Recall chapter 4: the direction along the equator is the phase. So $T_2$ is the lifetime of the phase, and all interference rests on the phase.

On today's chips both times are tens of millionths of a second.

[margin note: an ordinary bit has one error — a jump from 0 to 1. A qubit's arrow can drift a little, in any direction. There are infinitely many errors.]

### Three instead of one

Ordinary computers make errors too, and the remedy has long been known: repeat. Instead of $0$ we write $000$, instead of $1$ — $111$, and when reading we trust the majority.

[picture: slider for $p$; two curves — “without code” and “with code”]

Let noise flip each bit with chance $p$. The vote errs only if two bits flip at once, or all three:

$$p\ \longrightarrow\ 3p^2-2p^3\approx3p^2.$$

At $p=0.01$ this gives about $0.0003$: instead of one error in a hundred, three in ten thousand. Move the slider. The curves cross at $p=\tfrac12$: if a bit errs more than half the time, three bits only do harm.

### Why this does not work with a qubit

Place a bet: what will stop us from doing the same with a qubit? There are three obstacles.

The first: copying is impossible (chapter 9). The second: looking is impossible — measure the qubit and only zero or one remains of $\alpha$ and $\beta$. The third: there are infinitely many errors — the arrow can drift by any angle, not just flip.

At this point almost everyone decides the cause is hopeless. In 1994 many physicists thought so too.

### Hide, don't copy

Take the qubit $\alpha\lvert0\rangle+\beta\lvert1\rangle$ and two spares in $\lvert0\rangle$. With two CNOT gates we get

$$\alpha\lvert000\rangle+\beta\lvert111\rangle.$$

This is not three copies. Three copies would be three separate arrows, while here none of the qubits has a separate arrow: all three are entangled, as in chapter 8. No-cloning is not violated.

[scene: a “flip” button on any of the three qubits]

Suppose noise flipped the middle qubit: $\alpha\lvert010\rangle+\beta\lvert101\rangle$. How do we notice?

The bad way is to measure all three. We see $010$ or $101$, realize the middle one differs from the rest… and lose $\alpha$ and $\beta$.

The good way is to ask a different question. Not “what do you have?” but “are you and your neighbor the same?” There are two questions: about the first and second, and about the second and third.

| First and second | Second and third | Who flipped |
| --- | --- | --- |
| same | same | nobody |
| different | same | first |
| different | different | second |
| same | different | third |

Look at $\alpha\lvert010\rangle+\beta\lvert101\rangle$. In both terms the answers are the same: “different, different.” The question does not tell one term from the other — so it does not destroy the superposition. The pair of answers is called the syndrome. It says where the error is and is silent about what is stored. All that remains is to apply $X$ to the middle qubit.

[more detail: the question is asked through a spare qubit. Two CNOTs — one from each of the two neighbors — leave it in $\lvert0\rangle$ if the neighbors are the same and flip it to $\lvert1\rangle$ if they differ. Only it is measured.]

### Small errors

The third obstacle remains: the arrow does not flip but tilts slightly. Here comes the most surprising place in the chapter.

[scene: one qubit's arrow tilted by 10°; an “ask the neighbors” button]

Suppose one qubit tilted by 10°. By the rule from chapter 2 this means a small admixture of a “flipped” term with amplitude $\sin5^\circ\approx0.087$ has appeared in the state. Ask the neighbors. The question is a measurement, and it must give a definite answer. With chance $0.087^2\approx0.8\,\%$ the answer will be “different” — and the error becomes a full flip, which we know how to fix. With chance $99.2\,\%$ the answer will be “same” — and the tilt disappears completely.

Measurement, which was the enemy in chapter 2, works for us here: it turns the infinite set of small errors into two — “nothing” and “flip.”

### The error you cannot see

Now apply $Z$ to one qubit. The lamps stay silent. The state has become $\alpha\lvert000\rangle-\beta\lvert111\rangle$: the neighbors are still the same, but the minus has spoiled the phase. Worse still: there are three qubits, so three times as many places for such an error as before.

The cure is familiar from chapter 4: $H$ turns a minus into a flip. Wrap the same code in $H$ gates and we get $\alpha\lvert{+}{+}{+}\rangle+\beta\lvert{-}{-}{-}\rangle$. It catches a phase flip but does not see a bit flip.

### Nine

We need both. Nest one code inside the other, like a nesting doll: first three “signs,” then each sign as three qubits. That makes nine qubits and eight questions. Within each triple we look for a bit flip, between the triples for a phase flip. This code was invented by Peter Shor; it fixes any single error on any of the nine qubits.

The hidden qubit is called logical, and the nine in which it is hidden are called physical.

### The threshold

Is it worth it? Nine qubits are nine places where an error can happen, and the questions themselves are asked with imperfect gates. The calculation for the nine-qubit code shows: it pays off only if each qubit errs less often than about 3 times in 100.

This is a general rule. Every code has a threshold. If the error is below the threshold, the code can be nested inside itself, and each layer makes things better — very quickly: $p\to3p^2\to27p^4$. If it is above, each layer makes things worse. For the best known codes on real chips the threshold is about one error per hundred gates.

### What the experiment showed

In December 2024 a Google group reported an experiment on the Willow chip. The logical qubit was built from a square grid: 3×3, then 5×5, then 7×7 data qubits, not counting the spares. With each step the logical qubit's error fell by a factor of 2.14. The largest, made of 101 physical qubits, erred in 0.143% of check cycles and lived 2.4 times longer than the best of the qubits it was built from.

[picture: three grids and three bars, each half as high as the previous]

This is “below threshold” — for the first time in an experiment. But let us count honestly: a hundred qubits for one, and it still errs once every seven hundred cycles. Shor's algorithm needs thousands of logical qubits, each erring less than once in a billion. How far there is still to go — in the last chapter.

## Check questions

**Noise**
- Where does an arrow left in $\lvert1\rangle$ slide to? — To $\lvert0\rangle$.
- What does an arrow on the equator lose over the time $T_2$? — Its direction, that is, the phase.
- How many kinds of errors does an ordinary bit have? — One: a flip.

**Three instead of one**
- $101$ arrived. What was sent, if we trust the majority? — One.
- At what error chance $p$ do three bits stop helping? — At one half.
- Roughly what is the error with the code at $p=0.01$? — Three ten-thousandths.

**Hide and ask**
- Is $\alpha\lvert000\rangle+\beta\lvert111\rangle$ three copies of the qubit? — No.
- What do we ask the qubits instead of “what do you have”? — Whether the neighbors are the same.
- The answers are “same, different.” Which qubit flipped? — The third.
- What does the syndrome tell us about $\alpha$ and $\beta$? — Nothing.

**Small errors and phase**
- What does the check turn a small tilt of the arrow into? — Into “nothing” or into a flip.
- Which error does the code $\alpha\lvert000\rangle+\beta\lvert111\rangle$ not see? — A phase flip.
- Which gate turns a phase flip into a bit flip? — $H$.

**Nine and the threshold**
- How many physical qubits does Shor's code use per logical qubit? — Nine.
- What happens to a large code if the error is above the threshold? — It gets worse.
- By what factor did Google's error fall with each enlargement of the grid? — Roughly two.

## Misconceptions

| What people think | How it really is | Where in the chapter we address it |
| --- | --- | --- |
| A three-qubit code is three copies of the state | It is one entangled state; none of the three has a separate arrow. No-cloning is not violated | “Hide, don't copy” |
| To find an error, the qubit must be measured | Only “are the neighbors the same” is measured; the qubits themselves remain unread | scene steps 6–8 |
| There are infinitely many errors, so they cannot all be fixed | The check itself turns any small error into “nothing” or a flip; only bit and phase flips need fixing | “Small errors” |
| Noise is when a qubit sometimes “clicks” from 0 to 1 | More often the arrow drifts smoothly and loses phase; a qubit has two kinds of errors, not one | “The arrow nobody touched” |
| A short arrow means the qubit got “weaker” | A short arrow is a picture of our ignorance: in different runs it points in different directions | scene step 2 |
| More qubits are always more reliable | Only below the threshold. Above it, each new qubit adds more errors than it fixes | “The threshold” |
| Error correction is a thing of the future, there is no experiment | Since 2024 it has been shown that enlarging the code reduces the error; there is no large computer on such qubits yet | “What the experiment showed” |
| Error correction makes the qubit perfect | It makes the error arbitrarily rare at the cost of more qubits; it does not drop to zero | “The threshold,” “What the experiment showed” |

## Problems

1. **The vote.** Given: a channel that flips a bit with chance $p$ (slider), and a “transmit 1000 times” button with and without the code. Do: find the $p$ at which the code stops helping; at $p=0.1$ compare the count with the formula (it should come out around 28 errors per 1000 versus 100). Understand: $p\to3p^2-2p^3$ and the boundary $\tfrac12$.
2. **Diagnosis.** Given: a “black box” hides an unknown arrow in three qubits and flips one of them or none. Only two lamps are visible. Do: from the lamps, name the culprit and fix it with gate $X$; then open the box and confirm the arrow is the same. Understand: the syndrome points to the location and does not give away the state.
3. **No peeking.** Given: the same, but there is a “measure all three qubits” button. Do: press it instead of the questions, fix, and open the box. Understand: the error was found, but the arrow became $\lvert0\rangle$ or $\lvert1\rangle$ — $\alpha$ and $\beta$ are lost.
4. **Tilt.** Given: one of three qubits is tilted by an angle (slider from 0 to 90°), an “ask 1000 times” button. Do: at 10°, 30° and 90°, count how often the lamps light up; compare with $\sin^2\tfrac\theta2$ (0.8%, 6.7%, 50%). Understand: the check turns any tilt into “nothing” or “flip,” and the chances follow the rule of chapter 2.
5. **The invisible one.** Given: a three-qubit code and a box that applies $Z$ to one of them. Do: confirm the lamps stay silent; wrap the circuit in $H$ gates, find and fix the error. Then give the same code a bit flip and see that now that one is invisible. Understand: we need a code that catches both kinds — hence nine qubits.
6. **The threshold by hand.** Given: a slider for $p$ and a “1 / 3 / 9 / 27 qubits” switch (a repetition code inside a repetition code; the questions are noisy too). Do: find the $p$ at which 27 qubits stop being better than three. Understand: the threshold is the point where the curves swap places; because of noisy questions it lies much lower than $\tfrac12$.

## To verify

**Numbers that go stale quickly:**
- Google's results (Willow chip, 2024): factor 2.14 ± 0.02, error 0.143% ± 0.003% per cycle, 101 qubits, lifetime 2.4 ± 0.3 times longer than the best physical qubit, cycle 1.1 µs — Nature paper 638, 920 (2025);
- $T_1$ and $T_2$ “tens of millionths of a second” — for 2024–2025 superconducting chips (68 µs on Willow); for ions and atoms — seconds;
- the threshold estimate “about 1%” for the surface code — [[Watrous — algorithms and errors]] says “on the order of 0.1–1%,” [[de Wolf]] gives proven estimates around 0.1%;
- Quantinuum's announcement of October 19, 2026: logical fidelity 99.9995% (five errors per million operations) on the Helios machine, the error falls 12-fold with each enlargement of the code, up to 37 physical qubits per logical. This is a company press release; I did not find a peer-reviewed paper. Include it in the chapter only with the note “according to the company,” or leave it out.

**Simplifications:**
- “The arrow gets shorter” replaces the density matrix (a decision from [[Formula ladder]]). We need to say outright that the short arrow is an average over many runs, not a property of one qubit.
- The definition of $T_1$ “roughly a third remains” is $1/e\approx37\,\%$. The definition of $T_2$ is given qualitatively; it is not said that $T_2\le2T_1$, or that decay via $T_1$ also shortens the arrow on the equator.
- In the “Small errors” section, the phase factor on the flipped term is omitted ([[Wong — many qubits and algorithms]] has an $i$ there); it does not affect the chances. The tilt is taken as a rotation about the horizontal axis; a rotation about the vertical axis is a phase error, which the first code does not see.
- The formula $3p^2-2p^3$ and the boundary $\tfrac12$ hold when only the bits themselves err and the vote is perfect. For qubits the questions are noisy too; the threshold is then about 1%, not 50%. The text says this in one sentence — worth reinforcing in problem 6.
- The boundary “3 in 100” for the nine-qubit code (more precisely 0.0323; I recalculated: at $p=0.0323$ the expression $1-(1-p)^9-9p(1-p)^8$ equals 0.0323) is obtained by Watrous in a model where any pair of errors counts as failure and the checks are perfect.
- The cascade $p\to3p^2\to27p^4$ uses the approximation $3p^2$; exact calculation for $p=0.01$ gives $2.66\cdot10^{-7}$ instead of $2.7\cdot10^{-7}$. “37,000 times” is $0.01/2.7\cdot10^{-7}$.
- “Grids 3×3, 5×5, 7×7” are data qubits (9, 25, 49); together with the spares, the surface code has $2d^2-1$ qubits: 17, 49, 97. Google names 101 for the last one — as far as I remember, four were added for leakage reset; **check against the paper**.
- “Once every seven hundred cycles” is $1/0.00143\approx700$.
- “Less than once in a billion” for Shor's algorithm is an order of magnitude from gate-count estimates (see chapter 15), not a quote.
- The surface code is not explained: only “square grid” is said. The toric code scene from Watrous (15.2) could become a sidebar.

**Not verified:**
- “In 1994 many physicists thought so too” — per [[de Wolf]], §21.1; the note has no names or quotes.
- The year of Shor's code (1995) is not in the text: it is not in the notes, and I did not check it by search.
- My own calculation, not in the text: with a factor of 2.14, an error of $10^{-6}$ per cycle is reached with a 27×27 grid, that is $2\cdot27^2-1=1457$ physical qubits. I think the Google paper names the same number, but I have not checked.

## Sources

- [[de Wolf]] — ch. 21, pp. 183–189 — the order “repetition → three obstacles → nine qubits → threshold”; the estimate $p\to3p^2$ and the cascade; the 1994 skeptics; comparison of error correction with a refrigerator (not used).
- [[Watrous — algorithms and errors]] — lesson 13, pp. 374–400 — the exact formula $3p^2-2p^3$ and two curves; “this is not copying” right after the circuit; the bad way (measure everything) before the good one; the syndrome table; the blind spot for $Z$ and the growth of the phase error ($3p(1-p)^2+p^3$, at $p=0.1$ this is 0.244); Shor's code as nesting; the question “is it worth it?” and the point 0.0323; lesson 16, pp. 480–484 — the threshold.
- [[Wong — many qubits and algorithms]] — 4.7, pp. 189–205 — two kinds of errors on the sphere; “are the neighbors the same”; measurement turns a small error into “none” or “full”; the phase code as the same code in a layer of $H$; the nesting doll; ex. 4.36, 4.42 — diagnosis problems.
- [[Wong — one qubit]] — 1.6, pp. 52–58 — the classical repetition code and the threshold $\tfrac12$.
- Google Quantum AI and Collaborators, “Quantum error correction below the surface code threshold,” Nature 638, 920–926 (2025) — https://arxiv.org/abs/2408.13687 — all numbers in the “What the experiment showed” section.
- Google Research, “Making quantum error correction work” (Dec 9, 2024) — https://research.google/blog/making-quantum-error-correction-work/ — grids 3×3, 5×5, 7×7; $T_1$ 68 µs.
- Quantinuum, press release of Oct 19, 2026 — https://www.quantinuum.com/press-releases/quantinuum-breaks-error-correction-world-record-by-10x-validating-its-leading-path-to-fault-tolerant-quantum-computing-by-2029 — the claim of 99.9995% logical fidelity.
- Krantz et al. (2019) — https://arxiv.org/abs/1904.06560 — definitions of $T_1$ and $T_2$.
