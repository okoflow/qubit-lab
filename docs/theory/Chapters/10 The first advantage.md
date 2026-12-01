---
tags: [chapter]
number: 10
part: IV. Algorithms
status: not written
---
# 10. The first advantage (Russian: «Первое преимущество»)

## Chapter question

Can you learn a property of a box by looking into it once instead of twice?

The reader has no ready answer, because common sense says “no”: the property “both answers are the same” depends on two answers, and one question brings one answer. To answer “yes”, you have to notice that we are asked not about the answers themselves but about whether they match — and that a qubit can bring back exactly that.

## Grounding

- [[H gate]]: $H\lvert0\rangle=\lvert+\rangle$, $H\lvert1\rangle=\lvert-\rangle$ and back, $HH=I$ (chapter 3).
- [[Phase]]: $\lvert+\rangle$ and $\lvert-\rangle$ give the same chances, but $H$ tells them apart; global phase is invisible, relative phase is visible (chapter 4).
- [[Interference]]: amplitudes with the same sign add up, with opposite signs they cancel (chapter 5).
- [[Two qubits]] and [[CNOT]]: the notation $\lvert00\rangle\ldots\lvert11\rangle$, “the state of the first next to the state of the second”, CNOT flips the second qubit if the first is 1 (chapter 7).
- [[X gate]] swaps $\lvert0\rangle$ and $\lvert1\rangle$ (chapter 3).

## What the reader takes away

1. Here an algorithm's work is counted in questions to the box ([[Oracle]]), and a quantum qubit can ask a question “in both positions at once” — but both answers cannot be read.
2. Phase kickback: if the answer qubit is in $\lvert-\rangle$, the box's answer goes into the sign in front of the question. The signs then add up or cancel, and the result shows a property of the box as a whole.
3. The advantage is honest but modest: one question instead of two, and in the big version ([[Deutsch–Jozsa algorithm]]) one instead of many only against a method with no right to err.

## Line of exposition

| Step | What is in the scene or picture | What we say | What notation appears |
| --- | --- | --- | --- |
| 1 | A closed box with one slot for a question (0 or 1) and a window for the answer (0 or 1). The reader feeds in 0 and 1 and sees the answers | The box answers each question with a zero or a one, and you cannot look inside | $f(0)$, $f(1)$ — the box's answer to question 0 and to question 1 |
| 2 | Four boxes in a row, under each a two-row table | There are only four such boxes: two always answer the same thing, two answer differently | the words “constant” and “non-constant” box |
| 3 | **Bet.** A box is chosen at random. Question to the reader: how many questions are needed to learn whether it is constant? | One answer tells nothing: after both 0 and 1, both options remain | — |
| 4 | The same four boxes, opened: inside are circuits of familiar gates on two lines — empty, $X$, CNOT, CNOT and $X$ | To ask with a qubit, the box is made a gate: it flips the answer qubit if the answer is 1 | the word “oracle” next to the words “question box” |
| 5 | Question qubit in $\lvert+\rangle$, answer qubit in $\lvert0\rangle$, after the box we measure both. 1000 runs | A question “in both positions at once” gives one random “question — answer” pair, just like an ordinary question | — |
| 6 | **Bet.** We put the answer qubit in $\lvert-\rangle$ and pass it through $X$. What changes on the bars? Nothing. And in the notation? | $X$ swaps the two terms in $\lvert-\rangle$, and a minus appears in front of the state | $X\lvert-\rangle=-\lvert-\rangle$ |
| 7 | CNOT box, question $\lvert+\rangle$, answer $\lvert-\rangle$. The question qubit's sphere: the arrow jumps from $\lvert+\rangle$ to $\lvert-\rangle$. The answer qubit's sphere does not change | The box writes into the answer qubit, but the question qubit changes: the minus goes to the term where the answer was 1 | $\lvert x\rangle\to(-1)^{f(x)}\lvert x\rangle$ — phase kickback |
| 8 | The four boxes in turn: after the box, the question arrow stays at $\lvert+\rangle$ for constant ones and moves to $\lvert-\rangle$ for non-constant ones | Two signs the same — the arrow stays put; different — the arrow is on the other side of the equator | $\tfrac{1}{\sqrt2}\bigl((-1)^{f(0)}\lvert0\rangle+(-1)^{f(1)}\lvert1\rangle\bigr)$ |
| 9 | We add the last $H$ and a measurement. The whole circuit: $H$ — box — $H$ — measurement. The outcome is always the same: 0 for constant, 1 for non-constant | We have known how to tell $\lvert+\rangle$ from $\lvert-\rangle$ since chapter 4: $H$ does it | the Deutsch algorithm circuit |
| 10 | Black box: the reader runs the circuit once, names the answer, then opens the box and checks with two ordinary questions | We learned whether the answers are the same, but not the answers themselves | — |
| 11 | A box with two question qubits: four questions 00, 01, 10, 11, four signs above the bars | The promise: the box is either constant or answers one on exactly half of the questions | the word “promise” |
| 12 | **Bet.** How many ordinary questions are needed for 8 inputs to answer for certain? Then — bars of signs and their average after a layer of $H$ | The amplitude of the outcome “all zeros” equals the average of the signs: $\pm1$ for a constant box, exactly 0 for a promised non-constant one | amplitude of $\lvert0\ldots0\rangle$ = average of the signs |
| 13 | Counting table: 2 versus 1; 5 versus 1 for 8 inputs; 513 versus 1 for 1024 — and next to it the line “random questions: 8 of them, error under 1%” | Against a method allowed to err occasionally, the advantage is small | — |
| 14 | The same circuit, a different box: a number is hidden, the box answers with parity | In one line: the same circuit reads the whole hidden number in one question (Bernstein–Vazirani) | — |

## Formulas in order

### 1. The box's answers: $f(0)$ and $f(1)$

- **Read as:** “f of zero”, “f of one”.
- **Symbols:** $f$ is the box's name; in the parentheses is the question; all together is the answer, 0 or 1.
- **Scene:** step 1, the box with a slot and a window.
- **What it means:** these are just two bits hidden in the box.
- **Example:** for the “opposite” box $f(0)=1$, $f(1)=0$.

The four boxes:

| Box | $f(0)$ | $f(1)$ | Kind | What is inside (the question qubit is on top) |
| --- | --- | --- | --- | --- |
| “always 0” | 0 | 0 | constant | nothing |
| “always 1” | 1 | 1 | constant | $X$ on the answer qubit |
| “repeat” | 0 | 1 | non-constant | CNOT |
| “opposite” | 1 | 0 | non-constant | CNOT, then $X$ on the answer qubit |

### 2. $X\lvert-\rangle=-\lvert-\rangle$

- **Read as:** “X on ket minus gives minus ket minus”.
- **Symbols:** on the left the gate $X$ is applied to the state $\lvert-\rangle$; on the right is the same state with a minus in front.
- **Scene:** step 6: the probability bars do not change, the arrow on the sphere does not move.
- **What it means:** the flip does not change the state $\lvert-\rangle$, but gives it a “minus” sign.
- **Example:** $\lvert-\rangle=\tfrac{1}{\sqrt2}\lvert0\rangle-\tfrac{1}{\sqrt2}\lvert1\rangle$. After $X$: $\tfrac{1}{\sqrt2}\lvert1\rangle-\tfrac{1}{\sqrt2}\lvert0\rangle$. This is the previous expression multiplied by $-1$.

### 3. Phase kickback: $\lvert x\rangle\to(-1)^{f(x)}\lvert x\rangle$

- **Read as:** “ket x goes to minus one to the power f of x times ket x”.
- **Symbols:** $x$ is the question (0 or 1); $f(x)$ is the box's answer to it; $(-1)^{f(x)}$ is a sign: $(-1)^0=+1$, $(-1)^1=-1$; the arrow means “the box turns the left side into the right side”. The answer qubit is omitted from the notation: it was $\lvert-\rangle$ and stayed $\lvert-\rangle$.
- **Scene:** step 7, the question qubit's arrow jumps across the sphere.
- **What it means:** where the box's answer is 1, a minus appears in front of the question; where it is 0, nothing changes.
- **Example:** the “repeat” box, $f(0)=0$, $f(1)=1$. Then $\lvert0\rangle\to\lvert0\rangle$, $\lvert1\rangle\to-\lvert1\rangle$, and $\lvert+\rangle=\tfrac{1}{\sqrt2}(\lvert0\rangle+\lvert1\rangle)$ goes to $\tfrac{1}{\sqrt2}(\lvert0\rangle-\lvert1\rangle)=\lvert-\rangle$.

### 4. The state after the box

$$\tfrac{1}{\sqrt2}\Bigl((-1)^{f(0)}\lvert0\rangle+(-1)^{f(1)}\lvert1\rangle\Bigr)$$

- **Read as:** “the sign of the first answer times ket zero plus the sign of the second answer times ket one, all divided by the square root of two”.
- **Scene:** step 8.
- **What it means:** both of the box's answers are written as signs in one qubit.
- **Example:** the table below.

| Box | Signs | State after the box | After $H$ | Outcome |
| --- | --- | --- | --- | --- |
| “always 0” | $+,+$ | $\lvert+\rangle$ | $\lvert0\rangle$ | 0 |
| “always 1” | $-,-$ | $-\lvert+\rangle$ | $-\lvert0\rangle$ | 0 |
| “repeat” | $+,-$ | $\lvert-\rangle$ | $\lvert1\rangle$ | 1 |
| “opposite” | $-,+$ | $-\lvert-\rangle$ | $-\lvert1\rangle$ | 1 |

A minus in front of the whole state is a global phase and does not affect the outcome (chapter 4).

### 5. The amplitude of the outcome “all zeros” in the big version

$$\text{amplitude of } \lvert0\ldots0\rangle=\frac{\text{sum of signs}}{\text{number of questions}}$$

- **Read as:** “the amplitude of the all-zeros string equals the average of the signs”.
- **Symbols:** the sign of question $x$ is $(-1)^{f(x)}$; the number of questions for $n$ qubits is $2^n$.
- **Scene:** step 12, the bars of signs and the average line.
- **What it means:** equal signs add up to one; equally many pluses and minuses give zero.
- **Example, two question qubits:** signs $+,-,-,+$ — average $\tfrac{1-1-1+1}{4}=0$, outcome 00 never comes up. Signs $-,-,-,-$ — average $-1$, chance $(-1)^2=1$, outcome 00 always comes up.

## Theory

### The question box

Picture a closed box. You can drop a question into it — a zero or a one — and it shows an answer, also a zero or a one. We write the answer to question 0 as $f(0)$, and to question 1 as $f(1)$. Read “f of zero” and “f of one”.

[scene: a box with a slot for the question and a window for the answer; the reader feeds in 0 and 1]

There are only four different boxes. Two always answer the same: “always 0” and “always 1”. We call them constant. The other two answer differently: “repeat” returns the question itself, “opposite” returns its opposite.

The task: you are given one of the four boxes. Find out whether it is constant. In 1985 David Deutsch proposed this task as the first one where a qubit beats a bit, and it bears his name.

### The ordinary way: two questions

Try to get by with one question. You asked 0 and got 1. It could be “always 1”, or it could be “opposite”. One box is constant, the other is not. Whatever you ask and whatever you hear, both options remain.

An ordinary computer needs two questions. It cannot do with fewer.

[margin note: in this chapter work is counted in questions to the box, not in seconds. Such a box is called an oracle: it answers only what it was asked.]

### Asking with a qubit

To ask a question with a qubit, the box is made into a gate on two qubits. The first qubit carries the question, the second receives the answer. There is one rule: if the answer is 1, the box flips the answer qubit.

[picture: four opened boxes — empty; $X$; CNOT; CNOT and $X$]

Inside, all four boxes are built from gates you know. “Repeat” is exactly the CNOT from chapter 7.

First thought: put the question qubit in $\lvert+\rangle$, and the box will answer both questions at once. It really will. But when you measure, you will see one “question — answer” pair, a random one. An ordinary question gives exactly as much.

[scene: 1000 runs, bars of “question — answer” pairs]

A quantum computer does not read all the answers at once. We need a different move.

### Where the answer goes

Let us put the answer qubit not in $\lvert0\rangle$ but in $\lvert-\rangle$. Let us see what a flip does to it:

$$X\lvert-\rangle=-\lvert-\rangle$$

$\lvert-\rangle$ has two terms with opposite signs. $X$ swaps them, and the result is the same state with a minus in front. The arrow on the sphere has not moved.

It looks as if nothing happened: a minus in front of the whole state is a global phase, and it cannot be seen. But the box does not always flip the answer qubit, only where the answer is 1. So the minus appears only there too.

[scene: the “repeat” box, question in $\lvert+\rangle$, answer in $\lvert-\rangle$; the question arrow jumps to $\lvert-\rangle$]

Now this is strange. The box wrote into the answer qubit, but the question qubit changed. The answer qubit stayed as it was. This is called phase kickback and is written like this:

$$\lvert x\rangle\to(-1)^{f(x)}\lvert x\rangle$$

Here $x$ is the question. The number $(-1)^{f(x)}$ is just a sign: plus if the answer is 0, and minus if the answer is 1. The box puts the sign of its answer in front of each question.

### One question instead of two

Now let us put it all together. The question qubit is in $\lvert+\rangle$, and the box places the signs:

$$\tfrac{1}{\sqrt2}\Bigl((-1)^{f(0)}\lvert0\rangle+(-1)^{f(1)}\lvert1\rangle\Bigr)$$

If the box is constant, the signs are equal, and this is $\lvert+\rangle$, possibly with a global minus. If it is non-constant, the signs differ, and this is $\lvert-\rangle$. We learned to tell these two states apart in chapter 4: the gate $H$ turns $\lvert+\rangle$ into $\lvert0\rangle$ and $\lvert-\rangle$ into $\lvert1\rangle$.

[picture: the circuit $H$ — box — $H$ — measurement; answer qubit: $X$, $H$]

We measure. Zero — the box is constant. One — non-constant. The answer is exact, and there was one question.

Notice what we did not learn. We know neither $f(0)$ nor $f(1)$. We only learned whether they are equal. You cannot get more than one bit out of one measurement, and the algorithm is built so that this bit is the one we need.

### A bigger box

Let the question consist of $n$ bits. There are now $2^n$ questions. We are promised: the box is either constant or answers one on exactly half of the questions. We need to say which of the two it is. This is the Deutsch–Jozsa problem (1992).

In the worst case an ordinary computer needs to ask more than half: as long as all answers match, the box could turn out to be either. For 8 questions this is 5, for 1024 it is already 513.

The quantum circuit is the same: $H$ on each question qubit, the box, then $H$ on each again. After the box there is a sign in front of each question. The final $H$ gates bring them together, and the outcome “all zeros” gets an amplitude equal to the average of the signs.

[scene: bars of signs, the average line]

For a constant box all signs are the same: the average is $+1$ or $-1$, and the chance is 1. For a promised non-constant one there are equally many pluses and minuses: the average is 0. So if you see all zeros, the box is constant; if you see anything else, it is not. One question.

[margin note: the same circuit with a different box reads a hidden $n$-bit number in one question; an ordinary computer needs $n$ questions. This is the Bernstein–Vazirani algorithm.]

### The count

One question instead of 513 looks like a huge advantage. But let us look honestly. Let us allow the ordinary computer to err occasionally. It asks 8 random questions. If the answers differ, the box is non-constant, for certain. If they are all the same, it says “constant” and is wrong less often than once in a hundred. Eight questions are enough for a box of any size.

So the advantage is real but modest. The chapter was needed for the technique: hide the answer in a sign and let the signs add up. In the next two chapters it will start working in earnest.

## Check questions

**The question box**
- How many different boxes are there with one bit in and one bit out? — Four.
- Which two of the four boxes are constant? — “Always 0” and “always 1”.

**The ordinary way**
- You asked 0 and got 0. Which two boxes could it be? — “Always 0” and “repeat”.
- How many questions does an ordinary computer need to learn whether a box is constant? — Two.

**Asking with a qubit**
- Which familiar gate is hidden in the “repeat” box? — CNOT.
- Question qubit in $\lvert+\rangle$, answer qubit in $\lvert0\rangle$. How many “question — answer” pairs will the measurement show? — One, a random one.

**Where the answer goes**
- What does the gate $X$ do to the state $\lvert-\rangle$? — Puts a minus in front of it.
- What state must the answer qubit be in for the answer to go into the sign? — In $\lvert-\rangle$.
- Which qubit changes in phase kickback: the question or the answer qubit? — The question qubit.

**One question instead of two**
- What state is the question qubit in after a constant box? — In $\lvert+\rangle$.
- Which gate turns the difference between $\lvert+\rangle$ and $\lvert-\rangle$ into the difference between 0 and 1? — $H$.
- Does the Deutsch algorithm learn the value $f(0)$? — No.

**A bigger box and the count**
- What is the amplitude of the outcome “all zeros” if there are equally many pluses and minuses? — Zero.
- How many ordinary questions are needed for certain for a box with 8 inputs? — Five.
- How many random questions are enough for an ordinary computer to err less than 1% of the time? — Eight.

## Misconceptions

| What people think | What is actually true | Where in the chapter we dispel it |
| --- | --- | --- |
| A qubit in superposition asks the box about everything at once, and we get all the answers | A measurement shows one random “question — answer” pair. All the answers cannot be read | Step 5, section “Asking with a qubit”: the 1000-run experiment |
| The Deutsch algorithm learns both bits $f(0)$ and $f(1)$ in one question | It only learns whether they are equal. The values themselves stay unknown | Step 10, end of section “One question instead of two” |
| The box writes into the answer qubit, so the answer qubit changes | With the answer qubit in $\lvert-\rangle$ it does not change at all; the question qubit gets the sign | Step 7, section “Where the answer goes” |
| A minus in front of a state means nothing | It means nothing if it stands in front of the whole state. If it is only in front of one term, it is a relative phase, and $H$ sees it | Steps 6–7, reference to chapter 4 |
| Deutsch–Jozsa is hundreds of times faster than an ordinary computer | Only against a method with no right to err. Eight random questions give an error under 1% | Step 13, section “The count” |
| An advantage in questions is an advantage in time | Questions are counted while the box is closed. How many gates it takes to build the box itself is not counted | Margin note about the oracle |
| The last $H$ is a formality | Without it, outcome 0 or 1 comes up equally often for any box: the signs are there, but they cannot be seen | Problem 3 |

## Problems

1. **The ordinary way.** Given: a closed box, buttons “ask 0” and “ask 1”. Do: determine whether the box is constant, and try to manage with one question. Understand: after one answer there are always two boxes left — a constant one and a non-constant one.
2. **Black box.** Given: a ready Deutsch circuit and a closed box chosen at random. Do: run the circuit once, write down the answer; then open the box and check it with two ordinary questions. Repeat five times. Understand: the circuit never errs, but it does not reveal the box's contents (which of the two constant or two non-constant ones).
3. **Without the last $H$.** Given: a Deutsch circuit from which the second $H$ on the question qubit can be removed. Do: remove it, run 1000 times for each of the four boxes. Understand: the bars are 50/50 for all four; the sign is there, but the chances do not show it until $H$ turns it into 0 or 1.
4. **Answer qubit in $\lvert0\rangle$.** Given: the same circuit, but the answer qubit can be left in $\lvert0\rangle$. Do: run it for a non-constant box. Understand: there is no kickback, and the algorithm stops telling boxes apart; the state $\lvert-\rangle$ on the answer line is the technique itself.
5. **Big box.** Given: a box with three question qubits (8 questions) with the promise. Do: first ask one at a time the ordinary way, counting questions until you are sure; then run the quantum circuit once and open the box. Understand: for certain, it is up to five questions versus one; but if you allow yourself a rare error, the ordinary way is hardly worse.

## Counting the advantage

| Problem | Ordinary computer, for certain | Ordinary computer, with a rare error | Quantum |
| --- | --- | --- | --- |
| Deutsch: 2 possible questions | 2 | 2 (one question gives nothing) | 1 |
| Deutsch–Jozsa, $n=3$: 8 possible questions | 5 | 8 random, error under 1% | 1 |
| Deutsch–Jozsa, $n=10$: 1024 | 513 | 8 random, error under 1% | 1 |
| Deutsch–Jozsa, general case | $2^{n-1}+1$ | $k$ questions, error at most $2^{1-k}$ | 1 |
| Bernstein–Vazirani, $n$ bits | $n$ | $n$ | 1 |

- **Where $2^{n-1}+1$ comes from:** for a non-constant box exactly half of the answers are zeros. In the worst case the first $2^{n-1}$ answers matched; only the next one settles it.
- **Where $2^{1-k}$ comes from:** if the box is non-constant, each random question gives 0 or 1 with chance $\tfrac12$. All $k$ answers match with chance $2\cdot\bigl(\tfrac12\bigr)^k$. For $k=8$ this is $\tfrac{1}{128}\approx0.8\%$.
- **In what sense it is an advantage:** in the number of questions to the closed box, and the quantum circuit's answer is exact.
- **In what sense it is not:** the problem was invented for the algorithm and has no practical use; against random questions the advantage is a constant factor, not “exponential”; the number of gates inside the box is not counted; one run still yields one bit (Deutsch) or one string (Bernstein–Vazirani).

## To verify

- **Simplified notation.** In the main text the oracle is defined in words (“flips the answer qubit if the answer is 1”), without the notation $\lvert x\rangle\lvert y\rangle\to\lvert x\rangle\lvert y\oplus f(x)\rangle$ and the symbol $\oplus$. The notation can be given in a “more detail” sidebar — that is how [[Watrous — algorithms and errors]] and [[Wong — many qubits and algorithms]] write it.
- **Amplitude of “all zeros” = average of the signs** is given without the general formula for a layer of $H$ gates. An argument that can be shown on two qubits: each $H$ sends both $\lvert0\rangle$ and $\lvert1\rangle$ to $\lvert0\rangle$ with amplitude $+\tfrac{1}{\sqrt2}$, so each question contributes $\tfrac12\cdot\tfrac12\cdot$ sign to outcome 00. For the other outcomes the contributions have different signs; we do not cover them.
- **The error estimate $2^{1-k}$** is computed for questions with replacement (questions may repeat). Without repeats the error is even smaller. The claim “8 questions — under 1%” holds either way.
- **Qubit order.** In Wong the right qubit is the top line; in ours the question qubit is on top and on the left in the notation. When checking against the source, the formulas have to be mirrored.
- **Dates.** 1985 (Deutsch) and 1992 (Deutsch–Jozsa) are taken from de Wolf's bibliography. Deutsch's original 1985 algorithm was probabilistic; the exact one-query version appeared later (Cleve, Ekert, Macchiavello, Mosca, 1998) — **not verified**; the chapter text does not mention this. The year of the Bernstein–Vazirani algorithm is not named in the text — **not verified**.
- **Box built from gates.** The “what is inside” table is correct for a box that flips the answer qubit; verified by substitution for all four functions.
- **Debatable:** the words “a question in both positions at once” in step 5 are on the edge of a forbidden image. In the text they are immediately followed by an experiment showing that you cannot get all the answers; the word “parallel” is not used.

## Sources

- [[Watrous — algorithms and errors]] — lesson 5, pp. 133–137 — table of the four functions; the Deutsch problem as a question about whether two bits match; two views of phase kickback, the second via $X\lvert-\rangle=-\lvert-\rangle$; the words “a modest beginning”.
- [[Watrous — algorithms and errors]] — lesson 5, pp. 138–142 — the promise in the Deutsch–Jozsa problem; reading the answer from the single outcome “all zeros”; analysis of the randomized algorithm.
- [[Wong — many qubits and algorithms]] — §7.1, pp. 273–277 — counting in questions, the dialogue with the oracle, the phase oracle; §7.2, pp. 278–281 — the caveat “we did not learn the bits themselves”; §7.3, pp. 281–286 — two ordinary solutions, “8 questions — under 1%”; §7.4 — Bernstein–Vazirani as the same circuit; ex. 7.7 — the problem without the last $H$; ex. 7.5, 7.12 — the “black box” format.
- [[de Wolf]] — §2.3–2.4, pp. 16–19 — the caveat that a superposition of questions by itself gives nothing; the honest comparison with an algorithm allowed to err; ex. 2.12; dates from the bibliography.
- Our own: boxes as circuits of $X$ and CNOT; the order “first the failed experiment with the answer in $\lvert0\rangle$, then $\lvert-\rangle$”; the average of signs on bars as a bridge to chapter 11.
