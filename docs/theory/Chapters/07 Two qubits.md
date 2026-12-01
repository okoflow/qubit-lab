---
tags: [chapter]
number: 7
part: III. Many qubits
status: not written
---
# 7. Two qubits (Russian: «Два кубита»)

## Chapter question

How many numbers describe two qubits — four, or two times two?

The reader has no ready answer, because both guesses are reasonable. One qubit is two amplitudes, so two qubits are two plus two more. But a pair has four measurement outcomes, and each outcome must have its own chance. The chapter shows that the second is right, and that the first is a special case, when the qubits know nothing about each other.

## Grounding

- [[Amplitude]] and [[Born rule]]: the number in front of a ket, its square is the chance (chapter 2).
- The general form $\alpha\lvert0\rangle+\beta\lvert1\rangle$ and the condition $\alpha^2+\beta^2=1$ (chapter 2).
- [[X gate]] and [[H gate]] as rules: $X$ swaps $\lvert0\rangle$ and $\lvert1\rangle$, $H\lvert0\rangle=\lvert+\rangle$ (chapter 3).
- A [[Quantum circuit]] on a single line, time running left to right (chapter 3).
- The minus sign in front of a term and the clock hand (chapter 4); the move “a gate acts on each term separately” (chapter 5).
- $2^n$ combinations for $n$ switches (chapter 0).

## What the reader takes away

1. [[Two qubits]] have four outcomes and four amplitudes; the four squares add up to one.
2. [[CNOT]] flips the second qubit if the first equals one; on amplitudes, it swaps two numbers.
3. Two separate qubits are a special case: the four amplitudes come from multiplying two pairs ([[Tensor product]]). The circuit “$H$, then CNOT” takes us outside this case.

## Ordering convention

Accepted for the whole book; the chapter text states it once, in the first section.

- The qubits are called **first** and **second** (then third). There is no zero in the numbering.
- In the notation $\lvert10\rangle$ **the left symbol is the first qubit**, the right one the second.
- In a circuit **the first qubit is the top row**, the second is below it.
- CNOT without further specification: the first controls (top, dot), the second is flipped (bottom, circle with a cross).

Wong does the opposite: qubits are numbered from the right starting at zero, and the right qubit is drawn as the top row. Qiskit does the same. When checking formulas against these sources, the notation has to be mirrored. Our order matches Watrous, Quantum Country, de Wolf and the Quirk editor.

## Line of exposition

| Step | What is in the scene or picture | What we say | What notation appears |
| --- | --- | --- | --- |
| 1 | Two spheres side by side, both arrows up; under them two circuit rows | We now have two qubits; the top row is the first, the bottom row the second | — |
| 2 | We measure both: a pair of symbols comes out, e.g. “1 0”. A counter with four cells | A pair has four possible outcomes, and each has its own name | $\lvert00\rangle,\lvert01\rangle,\lvert10\rangle,\lvert11\rangle$ |
| 3 | **Bet.** $H$ on the first row, the second untouched. Which counter cells will fill? Then 1000 measurements | Two of the four cells fill, equally | $\tfrac{1}{\sqrt2}\lvert00\rangle+\tfrac{1}{\sqrt2}\lvert10\rangle$ |
| 4 | Four probability bars with sliders; the sum is always 100% | The state of a pair is four amplitudes, one per outcome | $a\lvert00\rangle+b\lvert01\rangle+c\lvert10\rangle+d\lvert11\rangle$, $a^2+b^2+c^2+d^2=1$ |
| 5 | The same picture with the numbers $0.5;\ 0.5;\ 0.1;\ 0.7$. A “measure only the first” button | The chance of seeing zero on the first qubit is the sum of the chances of all outcomes with zero on the left | $0.5^2+0.5^2=0.5$ |
| 6 | After measurement two bars go dark, the remaining two grow to 100% in total | We cross out the outcomes that did not occur and stretch the remaining amplitudes | division by $\sqrt{0.5}$ |
| 7 | Two ordinary switches and a four-row table | The rule “if the first is on, flip the second” is clear even without quantum physics | CNOT table on bits |
| 8 | **Bet.** Four bars, we put CNOT into the circuit. What will change? | Two bars swapped places, the others did not budge | $c\leftrightarrow d$ |
| 9 | Two-row circuit editor: a dot on the top row, a circle with a cross on the bottom, a line between them | The dot is who gives the command, the circle is who gets flipped | CNOT symbol |
| 10 | Two spheres with arrows; next to them four bars that are recomputed when either arrow is rotated | If the qubits were prepared separately, the four amplitudes come from multiplication | $\otimes$, expanding brackets |
| 11 | A 2×2 table: rows are the amplitudes of the first, columns of the second, products in the cells | Such a table has a telltale sign: the diagonal products are equal | $ad=bc$ |
| 12 | **Bet.** Circuit: $H$ on the top row, then CNOT. What will the spheres show? | Outcomes 00 and 11 remain; the arrows in both spheres are gone | $\tfrac{1}{\sqrt2}\lvert00\rangle+\tfrac{1}{\sqrt2}\lvert11\rangle$ |
| 13 | Checking with the sign: $ad=\tfrac12$, $bc=0$ | This state cannot be built from two separate arrows; the next chapter is about it | — |
| 14 | In the margin: three rows, a gate with two dots | Qubits can do ordinary computation too | Toffoli (no formula in the main text) |

## Formulas in order

### 1. Names of the four outcomes

$$\lvert00\rangle,\quad \lvert01\rangle,\quad \lvert10\rangle,\quad \lvert11\rangle$$

- **Aloud:** “ket zero-zero”, “ket zero-one”, “ket one-zero”, “ket one-one”.
- **Symbols:** the left symbol is what the first (top) qubit showed, the right one what the second showed.
- **Scene:** a counter with four cells under the two spheres.
- **In plain words:** this is not the number “ten” or “eleven”, but two answers in a row.
- **Example:** the first qubit gave 1, the second 0 — outcome $\lvert10\rangle$.

### 2. Four amplitudes

$$0.5\,\lvert00\rangle+0.5\,\lvert01\rangle+0.1\,\lvert10\rangle+0.7\,\lvert11\rangle$$

then the general form

$$a\lvert00\rangle+b\lvert01\rangle+c\lvert10\rangle+d\lvert11\rangle,\qquad a^2+b^2+c^2+d^2=1.$$

- **Aloud:** “zero point five ket zero-zero plus…”; “a squared plus b squared plus c squared plus d squared equals one”.
- **Symbols:** $a,b,c,d$ are the amplitudes of the four outcomes; the square of each is the chance of its outcome.
- **Scene:** four probability bars.
- **In plain words:** one of the four outcomes is bound to occur, so the chances add up to 100%.
- **Example:** $0.25+0.25+0.01+0.49=1$; chances 25%, 25%, 1%, 49%.

### 3. Measuring one qubit of two

The chance that the first qubit shows 0:

$$a^2+b^2.$$

After that what remains is

$$\frac{a\lvert00\rangle+b\lvert01\rangle}{\sqrt{a^2+b^2}}.$$

- **Aloud:** “a ket zero-zero plus b ket zero-one, divided by the square root of a squared plus b squared”.
- **Symbols:** the numerator has the terms where the zero that came out stands on the left; the root in the denominator stretches the remaining amplitudes so that the squares again give one.
- **Scene:** two bars go dark, two grow.
- **In plain words:** we add up the chances of the matching outcomes; the non-matching ones we cross out.
- **Example:** for the numbers above, the chance of zero on the first qubit is $0.25+0.25=0.5$. What remains is $\tfrac{0.5}{\sqrt{0.5}}\lvert00\rangle+\tfrac{0.5}{\sqrt{0.5}}\lvert01\rangle\approx0.71\lvert00\rangle+0.71\lvert01\rangle$. If one came out: $\tfrac{0.1}{\sqrt{0.5}}\lvert10\rangle+\tfrac{0.7}{\sqrt{0.5}}\lvert11\rangle\approx0.14\lvert10\rangle+0.99\lvert11\rangle$, the second qubit's chances are 2% and 98%.

### 4. CNOT on ordinary bits

| First | Second | → | First | Second |
| --- | --- | --- | --- | --- |
| 0 | 0 | | 0 | 0 |
| 0 | 1 | | 0 | 1 |
| 1 | 0 | | 1 | 1 |
| 1 | 1 | | 1 | 0 |

- **Aloud:** “C-NOT”, from controlled NOT.
- **In plain words:** if the first equals one, the second flips; the first never changes.

### 5. CNOT on amplitudes

$$a\lvert00\rangle+b\lvert01\rangle+c\lvert10\rangle+d\lvert11\rangle\ \longrightarrow\ a\lvert00\rangle+b\lvert01\rangle+d\lvert10\rangle+c\lvert11\rangle$$

- **Symbols:** the arrow means “after the gate we get”.
- **Scene:** the third and fourth bars swap places.
- **In plain words:** the table from item 4 is applied to each term separately; the amplitudes travel with their kets.
- **Example:** $0.5;\ 0.5;\ 0.1;\ 0.7$ turn into $0.5;\ 0.5;\ 0.7;\ 0.1$.

### 6. The $\otimes$ sign

$$\lvert+\rangle\otimes\lvert0\rangle=\Bigl(\tfrac{1}{\sqrt2}\lvert0\rangle+\tfrac{1}{\sqrt2}\lvert1\rangle\Bigr)\otimes\lvert0\rangle=\tfrac{1}{\sqrt2}\lvert00\rangle+\tfrac{1}{\sqrt2}\lvert10\rangle$$

then numbers and the general form:

$$(0.6\lvert0\rangle+0.8\lvert1\rangle)\otimes\Bigl(\tfrac{1}{\sqrt2}\lvert0\rangle+\tfrac{1}{\sqrt2}\lvert1\rangle\Bigr)\approx0.42\lvert00\rangle+0.42\lvert01\rangle+0.57\lvert10\rangle+0.57\lvert11\rangle$$

$$(\alpha\lvert0\rangle+\beta\lvert1\rangle)\otimes(\gamma\lvert0\rangle+\delta\lvert1\rangle)=\alpha\gamma\lvert00\rangle+\alpha\delta\lvert01\rangle+\beta\gamma\lvert10\rangle+\beta\delta\lvert11\rangle$$

- **Aloud:** “ket plus next to ket zero”; in other books the sign itself is read “tensor”.
- **Symbols:** $\otimes$ means “the state of the first qubit next to the state of the second”; the first is always on the left. $\gamma$, $\delta$ (“gamma”, “delta”) are the amplitudes of the second qubit. The rule: $\lvert0\rangle\otimes\lvert1\rangle=\lvert01\rangle$, numbers multiply, brackets are expanded as in school algebra.
- **Scene:** two spheres and four bars; a 2×2 table of products.
- **In plain words:** chances of independent events multiply — and so do the amplitudes of independent qubits.
- **Example:** $0.6\cdot\tfrac{1}{\sqrt2}\approx0.424$, $0.8\cdot\tfrac{1}{\sqrt2}\approx0.566$; chances 18%, 18%, 32%, 32%, totaling 100%.

### 7. The sign of separate qubits

$$ad=bc$$

- **Aloud:** “a times d equals b times c”.
- **Symbols:** $a$ and $d$ are the amplitudes of outcomes 00 and 11, $b$ and $c$ of outcomes 01 and 10.
- **Scene:** a 2×2 table, diagonals highlighted.
- **In plain words:** if the four numbers come from multiplying two pairs, the “criss-cross” products coincide: both equal $\alpha\beta\gamma\delta$.
- **Example:** $0.424\cdot0.566=0.424\cdot0.566$ — separate qubits. For $0.5;\ 0.5;\ 0.1;\ 0.7$: $0.35\neq0.05$ — not separate.

### 8. $H$, then CNOT

$$\lvert00\rangle\ \xrightarrow{\ H\text{ on the first}\ }\ \tfrac{1}{\sqrt2}\lvert00\rangle+\tfrac{1}{\sqrt2}\lvert10\rangle\ \xrightarrow{\ \text{CNOT}\ }\ \tfrac{1}{\sqrt2}\lvert00\rangle+\tfrac{1}{\sqrt2}\lvert11\rangle$$

- **Scene:** two-row editor, bars at 50% for 00 and 50% for 11.
- **In plain words:** the qubits always give the same answer, but which one is unknown in advance.
- **Example:** $ad=\tfrac{1}{\sqrt2}\cdot\tfrac{1}{\sqrt2}=\tfrac12$, $bc=0$. The sign does not hold.

## Theory

### Four outcomes, four numbers

[scene: two spheres side by side, both arrows pointing up; under them a two-row circuit]

Until now there was one qubit. Let's put a second one next to it and agree right away how to tell them apart. The qubit on the top row of the circuit we will call the first, the one on the bottom row the second.

Let's measure both. Each answers with zero or one, so there are four outcomes: 00, 01, 10, 11. They are written with the same symbol as before: $\lvert00\rangle$, $\lvert01\rangle$, $\lvert10\rangle$, $\lvert11\rangle$. Read as “ket zero-zero”, “ket zero-one”, and so on. The left symbol is the first qubit's answer, the right one the second's. The notation $\lvert10\rangle$ is not “ten” but “the first showed one, the second zero”.

Now an experiment. Let's put $H$ on the top row, leave the bottom row alone, and measure the pair a thousand times. Place your bet: which of the four outcomes will we see?

[scene: a counter with four cells, 1000 measurements]

Only 00 and 10 come out, roughly equally. The first qubit became $\lvert+\rangle$ and answers at random, the second stayed $\lvert0\rangle$. Let's write it the same way as in chapter 2 — an amplitude in front of each outcome:

$$\tfrac{1}{\sqrt2}\lvert00\rangle+\tfrac{1}{\sqrt2}\lvert10\rangle.$$

The square of each amplitude is one half. Outcomes 01 and 11 are not in the notation: their amplitudes are zero.

[picture: four probability bars with − and + buttons]

In general there are four amplitudes, one per outcome. Here is an example:

$$0.5\,\lvert00\rangle+0.5\,\lvert01\rangle+0.1\,\lvert10\rangle+0.7\,\lvert11\rangle.$$

The chances are the squares: 25%, 25%, 1% and 49%. Together 100%, as it should be: some outcome is bound to occur. If we denote the amplitudes by the letters $a$, $b$, $c$, $d$, the rule looks like this: $a^2+b^2+c^2+d^2=1$.

Amplitudes can also carry a minus sign, or be clock hands — everything we know from chapter 4 still holds.

### Measuring only one

What if we look only at the first qubit? Take the same example. The first qubit shows zero in two cases: 00 and 01. Add their chances: $25\,\%+25\,\%=50\,\%$.

[picture: a “measure the first” button; two bars go dark, two grow]

Suppose zero came out. Outcomes 10 and 11 are no longer possible; we cross them out. What remains is $0.5\lvert00\rangle+0.5\lvert01\rangle$, but now the squares add up to only one half. To get one again, both amplitudes are divided by the same number — the square root of the chance that just came true: $\sqrt{0.5}$. That gives roughly $0.71\lvert00\rangle+0.71\lvert01\rangle$. The second qubit will answer 0 or 1 equally.

And if one had come out? We would be left with $0.1\lvert10\rangle+0.7\lvert11\rangle$, after division about $0.14\lvert10\rangle+0.99\lvert11\rangle$. The second qubit will almost certainly answer one: 98%.

Now this is strange. We looked only at the first qubit, yet the chances changed for the second. Let's remember this spot: the next chapter will come back to it.

### A gate for two: CNOT

All the gates we know rotate a single arrow. We need a gate in which one qubit affects another. The simplest one is called CNOT (controlled NOT), read aloud as “C-NOT”.

First let's look at it without quantum physics.

[picture: two switches and a four-row table]

The rule is: if the first switch is on, flip the second; if it is off, do nothing. The first is called the control. It does not change itself.

Now the same on qubits. The gate acts on each term separately: $\lvert00\rangle$ and $\lvert01\rangle$ stay put, $\lvert10\rangle$ becomes $\lvert11\rangle$, and $\lvert11\rangle$ becomes $\lvert10\rangle$. The amplitudes move together with their kets. Place your bet on what will happen to the bars, and put in the gate.

[scene: four bars, CNOT swaps the third and fourth]

The last two bars swapped places. That is all of CNOT:

$$a\lvert00\rangle+b\lvert01\rangle+c\lvert10\rangle+d\lvert11\rangle\ \longrightarrow\ a\lvert00\rangle+b\lvert01\rangle+d\lvert10\rangle+c\lvert11\rangle.$$

In a circuit it is drawn like this: a dot on the row of the control qubit, a circle with a cross on the row of the one being flipped, a vertical line between them.

[scene: two-row circuit editor — the first time in the book]

### The “next to” sign

Back to the chapter question. Suppose two qubits were prepared separately: the first has its own arrow, the second its own. Then the pair's four amplitudes can be computed. The rule is familiar: chances of independent events multiply. The same goes for amplitudes.

To write “the first qubit next to the second” there is the sign $\otimes$. To its left is the state of the first qubit, to its right the state of the second:

$$(0.6\lvert0\rangle+0.8\lvert1\rangle)\otimes\Bigl(\tfrac{1}{\sqrt2}\lvert0\rangle+\tfrac{1}{\sqrt2}\lvert1\rangle\Bigr).$$

The brackets are expanded as in school: each term of the first times each term of the second. Numbers multiply, kets stand side by side: $\lvert0\rangle\otimes\lvert1\rangle=\lvert01\rangle$. We get

$$0.42\lvert00\rangle+0.42\lvert01\rangle+0.57\lvert10\rangle+0.57\lvert11\rangle.$$

[picture: a 2×2 table — rows 0.6 and 0.8, columns $\tfrac{1}{\sqrt2}$ each, products in the cells]

Such quadruples have a telltale sign. Multiply the amplitudes of outcomes 00 and 11, then of outcomes 01 and 10 — you get the same thing. In short: $ad=bc$. [more detail: why — both products equal $\alpha\beta\gamma\delta$]

Let's check the example from the previous section: $0.5\cdot0.7=0.35$, while $0.5\cdot0.1=0.05$. They don't match. So this quadruple cannot be obtained from two separate arrows. And here is the answer to the chapter question: two qubits are described by four numbers, and “two times two” is a special case, when the qubits know nothing about each other.

[in the margin: three qubits have eight amplitudes, ten have 1024, three hundred have $2^{300}$. This is the very doubling from the prologue.]

### $H$, then CNOT

Let's build a circuit from two gates: $H$ on the top row, then CNOT. We start from $\lvert00\rangle$. Bet: what will the two spheres show at the end?

[scene: editor, two gates, bars and two spheres]

After $H$ we get the already familiar $\tfrac{1}{\sqrt2}\lvert00\rangle+\tfrac{1}{\sqrt2}\lvert10\rangle$. CNOT swaps the amplitudes of outcomes 10 and 11:

$$\tfrac{1}{\sqrt2}\lvert00\rangle+\tfrac{1}{\sqrt2}\lvert11\rangle.$$

The qubits always answer the same: both zero or both one. And the arrows in both spheres have vanished. This is not a glitch in the picture. Let's check the sign: $ad=\tfrac12$, $bc=0$. This pair does not have two separate arrows — there is only a joint state. How this can be, and what can be done with it, we will work out in the next chapter.

[in the margin: the Toffoli gate — a CNOT with two controls: the third qubit flips only if the first two equal one. Any ordinary circuit can be built from such gates, so whatever an ordinary computer can do, qubits can do too.]

## Check questions

**Four outcomes, four numbers**
- What did the second qubit show if the outcome is written $\lvert10\rangle$? — Zero.
- How many amplitudes are needed to describe two qubits? — Four.
- The amplitude of outcome $\lvert11\rangle$ is $0.7$. What is its chance? — 49%.

**Measuring only one**
- How do you find the chance that the first qubit shows zero? — Add the chances of 00 and 01.
- What happens to the amplitudes of the outcomes that did not occur? — They become zero.
- What are the remaining amplitudes divided by after measurement? — The square root of the chance that came true.

**CNOT**
- Which qubit does CNOT not change on ordinary bits? — The control.
- The amplitudes of which two outcomes does CNOT swap? — $\lvert10\rangle$ and $\lvert11\rangle$.
- What does the dot in the CNOT symbol mean in a circuit? — The control qubit.

**The “next to” sign**
- What does $\lvert1\rangle\otimes\lvert0\rangle$ give? — $\lvert10\rangle$.
- Which equality holds for the amplitudes of two separate qubits? — $ad=bc$.
- How many amplitudes do three qubits have? — Eight.

**$H$, then CNOT**
- Which outcomes are possible after $H$ and CNOT if we start from $\lvert00\rangle$? — 00 and 11.
- Does the sign $ad=bc$ hold for this state? — No.

## Misconceptions

| What people think | What is actually true | Where in the chapter we dispel it |
| --- | --- | --- |
| Two qubits are two arrows, so two pairs of numbers are enough | There are four amplitudes; two pairs only when the qubits are independent | Chapter question, section “The ‘next to’ sign” |
| $\lvert10\rangle$ is the number ten or “two in binary” | It is two answers in a row: first qubit 1, second 0 | Section “Four outcomes” |
| Measuring one qubit does not affect the second | It does, if the state does not split into two arrows: the second's chances change | Section “Measuring only one” |
| CNOT measures something: it “looks” at the first qubit and decides | CNOT learns nothing and collapses nothing; it rearranges amplitudes | Section “CNOT”, the transition from table to bars |
| CNOT changes only the second qubit | True for $\lvert0\rangle$ and $\lvert1\rangle$ on the control; with $\lvert+\rangle$ as input the whole pair changes (and in problem 4, the control itself) | Section “$H$, then CNOT”, problem 4 |
| $\otimes$ is ordinary multiplication; swapping changes nothing | Order matters: the first qubit is on the left. $\lvert0\rangle\otimes\lvert1\rangle=\lvert01\rangle$, not $\lvert10\rangle$ | Section “The ‘next to’ sign” |
| Four amplitudes means a pair of qubits stores four numbers that can be read out | A measurement gives one pair of symbols; amplitudes cannot be read directly | Reference to chapter 2; the sentence after the bars |
| A quantum computer cannot do ordinary things: add, compare | It can: Toffoli replaces ordinary logic gates | Margin note |

## Problems

1. **Build the outcome.** Given: a two-row editor, start $\lvert00\rangle$, gates $X$ and CNOT. Do: get $\lvert11\rangle$ with two different circuits ($X$ on both rows; $X$ on the top, then CNOT). Understand: CNOT is “flip if”, and the order of rows in the ket notation.
2. **One of two.** Given: four bars with the numbers $0.5;\ 0.5;\ 0.1;\ 0.7$ and buttons “measure the first”, “measure the second”. Do: before the experiment, state the chance of one on the second qubit (74%), then check over 1000 runs; then measure the first and watch how the second's chances change. Understand: a chance is the sum over the matching outcomes; measuring one can change the chances of the other.
3. **Separate or not.** Given: five quadruples of amplitudes (among them $\tfrac12,\tfrac12,\tfrac12,\tfrac12$; $\tfrac12,-\tfrac12,\tfrac12,-\tfrac12$; $\tfrac{1}{\sqrt2},0,0,\tfrac{1}{\sqrt2}$; $0,\tfrac{1}{\sqrt2},\tfrac{1}{\sqrt2},0$). Do: sort them using the sign $ad=bc$; for the separate ones, set two arrows on the spheres so that the bars match. Understand: what “splits into two arrows” means. Answers: the first is $\lvert+\rangle\otimes\lvert+\rangle$, the second $\lvert+\rangle\otimes\lvert-\rangle$, the third and fourth do not split.
4. **Who controls whom.** Given: we turn both qubits with $H$ from $\lvert0\rangle$ and $\lvert1\rangle$ so as to get $\lvert+\rangle\otimes\lvert-\rangle$; then CNOT. Do: bet which arrow will change; look. Understand: the first, control qubit changed: the result is $\lvert-\rangle\otimes\lvert-\rangle$. The table “the first does not change” holds only for zeros and ones. (Groundwork for phase kickback in chapter 10.)
5. **Four inputs.** Given: the circuit “$H$, CNOT”, with $\lvert00\rangle$, $\lvert01\rangle$, $\lvert10\rangle$, $\lvert11\rangle$ fed in one at a time (via $X$ at the start). Do: write down the four results and check them with the sign. Understand: none of the four splits; the results differ in which outcomes remain and with what sign. Answers: $\tfrac{1}{\sqrt2}(\lvert00\rangle+\lvert11\rangle)$, $\tfrac{1}{\sqrt2}(\lvert01\rangle+\lvert10\rangle)$, $\tfrac{1}{\sqrt2}(\lvert00\rangle-\lvert11\rangle)$, $\tfrac{1}{\sqrt2}(\lvert01\rangle-\lvert10\rangle)$.

## To verify

- **Qubit order.** The choice is “left symbol — first qubit — top row”. In Wong (§4.2.1, §4.4.1) and in Qiskit the order is reversed; all formulas carried over from there must be mirrored. The simulator `shared/quantum` must keep the same order as the text: check which bit of the amplitude index corresponds to the top row.
- **Real amplitudes.** The chapter's formulas have $a^2$, not the squared length of an arrow. For arrow amplitudes (chapter 4) “squared length” is needed; in the text this is one sentence. The sign $ad=bc$ holds for arrows too, but multiplication of arrows (lengths multiply, angles add) has not yet been introduced in the book — in the chapter the sign is applied only to signed numbers.
- **The sign $ad=bc$.** Checked both ways: if the state is a product, then $ad=bc=\alpha\beta\gamma\delta$; if $ad=bc$, the factors can be found (the rows of the 2×2 table are proportional). The word “entanglement” is not used in chapter 7 — it belongs to chapter 8.
- **“Measured the first — the second's chances changed.”** In the example $0.5;0.5;0.1;0.7$ the state is entangled (though not maximally). This is deliberate groundwork; chapter 8 must say separately that this cannot be used to send a signal, otherwise the reader will take away a wrong conclusion.
- **Spheres for a pair.** “The arrows vanished” is a simplification: half of the pair $\tfrac{1}{\sqrt2}(\lvert00\rangle+\lvert11\rangle)$ has no arrow of unit length of its own (more precisely, an arrow of zero length, a mixture). For partially entangled states the arrow shortens; what to draw in the sphere in this case must be decided in the interface (proposal: an arrow shorter than the sphere, unlabeled; do not introduce the word “mixture”).
- **Toffoli.** “Any ordinary circuit can be built from such gates” is true provided there are spare qubits in $\lvert0\rangle$ and $\lvert1\rangle$ (Toffoli with third input 1 gives the NAND of the first two). The year 1980 and report MIT/LCS/TM-151 are from Wikipedia (https://en.wikipedia.org/wiki/Toffoli_gate); the primary source was not opened.
- **Numbers.** $0.6/\sqrt2=0.4243$, $0.8/\sqrt2=0.5657$; squares $0.18$ and $0.32$. $0.1/\sqrt{0.5}=0.1414$, $0.7/\sqrt{0.5}=0.9899$; squares $0.02$ and $0.98$. The chance of one on the second qubit is $0.25+0.49=0.74$. Problem 4: $\lvert+\rangle\lvert-\rangle=\tfrac12(\lvert00\rangle-\lvert01\rangle+\lvert10\rangle-\lvert11\rangle)$, after CNOT $\tfrac12(\lvert00\rangle-\lvert01\rangle-\lvert10\rangle+\lvert11\rangle)=\lvert-\rangle\lvert-\rangle$. Problem 5 recomputed with a script.
- **Letters.** $a,b,c,d$ for the pair's amplitudes and $\gamma,\delta$ for the second qubit are new; if the letters $a$–$d$ are taken in chapters 2–5, replace them.

## Sources

- [[Wong — many qubits and algorithms]] — §4.2.1 (notation for several qubits, counting amplitudes), §4.2.3 (measuring one of two: the order “table with gaps → filling in”), §4.3.1 (factoring into a product), §4.4.2 (CNOT: four rows → swapping amplitudes → symbol; $H$ + CNOT), §4.4.3 (Toffoli and the conclusion about classical computation), ex. 4.18 (CNOT in the $\lvert\pm\rangle$ basis — problem 4). Our qubit order is reversed.
- [[Watrous — foundations]] — lesson 2 (a pair as one system with four states; CNOT first on ordinary bits; independence as multiplication; measuring one of two by grouping), pp. 69–70 (four inputs of the $H$ + CNOT circuit — problem 5).
- [[Quantum Country]] — QCVC, “The controlled-NOT gate” (CNOT as “if — then”, expanding brackets without columns, the caveat about the control qubit), “What are quantum computers good for?” (Toffoli).
- [[de Wolf]] — §1.3 (the shorthand $\lvert1\rangle\lvert0\rangle=\lvert10\rangle$; counting parameters $2n$ versus $2^n$; comparing independent qubits with independent random variables).
- Our own: the sign $ad=bc$ as the chapter's working tool; the numerical example $0.5;0.5;0.1;0.7$; the choice of qubit order.
