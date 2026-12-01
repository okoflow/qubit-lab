---
tags: [chapter]
number: 9
part: III. Many qubits
status: not written
---
# 9. Teleportation and no-cloning (Russian: «Телепортация и запрет копирования»)

## Chapter question

How do you send an arrow that can be neither measured nor copied?

There is no ready answer, because the ordinary ways of sending something — look and dictate, or make a copy and send it — do not work for a qubit. The first is forbidden by chapter 2, the second by this very chapter. The task seems unsolvable; a solution exists, and it uses exactly what the reader learned in chapters 7 and 8.

## Grounding

- Measurement gives one symbol and destroys the arrow; the amplitudes cannot be learned from a single qubit (chapter 2).
- A gate acts on each term separately (chapters 3, 5).
- $X$ swaps $\lvert0\rangle$ and $\lvert1\rangle$, $Z$ puts a minus in front of $\lvert1\rangle$; a chain of gates is written right to left (chapters 3, 4).
- Global phase affects nothing (chapter 4).
- The four amplitudes of a pair, the $\otimes$ sign, expanding brackets, CNOT, measuring some of the qubits (chapter 7).
- The [[Bell states|Bell state]] $\tfrac{1}{\sqrt2}(\lvert00\rangle+\lvert11\rangle)$; [[Entanglement]] does not transmit a signal (chapter 8). Alice and Bob.

## What the reader takes away

1. [[No-cloning]]: an unknown qubit state cannot be copied — a copying gate that is correct for $\lvert0\rangle$ and $\lvert1\rangle$ is bound to fail on $\lvert+\rangle$.
2. [[Teleportation]]: a state can be transferred — one entangled pair, two measurements, two ordinary bits and a correction on the other side.
3. This is a transfer, not a copy and not instant communication: Alice is left with no arrow, and Bob, without the two bits, holds randomness. The mirror task is [[Superdense coding]].

## Row convention

Three rows from top to bottom: **first** — Alice's qubit with the arrow to be sent; **second** — Alice's half of the Bell pair; **third** — Bob's half of the pair. In the notation $\lvert011\rangle$ the symbols go in the same order from left to right.

## Line of exposition

| Step | What is in the scene or picture | What we say | What notation appears |
| --- | --- | --- | --- |
| 1 | Alice has a qubit with its arrow under a curtain; Bob has an empty sphere; between them only a telephone | Alice was given a qubit, she does not know where the arrow points; the same arrow must end up with Bob | — |
| 2 | Attempt 1: measure and dictate. The arrow drops to a pole, one symbol goes over the telephone | Measurement gives one bit and erases the rest | — |
| 3 | **Bet.** Attempt 2: a “copier” — CNOT with the second qubit in $\lvert0\rangle$. Will it copy $\lvert1\rangle$? And $\lvert+\rangle$? | Zeros and ones get copied. Plus does not: instead of two arrows we got a Bell pair | $\lvert+\rangle\otimes\lvert0\rangle\to\tfrac{1}{\sqrt2}(\lvert00\rangle+\lvert11\rangle)$ |
| 4 | Two columns side by side: what we wanted ($\lvert+\rangle\otimes\lvert+\rangle$, four bars) and what we got (two bars) | Any copier that is correct for 0 and 1 is bound to produce the same thing on plus | no-cloning |
| 5 | Alice and Bob get a shared Bell pair made in advance; the circuit grows to three rows | There is one new thing in reserve: the pair from the previous chapter | $(\alpha\lvert0\rangle+\beta\lvert1\rangle)\otimes\tfrac{1}{\sqrt2}(\lvert00\rangle+\lvert11\rangle)$ |
| 6 | Three-row editor: CNOT from the first to the second, $H$ on the first, measurement of the top two | Alice performs three actions, only on her own qubits | circuit |
| 7 | Eight bars, grouped into four pairs — by Alice's outcomes | Before measurement the state of the three qubits splits into four terms | four terms |
| 8 | **Bet.** Alice measured and got 01. What does Bob's arrow look like? Bob's sphere shows an arrow flipped relative to the original | Bob has one of four arrows: the right one, or the right one with one of three “damages” | — |
| 9 | Two bits travel over the telephone; Bob's $X$ and $Z$ gates light up | Bob picks the correction from the two bits | table $I$, $X$, $Z$, $XZ$ |
| 10 | The curtain is lifted: Bob's arrow matches the original; Alice has two ordinary bits | Alice no longer has the arrow: this is a transfer | — |
| 11 | Bob without a telephone: 1000 runs, each time his sphere shows one of four arrows; measurement gives 50/50 | Until the bits arrive, Bob has randomness that contains nothing about Alice's arrow | $\tfrac12$ |
| 12 | The same circuit run backwards: Alice applies $X$ and $Z$ to her half of the pair and sends the qubit, Bob does CNOT, $H$ and measures | The mirror task: send two bits with one qubit | the same table |
| 13 | A two-pan scale: “pair + 2 bits → 1 qubit” and “pair + 1 qubit → 2 bits” | The entangled pair is used up in both cases | — |

## Formulas in order

### 1. The copier and its failure

A copier for zeros and ones is CNOT with the second qubit in $\lvert0\rangle$:

$$\lvert0\rangle\otimes\lvert0\rangle\to\lvert00\rangle,\qquad\lvert1\rangle\otimes\lvert0\rangle\to\lvert11\rangle.$$

On $\lvert+\rangle$ it gives

$$\lvert+\rangle\otimes\lvert0\rangle=\tfrac{1}{\sqrt2}\lvert00\rangle+\tfrac{1}{\sqrt2}\lvert10\rangle\ \longrightarrow\ \tfrac{1}{\sqrt2}\lvert00\rangle+\tfrac{1}{\sqrt2}\lvert11\rangle,$$

whereas a copy would look like this:

$$\lvert+\rangle\otimes\lvert+\rangle=\tfrac12\lvert00\rangle+\tfrac12\lvert01\rangle+\tfrac12\lvert10\rangle+\tfrac12\lvert11\rangle.$$

- **Aloud:** “ket plus next to ket zero goes to…”.
- **Symbols:** all familiar.
- **Scene:** two sets of bars — “wanted” (four at 25%) and “got” (two at 50%).
- **In plain words:** a gate acts on each term separately, so its answer on $\lvert+\rangle$ is predetermined by its answers on $\lvert0\rangle$ and $\lvert1\rangle$ — and it is the wrong one.
- **Example:** in the “copy” outcome 01 would occur 25% of the time; after the copier, never.

### 2. What Alice and Bob have

First with numbers:

$$(0.6\lvert0\rangle+0.8\lvert1\rangle)\otimes\tfrac{1}{\sqrt2}\bigl(\lvert00\rangle+\lvert11\rangle\bigr)=\tfrac{1}{\sqrt2}\bigl(0.6\lvert000\rangle+0.6\lvert011\rangle+0.8\lvert100\rangle+0.8\lvert111\rangle\bigr),$$

then with letters: $\alpha$ and $\beta$ instead of $0.6$ and $0.8$.

- **Aloud:** “ket zero-zero-zero”, “ket zero-one-one”.
- **Symbols:** the ket has three symbols — three qubits from top to bottom: Alice's qubit, her half of the pair, Bob's half.
- **Scene:** the three-row circuit before the first gate.
- **In plain words:** Alice's qubit and the pair know nothing about each other yet, so we simply expand the brackets.
- **Example:** the amplitude of $\lvert011\rangle$ is $0.6\cdot\tfrac{1}{\sqrt2}\approx0.42$.

### 3. Four terms

After CNOT (the first controls the second):

$$\tfrac{1}{\sqrt2}\bigl(\alpha\lvert000\rangle+\alpha\lvert011\rangle+\beta\lvert110\rangle+\beta\lvert101\rangle\bigr).$$

After $H$ on the first qubit, if we group the terms by the first two symbols:

$$\tfrac12\Bigl[\lvert00\rangle\otimes(\alpha\lvert0\rangle+\beta\lvert1\rangle)+\lvert01\rangle\otimes(\beta\lvert0\rangle+\alpha\lvert1\rangle)+\lvert10\rangle\otimes(\alpha\lvert0\rangle-\beta\lvert1\rangle)+\lvert11\rangle\otimes(-\beta\lvert0\rangle+\alpha\lvert1\rangle)\Bigr]$$

- **Aloud:** “one half, in brackets: ket zero-zero next to alpha ket zero plus beta ket one, plus…”.
- **Symbols:** to the left of $\otimes$ are Alice's two qubits, to the right in brackets Bob's qubit.
- **Scene:** eight bars, grouped into four pairs.
- **In plain words:** each of Alice's four outcomes corresponds to its own arrow for Bob; all four are made of the same $\alpha$ and $\beta$.
- **Example:** for $0.6$ and $0.8$ Bob gets $(0.6;\ 0.8)$, $(0.8;\ 0.6)$, $(0.6;\ -0.8)$, $(-0.8;\ 0.6)$. The chance of each of Alice's outcomes: $\bigl(\tfrac12\bigr)^2(\alpha^2+\beta^2)=\tfrac14$.

### 4. The correction table

| Alice measured | Bob has | What Bob does | Notation |
| --- | --- | --- | --- |
| 00 | $\alpha\lvert0\rangle+\beta\lvert1\rangle$ | nothing | $I$ |
| 01 | $\beta\lvert0\rangle+\alpha\lvert1\rangle$ | $X$ | $X$ |
| 10 | $\alpha\lvert0\rangle-\beta\lvert1\rangle$ | $Z$ | $Z$ |
| 11 | $-\beta\lvert0\rangle+\alpha\lvert1\rangle$ | $X$, then $Z$ | $XZ$ |

- **Aloud:** “X-Z” — both gates.
- **Symbols:** $I$ means “do nothing” (chapter 3).
- **Scene:** two bits reach Bob, the needed gates light up.
- **In plain words:** Alice's second bit says whether $X$ is needed; the first, whether $Z$ is needed.
- **Example (row 11):** $X$ turns $-\beta\lvert0\rangle+\alpha\lvert1\rangle$ into $\alpha\lvert0\rangle-\beta\lvert1\rangle$, then $Z$ into $\alpha\lvert0\rangle+\beta\lvert1\rangle$. Applied in the other order, the result is $-\alpha\lvert0\rangle-\beta\lvert1\rangle$: the same arrow with a global minus, and global phase does not matter.

### 5. What Bob has without the telephone

$$\tfrac14\alpha^2+\tfrac14\beta^2+\tfrac14\alpha^2+\tfrac14\beta^2=\tfrac12$$

- **Symbols:** four terms — the chance of Bob seeing zero in each of the four rows of the table; each row occurs with chance $\tfrac14$.
- **Scene:** 1000 runs without correction.
- **In plain words:** if Bob measures his qubit without waiting for the bits, he will see zero half the time — whatever Alice's arrow was.
- **Example:** for $0.6$ and $0.8$: $\tfrac14(0.36+0.64+0.36+0.64)=0.5$.

### 6. Superdense coding

| Alice wants to send | What she does with her half of the pair | The pair becomes | Bob after CNOT and $H$ sees |
| --- | --- | --- | --- |
| 00 | nothing | $\tfrac{1}{\sqrt2}(\lvert00\rangle+\lvert11\rangle)$ | 00 |
| 01 | $X$ | $\tfrac{1}{\sqrt2}(\lvert10\rangle+\lvert01\rangle)$ | 01 |
| 10 | $Z$ | $\tfrac{1}{\sqrt2}(\lvert00\rangle-\lvert11\rangle)$ | 10 |
| 11 | $X$, then $Z$ | $\tfrac{1}{\sqrt2}(\lvert01\rangle-\lvert10\rangle)$ | 11 |

- **Symbols:** the first qubit of the pair is Alice's; after her gate it travels to Bob.
- **Scene:** the teleportation circuit, mirrored left to right.
- **In plain words:** touching only her own qubit, Alice picks one of four states of the pair; Bob, having received both halves, tells them apart with certainty.
- **Example (row 10):** $\tfrac{1}{\sqrt2}(\lvert00\rangle-\lvert11\rangle)$ after CNOT is $\tfrac{1}{\sqrt2}(\lvert00\rangle-\lvert10\rangle)=\lvert-\rangle\otimes\lvert0\rangle$; after $H$ on the first, $\lvert10\rangle$.

## Theory

### The task

[scene: Alice has a qubit, its arrow covered by a curtain; Bob has an empty sphere; between them a telephone]

Alice was given a qubit. She does not know where its arrow points. Let's write the state as $\alpha\lvert0\rangle+\beta\lvert1\rangle$ — and remember that $\alpha$ and $\beta$ are unknown to anyone. A qubit with exactly the same arrow must end up with Bob. The qubit itself cannot be carried over: between them there is only a telephone, that is, ordinary zeros and ones.

The first thing that comes to mind is to measure and dictate. We know from chapter 2 how that ends: the measurement gives one symbol, and the arrow drops to a pole. Nothing of $\alpha$ and $\beta$ remains.

The second idea is cleverer. Let's make many copies of the qubit, measure them all, and recover the chances from the frequency of zeros. All we need is a copying machine.

### There is no copying machine

Let's try to build one. The machine takes our qubit and a blank qubit $\lvert0\rangle$, and outputs two identical ones. For zeros and ones we already have such a gate — CNOT:

$$\lvert0\rangle\otimes\lvert0\rangle\to\lvert00\rangle,\qquad\lvert1\rangle\otimes\lvert0\rangle\to\lvert11\rangle.$$

It works. Now a bet: what will it do with $\lvert+\rangle$?

[scene: two-row editor; $\lvert+\rangle$ on top, $\lvert0\rangle$ below, CNOT; next to it bars “wanted” and “got”]

The gate acts on each term separately:

$$\tfrac{1}{\sqrt2}\lvert00\rangle+\tfrac{1}{\sqrt2}\lvert10\rangle\ \longrightarrow\ \tfrac{1}{\sqrt2}\lvert00\rangle+\tfrac{1}{\sqrt2}\lvert11\rangle.$$

A familiar state: this is a Bell pair. But two copies of plus are something else entirely: $\lvert+\rangle\otimes\lvert+\rangle$, four outcomes at 25% each. Instead of two arrows we got an entangled pair without a single arrow.

Maybe the problem is CNOT, and another gate would manage? No. We never used how CNOT works inside — only that it correctly copies $\lvert0\rangle$ and $\lvert1\rangle$. Any gate acts on the terms separately. So any machine that is correct for zero and one will produce the same thing on plus. This is **no-cloning**: it is impossible to build a gate that copies an unknown state.

[in the margin: a known state can be copied — just prepare another one like it. And you cannot copy an ordinary coin under your palm without peeking either; the ban is specifically about the unknown.]

### What is in reserve

The task looks hopeless. But Alice and Bob have something from the previous chapter: at some earlier time they made a Bell pair and each took a half.

[scene: three-row circuit; the top row is Alice's qubit with the curtain, the middle and bottom rows are joined by the pair symbol]

There are now three qubits. The top row is the one to be sent. The middle is Alice's half of the pair. The bottom is Bob's half. We write the ket with three symbols in the same order. As an example, take $\alpha=0.6$ and $\beta=0.8$ and expand the brackets:

$$(0.6\lvert0\rangle+0.8\lvert1\rangle)\otimes\tfrac{1}{\sqrt2}\bigl(\lvert00\rangle+\lvert11\rangle\bigr)=\tfrac{1}{\sqrt2}\bigl(0.6\lvert000\rangle+0.6\lvert011\rangle+0.8\lvert100\rangle+0.8\lvert111\rangle\bigr).$$

### Alice's three actions

Alice does to her two qubits the same thing we used earlier to prepare a Bell pair, only in reverse order: first CNOT from the first to the second, then $H$ on the first. Then she measures both.

[scene: three-row editor; the gates are placed one at a time, the bars are recomputed]

The next calculation is the longest part of the chapter. If it doesn't click, look at the result and move on: the point is in the table after it.

CNOT flips the middle symbol wherever the first equals one. $H$ turns each first symbol into a sum or a difference. If we then group the terms by what Alice will see, we get

$$\tfrac12\Bigl[\lvert00\rangle\otimes(\alpha\lvert0\rangle+\beta\lvert1\rangle)+\lvert01\rangle\otimes(\beta\lvert0\rangle+\alpha\lvert1\rangle)+\lvert10\rangle\otimes(\alpha\lvert0\rangle-\beta\lvert1\rangle)+\lvert11\rangle\otimes(-\beta\lvert0\rangle+\alpha\lvert1\rangle)\Bigr].$$

[more detail: the calculation step by step]

Four terms — Alice's four possible answers, each with a chance of 25%. In the brackets on the right is what Bob will have after her measurement. Now this is strange: the numbers $\alpha$ and $\beta$ already stand on Bob's side, although no one has touched his qubit.

### Two bits over the telephone

Let's look at the brackets more closely. The first holds exactly the arrow Alice had. In the second, $\alpha$ and $\beta$ swapped places: $X$ fixes that. In the third a minus appeared: $Z$ removes it. In the fourth, both.

Alice calls Bob and tells him the two symbols she saw. Bob looks at the table:

| Alice saw | Bob applies |
| --- | --- |
| 00 | nothing ($I$) |
| 01 | $X$ |
| 10 | $Z$ |
| 11 | $X$, then $Z$ |

[scene: two bits travel along the wire, Bob's gates light up; the curtain is lifted — the arrows match]

After the correction Bob has the qubit $\alpha\lvert0\rangle+\beta\lvert1\rangle$. The task is solved. This is called quantum teleportation.

### What did not happen here

The name is loud, so three caveats.

**Nothing was copied.** After measurement Alice has two ordinary bits; the arrow is gone. The state was transferred, not multiplied, and no-cloning stands.

**Nothing traveled faster than light.** Until Bob receives the two bits, he does not know which of the four arrows he is holding. If he measures the qubit right away, he will see zero half the time — whatever $\alpha$ and $\beta$ are. Everything useful arrives with the call.

**The arrow does not travel over the telephone.** Alice's two bits are random and say nothing about $\alpha$ and $\beta$. Someone listening in on the call learns nothing.

What moves is not matter and not the qubit itself, but the state. The entangled pair is used up in the process.

[in the margin: the scheme was devised by six theorists in 1993; in 1997 it was carried out with photons.]

### The mirror task

Let's reverse the conditions. Now Alice can send Bob one qubit, and she wants to transmit two ordinary bits. Without entanglement only one bit can be extracted from one qubit. With a shared Bell pair, two.

[scene: the teleportation circuit, mirrored left to right]

Alice takes her half of the pair and applies a gate to it according to the same table: for 00 nothing, for 01 $X$, for 10 $Z$, for 11 both. Then she sends the qubit to Bob. Bob now has both halves. He does CNOT, then $H$, measures — and sees exactly the two bits Alice had in mind.

This is superdense coding. There is no miracle here either: two qubits reached Bob, it's just that one arrived in advance, before there was any message.

Both tasks settle the account the same way. A pair and two bits give one qubit. A pair and one qubit give two bits.

## Check questions

**The task**
- How many symbols does measuring one qubit give? — One.
- What remains of $\alpha$ and $\beta$ after measurement? — Nothing.

**There is no copying machine**
- Which gate copies $\lvert0\rangle$ and $\lvert1\rangle$ onto a blank qubit? — CNOT.
- What does this gate make out of $\lvert+\rangle$ and $\lvert0\rangle$ instead of two pluses? — A Bell pair.
- Can a state known in advance be copied? — Yes, by preparing it again.

**Alice's three actions**
- How many qubits take part in teleportation? — Three.
- Which two gates does Alice apply before measurement? — CNOT and $H$.
- With what chance does each of Alice's four answers occur? — 25%.

**Two bits over the telephone**
- Alice saw 01. Which gate does Bob apply? — $X$.
- Alice saw 00. What does Bob do? — Nothing.
- How many ordinary bits does Alice send to Bob? — Two.

**What did not happen here**
- Does Alice still have the original arrow after teleportation? — No.
- What will Bob see if he measures his qubit before Alice's call? — Zero or one, equally.
- Can $\alpha$ and $\beta$ be learned by listening in on the call? — No.

**The mirror task**
- How many ordinary bits does one qubit carry with a shared Bell pair? — Two.
- How many qubits does Bob end up with? — Two.

## Misconceptions

| What people think | What is actually true | Where in the chapter we dispel it |
| --- | --- | --- |
| Teleportation moves an object or a particle | The state is transferred; Bob's qubit was with him from the very start | Section “What did not happen here” |
| Teleportation is instant, faster than light | Without the two bits over an ordinary channel, Bob has 50/50 randomness | Same place, the experiment “Bob without a telephone” |
| After teleportation there are two qubits with this arrow | Alice's arrow is destroyed by measurement; there is no copy | Same place |
| Alice's two bits are a “compressed record” of the arrow | They are random and do not depend on $\alpha$ and $\beta$; the arrow does not fit in them | Same place |
| Since $\alpha$ and $\beta$ already appear on Bob's side in the formula, the arrow was with him before the call | This is a property of the notation: without the bits the four options are mixed and give 50/50 | Section “Alice's three actions”, then “What did not happen here” |
| A qubit cannot be copied at all | An unknown state cannot be copied; a known one can be prepared again, and CNOT copies $\lvert0\rangle$ and $\lvert1\rangle$ | Section on the copier and the margin note |
| No-cloning is a technical difficulty that will be overcome someday | It follows from the fact that a gate acts on the terms separately | Section on the copier |
| Superdense coding packs two bits into one qubit | There are two qubits; one was delivered in advance | Section “The mirror task” |

## Problems

1. **Break the copier.** Given: a two-row editor, a “copier” (CNOT, bottom qubit in $\lvert0\rangle$); the input can be $\lvert0\rangle$, $\lvert1\rangle$, $\lvert+\rangle$, $\lvert-\rangle$ or an arrow with a tilt of your choice. Do: for each input, compare the bars “two copies” and “what came out”; find all inputs on which the copier is right. Understand: only zero and one; the closer the arrow is to the equator, the larger the discrepancy.
2. **Be Bob.** Given: the teleportation circuit; Alice's actions run by themselves, her two bits are shown; Bob's arrow is visible, the original as a shadow. Do: ten times in a row, pick the correction without the table, by looking at how Bob's arrow differs from the shadow. Understand: where the table comes from; $X$ fixes the swap, $Z$ the sign.
3. **Teleportation without a telephone.** Given: the same circuit, but the bits do not reach Bob; Alice teleports $\lvert0\rangle$, then $\lvert1\rangle$, then $\lvert+\rangle$, 1000 times each. Do: measure Bob's qubit and try to tell the three cases apart from the statistics. Understand: always 50/50; there is no faster-than-light signal.
4. **Another pair.** Given: the shared pair is spoiled — instead of $\tfrac{1}{\sqrt2}(\lvert00\rangle+\lvert11\rangle)$ Alice and Bob have $\tfrac{1}{\sqrt2}(\lvert01\rangle+\lvert10\rangle)$. Do: make a new correction table. Understand: the table shifts by one $X$ (00 — $X$; 01 — nothing; 10 — $X$ and $Z$; 11 — $Z$); any of the four pairs works, provided you know which one.
5. **Two bits with one qubit.** Given: the superdense coding circuit; Alice (the reader) picks the gates, Bob decodes. Do: send a word of four bit pairs; then play as Bob and as an eavesdropper who has only the qubit in flight. Understand: the eavesdropper sees 50/50 for any message — both bits live in the pair, not in a single qubit.

## To verify

- **The teleportation calculation** was checked with a script for $\alpha=0.6$, $\beta=0.8$: for outcomes 00, 01, 10, 11 Bob gets $(0.6;0.8)$, $(0.8;0.6)$, $(0.6;-0.8)$, $(-0.8;0.6)$, each with chance $0.25$; after the corrections from the table, $(0.6;0.8)$ in all four. Superdense coding: $I$, $X$, $Z$, “$X$ then $Z$” give Bob 00, 01, 10, 11.
- **Order in “$XZ$”.** The text and the table say “first $X$, then $Z$”; by the rule of chapter 3 (a chain is written right to left) this is strictly $ZX$. The notation “$XZ$” in the formula ladder and in Wong means “both gates”. The reverse order gives the same arrow with a global minus. Decide how to write it in the book: I propose in words, “$X$ and $Z$”, without a product.
- **Which bit is responsible for what.** With our row order: the first symbol (the measurement result of the top qubit, which went through $H$) says whether $Z$ is needed; the second symbol (the middle qubit) whether $X$ is needed. In sources with the reverse qubit order the table looks mirrored.
- **No-cloning: what exactly is proved.** It is shown that a gate copying $\lvert0\rangle$ and $\lvert1\rangle$ does not copy $\lvert+\rangle$. The strict statement is broader (no pair of non-orthogonal states can be copied; machines with extra auxiliary qubits are forbidden too) — the argument about terms goes through there as well, but is not given in the chapter. Approximate copying is not forbidden — not included in the text, could be added to the margin.
- **“Any gate acts on the terms separately”** — in the book this property is introduced in chapters 3 and 5 through examples; the word “linearity” is not used. Check that the wording in chapters 3/5 is general enough to refer to here.
- **“You cannot copy a coin under your palm.”** A simplification of Watrous's idea: an unknown probability distribution cannot be multiplied from a single sample. The coin itself can be copied if you peek — hence the caveat “without peeking”. The analogy holds for one paragraph.
- **“Without entanglement only one bit can be extracted from one qubit”** — this is Holevo's theorem; in the text it is given as a fact without a name.
- **“$\alpha$ and $\beta$ are unknown to anyone”** and “a description would require infinitely many digits” (de Wolf's argument) — the second argument is not included in the text so as not to multiply reasons; it can be returned to the margin.
- **Real amplitudes.** The calculation is written for signed numbers; for arrow amplitudes (chapter 4) it is the same, but the chances need “squared length”. In the “Formulas” section, item 5, there is $\alpha^2$ — replace it when using arrows.
- **Three symbols in a ket** and eight amplitudes appear here for the first time (in chapter 7 only in the margin). There is no separate step in the formula ladder; one sentence is needed, and it is in the text.
- **History, checked by web search:** teleportation — Bennett, Brassard, Crépeau, Jozsa, Peres, Wootters, Phys. Rev. Lett. 70, 1895 (March 1993), https://ui.adsabs.harvard.edu/abs/10.1103/PhysRevLett.70.1895/abstract ; experiment — Bouwmeester, Pan, Mattle, Eibl, Weinfurter, Zeilinger, Nature, December 11, 1997, https://ui.adsabs.harvard.edu/abs/10.1038/37539/abstract (that experiment distinguished one of the four Bell states, i.e. teleportation succeeded in only some of the runs — the margin note does not say this); superdense coding — Bennett and Wiesner, Phys. Rev. Lett. 69, 2881 (1992), the experiment by Mattle et al. — 1996 per Wikipedia (https://en.wikipedia.org/wiki/Superdense_coding); no-cloning — Wootters and Zurek (Nature) and Dieks (Physics Letters A), both 1982; there is a view that Park had a proof in 1970 (https://arxiv.org/abs/1707.06910). “Six theorists” — per the 1993 author list. The parallel Rome experiment of 1997–1998 (Boschi et al.) — not verified, not included in the text.
- **The word “telephone”** is an image of an ordinary communication channel; in the scene caption “ordinary channel” is better.

## Sources

- [[Wong — many qubits and algorithms]] — §4.4.4 (three steps of no-cloning: cannot be learned by measurement → a known state is copied → for an unknown one it fails), §6.4 (superdense coding and the general table $I$, $X$, $Z$, $XZ$), §6.5 (teleportation as the inverse task; the four-term formula; caveats about the speed of light and destruction of the original), ex. 6.16 (another pair — problem 4). Our qubit order is reversed; formulas recomputed.
- [[Watrous — foundations]] — pp. 87–89 (CNOT copies $\lvert0\rangle$ and $\lvert1\rangle$ but not $\lvert+\rangle$; three caveats to the ban; an unknown random state cannot be multiplied either), pp. 96–104 (order of presentation: conditions → why you can't just send it → protocol → analysis → counting the cost; “the dependence of Bob's qubit on $\alpha$, $\beta$ before the call is a property of the notation”), pp. 104–107 (the meaning of superdense coding in one sentence).
- [[Quantum Country]] — the essay on teleportation: unworkable methods at the start; a warning that the calculation won't be understood the first time; measuring some of the qubits by grouping terms; independence of Alice's outcomes from the state; “a transfer, not a copy”; the account “pair + 2 bits → 1 qubit”.
- [[de Wolf]] — §1.5 (writing the result as four lines “what Alice has — what Bob has”; Alice's qubit is destroyed), ex. 1.12 with a hint (see what the copier does with $\lvert0\rangle$, with $\lvert1\rangle$ and with their sum), ex. 1.14 (superdense coding as a problem). The text was not translated.
- Our own: the numerical example $0.6$ and $0.8$ throughout; problems 1–3 and 5; the observation “Alice runs the Bell pair circuit in reverse order”.
