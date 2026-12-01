---
tags: [chapter]
number: 11
part: IV. Algorithms
status: not written
---
# 11. Grover (Russian: «Гровер»)

## Chapter question

How do you find one name in a phone book faster than by leafing through it page by page?

The book is sorted by name, and all you have is a number. There is no order to hold on to, and it seems nothing can be devised besides brute force: until an entry is checked, nothing is known about it. The reader has no ready answer, because every trick of ordinary search relies on order in the data, and here there is none.

## Grounding

- [[Amplitude]] and [[Born rule]]: the chance of an outcome equals the square of its amplitude; the squares sum to 1 (chapter 2).
- [[H gate]] on each qubit gives all outcomes with equal amplitudes (chapters 3 and 7).
- [[Phase]]: a minus in front of one term does not change the chances, but it can be made visible (chapter 4).
- [[Interference]]: amplitudes add up and cancel (chapter 5).
- [[Oracle]] and phase kickback: the box puts a minus in front of the question it answers “yes” to: $\lvert x\rangle\to(-1)^{f(x)}\lvert x\rangle$ (chapter 10).
- The average of the signs on bars from the Deutsch–Jozsa problem (chapter 10).

## What the reader takes away

1. A step of [[Grover's algorithm]] is two reflections: the box flips the sign of the target, the second mirror reflects all amplitudes about their average. Together they rotate the arrow by the same angle $2\theta$ toward the target.
2. About $\tfrac{\pi}{4}\sqrt N$ steps are needed, and extra steps take the arrow past it: more does not mean better.
3. The advantage is the square root of the number of options. That is a lot, but it is not “instant”, and hard search problems do not become easy.

## Line of exposition

| Step | What is in the scene or picture | What we say | What notation appears |
| --- | --- | --- | --- |
| 1 | A phone book: search by name is instant, by number the pages turn one after another and a check counter grows | Finding a number by name is easy; finding a name by number only goes one by one | $N$ — the number of entries |
| 2 | Four closed cards, one is “the one”. The reader opens them one at a time, with an attempt counter. Then the same with a million (sped up) | On average you will have to check half, in the worst case all | on average about $\tfrac N2$ checks |
| 3 | Four amplitude bars of equal height $\tfrac12$; under them probability bars of 25% each | We start knowing nothing: all entries are equal | $\tfrac12\bigl(\lvert00\rangle+\lvert01\rangle+\lvert10\rangle+\lvert11\rangle\bigr)$ |
| 4 | The box from chapter 10: the target's bar flips downward. The probability bars do not change | The box recognized the target and marked it with a minus, but the chances are the same — the mark is invisible | — |
| 5 | **Bet.** Amplitudes $\tfrac12,\tfrac12,-\tfrac12,\tfrac12$. What happens if each is reflected about their average? The reader chooses among three pictures | The average is $\tfrac14$; three bars drop to zero, the flipped one grows to 1 | new amplitude $=2\cdot\text{average}-\text{old}$ |
| 6 | Measurement: the target comes up 1000 times out of 1000 | For four entries one question to the box was enough, and the answer is exact | — |
| 7 | A plane: the axis to the right is “the rest”, the axis up is “the target”. The arrow at 30° to the horizontal | All amplitudes can be replaced by one arrow: its height is the target's amplitude | $\sin\theta=\tfrac{1}{\sqrt N}$ |
| 8 | The first mirror is the horizontal axis: the arrow goes to 30° below the axis | The minus on the target is a reflection of the arrow about the “rest” axis | — |
| 9 | The second mirror is the line of the initial arrow: the arrow stands vertical. Next to it the same bars from step 5 change at the same time | Reflection about the average on the bars and reflection about the initial arrow on the plane are the same action | two reflections = rotation by $2\theta$ |
| 10 | Eight entries: the arrow starts at 20.7°, the step is 41.4°. A “step” button and a probability bar: 12.5% → 78% → 94.5% | Each step rotates the arrow by the same angle | after $k$ steps the angle is $(2k+1)\theta$, the chance $\sin^2\bigl((2k+1)\theta\bigr)$ |
| 11 | **Bet.** After two steps 94.5%. What happens after the third? The reader presses: 33% | The arrow overshot the vertical: an extra step spoils the answer | — |
| 12 | A slider for $N$ from 4 to a million: the initial angle shrinks, the number of steps to the vertical grows; a graph of “entries — steps” | The arrow has to travel a quarter turn in steps of $2\theta$ | $k\approx\tfrac{\pi}{4}\sqrt N$ |
| 13 | Table: a million entries — 500,000 checks versus 785 steps; for a problem with $2^{100}$ options — $2^{50}$ steps | The square root of a huge number is still a huge number | — |
| 14 | A black box with 8 or 16 entries: the reader chooses the number of steps, measures, then opens the box | You need to know when to stop | — |

## Formulas in order

### 1. The initial state for four entries

$$\tfrac12\lvert00\rangle+\tfrac12\lvert01\rangle+\tfrac12\lvert10\rangle+\tfrac12\lvert11\rangle$$

- **Read as:** “one half ket zero-zero plus one half ket zero-one…”.
- **Symbols:** each entry of the book is one outcome of two qubits; the number in front of it is the amplitude.
- **Scene:** step 3, four equal bars.
- **What it means:** while we know nothing, all entries are on an equal footing.
- **Example:** the chance of each entry is $\bigl(\tfrac12\bigr)^2=25\%$. For $N$ entries the amplitude of each is $\tfrac{1}{\sqrt N}$, the chance $\tfrac1N$.

### 2. Reflection about the average

$$\text{new amplitude}=2\cdot\text{average}-\text{old amplitude}$$

- **Read as:** “the new amplitude equals two averages minus the old one”.
- **Symbols:** the average is the sum of all amplitudes divided by their number.
- **Scene:** step 5, a horizontal average line and bars that flip over it.
- **What it means:** whatever was above the average by some amount ends up below it by the same amount, and vice versa.
- **Example ($N=4$, the target is the third entry):** amplitudes $\tfrac12,\tfrac12,-\tfrac12,\tfrac12$; average $\tfrac{1}{4}\bigl(\tfrac12+\tfrac12-\tfrac12+\tfrac12\bigr)=\tfrac14$. New ones: $2\cdot\tfrac14-\tfrac12=0$ for three of them and $2\cdot\tfrac14+\tfrac12=1$ for the target.

### 3. The arrow on the plane and the angle $\theta$

$$\sin\theta=\frac{1}{\sqrt N}$$

- **Read as:** “sine theta equals one divided by the square root of N”.
- **Symbols:** $\theta$ is the angle between the initial arrow and the “rest” axis; $N$ is the number of entries. The arrow's height above the axis is the target's amplitude; the arrow's length is 1.
- **Scene:** step 7, the “target — rest” plane.
- **What it means:** the more entries, the lower the initial arrow lies.
- **Example:** $N=4$: $\sin\theta=\tfrac12$, $\theta=30°$. $N=8$: $\theta\approx20.7°$. $N=1\,000\,000$: $\theta\approx0.057°$.

This is not the Bloch sphere. Here the axes are two states, and the angle between “target” and “rest” is 90°; there is no need to halve it.

### 4. A step is a rotation by $2\theta$

$$\text{angle after } k \text{ steps}=(2k+1)\,\theta,\qquad \text{chance}=\sin^2\bigl((2k+1)\theta\bigr)$$

- **Read as:** “the angle after k steps equals two k plus one times theta; the chance is the square of the sine of that angle”.
- **Symbols:** $k$ is the number of steps; each step is one question to the box and one reflection about the average.
- **Scene:** steps 8–10, two mirrors and the “step” button.
- **What it means:** the arrow starts at angle $\theta$ and each step adds $2\theta$; the chance of finding the target is the square of its height.
- **Example ($N=4$):** $k=1$: angle $3\cdot30°=90°$, chance $\sin^290°=1$. $k=2$: $150°$, chance $\tfrac14$.
- **Example ($N=8$):**

| Steps | Angle | Chance of finding |
| --- | --- | --- |
| 0 | 20.7° | 12.5% |
| 1 | 62.1° | 78.1% |
| 2 | 103.5° | 94.5% |
| 3 | 144.9° | 33.0% |

### 5. The number of steps

$$k\approx\frac{\pi}{4}\sqrt N$$

- **Read as:** “k is approximately pi over four times the square root of N”.
- **Symbols:** $\pi\approx3.14$; $\tfrac{\pi}{4}\approx0.785$.
- **Scene:** step 12, the $N$ slider.
- **What it means:** to the vertical is a quarter turn, and the longer the book, the smaller the step; the number of steps needed is roughly three quarters of the square root of the number of entries.
- **Where it comes from:** we need $(2k+1)\theta=90°$. For large $N$ the angle is small, and $\theta\approx\tfrac{1}{\sqrt N}$ (in radians). Hence $k\approx\tfrac{\pi}{4}\sqrt N-\tfrac12$.
- **Example:** $N=1\,000\,000$: $\sqrt N=1000$, $k\approx785$. $N=16$: $k\approx3$ (chance 96.1%). $N=64$: $k\approx6$ (99.7%).

## Theory

### The book backwards

A phone book is sorted by name. Finding a number by name is easy: open it in the middle, see which half to look in, repeat. Now the other way round: you have a number and need the name. The ordering by name does not help here.

[scene: a book; search by name — three spreads, search by number — a check counter]

Let us agree on the rules. There are $N$ entries. There is a box, as in chapter 10: it is shown an entry and answers “yes” or “no”. It says “yes” to exactly one entry. We count the work in questions to the box.

[margin note: the book is an image. In reality the box is a check that is easy to perform: does the password fit, does a set of numbers solve the problem. Hard to find, easy to check.]

### The ordinary way

All that is left is to ask one by one. If you are lucky, you guess on the first try. If not, you go all the way to the end. On average about $\tfrac N2$ questions are needed. For a million entries that is half a million.

The ordinary way cannot be faster: until an entry is checked, nothing is known about it.

### Four entries: one question

Take the smallest book: four entries, two qubits. The gate $H$ on each gives a state in which all four outcomes are equal:

$$\tfrac12\lvert00\rangle+\tfrac12\lvert01\rangle+\tfrac12\lvert10\rangle+\tfrac12\lvert11\rangle$$

[scene: four amplitude bars of height $\tfrac12$]

The chance of each entry is 25%. Now let us ask the box a question. By the rule of chapter 10 it puts a minus in front of the entry it answers “yes” to. Let it be the third. The amplitudes have become $\tfrac12,\tfrac12,-\tfrac12,\tfrac12$.

The chances have not changed: the square of a minus is a plus. The box marked the target, but we cannot see the mark. In chapter 10 the gate $H$ made the sign visible. Here a different action is needed.

Here it is: reflect each amplitude about their average.

$$\text{new amplitude}=2\cdot\text{average}-\text{old amplitude}$$

Try to guess what comes out, and then we will compute. The average is $\tfrac14\bigl(\tfrac12+\tfrac12-\tfrac12+\tfrac12\bigr)=\tfrac14$. Three bars were above the average by $\tfrac14$ — they will be below it by $\tfrac14$, that is, they drop to zero. The flipped one was below by $\tfrac34$ — it will be above by $\tfrac34$, that is, equal to 1.

[scene: the average line; three bars drop to zero, one grows to 1]

The amplitudes are $0,0,1,0$. The measurement will show the third entry for certain. One question instead of two or three.

Why did it work? The minus dragged the average down. The ordinary entries ended up slightly above it, and the marked one far below it. The reflection made the far-off one tall.

### The same thing with an arrow

There may be a million bars, and keeping track of each is inconvenient. But there is no need to: all entries except the target always have the same amplitude. So the whole state is given by two numbers — the target's amplitude and the common share of the rest. Two numbers make an arrow on a plane.

[scene: a plane; to the right the “rest” axis, up the “target” axis; the arrow at angle $\theta$]

The arrow's height is the target's amplitude. At the start it equals $\tfrac{1}{\sqrt N}$, and the arrow's length is 1. So the angle $\theta$ between the arrow and the “rest” axis is found from the condition

$$\sin\theta=\frac{1}{\sqrt N}$$

For four entries $\sin\theta=\tfrac12$, and the angle is 30°.

[margin note: this is not the sphere from chapter 1. There the angle between $\lvert0\rangle$ and $\lvert1\rangle$ is half a turn; here the angle between “target” and “rest” is a right angle.]

What does the box do? It changes the sign of the target's amplitude, that is, of the height. The arrow is reflected about the “rest” axis, as in a mirror: it was 30° above — now it is 30° below.

What does reflection about the average do? This is going to be the hardest part of the chapter. The initial arrow is the state in which all amplitudes are equal. The part of any state that “points along” it is exactly the common average of all amplitudes. Reflection about the average keeps this part and flips everything else. On the plane this is a mirror placed along the initial arrow.

[more detail: the mirror is built from familiar gates — $H$ on each qubit, a sign change on all outcomes except “all zeros”, and $H$ on each again]

The arrow was 30° below the axis, the mirror stands 30° above. There are 60° between them. After the reflection the arrow ends up 60° on the other side of the mirror: $30°+60°=90°$. Vertical. The same answer as on the bars.

[scene: the two mirrors in turn; next to it the bars change in step]

### A step is a rotation

Two reflections in a row always give a rotation by twice the angle between the mirrors. Our mirrors are at angle $\theta$, so each step rotates the arrow by $2\theta$ toward the target. After $k$ steps the angle is $(2k+1)\theta$, and the chance of finding the target is the square of the height:

$$\text{chance}=\sin^2\bigl((2k+1)\theta\bigr)$$

For eight entries $\theta\approx20.7°$. The chances by step: 12.5%, then 78%, then 94.5%.

And after the third step? Place your bet. The answer: 33%. The arrow passed the vertical and started going down. Extra steps spoil the result, and this is what sets Grover apart from ordinary search: you need to know when to stop.

[scene: the “step” button, the arrow and the probability bar; $N=8$]

To reach the vertical the arrow has to travel a quarter turn in steps of $2\theta$. For large $N$ this gives

$$k\approx\frac{\pi}{4}\sqrt N$$

For a million entries, 785 steps.

### The count

An ordinary computer needs half a million questions on average, a quantum one 785. That is noticeably faster. But it is not instant, and a quantum computer does not look into all the entries at once: step by step it pumps amplitude toward the right one.

And the main caveat. Hard search problems — schedules, packing, key search — are frightening because there are $2^n$ options. Grover leaves the square root of that number: $2^{n/2}$. For $n=100$ that is $2^{50}$, about a million billion steps. The square root of a huge number is still a huge number. It has been proven that without knowledge of the problem's structure even a quantum computer cannot search faster.

## Check questions

**The book backwards and the ordinary way**
- How many questions does ordinary search need on average among a million entries? — About half a million.
- How many entries does the box answer “yes” to in our problem? — One.

**Four entries**
- What amplitude does each of the four entries have at the start? — One half.
- Does the box's answer change the chances of the outcomes? — No, only the sign.
- What is the average of the amplitudes $\tfrac12,\tfrac12,-\tfrac12,\tfrac12$? — One quarter.
- What is the chance of finding the target among four entries after one step? — 100%.

**The same thing with an arrow**
- What does the arrow's height on the “target — rest” plane show? — The target's amplitude.
- At what angle does the initial arrow lie for four entries? — 30°.
- About which axis does the box reflect the arrow? — The “rest” axis.
- Along what does the second mirror stand? — Along the initial arrow.

**A step is a rotation**
- By what angle does one Grover step rotate the arrow? — By $2\theta$.
- What happens to the chance if you take an extra step? — It drops.
- Roughly how many steps are needed for a million entries? — 785.

**The count**
- How many Grover steps does a problem with $2^{100}$ options need? — About $2^{50}$.
- Does Grover make hard search problems easy? — No.

## Misconceptions

| What people think | What is actually true | Where in the chapter we dispel it |
| --- | --- | --- |
| A quantum computer looks into all entries at once and sees the right one | The box only puts a minus; the chances after it are the same. The right entry is brought out step by step, and about $\sqrt N$ steps are needed | Step 4, section “Four entries”; section “The count” |
| The more steps, the more reliable the answer | The arrow passes the vertical and goes down: for $N=8$ after three steps the chance is 33% instead of 94.5% | Step 11, section “A step is a rotation”, problem 3 |
| Grover always finds the answer exactly | Exactly for $N=4$. Usually almost exactly: for $N=8$ the best chance is 94.5%. The answer is checked with one ordinary question and repeated on failure | Step 10, the table for $N=8$ |
| Grover solves hard search problems (NP) | $2^n$ becomes $2^{n/2}$ — still an exponential. And without knowledge of the problem you cannot do faster | Step 13, section “The count” |
| “Reflection about the average” and “rotation of the arrow” are two different explanations | They are one action in two views: the bars and the arrow change in step | Step 9, section “The same thing with an arrow” |
| Grover searches a real database, for example a phone book | The box is a check built from gates. To “load” a real book, you would still have to read it in full | Margin note in section “The book backwards” |
| The arrow on the plane is the same as the one on the sphere | On the plane the axes are the states “target” and “rest” at a right angle; on the sphere $\lvert0\rangle$ and $\lvert1\rangle$ are opposite each other | Margin note in section “The same thing with an arrow” |

## Problems

1. **Ordinary search.** Given: 16 closed cards, one is marked. Do: find it by opening one at a time; repeat five times and write down the number of attempts. Understand: on average it comes to about eight, and no strategy improves on that.
2. **One step by hand.** Given: four amplitude bars of $\tfrac12$, buttons “box” and “reflect about the average”. Do: before pressing the second button, compute the average and predict the new heights; press and compare. Understand: where the 100% for $N=4$ comes from.
3. **Overshoot.** Given: $N=4$ and $N=8$, a “step” button, a probability bar and the arrow on the plane. Do: for $N=4$ take two steps instead of one (the chance drops to 25%); for $N=8$ find the number of steps with the highest chance. Understand: a step is a rotation by a constant angle, and the vertical can be overshot.
4. **Two views of one step.** Given: bars and the plane side by side, $N=8$. Do: press “box” and “reflect” separately and after each press say what happened in both views. Understand: the box is a mirror along the “rest” axis, reflection about the average is a mirror along the initial arrow; the arrow's height equals the height of the target's bar.
5. **Black box.** Given: a closed box with 16 entries, a Grover circuit with a choice of the number of steps. Do: compute the needed number of steps by the formula ($\tfrac{\pi}{4}\cdot4\approx3$), run it, write down the answer; open the box and check by brute force how many ordinary questions would have been needed. Understand: three questions versus eight on average, and a success chance of 96%, not 100%.

## Counting the advantage

| Entries $N$ | Ordinary search, on average | Ordinary search, worst case | Grover steps | Success chance |
| --- | --- | --- | --- | --- |
| 4 | 2.5 (2.25 if the last one is not checked) | 4 (3) | 1 | 100% |
| 8 | 4.5 | 8 | 2 | 94.5% |
| 16 | 8.5 | 16 | 3 | 96.1% |
| 1024 | about 512 | 1024 | 25 | 99.9% |
| 1,000,000 | about 500,000 | 1,000,000 | 785 | over 99.999% |
| $2^{100}$ | about $2^{99}$ | $2^{100}$ | about $2^{50}\approx10^{15}$ | almost 100% |

- **Ordinary computer:** about $\tfrac N2$ questions on average (exactly $\tfrac{N+1}{2}$ if the last entry is checked too).
- **Quantum:** about $\tfrac{\pi}{4}\sqrt N$ questions.
- **In what sense it is an advantage:** $\tfrac{2}{\pi}\sqrt N$ times fewer questions to the box are needed; for a million entries, about 640 times fewer. The advantage is proven: the ordinary way cannot be faster, and the quantum way cannot be faster than on the order of $\sqrt N$ either.
- **In what sense it is not:** it is a square root, not “the exponential vanishing”: $2^n$ turns into $2^{n/2}$. Each quantum step is more expensive than an ordinary check and needs protection from errors (chapter 14), so in practice the advantage starts only at very large $N$. If the problem has structure, a clever ordinary algorithm can outrun Grover-style brute force. The answer is probabilistic: it is checked and repeated on failure.

## To verify

- **Simplification: one target entry.** If the box says “yes” to $t$ entries, then $\sin\theta=\sqrt{t/N}$ and about $\tfrac{\pi}{4}\sqrt{N/t}$ steps are needed. If $t$ is unknown, the number of steps is unknown too; there are separate techniques for this. Not covered in the chapter.
- **Simplification: “reflection about the average is a mirror along the initial arrow”.** The text gives a verbal argument: the part of the state along the uniform arrow is exactly the average of all amplitudes. Strictly: the reflection $2\lvert s\rangle\langle s\rvert-I$ acts on the amplitudes as $a_j\to2\bar a-a_j$. We do not introduce the bra in the main text (see the note “Formula ladder”); the derivation can go in a sidebar. The paragraph is flagged in the text as the hardest part — test it on readers.
- **Sign.** Some authors write the second reflection with the opposite sign ($I-2\lvert s\rangle\langle s\rvert$); the difference is a global phase and does not affect the chances. In the scene we draw the “$2\cdot$average $-$ old” version, otherwise the arrow ends up on the other side.
- **“On average $\tfrac N2$”.** The exact average is $\tfrac{N+1}{2}$; if the last entry is not checked (the answer is already clear), slightly less. The text says “about $\tfrac N2$”.
- **“Even a quantum computer cannot search faster”.** The lower bound of order $\sqrt N$ questions is a result of Bennett, Bernstein, Brassard and Vazirani (1997); Wong (§7.6.5) mentions optimality without derivation. Year and authors — **not verified against the primary source**.
- **Year of the algorithm** — 1996, per de Wolf's bibliography. Lov Grover's name is not used in the draft; add it when writing the chapter.
- **The words about NP** are replaced in the main text with “hard search problems”. The term NP can go in a margin note; we do not prove the strict claim “Grover does not solve NP-complete problems in reasonable time”, we only talk about brute-force search.
- **“Each quantum step is more expensive than an ordinary check”** is a qualitative claim; the chapter has no hardware numbers; specific estimates — **not verified**, leave to chapters 13–15.
- **Table numbers** recomputed: angles and chances for $N=4, 8, 16, 64, 1024, 10^6$; bars for $N=8$ after one step: target $0.884$, others $0.177$ (chance $78.1\%$).
- **Neither Wong, nor de Wolf, nor Watrous has the bars and reflection about the average** (note “Source comparison”, conclusion 11). The idea of the picture comes from the 3Blue1Brown video and the Nielsen and Chuang textbook, which were not part of the review; the counting on bars was done here independently.

## Sources

- [[Wong — many qubits and algorithms]] — §7.6.1–7.6.3, pp. 297–302 — the phone book as the setup; the plane with “target” and “rest” axes; two reflections give a rotation by $2\theta$; the number of steps; the exact case $N=4$; ex. 7.22–7.24 (chance before and after one step, “black box”).
- [[Wong — many qubits and algorithms]] — §7.6.4, pp. 303–305 — how to build the second mirror from $H$ and a sign change (in our sidebar); §7.6.5, p. 306 — the square root of an exponential is still an exponential.
- [[de Wolf]] — ch. 7, §7.1–7.2, pp. 53–56 — three pictures of a step; the formula $\sin^2((2k+1)\theta)$; the warning about extra steps; §7.4, p. 58 — a clever ordinary algorithm can outrun Grover-style brute force; ex. 7.1, 7.3 — four entries, one and two steps.
- [[Quantum Country]] — the essay on search — the tone “let us invent the algorithm together”; the caveat that the box is a check, not a ready database.
- [[Watrous — algorithms and errors]] — lesson 8 — the honest count: a quadratic speedup and its optimality.
- Our own: the order “first $N=4$ on bars, then the same story with an arrow”; the verbal argument for why reflection about the average coincides with the mirror along the initial arrow; the problem “Two views of one step”.
