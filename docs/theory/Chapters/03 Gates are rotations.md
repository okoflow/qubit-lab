---
tags: [chapter]
number: 3
part: I. One qubit
status: in the book
---
# 3. Gates are rotations (Russian: «Гейты — это повороты»)

## Chapter question

Why can't a gate be made any way you like?

The reader has no ready answer: an ordinary computer has all kinds of operations — erase, copy, reset to zero. It seems you can do whatever you want with a qubit too. It turns out you can't: the rule from chapter 2, “the odds add up to 100%”, leaves gates only one kind of motion — rotations.

## Grounding

- The arrow on the sphere, the poles $\lvert0\rangle$ and $\lvert1\rangle$, the equator points $\lvert+\rangle$ and $\lvert-\rangle$ (chapter 1).
- The arrow's tilt $\theta$ and turn $\varphi$ (chapter 1).
- The notation $\alpha\lvert0\rangle+\beta\lvert1\rangle$, the word “amplitude”, the rule “the chance equals the square of the amplitude” (chapter 2).
- $\alpha^2+\beta^2=1$: the odds add up to one (chapter 2).
- Measurement reports one bit and erases the rest; it cannot be undone (chapter 2).

## What the reader takes away

1. A gate is a rule: where it sends $\lvert0\rangle$ and where it sends $\lvert1\rangle$. These two answers are enough to know everything about the gate, and they are written as a two-by-two table — a matrix.
2. A gate must preserve the sum of the odds, so it can neither merge two states into one nor stretch the arrow. What remains are rotations, and any rotation can be wound back.
3. $HH=I$: two Hadamard gates in a row return the arrow to its place. Randomness that can be undone is the first thing a coin does not have.

## Line of exposition

| Step | What is in the scene or picture | What we say | What notation appears |
| --- | --- | --- | --- |
| 1 | Scene: the arrow at zero, hands removed, keys in their place | The arrow is no longer set by hand: there are a few ready-made motions — gates | — |
| 2 | Scene: $X$, the arrow makes a half turn and arrives at one; $X$ again — it returns | The gate $X$ swaps zero and one, and two $X$s cancel each other | $X\lvert0\rangle=\lvert1\rangle$, $X\lvert1\rangle=\lvert0\rangle$ |
| 3 | Picture: the arrow at $0.6\lvert0\rangle+0.8\lvert1\rangle$, bars of 36% and 64%; after $X$ the bars swap places | A gate acts on each part of the state separately — we accept this without derivation | $X(0.6\lvert0\rangle+0.8\lvert1\rangle)=0.8\lvert0\rangle+0.6\lvert1\rangle$ |
| 4 | Scene: $H$ from zero — the arrow on the equator, bars 50 to 50 | The Hadamard gate moves the arrow from the pole to the equator | $H\lvert0\rangle=\lvert+\rangle$ |
| 5 | **Bet.** A question in the scene: what will a second $H$ do? Options: “scramble it even more”, “leave it at 50 to 50”, “return it to zero” | Almost everyone expects more randomness | — |
| 6 | Scene: the second $H$ returns the arrow to zero | The randomness was undone; a coin can't do that | $HH=I$ |
| 7 | Scene: $H$, $Z$ — the arrow moves to the other side of the equator, the bars are the same; then $H$ — the arrow at one | The gate $Z$ did not change the odds, but it changed what the next $H$ did | $H\lvert1\rangle=\lvert-\rangle$, $Z\lvert1\rangle=-\lvert1\rangle$ |
| 8 | Picture: two amplitudes written one under the other, the upper highlighted cyan, the lower magenta | To avoid writing kets every time, the amplitudes are put in a column | the column $\begin{pmatrix}\alpha\\\beta\end{pmatrix}$ |
| 9 | “Three letters” cards: for each gate, two columns — “where $\lvert0\rangle$ goes” and “where $\lvert1\rangle$ goes” — slide together into one table | A gate's matrix is its two answers placed side by side | matrices $X$, $Z$, $H$ |
| 10 | Same place: the minus in the matrices of $Z$ and $H$ is highlighted | Here for the first time an amplitude is negative; the chance does not change because of it, and why the minus is needed — chapter 4 | $\left(-\tfrac{1}{\sqrt2}\right)^2=\tfrac12$ |
| 11 | Bench: a single-line circuit, below it the same chain in letters | The circuit is read left to right, and the chain of letters right to left: the gate standing next to the ket acts first | $HZH\lvert0\rangle=\lvert1\rangle$ |
| 12 | Picture: a “bad gate” that sends any arrow to zero; the bars after it show 200% and 0% | A gate that merges two states breaks the sum of the odds | — |
| 13 | Picture: the sphere, the arrow of the same length before and after the gate | The sum of the odds is preserved, so the arrow does not leave the sphere; such motions of the sphere are rotations | $\alpha^2+\beta^2=1$ before and after |
| 14 | Section “Gate versus measurement”: two comparison columns | A gate rotates and stays silent, a measurement answers and erases | — |

## Formulas in order

### The gate's rule

$$X\lvert0\rangle=\lvert1\rangle,\qquad X\lvert1\rangle=\lvert0\rangle$$

- Read: “X of ket zero equals ket one; X of ket one equals ket zero”.
- Symbols: the letter in front of the ket is the gate applied to that state; after the equals sign is what resulted.
- Scene: a half turn of the arrow from pole to pole.
- Meaning: the gate $X$ swaps zero and one.
- Number: $X(0.6\lvert0\rangle+0.8\lvert1\rangle)=0.6\lvert1\rangle+0.8\lvert0\rangle$. The odds were 36% and 64%, they became 64% and 36%.

The same for the other two gates:

$$H\lvert0\rangle=\tfrac{1}{\sqrt2}\lvert0\rangle+\tfrac{1}{\sqrt2}\lvert1\rangle=\lvert+\rangle,\qquad H\lvert1\rangle=\tfrac{1}{\sqrt2}\lvert0\rangle-\tfrac{1}{\sqrt2}\lvert1\rangle=\lvert-\rangle$$

$$Z\lvert0\rangle=\lvert0\rangle,\qquad Z\lvert1\rangle=-\lvert1\rangle$$

A notation with a minus sign in front of $\lvert1\rangle$ appears here for the first time. In chapter 3 we say only one thing about it: the square of a negative number is positive, the odds are the same.

### A gate acts part by part

$$H(0.6\lvert0\rangle+0.8\lvert1\rangle)=0.6\,H\lvert0\rangle+0.8\,H\lvert1\rangle$$

- Read: “H of the sum equals the sum: six tenths times H of ket zero plus eight tenths times H of ket one”.
- Meaning: to know what a gate does to any arrow, its two answers — for $\lvert0\rangle$ and for $\lvert1\rangle$ — are enough.
- We accept this as a fact: all gates work this way.
- Number: $0.6\cdot\tfrac{1}{\sqrt2}+0.8\cdot\tfrac{1}{\sqrt2}=\tfrac{1.4}{\sqrt2}\approx0.990$ in front of $\lvert0\rangle$ and $0.6\cdot\tfrac{1}{\sqrt2}-0.8\cdot\tfrac{1}{\sqrt2}=-\tfrac{0.2}{\sqrt2}\approx-0.141$ in front of $\lvert1\rangle$. Odds: $0.98$ and $0.02$. The sum is one again.

### The column

$$\alpha\lvert0\rangle+\beta\lvert1\rangle\quad\text{is the same as}\quad\begin{pmatrix}\alpha\\\beta\end{pmatrix}$$

- Read: “the column alpha, beta”.
- Symbols: the upper number is the amplitude of zero, the lower one the amplitude of one.
- Meaning: this is the same state notation, just without kets.
- Numbers: $\lvert0\rangle=\begin{pmatrix}1\\0\end{pmatrix}$, $\lvert1\rangle=\begin{pmatrix}0\\1\end{pmatrix}$, $\lvert+\rangle=\begin{pmatrix}\tfrac{1}{\sqrt2}\\\tfrac{1}{\sqrt2}\end{pmatrix}$, $0.6\lvert0\rangle+0.8\lvert1\rangle=\begin{pmatrix}0.6\\0.8\end{pmatrix}$.

### The gate's matrix

$$X=\begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad Z=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\qquad H=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$$

- Read: “the matrix X: zero, one; one, zero”.
- Symbols: the first column is where the gate sends $\lvert0\rangle$, the second where it sends $\lvert1\rangle$. The number in front of the bracket for $H$ multiplies each number inside.
- Scene: the “Three letters” cards, in which two columns slide together into a table.
- Meaning: a matrix is the gate's two answers written side by side.
- How to use it: multiply the first column by $\alpha$, the second by $\beta$, and add.

$$\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}\alpha\\\beta\end{pmatrix}=\alpha\begin{pmatrix}a\\c\end{pmatrix}+\beta\begin{pmatrix}b\\d\end{pmatrix}=\begin{pmatrix}a\alpha+b\beta\\c\alpha+d\beta\end{pmatrix}$$

- Number: $H\begin{pmatrix}0.6\\0.8\end{pmatrix}=\tfrac{1}{\sqrt2}\begin{pmatrix}0.6+0.8\\0.6-0.8\end{pmatrix}=\tfrac{1}{\sqrt2}\begin{pmatrix}1.4\\-0.2\end{pmatrix}$. Squares: $\tfrac{1.96}{2}=0.98$ and $\tfrac{0.04}{2}=0.02$.

### A chain of gates and $HH=I$

$$HH=I,\qquad I=\begin{pmatrix}1&0\\0&1\end{pmatrix}$$

- Read: “H H equals I”.
- Symbols: $I$ is the “do nothing” gate (identity): $\lvert0\rangle$ stays $\lvert0\rangle$, $\lvert1\rangle$ stays $\lvert1\rangle$. Letters standing in a row are gates applied one after another. The one closer to the ket, that is, the rightmost, acts first.
- Scene: a single-line circuit; on the circuit the order is left to right, in the string of letters right to left.
- Meaning: two $H$s in a row are the same as doing nothing.
- Number: $H\lvert0\rangle=\tfrac{1}{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix}$; $H$ again: $\tfrac{1}{\sqrt2}\cdot\tfrac{1}{\sqrt2}\begin{pmatrix}1+1\\1-1\end{pmatrix}=\tfrac12\begin{pmatrix}2\\0\end{pmatrix}=\begin{pmatrix}1\\0\end{pmatrix}$.
- Another example: $HZH\lvert0\rangle$. First $H$: $\lvert+\rangle$. Then $Z$: $\lvert-\rangle$. Then $H$: $\lvert1\rangle$. The result is the same as a single $X$.

## Theory

### A gate is a rule

Until now the arrow was set by hand. A real qubit has no hand: it has a few ready-made motions. Such a motion is called a gate. [scene: the arrow at zero, key X — a half turn, the arrow at one]

The gate $X$ flipped the arrow: it was zero, it became one. This is written as:

$$X\lvert0\rangle=\lvert1\rangle$$

It is read “X of ket zero equals ket one”. The letter in front of the ket means “the gate was applied to this state”. Press $X$ again — the arrow returns: $X\lvert1\rangle=\lvert0\rangle$. These two lines are the gate's rule.

And what will $X$ do to an arrow that is not at a pole? Take the familiar state $0.6\lvert0\rangle+0.8\lvert1\rangle$. The gate acts on each part separately: everything that was with zero goes to one, and vice versa.

$$X(0.6\lvert0\rangle+0.8\lvert1\rangle)=0.8\lvert0\rangle+0.6\lvert1\rangle$$

The odds swapped places: they were 36% and 64%, they became 64% and 36%. [picture: the bars swap places] That a gate acts part by part we accept without derivation: all gates work this way. But a handy consequence follows from it. To know everything about a gate, two answers are enough: where it sends $\lvert0\rangle$ and where it sends $\lvert1\rangle$.

### Hadamard and randomness that can be undone

The second gate is $H$, the Hadamard gate. [scene: H from zero, the arrow on the equator] From zero it puts the arrow on the equator, at the point $\lvert+\rangle$:

$$H\lvert0\rangle=\tfrac{1}{\sqrt2}\lvert0\rangle+\tfrac{1}{\sqrt2}\lvert1\rangle$$

The odds are 50 to 50. Now a question, and answer it before you press the key. What will a second $H$ do? [scene: bet — three options]

Almost everyone thinks there will be more randomness, or at least as much. In fact the arrow returns to zero. [scene: second H] This is strange. Toss a coin twice — you gain no certainty. But here certainty was gained: the outcome is again known for sure. We will work out the reason in chapter 5; for now let's record the fact itself. Two $H$s in a row are the same as doing nothing. “Do nothing” has its own letter, $I$:

$$HH=I$$

### A minus that changes nothing for now

For the rule for $H$ to be complete, we need the second answer: where it sends one.

$$H\lvert1\rangle=\tfrac{1}{\sqrt2}\lvert0\rangle-\tfrac{1}{\sqrt2}\lvert1\rangle$$

Here, for the first time, a minus stands in front of $\lvert1\rangle$. The amplitude turned out negative. It doesn't bother the odds: the square of a negative number is positive, $\left(-\tfrac{1}{\sqrt2}\right)^2=\tfrac12$. The bars are the same, 50 to 50. On the sphere this is another point of the equator, $\lvert-\rangle$.

The third gate has the same minus. $Z$ leaves zero alone and puts a minus in front of one: $Z\lvert0\rangle=\lvert0\rangle$, $Z\lvert1\rangle=-\lvert1\rangle$. [scene: H, Z — the arrow moves to the other side of the equator; another H — the arrow at one]

What this minus means and why the next $H$ notices it, we don't explain yet. That is the question of chapter 4. For now it is enough to know: the minus does not change the odds, but it is real.

### Column and table

Writing kets every time is slow. Let's agree to put the two amplitudes one under the other: the amplitude of zero on top, the amplitude of one below. [picture: the notation with kets folds into a column]

$$0.6\lvert0\rangle+0.8\lvert1\rangle=\begin{pmatrix}0.6\\0.8\end{pmatrix}$$

Then $\lvert0\rangle$ is the column of one and zero, and $\lvert1\rangle$ the column of zero and one.

Now let's write down a gate. We know its two answers, and each answer is a column. Let's put them side by side. [picture: the gate card, two columns slide together into a table]

$$X=\begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad Z=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\qquad H=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$$

Such a table is called the gate's matrix. The first column says where $\lvert0\rangle$ goes, the second where $\lvert1\rangle$ goes. The number in front of the bracket for $H$ multiplies each number inside.

Using a matrix is simple: multiply the first column by the upper amplitude, the second by the lower one, and add. This is the same “acts part by part”, only shorter. Let's check on $H$ and our state: on top we get $\tfrac{0.6+0.8}{\sqrt2}$, below $\tfrac{0.6-0.8}{\sqrt2}$. The squares are $0.98$ and $0.02$. The sum is one again. [more detail: multiplying a matrix by a column in general form]

### The chain

Gates are placed one after another. [scene: bench with a single-line circuit] In the picture they are read left to right, like a line of text. But in letter notation, right to left: the gate standing next to the ket acts first. $HZH\lvert0\rangle$ means “first $H$, then $Z$, then $H$ again”. Let's go step by step: $\lvert0\rangle$, then $\lvert+\rangle$, then $\lvert-\rangle$, then $\lvert1\rangle$. Three gates did the same as a single $X$.

### Why a gate is a rotation

Back to the chapter's question. Can you invent a gate with any rule at all?

Let's try. Let a “reset” gate send both $\lvert0\rangle$ and $\lvert1\rangle$ to zero. Apply it to $\lvert+\rangle$. Each part goes to zero, and in front of $\lvert0\rangle$ we get $\tfrac{1}{\sqrt2}+\tfrac{1}{\sqrt2}\approx1.41$. The square is 2. A 200% chance. [picture: the bar sticks out of the frame] And for $\lvert-\rangle$ the same gate gives $\tfrac{1}{\sqrt2}-\tfrac{1}{\sqrt2}=0$: no outcomes at all. Such a gate cannot exist.

So a gate has an obligation. Whatever arrow it is given, after it the odds must add up to one: $\alpha^2+\beta^2=1$ before the gate and after. In our picture this means the arrow becomes neither longer nor shorter: its tip stays on the sphere. Besides, a gate cannot bring two different arrows into one; we have just seen how that ends. The motions that keep every point of the sphere on the sphere and merge nothing are rotations of the sphere. [picture: the sphere rotates as a whole, the arrow's length does not change]

Two consequences follow at once. First: any gate can be undone, since a rotation can always be wound back. Second: you cannot “erase” a qubit with a gate, because erasing merges states. [margin note: measurement erases, and that is the whole difference between them]

[margin note: this property of gates has a name — unitarity (unitary). There is no need to memorize it: in the book we say “a gate preserves the arrow's length”.]

## Check questions

**A gate is a rule**
- What does the gate $X$ do to the state $\lvert1\rangle$? — Turns it into $\lvert0\rangle$.
- The odds were 36% and 64%. What will they be after the gate $X$? — 64% and 36%.
- How many of a gate's answers do you need to know to know everything about it? — Two.

**Hadamard and the minus**
- The arrow is at zero. What are the odds of zero and one after one $H$? — Equal, 50% each.
- The arrow is at zero. Where will it be after two $H$s in a row? — At zero again.
- An amplitude equals $-\tfrac{1}{\sqrt2}$. What is the chance of this outcome? — One half.

**Column and table**
- What stands in the top row of the state column? — The amplitude of zero.
- What does the first column of a gate's matrix show? — Where $\lvert0\rangle$ goes.
- Which gate is written as a table with ones on the diagonal and zeros in the other cells? — $I$, “do nothing”.

**The chain and rotation**
- The notation $HZH\lvert0\rangle$ contains the gate $Z$. In which order does it act? — Second.
- What must the sum of the odds equal after any gate? — One.
- Can a gate erase a qubit's state by sending any arrow to zero? — No.

## Misconceptions

| What people think | What is actually true | Where in the chapter we dispel it |
| --- | --- | --- |
| $H$ “scrambles” the qubit, and a second $H$ scrambles it even more | $H$ is a rotation, and a second identical rotation returns the arrow to its place | The bet before the second $H$, steps 5–6 |
| A gate is any operation, as in an ordinary program | A gate must preserve the sum of the odds; it cannot erase or merge states | Section “Why a gate is a rotation”, the “reset” gate |
| $H$ is a special gate that “creates superposition” | $H$ is the same kind of half turn as $X$ and $Z$, only around a tilted axis; from the equator it returns the arrow to a pole | Scene, rows 4–5; the H card |
| Since the odds after $Z$ are the same, $Z$ did nothing | The arrow moved to the other side of the equator, and the next $H$ will show it | Scene, rows 6–7; the bridge to chapter 4 |
| A minus in front of an amplitude is a negative probability | The chance is the square of the amplitude, it is always positive; the minus is a property of the amplitude | Section “A minus that changes nothing for now” |
| A chain of letters is read the same way as a circuit, left to right | On the circuit left to right; in a string of letters the rightmost gate acts first | Section “The chain” |
| The order of gates does not matter | $ZH\lvert0\rangle=\lvert-\rangle$, while $HZ\lvert0\rangle=\lvert+\rangle$ | Bench, the book experiment (already there) |
| A gate tells you something about the qubit | After a gate we have not learned a single bit; only measurement reports | “Gate versus measurement” |

## Problems

1. **Without X** (in the book). Given: a bench with $H$ and $Z$, the arrow at zero. Do: bring it to one. Understand: $HZH$ works like $X$; after the new part of the chapter, check this by multiplying columns step by step.
2. **Without Z** (in the book). Given: a bench with $X$ and $H$. Do: put the arrow at $\lvert-\rangle$. Understand: $H\lvert1\rangle=\lvert-\rangle$ is the second column of the matrix of $H$.
3. **A hundred presses** (in the book). Given: a hundred $H$s in a row from zero. Understand: $HH=I$, and nothing needs to be computed.
4. **Build the matrix** (new). Given: a “closed” gate on the bench and two inputs, $\lvert0\rangle$ and $\lvert1\rangle$; the amplitudes after the gate are shown. Do: feed in both inputs and enter four numbers into an empty 2×2 table. Understand: a matrix is the gate's two answers placed side by side. Box variants: $X$, $Z$, $H$, $HZH$.
5. **Real or not** (new). Given: three 2×2 tables: $\begin{pmatrix}1&1\\0&0\end{pmatrix}$, $\begin{pmatrix}0&1\\1&0\end{pmatrix}$, $\begin{pmatrix}1&0\\0&2\end{pmatrix}$. Do: apply each to $\lvert+\rangle$ (a slider lets you choose another arrow too) and look at the sum of the bars. Understand: only a table after which the sum of the odds is 100% for any arrow can be a gate. Check: the first gives 200%, the third 250%, the second 100%.

## What is already in the book and what to add

Based on the current `resources/js/pages/gates/content/ru.ts`.

**Stays as is**
- `lead`, `intro`: a gate as a ready-made motion, “a melody of notes”.
- The seven-line scene: $X$, $X$, $H$, $H$, $H$, $Z$, $H$. The order matches the line of exposition.
- The bench, the single-line circuit, side and top views, the book experiment about the order of rotations.
- “Gate versus measurement” — two paragraphs.
- Three problems and the bridge to chapter 4.

**Add**
- In the scene: under lines 2, 4, 6 — the rule's notation ($X\lvert0\rangle=\lvert1\rangle$, $H\lvert0\rangle=\lvert+\rangle$, $Z\lvert1\rangle=-\lvert1\rangle$). The formula comes after the arrow moves.
- Before line 5 of the scene — a bet: the reader chooses what the second $H$ will do. Currently the answer is given right away.
- A new section between the scene and the cards: “a gate acts part by part” on the example of $0.6$ and $0.8$.
- In the “Three letters” cards — three lines per gate: the rule (two equalities), the columns, the matrix. Before the cards — a paragraph about the column of two amplitudes.
- A paragraph about the minus: “a negative amplitude for the first time, the chance is the same, explanation in chapter 4”.
- In the bench: under the circuit — the same chain in letters (right to left) and a live column of amplitudes after each gate.
- A new section “Why a gate is a rotation” with the “reset” gate and the 200% bar.
- A margin note about the word “unitarity”.
- Check questions after each section.
- Problems 4 and 5.

**Rearrange and rewrite**
- Remove `versus.math` (the text about a pair of numbers $(a, b)$ and “contributions”): the column and matrices in the main text replace it. Replace the word “contributions” with “amplitudes” — the term was introduced in chapter 2.
- `legend.items[1].why` (“the table of numbers used to write this gate”) now points to the table standing in the same card.
- Extend `bench.circuit` with a sentence about the reading order of the letter notation.
- Add an item to `summary`: “A gate's matrix is two columns: where $\lvert0\rangle$ goes and where $\lvert1\rangle$ goes”. There will be four items, or merge the first two.
- Keep the gate $Y$ in `legend.also` as one sentence, without its matrix: it contains $i$, which appears only in the chapter 4 sidebar.

## To verify

- **The argument “preserves the odds, so it is a rotation” is a simplification.** The rigorous statement: a gate is linear and preserves the sum of the squared moduli of the amplitudes, hence it is unitary; unitary transformations of one qubit are, up to a global phase, rotations of the Bloch sphere. The step “preserves length and merges nothing → rotation of the sphere” is given in words in the text. It requires complex amplitudes, which chapter 3 does not have yet, and does not follow from normalization alone without linearity. The text carries an honest flag: “acts part by part — we accept without derivation”.
- **Reflections.** A motion that preserves distances on the sphere can also be a mirror reflection. Gates do not produce reflections of the sphere (those would correspond to antiunitary transformations). In the main text we keep silent about this; decide whether a margin note is needed.
- **The amplitude plane and the sphere are different pictures.** In the $(\alpha,\beta)$ plane the gates $X$, $Z$, $H$ are mirror reflections (determinant $-1$), while on the sphere they are half turns. That is why the amplitude circle picture is not included in the chapter: it would contradict the chapter's title. If the circle is already drawn in chapter 2, a caveat about the half angle is needed.
- **The “reset” gate on $\lvert-\rangle$ gives zero.** Checked: $\tfrac{1}{\sqrt2}-\tfrac{1}{\sqrt2}=0$. In the text this is stated as “no outcomes at all”; formally it is a vector of zero length.
- **Numbers.** $H(0.6;\,0.8)$: amplitudes $0.98995$ and $-0.14142$, odds $0.98$ and $0.02$ — computed. $HZH=X$, $HXH=Z$, $HH=I$ — checked by multiplication. $ZH\lvert0\rangle=\lvert-\rangle$, $HZ\lvert0\rangle=\lvert+\rangle$ — checked. The table $\begin{pmatrix}1&0\\0&2\end{pmatrix}$ on $\lvert+\rangle$: $\tfrac12+\tfrac42=2.5$, i.e. 250%.
- **Axes.** In the book the $X$ axis is called “horizontal”, the $H$ axis “tilted”. In Wong the $H$ axis lies midway between $x$ and $z$. Check that the scene rotates exactly around it.
- **Jacques Hadamard** in the $H$ card: a fact from the book's current text, not checked against sources.
- **Right-to-left notation** adds extra load on the reader. A possible solution: stick to the circuit in the main text and show the letter notation once.

## Sources

- [[Wong — one qubit]] — 2.6.1–2.6.3, pp. 98–108 — a gate as a pair of rules for $\lvert0\rangle$ and $\lvert1\rangle$; the order $X$, $Z$, $H$; the identities $X^2=I$, $H^2=I$; $HXH=Z$ as a problem.
- [[Wong — one qubit]] — 2.6.2, pp. 100–101 — an irreversible gate breaks the sum of the odds (ours is the “reset” gate); ex. 2.24–2.25 — the problem “Real or not”.
- [[Wong — one qubit]] — 3.1, pp. 115–117; 3.3.1–3.3.2, pp. 124–128 — the column of two amplitudes; the matrix as two known columns placed side by side.
- [[Wong — one qubit]] — 2.7, pp. 111–112 — the circuit is read left to right.
- [[de Wolf]] — §1.2.3, pp. 6–7 — the argument: the odds must add up to one, so length is preserved, so the operation is reversible.
- [[Watrous — foundations]] — 1.2, pp. 19–21 — $Z$ as a sign flip on $\lvert1\rangle$; a gate “takes valid states to valid states”.
- [[Quantum Country]] — QCVC, “The quantum NOT gate”, “Two H in a row” — three representations of one gate; the request to predict the result of $HH$ before calculating (ours is the bet).
- Concepts: [[X gate]], [[H gate]], [[Z gate]], [[Gate matrix]], [[Unitarity]], [[Quantum circuit]], [[Amplitude]].
