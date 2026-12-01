---
tags: [chapter]
number: 0
part: Prologue
status: in the book
---
# 0. Why a quantum computer (Russian: «Зачем квантовый компьютер»)

## Chapter question

Why are 300 switches already too many?

The reader has no ready answer, because 300 is a small number: a big house has that many switches. Intuition counts by addition (“ten times more parts means ten times more work”), but here doubling is at work. Until the reader climbs the ladder from 2 to $2^{300}$ themselves, the phrase “an ordinary computer can't cope” remains a slogan for them.

## Grounding

- There are no previous chapters. From school only multiplication and the word “power” are needed.
- A switch on the wall: two positions. This is the only image the whole chapter rests on.
- The words “qubit”, “amplitude”, “superposition” are not introduced here. Instead of amplitude, the plain word “contribution” (the real name, [[Amplitude]], arrives in chapter 2); instead of the word [[Interference]], “contributions cancel each other” (chapter 5).

## What the reader takes away

1. There are problems where the work doubles with each new part; the notation for this is $2^n$. A faster machine does not save you from doubling: twice as fast means only one part further.
2. Molecules work this way: their electrons affect one another, and that is why the quantum computer was invented primarily for them.
3. A quantum computer does not try all options at once and does not speed up everything. A large advantage is known for a narrow range of problems, and today's machines are small and noisy.

## Line of exposition

| Step | What is in the scene or picture | What we say | What notation appears |
| --- | --- | --- | --- |
| 1 | One switch and two dots beside it: one dot per option | One switch has two positions, so there are two options | — |
| 2 | A second and third switch; the grid of dots grows: 4, 8 | Each new switch doubles the number of options | $2\cdot2\cdot2=8$ |
| 3 | **Bet.** The scene freezes at three switches, question: “How many options do ten have?” | Almost everyone names a number smaller than the real one | — |
| 4 | Ten switches, 1024 dots | So far this is trivial: a phone will go through them instantly | $2^{10}=1024$ |
| 5 | Eighteen: 262,144 dots, they merge | More dots than can be told apart on the screen | $2^n$, where $n$ is the number of switches |
| 6 | The dots run out; only the number remains, and it keeps doubling | Nothing left to draw with, but the count goes on | $2^{60}\approx1.15\cdot10^{18}$ |
| 7 | Sixty and three hundred: two marks, “more than seconds since the birth of the Universe” and “more than atoms in the observable Universe” | There is nowhere to write down all the options, even if you used all the matter there is | $2^{300}\approx2\cdot10^{90}$ |
| 8 | Picture “How long to wait”: a slider for the number of switches, a time scale from a second to the age of the Universe | The machine checks a billion options per second; we watch where it gives up | $2^n$ options $\to$ time |
| 9 | **Bet.** On the same picture, the question: “The machine got twice as fast. How many switches longer a lock can it handle?” | One. A million times faster — twenty | $2^{20}\approx10^6$ |
| 10 | A caveat without a picture (margin note) | Many options do not yet make a hard problem: it is hard where there is no way to avoid trying them all | — |
| 11 | Section “Where this occurs”: a molecule whose number of joint states doubles with each electron | The same ladder exists in nature, and there is no way around it | — |
| 12 | Section “What a quantum computer does”: the waves from the cover, two contributions add up and cancel | It does not try everything at once; it adds up contributions so that the wrong ones cancel out | — |
| 13 | The list “Where it helps and where it doesn't” and a short timeline: 1981, 1985, 1994, 1997, 2001, 2019, today | The advantage is large but narrow; the machines are still small | — |

The order “scene → words → notation” holds in steps 1–7: the power appears only in step 5, when the reader has already seen doubling with their own eyes five times.

## Formulas in order

### $2^n$

- **Notation:** $2^n$.
- **Read aloud:** “two to the power n”.
- **Symbols:** $2$ is the number of positions of one switch; $n$ is how many switches; the notation itself means “two multiplied by itself $n$ times”.
- **Scene:** a grid of dots that doubles with each new switch (steps 1–5).
- **In plain words:** this is how many ways there are to set $n$ switches.
- **Numbers** (all recomputed):

| $n$ | $2^n$ | Compare with |
| --- | --- | --- |
| 3 | 8 | the lock from the problem |
| 10 | 1024 | — |
| 18 | 262,144 | a quarter of a million |
| 20 | 1,048,576 | a million: how many times faster a supercomputer is than an ordinary machine (order of magnitude) |
| 30 | $\approx1.07\cdot10^{9}$ | one second of work for a machine doing a billion checks per second |
| 60 | $\approx1.15\cdot10^{18}$ | seconds since the birth of the Universe: $\approx4.35\cdot10^{17}$ (13.8 billion years) |
| 300 | $\approx2.04\cdot10^{90}$ | atoms in the observable Universe: from $10^{78}$ to $10^{82}$ |

Search times at a billion options per second: 47 switches — 1.6 days; 55 — 1.1 years; 60 — 36.5 years; 65 — 1169 years (64 is still 585 years, this is the answer to the “A thousand years” problem); 89 — 1.4 ages of the Universe (88 is still 0.7).

There is no other notation in the chapter. The word “exponential” does not appear in the main text either: “doubling” is enough.

## Theory

### The doubling ladder

[scene: one switch, next to it two dots — one for each of its positions]

Let's start with a switch on the wall. It has two positions: on and off. There is nothing more to say about it; there are two options.

Put a second one next to it. Now there are four options: each of the two options of the first switch meets each of the two options of the second. A third switch doubles the count again: eight.

Before turning further, place a bet: how many options do ten switches have? Almost everyone names something around a hundred. In fact there are 1024.

[scene: the grid of dots grows to 1024, then to 262,144, and merges into a solid blot]

To avoid writing long products of twos, there is a short notation: $2^n$. It is read “two to the power n”. The two is the number of positions of one switch, $n$ is the number of switches. For ten switches this is $2^{10}=1024$, for eighteen it is $2^{18}=262\,144$.

This notation means one thing: this is how many ways there are to set $n$ switches.

Further on, the screen runs out of dots, but the number keeps doubling. With sixty switches there are more options than seconds have passed since the birth of the Universe. With three hundred, more than atoms in the whole observable Universe. Three hundred switches fit on one wall, but the list of their settings fits nowhere.

### Why a fast machine doesn't help

[picture: a slider for the number of switches and a time scale — a second, a day, a year, the age of the Universe]

Suppose there is a lock that is opened by one setting of the switches, and a machine that checks a billion settings per second. It will go through a lock of thirty switches in a second. Of fifty-five, in a year. Of sixty-five, in a thousand-odd years.

Now the question: the machine was made twice as fast. How many switches longer a lock can it handle in the same time?

One. One extra switch doubles the work and eats up the whole gain. A supercomputer is about a million times faster than an ordinary machine, and a million is twenty doublings. So it can manage a lock only twenty switches longer. Hardware grows in steps, the problem in leaps.

[margin: many options do not yet make a hard problem. A 52-card deck has more orderings than there are atoms on Earth, but sorting it by rank is easy: there is a method that does not go through all the orderings. It is hard where there is no such method.]

### Where this actually occurs

We made up the lock. But there is a place where the same ladder was not built by us. The electrons in a molecule influence each other, and to predict its behavior exactly you have to take them all into account together, not one at a time. With each new electron the number of joint states roughly doubles.

A caffeine molecule has 102 electrons. An exact calculation of such a molecule, without simplifications, is beyond ordinary computers; chemists use approximations, and they are often good, but sometimes fail. That is why new materials, catalysts and drugs are still largely found by experiment.

### What a quantum computer does

In May 1981 the physicist Richard Feynman proposed a way out: since nature computes by its own rules, a machine for such calculations should be built from parts that live by the same rules. In 1985 David Deutsch described such a machine as a universal computer.

Here the most persistent misconception awaits us. People say a quantum computer “tries all options simultaneously”. This is not true. If it simply held all the options inside, it would be of no use: when it is asked for an answer, it gives one option, and that option is chosen at random.

It works differently. For each option the machine stores a number — its contribution. Contributions add up, and this is the main difference from ordinary chances: a contribution can have a “minus” sign, so two contributions can cancel each other. Chances can't do that; they only add.

[scene: two waves from the cover; where a crest meets a trough, the water is calm]

A quantum algorithm is a way to arrange a calculation so that the contributions of the wrong answers cancel out and the contributions of the right one add up. Finding such a way is hard, and it works for far from every problem.

### Where it helps and where it doesn't, and where we are now

The honest list looks like this.

- A large advantage is known for two things: calculating molecules and materials, and factoring large numbers. The second was discovered in 1994 by Peter Shor, and after that people started talking about quantum computers seriously: a sizable part of today's encryption rests on the difficulty of factoring.
- In blind search there is an advantage, but a modest one: about eight hundred steps instead of a million attempts. This is faster, but not instant, and a lock of three hundred switches cannot be opened this way.
- It will not speed up email, video, games and almost everything a phone does: the work there does not double.
- There is no proof that an ordinary computer will never catch up with a quantum one on these problems. There are decades of unsuccessful attempts to find a fast ordinary method.

[margin: the first two-qubit quantum computer was built in 1997. In 2001 such a machine factored the number 15.]

Today's machines are small and noisy: the best of them have from hundreds to a little over a thousand qubits, and each one errs too often. In 2019 a Google machine with 53 qubits solved a problem beyond a supercomputer, but the problem was chosen for the sake of a record and had no use. To factor a number of the size used in today's encryption, a 2025 estimate says about a million noisy qubits and almost a week of work are needed.

This is the era of the first airplanes: they don't fly far, but it is already clear why they fly. To understand this for ourselves, we will have to start with the smallest part — a single qubit.

## Check questions

**The doubling ladder**

- How many settings do ten switches have? — 1024.
- What does each new switch do to the number of options? — Doubles it.
- What does the letter $n$ mean in the notation $2^n$? — The number of switches.

**Why a fast machine doesn't help**

- The machine got twice as fast. How many switches longer a lock can it handle? — One.
- How many doublings is a millionfold gain? — Twenty.
- Is every problem with a huge number of options hard? — No.

**Where this occurs**

- What happens to the number of joint states when an electron is added to a molecule? — It roughly doubles.
- For what problem was the quantum computer proposed first of all? — Calculating molecules.

**What a quantum computer does**

- Does a quantum computer try all options simultaneously? — No.
- What can contributions do that ordinary chances can't? — Cancel each other.
- How many options does the machine give when asked for an answer? — One.

**Where it helps and where it doesn't**

- Will a quantum computer speed up video editing? — No.
- What do a million attempts turn into with quantum blind search? — About eight hundred steps.
- Has it been proved that an ordinary computer cannot factor a large number quickly? — No.

## Misconceptions

| What people think | What is actually true | Where in the chapter we remove it |
| --- | --- | --- |
| A quantum computer tries all options simultaneously | It stores the contribution of each option, but answers a question with one random option; usefulness appears only if the wrong contributions have been canceled | Section “What a quantum computer does”, right after Feynman |
| It's just a very fast computer | It is not faster on ordinary problems; it has a different set of moves, and a shortcut exists only for some problems | The list “Where it helps and where it doesn't”, the “Who it will help” problem |
| We just need to wait until ordinary computers get more powerful | Doubling eats up any gain in speed: a million times faster means twenty switches further | Picture “How long to wait”, the bet in step 9 |
| Since there are unimaginably many options, the problem is unsolvable | A problem is hard when you cannot avoid trying everything; sorting a deck is not hard | The margin note in the section about the lock |
| A quantum computer will crack any password by brute force | In brute-force search the advantage is quadratic: a million attempts become about eight hundred steps, and $2^{300}$ remains out of reach | The list “Where it helps and where it doesn't” |
| Three hundred qubits hold $2^{300}$ numbers, so you can store that much data in them | You can read only three hundred ordinary bits out of them; $2^n$ is an argument for the machine's power, not a proof | Here — one sentence about “one option as the answer”; in detail in chapter 7 |
| The superiority of the quantum computer has been proved | Little has been proved: for factoring, a fast ordinary algorithm has not been found, but it is not ruled out either | The last item of the list “Where it helps and where it doesn't” |
| Quantum computers are already breaking ciphers | Today's machines are too small and noisy: hundreds of thousands or a million qubits are needed, and there are on the order of a thousand | The last paragraph of the chapter |

## Problems

1. **The lock** (exists). Given: three switches, one correct setting. Do: click and check until it opens. Understand: there are 8 settings, and there is no other way than trying; ten switches already have 1024.
2. **A thousand years** (exists). Given: a machine with a billion checks per second and a slider for the lock length. Do: find the shortest lock that would take more than a thousand years. Answer: 65 switches (1169 years; 64 give 585). Understand: the boundary between “fast” and “never” is surprisingly close.
3. **Twice as fast** (new, on the same “How long to wait” picture). Given: a lock that the machine searches through in exactly a year, and a button “machine faster by 2, by 1000, by a million times”. Do: before pressing, predict by how many switches the one-year boundary will shift. Answers: 1, 10, 20. Understand: hardware speed adds switches one at a time.
4. **Who it will help** (exists). Given: five problems. Do: for each choose “will help” or “won't help”. Understand: there is an advantage where the work doubles and where a way has been found to cancel the wrong contributions. It is worth adding a sixth row — “guess a password by brute force” with the answer “will help, but little”: right now the test has only two outcomes, and a modest advantage does not fit into it.
5. **Crest and trough** (new, on the waves from the cover). Given: two wave sources and a slider that shifts one of them. Do: find the shift at which the water at the marked point is calm, and the shift at which the wave is twice as high. Understand: contributions add with a sign, so they can both reinforce and cancel each other; chances can't do that.

## What is already in the book and what to add

Based on `resources/js/pages/why/content/ru.ts`.

**Stays as is**

- The doubling scene: 1, 2, 3, 10, 18, 60, 300 switches. All numbers are correct.
- The picture “How long to wait” and the note about the supercomputer (“a million is twenty doublings”).
- The section about molecules and the section about contributions with the phrase “tries all options simultaneously — not true”.
- Three problems and the bridge to chapter 1.

**Add**

- The notation $2^n$ in the main text: right now the power is never named. Place: after the line about eighteen switches, as one paragraph (“how it is read, what the two means, what $n$ means”).
- The bet before ten switches (“how many options? — write down a number”) and the bet “the machine is twice as fast”.
- The caveat “many options do not yet make a hard problem” as a margin note. Without it, the first sentence of the chapter (“problems that no computer will solve”) promises more than the lock example proves.
- In the section about contributions — one sentence on why “all options at once” doesn't work: the machine answers a question with one random option.
- In the section about contributions — that a contribution can have a “minus” sign. Right now it says “can cancel each other”, but does not say how a contribution differs from a chance.
- A short history: Feynman (1981) is already there; add Deutsch (1985), Shor (1994), the first machine (1997), the number 15 (2001), the Google experiment (2019). Better as a timeline or margin notes than as a paragraph.
- The item “superiority has not been proved” in the list “Where it helps and where it doesn't”.
- Check questions after each section.

**Rearrange and fix**

- “A thousand instead of a million attempts”: more precisely, about eight hundred ($\tfrac{\pi}{4}\sqrt{10^6}\approx785$). `Language.md` already has “about eight hundred steps”; the numbers in chapters 0 and 11 must match.
- “Factories spend a sizable share of all of humanity's energy on this”: according to reviews this is 1–2%. Better to give the number.
- “While factories spend…, bacteria do this at room temperature” — see “To verify”: the energy-saving argument is disputed.
- Caffeine: “about a hundred electrons” — there are exactly 102, the number can be written.
- In the answer to the “Who it will help” problem about factors there is a link to chapter 12 — keep it.

## To verify

- **Simplification: “with each electron the number of states doubles”.** More precisely: the state of a molecule is described by numbers, of which there are more the more orbitals there are, and the growth really is exponential, but not exactly twofold per electron. The text says “roughly”.
- **Simplification: “an exact calculation of caffeine is out of reach”.** True for calculation without approximations (full configuration interaction). Approximate methods handle caffeine and much larger molecules; the hard cases are the “strongly correlated” ones. The wording in the book should say “exactly, without simplifications”.
- **Disputed: bacteria versus factories.** That the Haber–Bosch process takes 1–2% of the world's energy is confirmed by reviews. But the claim that bacteria spend much less energy on nitrogen fixation is disputed (a post on the Quantum Frontiers blog, March 2026): the main cost is set by breaking nitrogen's triple bond. A safe wording: “bacteria do this at room temperature and normal pressure, and we cannot calculate exactly how”.
- **Discrepancy in a source.** In de Wolf: in 2001 the number 15 was factored by a five-qubit computer. From memory, the paper by Vandersypen et al. (Nature, 2001) used a molecule with seven qubits. Not checked against the primary source; the chapter text does not give the number of qubits for 2001.
- **Hardware numbers go stale.** “100–200 qubits” in de Wolf (lecture notes version of August 2026) refers to typical superconducting and ion machines. From a search: the IBM Condor chip has 1121 qubits (2023), the Caltech neutral-atom array has 6100 qubits (September 2025; this is a demonstration array, not a working computer). The phrase “from hundreds to a little over a thousand” fits gate-based machines; check before publication.
- **Estimate for breaking RSA.** Gidney, May 2025: less than a million noisy qubits and less than a week for a 2048-bit number (the 2019 estimate was 20 million and 8 hours). In February 2026 an architecture was announced with an estimate of under 100 thousand qubits — not checked. The book's wording “hundreds of thousands or millions” remains correct.
- **“More than seconds since the birth of the Universe” at 60 switches** is correct ($1.15\cdot10^{18}$ versus $4.35\cdot10^{17}$), but at the same time searching through $2^{60}$ on our machine takes only 36.5 years. The reader may confuse two comparisons: “more options than seconds” and “the search takes longer than the age of the Universe” (that is already 89 switches). In the scene and the picture they should be clearly separated.
- **Deck of cards.** $52!\approx8\cdot10^{67}$; atoms on Earth are about $10^{50}$ — the second number is from memory, not checked.
- **Feynman's date.** The talk was on May 6–8, 1981, at a conference at Endicott House (MIT); the paper “Simulating Physics with Computers” came out in 1982. The book says 1981 — correct for the talk.
- **Manin and Benioff.** De Wolf names Yuri Manin and Paul Benioff next to Feynman (early 1980s). For a Russian-speaking reader, Manin is worth mentioning at least in the margin; the exact year of his book (1980) is from memory, not checked.
- **Grover, 1996** — from memory; the read introduction by de Wolf gives no date. The chapter text does not name the year.
- **Year of the Google experiment (2019)** — from memory; de Wolf's introduction describes the 53-qubit experiment without a date.
- **“The Google problem had no use”** — de Wolf's assessment (“a hard but fairly useless sampling problem”); there is also a dispute about how far it is beyond supercomputers. Phrase it carefully in the book.

## Sources

- [[de Wolf]] — §1.1, pp. 1–3 — chronology (early 1980s, 1985, 1994, 1997, 2001, the 53-qubit experiment), three reasons to work on the topic, the sober assessment “too early to judge building large machines”, comparison with early ordinary computers. §2.3, pp. 16–17 — why “all inputs at once” is useless in itself. §1.3, p. 8 — how amplitudes differ from probabilities: the sign.
- [[Wong — many qubits and algorithms]] — 4.2.1, p. 141 — 300 qubits and the number of atoms ($10^{78}$–$10^{82}$) with the caveat “this is an argument, not a proof”.
- [[Wong — one qubit]] — 1.8.3, pp. 68–69; 4.5.8, p. 184 — superiority has not been proved; the word “parallel” is better avoided.
- [[Quantum Country]] — QCVC, introduction — Deutsch (1985) and the question of a machine simulating any physical system; the section about $H$ — the analogy “new moves give shortcuts” instead of “everything at once”.
- [[Watrous — foundations]] — 1.2, p. 12 — the whole difference is a different rule for the numbers of a state.
- Web search (November 2026): Feynman's talk — [Springer, Int. J. Theor. Phys. 21, 467–488](https://link.springer.com/article/10.1007/BF02650179), [arXiv:2405.03366](https://arxiv.org/abs/2405.03366); Gidney's estimate — [arXiv:2505.15917](https://arxiv.org/abs/2505.15917); the 6100-qubit array — [The Quantum Insider, 24.09.2025](https://thequantuminsider.com/2025/09/24/caltech-team-sets-record-with-6100-qubit-array/); energy for ammonia — [review in PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10100503); the dispute about bacteria — [Quantum Frontiers, 12.03.2026](https://quantumfrontiers.com/2026/03/12/the-femo-cofactor-and-classical-and-quantum-computing/).
- Our own: the ladder of switches, the lock, the bets, the comparison “twice as fast — one switch more”.
