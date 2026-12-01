---
tags: [chapter]
number: 5
part: II. Interference
status: not written
---
# 5. Amplitude clocks (Russian: «Амплитуды-часики»)

## Chapter question

Where did half of the outcomes go after the second $H$?

One $H$ gives zero and one equally. If the qubit were a coin, a second $H$ would again give them equally. But in the scene the ones disappeared completely. The reader has no ready answer, because all their experience with randomness is chances, and chances can only add: adding a way to get an outcome makes the outcome more likely. Here a way was added, and the outcome vanished.

## Grounding

- $HH=I$ as a fact without explanation; the bet “a second $H$ will smear it more” (chapter 3).
- The $H$ matrix: from zero to zero $\tfrac{1}{\sqrt2}$, from zero to one $\tfrac{1}{\sqrt2}$, from one to zero $\tfrac{1}{\sqrt2}$, from one to one $-\tfrac{1}{\sqrt2}$ (chapter 3).
- An amplitude is a hand on a clock face, notation $r\angle\varphi$; multiplying means turning (chapter 4).
- The chance equals the square of the hand's length (chapter 4).
- The $Z$, $S$, $T$ gates turn the hand at $\lvert1\rangle$ (chapter 4).
- The puzzle from the end of chapter 4: $H$ after $S$ gives 50/50.
- Measurement erases everything except one bit (chapter 2).

## What the reader takes away

1. To find the amplitude of an outcome, you go over all the paths that lead to it: along a path amplitudes are multiplied, across paths they are added. Squaring is done once, at the very end.
2. Hands add “tail to head” and can reinforce or cancel each other. This is called interference. Chances have nothing like it: chances never point in different directions.
3. Paths add only as long as nobody has found out which path the qubit took. Peek — and ordinary chances are all that remain.

## Line of exposition

| Step | What is in the scene or picture | What we say | What notation appears |
| --- | --- | --- | --- |
| 1 | Scene: $H$ on $\lvert0\rangle$ — equal bars; $H$ on $\lvert1\rangle$ — also equal | Whatever the input, one $H$ gives 50/50 | — |
| 2 | **Bet.** Scene: two $H$ in a row, 1000 runs; the reader sets the bars in advance | By coin logic it should come out equal | — |
| 3 | Scene: all 1000 runs give zero, the bar for one is empty | The ones have vanished; this needs explaining | — |
| 4 | Picture: a tree of paths. From zero two branches after the first $H$, from each two more after the second; four paths, two into each outcome | Two paths lead to each outcome | — |
| 5 | Picture: the same tree, chances $\tfrac12$ on the branches | Coin counting: along a path we multiply chances, across paths we add them — it comes out equal, and that is wrong | $\tfrac14+\tfrac14=\tfrac12$ |
| 6 | Picture: the same tree, amplitudes on the branches; one branch with a minus highlighted | Nature counts not chances but amplitudes: along a path they multiply | $\tfrac{1}{\sqrt2}\cdot\tfrac{1}{\sqrt2}=\tfrac12$, $\tfrac{1}{\sqrt2}\cdot\left(-\tfrac{1}{\sqrt2}\right)=-\tfrac12$ |
| 7 | Picture: two clock faces, “zero” and “one”; the paths' hands placed tail to head | The amplitudes of paths into one outcome add as hands | $\tfrac12+\tfrac12=1$, $\tfrac12-\tfrac12=0$ |
| 8 | Same place: chance bars under the clock faces | We square at the end: 100% and 0% | $1^2=1$, $0^2=0$ |
| 9 | Scene: the same hands, labels “reinforcement” and “cancellation” | This has a name — interference | — |
| 10 | Scene with a slider: between the two $H$, a phase turn by angle $\varphi$; the second hand in the sum turns, the bars flow smoothly from one to the other | The angle between the hands decides how much remains | $\tfrac12+\tfrac12\angle\varphi$ |
| 11 | **Bet.** Scene: we place a measurement between the two $H$ | We peeked at which path the qubit took — and it is 50/50 again | $\tfrac14+\tfrac14=\tfrac12$ |
| 12 | Scene: an interferometer. A photon, a half-silvered mirror, two paths, two mirrors, a second half-silvered mirror, two detectors | The same calculation with a real photon: the half-silvered mirror works like $H$ | $\lvert0\rangle$ — upper path, $\lvert1\rangle$ — lower path |
| 13 | Scene: photons go one at a time, only one detector clicks | The second detector is dark: the two paths to it cancel each other | — |
| 14 | Scene: the reader blocks the lower path with a shutter — the dark detector starts clicking | We removed one path — and an outcome that was not there appeared | bridge to chapter 6 |

## Formulas in order

### The amplitude of a path

$$\tfrac{1}{\sqrt2}\cdot\tfrac{1}{\sqrt2}=\tfrac12$$

- Read as: “one over root two times one over root two equals one half”.
- Symbols: each factor is the amplitude of one step. We take it from the $H$ matrix: the number in the “from” column and the “to” row.
- Scene: a tree of paths, amplitudes labelled on the branches.
- Meaning: the amplitude of a path is the product of the amplitudes of its steps.
- Numbers for two $H$ from zero:

| Path | Steps | Path amplitude |
| --- | --- | --- |
| zero → zero → zero | $\tfrac{1}{\sqrt2}\cdot\tfrac{1}{\sqrt2}$ | $\tfrac12$ |
| zero → one → zero | $\tfrac{1}{\sqrt2}\cdot\tfrac{1}{\sqrt2}$ | $\tfrac12$ |
| zero → zero → one | $\tfrac{1}{\sqrt2}\cdot\tfrac{1}{\sqrt2}$ | $\tfrac12$ |
| zero → one → one | $\tfrac{1}{\sqrt2}\cdot\left(-\tfrac{1}{\sqrt2}\right)$ | $-\tfrac12$ |

### Adding amplitudes over paths

$$\text{to zero: }\tfrac12+\tfrac12=1,\qquad\text{to one: }\tfrac12-\tfrac12=0$$

- Read as: “one half plus one half is one; one half minus one half is zero”.
- Symbols: the terms are the amplitudes of the paths leading into the same outcome.
- Scene: hands placed tail to head; the result is the hand from the first tail to the last head.
- Meaning: paths into one outcome add as hands, and hands pointing toward each other cancel.
- Number: chances $1^2=100\%$ and $0^2=0\%$. For comparison, coin counting: $\tfrac12\cdot\tfrac12+\tfrac12\cdot\tfrac12=\tfrac12$ for each outcome.

The whole rule: **multiply along a path, add across paths, square at the end.**

### Two hands at an angle

$$\tfrac12+\tfrac12\angle\varphi$$

- Read as: “one half plus one half at angle phi”.
- Symbols: the first hand points right, the second is turned by $\varphi$ — that is how far the gate between the two $H$ turned the hand at $\lvert1\rangle$.
- Scene: an angle slider; the second hand turns around the head of the first.
- Meaning: the more the hands point in different directions, the shorter the sum.
- Numbers (chance of zero after “$H$, phase turn, $H$”):

| Gate in the middle | Angle $\varphi$ | Length of the sum | Chance of zero | Chance of one |
| --- | --- | --- | --- | --- |
| nothing | $0^\circ$ | $1$ | 100% | 0% |
| $T$ | $45^\circ$ | $\approx0.924$ | ≈ 85% | ≈ 15% |
| $S$ | $90^\circ$ | $\tfrac{1}{\sqrt2}\approx0.707$ | 50% | 50% |
| $Z$ | $180^\circ$ | $0$ | 0% | 100% |

The $90^\circ$ case is computed without new formulas: the hands $\tfrac12$ right and $\tfrac12$ up are the legs, the sum is the hypotenuse, and its square is $\tfrac14+\tfrac14=\tfrac12$.

The general formula goes only in the “more detail” sidebar: the length of the sum is $\cos\tfrac\varphi2$, the chance of zero is $\cos^2\tfrac\varphi2$, the chance of one is $\sin^2\tfrac\varphi2$.

### The interferometer

$$\lvert0\rangle\text{ — photon on the upper path},\qquad\lvert1\rangle\text{ — photon on the lower path}$$

- No new symbols: these are the same kets with new names.
- Scene: the Mach–Zehnder interferometer.
- Meaning: the photon's two paths are a qubit just like the arrow on the sphere; the half-silvered mirror does to it the same as $H$.
- Number: with nothing in the way, the bright detector clicks 100% of the time, the dark one 0%. With the lower path blocked: the shutter absorbs 50% of photons, 25% reach the bright detector, 25% the dark one.

## Theory

### The experiment in which the coin is wrong

Let's start with what we have already seen. [scene: H on zero — 50/50; H on one — 50/50] The $H$ gate turns zero into “equal” and one into “equal” too.

Now let's place two $H$ in a row and run the circuit a thousand times. Place your bet before running. The coin reasoning goes like this: after the first $H$ the qubit is in zero with chance 1/2 and in one with chance 1/2. The second $H$ turns either of them into “equal”. So the output is equal too. [scene: the reader sets the bars and presses “run”]

It came out differently: a thousand zeros and not a single one. [scene: the bar for one is empty] In chapter 3 we wrote this down as $HH=I$ and moved on. Now let's explain where the ones went.

### Four paths

Let's draw everything that could have happened. [picture: tree of paths] After the first $H$ the qubit has two possibilities: zero or one. After the second, two again. Four paths in total. Two of them lead into the outcome “zero”: through zero and through one. Two lead into the outcome “one” as well.

The coin counts like this. Along a path chances multiply: $\tfrac12\cdot\tfrac12=\tfrac14$. Paths into one outcome add: $\tfrac14+\tfrac14=\tfrac12$. Equal. The count is honest; only the experiment disagrees with it.

### What actually adds

The mistake is that we counted chances. A qubit before measurement is described not by chances but by amplitudes. Let's repeat the same count with them.

We take the amplitude of each step from the $H$ matrix. [picture: tree, amplitudes on the branches] Three steps out of four have amplitude $\tfrac{1}{\sqrt2}$. The fourth, from one to one, has $-\tfrac{1}{\sqrt2}$. Along a path we multiply amplitudes:

$$\tfrac{1}{\sqrt2}\cdot\tfrac{1}{\sqrt2}=\tfrac12$$

Three paths come out at $\tfrac12$. The path “zero, one, one” comes out at $-\tfrac12$.

Now let's add the paths that lead into one outcome. Amplitudes are hands, and hands are added like this: the tail of the second is placed at the head of the first. [picture: two clock faces, hands tail to head]

Two hands of $\tfrac12$ lead to zero, both pointing right. Together they make a hand of length 1.

To one lead a hand of $\tfrac12$ pointing right and a hand of $\tfrac12$ pointing left. The second brings us back to where we started. The sum is zero.

$$\tfrac12+\tfrac12=1,\qquad\tfrac12-\tfrac12=0$$

And only now do we square: the chance of zero is $1^2$, the chance of one is $0^2$. One hundred percent and zero. The experiment is confirmed.

The rule is worth remembering whole: multiply along a path, add across paths, square at the end.

### Reinforcement and cancellation

Let's look again at what happened. Two paths led to one. Each on its own would have given it a chance. Together they gave zero. [scene: hands, labels “reinforcement” and “cancellation”]

This is strange, and it is worth getting used to. Chances never behave like this: a chance cannot be less than zero, so an extra path always makes an outcome more likely. Amplitudes have a direction. Two hands in the same direction reinforce each other; two pointing toward each other cancel.

This phenomenon is called interference. Waves on water behave the same way: crest on crest gives a high wave, crest on trough gives flat water. [margin note: the likeness to waves is incomplete. A wave on water is a motion of water. An amplitude is a number from which a chance is obtained; it does not itself ripple with anything.]

### The angle decides

Hands do not only point “right” and “left”. Let's place between the two $H$ a gate that turns the hand at $\lvert1\rangle$ by angle $\varphi$. [scene: angle slider between the two H] The path through zero has not changed. The amplitude of the path through one turned by $\varphi$. Now the hands $\tfrac12$ and $\tfrac12\angle\varphi$ lead to zero.

Turn the slider. At $0^\circ$ the hands point the same way: always zero. At $180^\circ$ they point toward each other: zero is cancelled, always one. This is the $H$, $Z$, $H$ experiment from chapter 3. At $90^\circ$ the hands stand at a right angle. Their sum is the hypotenuse, and its square is $\tfrac14+\tfrac14=\tfrac12$. And there is the answer to the puzzle from chapter 4: after $S$, the $H$ gate gives 50/50.

This is how phase, which measurement does not see, turns into chances, which it does see. [more detail: the formula for any angle — the chance of zero is $\cos^2\tfrac\varphi2$]

### If you peek

One more bet. Let's place a measurement between the two $H$. What will the circuit show? [scene: measurement in the middle]

50/50 again. The measurement chose one path, the second one is gone, and there is nothing to add. Hands add only as long as nobody has found out which path the qubit took. As soon as that becomes known, coin counting is all that remains.

### The same experiment with light

All of this can be built on a table. [scene: Mach–Zehnder interferometer] Take a half-silvered mirror: it lets half the light through and reflects half. Send a single photon, a particle of light, at it. After the mirror the photon has two paths, upper and lower. Let's call them $\lvert0\rangle$ and $\lvert1\rangle$. Ordinary mirrors bring both paths to a second half-silvered mirror, and behind it stand two detectors.

The half-silvered mirror does to the paths the same as $H$ does to a qubit. So what we have is the circuit “$H$, then $H$”, and the calculation is already done. At one detector the paths arrive with hands pointing the same way: it always clicks. At the other, with hands pointing toward each other: it stays silent. We will call it the dark one. [scene: photons go one at a time, one detector clicks]

Now block the lower path with a shutter. [scene: shutter] It will absorb half of the photons. The rest have one path left, there is nothing to cancel it, and the dark detector starts clicking. We removed a possibility — and an outcome appeared that was not there before.

Remember this shutter. In the next chapter a bomb will stand in its place.

[margin note: quantum algorithms work this way too. They do not try all answers at once. They arrange the paths so that the hands of the wrong answers cancel each other.]

## Check questions

**The experiment and paths**
- How many ones will a thousand runs of a circuit of two $H$ in a row give? — None.
- How many paths lead from zero to the outcome “one” through two $H$? — Two.
- What chance of one does coin counting predict for two $H$? — One half.

**Adding amplitudes**
- What is done with the amplitudes of the steps along one path? — They are multiplied.
- What is done with the amplitudes of paths leading into one outcome? — They are added.
- When is an amplitude squared: before adding or after? — After.
- Two hands of length $\tfrac12$ point toward each other. What is the sum? — Zero.

**Angle and peeking**
- There is a $Z$ between two $H$. Which outcome always comes up? — One.
- There is an $S$ between two $H$. What is the chance of zero? — 50%.
- A measurement was placed between two $H$. What is the chance of one at the output? — 50%.

**Interferometer**
- Which gate stands in for the half-silvered mirror in our calculation? — $H$.
- The lower path is blocked. What fraction of photons reaches the dark detector? — A quarter.

## Misconceptions

| What people think | What is actually true | Where in the chapter we dispel it |
| --- | --- | --- |
| After $H$ the qubit is “really” in zero or in one, we just don't know | Then a second $H$ would give 50/50; the experiment gives 100 to 0 | “The experiment in which the coin is wrong”, coin counting next to amplitude counting |
| More paths to an outcome make it more likely | Paths can cancel each other, and the outcome will disappear | “Reinforcement and cancellation”; the shutter in the interferometer |
| Chances add | Amplitudes add; squaring is done at the end | The boxed rule, the tree of paths with two labellings |
| Interference is when many particles interfere with each other | Photons go one at a time; the paths of one and the same photon add | Interferometer scene: photons one at a time |
| The photon “splits in two” and goes along both paths in halves | The detector always catches a whole photon in one place; the amplitudes of paths add, not pieces of the photon | Interferometer: there is always exactly one click; the shutter absorbs a whole photon half the time |
| An amplitude is a wave of something in space | An amplitude is a number with a hand, from which a chance is obtained | Margin note about waves on water |
| A measurement in the middle “just looks” and spoils nothing | It removes one of the paths, and there is nothing left to cancel | “If you peek” |
| A quantum computer tries all paths and picks the best one | It arranges for wrong answers to cancel; it has no way to pick | Margin note at the end of the chapter |

## Problems

1. **Only ones.** Given: the circuit “$H$, empty slot, $H$” and the keys $Z$, $S$, $T$. Do: put a gate in the middle after which zero never comes up. Understand: cancellation can be moved from one outcome to the other by turning one hand a half turn. Answer: $Z$.
2. **Three to one.** Given: the same circuit, a phase slider in the middle. Do: make zero come up in 75% of runs; first guess the angle from the picture of hand addition, then check with a thousand runs. Understand: the chance is set by the angle between the hands. Answer: $60^\circ$ (or $300^\circ$).
3. **Who peeked.** Given: three hidden circuits “$H$, box, $H$”; one box is empty, another has $Z$, the third a measurement. Do: from the output statistics say which is which. Understand: a measurement in the middle leaves a trace — a 50/50 that no half-turn phase rotation gives. Answer: always zero — empty; always one — $Z$; equal — measurement. (Caveat for the author: $S$ in the box would give the same 50/50, so it is not in the set; they can be told apart by adding your own $S$ — a separate stretch problem.)
4. **The shutter.** Given: an interferometer, click counters, a shutter that can be placed on either path. Do: send 1000 photons without the shutter, then with the shutter on the lower path, then on the upper; record the dark detector's readings. Understand: the dark detector clicks only when one path is blocked; the expected numbers are 0, about 250 and about 250.
5. **Eight paths.** Given: three $H$ in a row from zero. Do: before running, say how many paths lead to zero and what the bars will show; then check by adding the hands. Understand: there are four paths to each outcome, and the result is the same as for one $H$. Check: the path amplitudes are $\pm\tfrac{1}{2\sqrt2}$; to zero — three with plus and one with minus, sum $\tfrac{1}{\sqrt2}$; to one — also three with plus and one with minus, sum $\tfrac{1}{\sqrt2}$.

## To verify

- **The half-silvered mirror as $H$ is a simplification.** A real beam splitter is described by a matrix that depends on its construction: in a symmetric one the reflected beam gets a quarter-turn phase shift, and the matrix contains $1\angle90^\circ$; in a plate coated on one side, reflection from one of the sides gives a half turn, and the matrix coincides with $H$. The difference comes down to phases on the paths; the result is the same: one detector bright, the other dark. The mirrors add the same turn to both paths — that is a global phase. The text does not mention this; a margin note or sidebar is needed.
- **Which detector exactly is dark** depends on the construction of the beam splitters and the arm lengths. In the book we assign: bright is outcome “zero”, dark is “one”.
- **Single photons.** The claim “photons go one at a time, and interference remains” relies on the experiment of Kwiat et al. (1995), where single photons went through a Michelson interferometer (see the chapter 6 note). Earlier single-photon experiments have not been checked — not verified.
- **“Amplitude clocks” and Feynman.** The title and the image of arrows added tail to head are usually associated with Feynman's book “QED”; it has not been read. The text does not cite it. Not verified.
- **A “path” is a way of counting, not a claim that the qubit “went” along one of the paths.** The phrasing “which path the qubit took” in the section “If you peek” is colloquial. Check that it does not push toward the misconception in the first row of the table.
- **Measurement in the middle.** Count: after measurement, zero or one with chance $\tfrac12$, the second $H$ from either gives equal; total $\tfrac12\cdot\tfrac12+\tfrac12\cdot\tfrac12=\tfrac12$ — verified.
- **The comparison with waves** is taken from de Wolf in one sentence; the analogy is bounded by a margin note.
- **Numbers.** Chance of zero $\cos^2\tfrac\varphi2$: $45^\circ$ — $0.8536$; $60^\circ$ — $0.75$; $90^\circ$ — $0.5$; $180^\circ$ — $0$. Length of the sum at $45^\circ$: $\cos22.5^\circ\approx0.924$. Derivation check: the squared length of the sum $\tfrac12+\tfrac12\angle\varphi$ equals $\tfrac14\left((1+\cos\varphi)^2+\sin^2\varphi\right)=\tfrac{1+\cos\varphi}{2}=\cos^2\tfrac\varphi2$. Matches Wong's 85.4% for the chain $HSTH$ (there the angle is $135^\circ$, chance of one $0.854$).
- **Three $H$.** $HHH=H$, chances 50/50; the signs of the paths are computed: a path gets a minus when it has the step “one → one” an odd number of times.
- **The shutter.** 50% absorbed, 25% to each detector — computed; this is the same count as with a measurement in the middle, only half the outcomes are lost.
- **The word “interference”**: none of the sources read introduces it early in the basics (see `Source comparison.md`, conclusion 3); the placement and presentation are ours.

## Sources

- [[de Wolf]] — §1.4, p. 9 — a three-step experiment: $H$ on $\lvert0\rangle$ and on $\lvert1\rangle$ gives equal, $H$ on their sum gives an exact answer; the comparison with waves. The move is taken, the text is our own.
- [[de Wolf]] — §1.3, p. 8 — how amplitudes differ from probabilities: amplitudes can be negative.
- [[de Wolf]] — ex. 2.11, p. 21 — the idea for the “who peeked” problem: a trace in a second qubit destroys interference.
- [[Quantum Country]] — QCVC, the “Two H in a row” step — first ask the reader to predict, then refute by calculation; the words “cancellation and reinforcement”.
- [[Quantum Country]] — Search, “What can we learn” — the general plan of algorithms: wrong answers cancel out.
- [[Wong — one qubit]] — 2.6.3, pp. 106–108; 2.7, pp. 111–112 — the calculations $H\lvert+\rangle=\lvert0\rangle$ and $HSTH\lvert0\rangle$ (85.4%) for checking numbers.
- [[Watrous — foundations]] — 1.2, pp. 21–22 — the technique of counting “part by part”.
- [[Wong — many qubits and algorithms]] — §7.3.3, p. 286 — signs add or cancel in Deutsch–Jozsa (for the margin note on algorithms).
- The Mach–Zehnder interferometer: it is not in the sources read. The description is the well-known setup; checked against the presentation in Elitzur and Vaidman's paper (see the chapter 6 note).
- Concepts: [[Interference]], [[Amplitude]], [[Phase]], [[H gate]], [[Measurement]], [[Born rule]].
