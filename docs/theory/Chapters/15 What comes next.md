---
tags: [chapter]
number: 15
part: V. Reality
status: not written
---
# 15. What comes next (Russian: «Что дальше»)

> All numbers in this note were collected as of **November 11, 2026**. This chapter goes stale faster than the others: before publication, go through the whole “To verify” section.

## Chapter question

**What of all this already works?** The reader has gone from the arrow to Shor's algorithm and has seen in the news both “a quantum computer will break all ciphers” and “quantum computers are a bubble.” They have no way to tell who is right: for that you need to know how many qubits exist, how many are needed, and how “shown in an experiment” differs from “promised in a plan.” The chapter gives them a ruler, not a forecast.

## Grounding

- Grover's algorithm speeds up search “by a square root,” not instantly ([[Grover's algorithm]], chapter 11).
- Shor's algorithm finds a period and thereby factors a number ([[Shor's algorithm]], chapter 12).
- A qubit on a chip lives for tens of microseconds; a two-qubit gate errs a few times per thousand ([[Hardware]], chapter 13).
- A logical qubit is built from many physical ones; below the threshold a large code beats a small one ([[Error correction]], chapter 14).
- A quantum computer does not try all options at once (chapters 5, 10–12).

## What the reader takes away

1. Today there are machines with one or two hundred qubits, an error of about one per thousand gates, and the first logical qubits that are better than their parts. There is no large error-corrected computer.
2. Breaking ciphers is three to four orders of magnitude away in qubit count, but estimates of “how many are needed” have fallen hundreds of times in seven years, and replacement ciphers have already been adopted and are being deployed. The main expected benefit is computing molecules and materials.
3. How to read the news: tell “shown” from “promised,” physical qubits from logical ones, a useful task from a task invented for the sake of a record.

## Line of exposition

The chapter has no new arrow scene. The main picture is the **qubit ruler**: a logarithmic scale from 1 to 10 million, on which the reader places marks as the chapter goes on. A second scale under it is “errors per thousand gates.”

| Step | What is in the scene or picture | What we say (one sentence) | What notation appears |
| --- | --- | --- | --- |
| 1 | An empty ruler from 1 to 10,000,000 qubits | To make sense of the news you need a ruler; let us build it together | — |
| 2 | **Bet.** What is the largest number Shor's algorithm has factored on a real machine? Options: 21; 2021; a 20-digit number | Pick one — the answer will most likely surprise you | — |
| 3 | Marks for today's machines light up on the ruler: 98, 105, 120, 156 | Here is what exists: one or two hundred qubits | numbers with years |
| 4 | Second scale: errors per gate for the same machines | The number of qubits is half the story; the other half is how often they err | — |
| 5 | “Logical qubits” marks: one Google grid; dozens on ions and atoms | What has been shown: the code works, a logical qubit lives longer than a physical one | — |
| 6 | “Record” cards: a 5-minute task versus $10^{25}$ years, with a note “no use” beside it | What else has been shown: tasks an ordinary computer cannot handle — but these are tasks for the sake of a record | — |
| 7 | Answer to the bet: 21, year 2012 | What does not exist: Shor on a real machine has not gone beyond the number 21 | — |
| 8 | **Bet.** How many qubits are needed to break today's cipher: a thousand, a hundred thousand, a hundred million? | Place the mark on the ruler yourself | — |
| 9 | On the ruler — estimates from different years: 20 million (2019), under a million (2025), under a hundred thousand (2026) | The “needed” mark itself creeps toward the “exists” mark | — |
| 10 | Dashed — company promises with years | These are plans, not results; let us remember the dates and check | — |
| 11 | Two benefit cards: a molecule and a lock | Where to expect benefit: computing substances and — with a minus sign — cryptography | — |
| 12 | A “not here” card: search, “speed up everything” | Where not to expect it: a quantum computer is not faster than an ordinary one at everything | — |
| 13 | A four-question “how to read a news story” checklist | Four questions for any headline | — |
| 14 | A bookshelf | Where to read next | — |

## Formulas in order

**The chapter has no new notation.** Only numbers with years and references are used. The only calculation the reader does is comparing orders of magnitude on the ruler:

| What we compare | Numbers | Calculation |
| --- | --- | --- |
| exists / needed for RSA-2048 per the 2025 estimate | about 100 and about 1,000,000 | a 10,000-fold gap |
| the same per the 2026 estimate (preprint) | about 100 and about 100,000 | a 1000-fold gap |
| how the “needed” estimate fell | 20,000,000 (2019) → 1,000,000 (2025) → 100,000 (2026) | 20-fold, then another 10-fold |
| Google's logical qubit error and the one needed for Shor | $1.4\cdot10^{-3}$ and on the order of $10^{-9}$ | six orders of magnitude |

## Theory

### The ruler

Two kinds of news are written about quantum computers: “everything will be broken tomorrow” and “nothing works.” To take neither on faith, you need a ruler. It has two marks: how much exists and how much is needed. Let us build it.

[picture: a scale from 1 to 10,000,000 qubits; under it a scale of “errors per thousand gates”]

First, a bet. Shor's algorithm from chapter 12 was invented in 1994. What is the largest number it has factored on a real machine, honestly, without hints? Remember your answer.

### What exists

As of November 2026 the machines look like this.

| Machine | Medium | Qubits | Two-qubit gate error | Data year |
| --- | --- | --- | --- | --- |
| Google Willow | superconducting chip | 105 | about 3 per 1000 | 2024 |
| IBM Heron | superconducting chip | 156 | — | 2024–2025 |
| IBM Nighthawk | superconducting chip | 120 | — | 2025 |
| Quantinuum Helios | ions | 98 | about 0.8 per 1000 | 2025 |

Atoms in laser traps are already assembled by the thousands — 6100 in a California Institute of Technology experiment in 2025 — but in that experiment they were only held and rotated one at a time, without two-qubit gates.

Place the marks on the ruler. They are all near a hundred.

### What has been shown

Three things, and each is real.

First: error correction works. In the previous chapter we saw Google's 2024 experiment: the bigger the grid, the less often the logical qubit errs. Since then the same has been shown on ions and atoms, already with dozens of logical qubits at once. In 2025 a Harvard group assembled all the main parts of an error-corrected computer on 448 atoms. In October 2026 the company Quantinuum reported a logical qubit that errs five times per million operations; this is a company claim, and there is no independent verification yet.

Second: there are tasks the machine solves and an ordinary computer does not. Willow completed in five minutes a calculation that, by Google's estimate, would take a supercomputer $10^{25}$ years. But Google itself writes: this task has no applications. It was invented to be hard for an ordinary computer.

Third: tasks have appeared whose answer can be checked and which are closer to physics. In October 2025 Google published such a calculation with a 13,000-fold speedup. In July 2026 IBM and partners announced three at once. Caution is needed here: as early as September a preprint appeared in which one of IBM's tasks was reproduced on ordinary graphics processors. This is the normal course of science: a record is announced, people try to beat it, and the boundary moves.

### What does not exist

Now the answer to the bet. The largest number Shor's algorithm has factored on a real machine is 21. That was in 2012. Yes, three times seven.

[margin note: larger numbers do show up in the news, but there it is either a different method or a calculation on an ordinary computer that imitates a quantum one.]

There is not a single useful task — one someone is willing to pay to have solved — where a quantum computer has beaten an ordinary one. There is no large error-corrected machine: logical qubits number in the dozens, and thousands are needed.

### How many are needed

Second bet: how many qubits are needed to break the cipher that protects websites and banks today?

[picture: estimate marks with years appear on the ruler]

In 2019 the answer was 20 million. In May 2025 Craig Gidney of Google recalculated: under a million, and the job would take less than a week. In February 2026 a preprint came out in which a different error-correcting code brings the number below a hundred thousand. In March 2026 Google estimated breaking another widespread cipher, based on elliptic curves: under half a million qubits and a matter of minutes.

Now here is something strange: the “exists” mark is almost standing still, while the “needed” mark itself creeps toward it. In seven years hardware has grown from 53 qubits to a hundred and fifty. The “needed” estimate has fallen two-hundredfold — and it is moved not by engineers but by theorists.

And still there are three to four orders of magnitude between the marks. All these estimates are paper calculations for machines that do not exist.

### What is promised

Next come the promises. We call them promises because they are company plans, not results.

| Who | What is promised | By what year |
| --- | --- | --- |
| IBM | the first error-corrected module, Kookaburra | 2026 |
| IBM | the Starling machine: 200 logical qubits, 100 million gates | 2029 |
| Quantinuum | the Sol machine: 100 logical qubits | 2027 |
| Quantinuum | the error-corrected Apollo machine | 2029 |
| Google | the next milestone — a long-lived logical qubit | no date given |

Write down the dates. By the time you read this, some of them can already be checked.

### Where to expect benefit

**Substances.** A molecule is itself a quantum system, and it is hard for an ordinary computer to compute for the same reason that in the prologue 300 switches were not enough for us. For a quantum computer it is natural. The favorite example is the molecule bacteria use to fix nitrogen from the air; chemists still cannot compute how it works. A 2021 estimate: about four million qubits and four days. A 2026 preprint: under a hundred thousand qubits and under a month. Again a creeping mark.

**Ciphers.** Here the benefit comes with a minus sign, and one must prepare in advance. A message intercepted today can be stored and decrypted ten years from now. So replacement is not being postponed: in August 2024 the US approved three new encryption standards that Shor's algorithm cannot break. Under the plan of the US standards institute, the old ciphers are phased out after 2030 and banned after 2035.

### Where not to expect it

A quantum computer is not faster than an ordinary one at everything. It is faster where interference can be arranged, and few such tasks are known.

Search with Grover is sped up “by a square root.” It sounds good, but a logical gate is thousands of times slower than an ordinary one, and on the first error-corrected machines this advantage is eaten up entirely. That is what Google's own staff calculated in 2021.

A quantum computer will not speed up email, spreadsheets or games. For neural network training and optimization problems the honest answer is “unknown”: there is no proven large speedup there.

### How to read the news

Four questions for any headline.

1. Are the qubits physical or logical?
2. What is the error per gate? A thousand noisy qubits are weaker than a hundred precise ones.
3. Does anyone need the task, or was it invented for the sake of a record?
4. Is it an experiment or a plan? A journal paper or a press release?

### Where to read next

[picture: a bookshelf; for each book, what you need to know beforehand]

This book did without matrices and complex numbers. Going further you cannot do without them, and that is good news: with them, much of what we showed in pictures is derived in two lines.

- **Thomas Wong, “Introduction to Classical and Quantum Computing.”** A free textbook, the same order of topics as ours, but with derivations. Requires school trigonometry. The next step after this book.
- **Andy Matuschak and Michael Nielsen, Quantum Country.** Four essays with memory questions. Requires vectors and matrices.
- **John Watrous, “Understanding Quantum Information and Computation.”** A course with videos; the best place to study error correction seriously.
- **Ronald de Wolf, “Quantum Computing: Lecture Notes.”** Notes from a master's course: short, rigorous, for those who want proofs.
- **Richard Feynman, “QED: The Strange Theory of Light and Matter”** (Russian edition «КЭД — странная теория света и вещества»). Where the clock hands from chapter 5 came from.
- **Nielsen and Chuang, “Quantum Computation and Quantum Information”** (Russian edition «Квантовые вычисления и квантовая информация»). The reference the whole field learns from.

## Check questions

**What exists**
- Roughly how many qubits do the best-known machines have as of 2026? — One or two hundred.
- Besides the number of qubits, what must you know about a machine? — The error per gate.

**What has been shown and what does not exist**
- What happens to a logical qubit's error as the code grows below the threshold? — It falls.
- Is there any use in the task Willow solved in five minutes? — No.
- What is the largest number Shor's algorithm has factored on a real machine? — Twenty-one.

**How many are needed and what is promised**
- How many qubits to break RSA did the 2025 estimate name? — Under a million.
- What changed more over seven years: the number of qubits or the “how many are needed” estimate? — The estimate.
- How does a company's plan differ from a result? — It has not been checked yet.

**Benefit**
- Why is a molecule hard to compute on an ordinary computer? — It is itself quantum.
- Why change ciphers before a large quantum computer appears? — What is intercepted will be decrypted later.
- Will a quantum computer speed up any program? — No.

## Misconceptions

| What people think | How it really is | Where in the chapter we address it |
| --- | --- | --- |
| Quantum computers are already breaking ciphers | Shor on a real machine factored 21; the required size is three to four orders of magnitude away in qubit count | “What does not exist,” “How many are needed” |
| So the threat to ciphers is made up | “How many are needed” estimates keep falling, and what is intercepted today can be decrypted later; standards are already changing | “How many are needed,” “Where to expect benefit” |
| Whoever has more qubits is ahead | The error per gate matters more, and whether these are logical qubits | “What exists,” “How to read the news” |
| “Quantum supremacy” means the computer solves useful tasks faster | So far these are tasks chosen to be hard for an ordinary computer; some records are later caught up with | “What has been shown” |
| A quantum computer will replace an ordinary one | It wins on few tasks; the rest an ordinary one does faster and cheaper | “Where not to expect it” |
| Grover will speed up any search and brute force | The “square root” advantage is eaten up on the first machines by slow logical gates | “Where not to expect it” |
| A company's plan for 2029 is a scientists' forecast | It is a promise by those who sell the machines; deadlines in such plans have already slipped | “What is promised” |
| Since nothing useful exists yet, it is all hollow | Since 2024 error correction has worked in experiment — the main objection of 1990s skeptics has been removed | “What has been shown” |

## Problems

The chapter has no simulation of its own; the problems use the ruler and the simulations of earlier chapters.

1. **Place the mark.** Given: an empty ruler and ten cards (Willow, Helios, an array of 6100 atoms, “RSA-2048, 2019 estimate,” “2025 estimate,” “2026 estimate,” Starling and others). Do: place the cards on the scale and color them: shown, estimate, promise. Understand: there are three to four orders of magnitude between “exists” and “needed,” and these are different kinds of claims.
2. **How many physical per logical.** Given: the threshold simulation from chapter 14 and the factor “the error falls 2.14 times per step.” Do: find the grid size at which the logical qubit's error falls from 0.143% to one in a million, and count the physical qubits. Understand: it comes out to a 27×27 grid and about fifteen hundred physical qubits per logical one; hence the millions in the estimates.
3. **Break down the headline.** Given: five headlines (written by us, modeled on real ones), for example “A 1000-qubit computer,” “Quantum computer solved a task that would have taken $10^{25}$ years,” “Breaking RSA will take only 100,000 qubits.” Do: ask each the four questions from the checklist and mark which ones the headline does not answer. Understand: most headlines are silent about the error per gate and about whether it is an experiment or a calculation.
4. **Shor on 21.** Given: the chapter 12 simulation with $N=21$. Do: find the period and the factors; count how many qubits and gates were used. Understand: for 21 about ten perfect qubits are enough; the difficulty is not in the algorithm but in that real qubits are noisy and the number of gates grows with the length of the number.
5. **Check a promise.** Given: the “What is promised” table with dates. Do: find online what happened to the promises for 2026 and 2027. Understand: plans are checkable, and the reader now knows how to check them.

## To verify

**Numbers and dates that go stale quickly (check all before publication):**

| What | Value in the note | Source date |
| --- | --- | --- |
| Google Willow: qubits, errors | 105; single-qubit 0.035%, two-qubit 0.33%, readout 0.77% | December 2024 |
| IBM Heron r2 | 156 qubits | 2024; IBM documentation read in November 2026 |
| IBM Nighthawk | 120 qubits, 218 couplers, up to 5000 two-qubit gates; 7500 planned by end of 2026 | November 2025 |
| Quantinuum Helios | 98 ions; fidelity 99.921% (two-qubit), 99.9975% (single-qubit) | November 2025 |
| Helios logical qubits | 48 with error correction, 94 with error detection — according to the company | November 2025 |
| Harvard, atoms | up to 448 atoms, Nature 649 | online Nov 10, 2025 |
| Caltech, atoms | 6100 atoms, superposition lives 12.6 s | September 2025 |
| Quantinuum, logical fidelity | 99.9995%, press release | Oct 19, 2026 |
| Willow, random circuits | 5 minutes versus $10^{25}$ years | December 2024 |
| Google, “quantum echoes” | 13,000-fold speedup, Nature | October 2025 |
| IBM, three advantage claims | 70 logical qubits (with error detection), 74 and 56 qubits | Jul 30, 2026 |
| response to IBM's claim | preprint from Singapore, via a secondary source | September 2026 |
| Shor on a real machine | 21 | 2012 |
| RSA-2048, estimates | 20 million (2019); < 1 million and < a week (May 2025); < 100 thousand (February 2026, preprint) | see left |
| 256-bit elliptic-curve cipher | < 500 thousand physical qubits, minutes; < 1200 logical | March 2026 |
| IBM plan | Kookaburra 2026, Cockatoo 2027, Starling 2029 (200 logical, 100 million gates) | June 2025 |
| Quantinuum plan | Sol — second half of 2027, 100 logical qubits with error $10^{-5}$; Apollo — 2029 | October–November 2026 |
| FeMoco molecule | ≈ 4 million qubits, ≈ 4 days (2021); 4.5 million and 8.6 hours (2025); 89 thousand and under a month (May 2026, preprint) | see left |
| NIST standards | FIPS 203, 204, 205 — August 2024; final IR 8547 — Oct 27, 2026 | see left |

**Not verified, or verified only through secondary sources:**
- **Kookaburra.** Promised for 2026. As of early October 2026 I found no reports of its release (sources are tracker sites, not IBM). IBM's fall conference may have changed this: check the IBM blog.
- **Blue Jay** (IBM, 2000 logical qubits, a billion gates, 2033) — in the IBM blog post I read it appears only in an image; the numbers come from the press. Not included in the table.
- **Google's milestones.** There are six; the second (a logical qubit prototype) has been passed. The numbers for later milestones (a thousand physical qubits and error $10^{-6}$ for the third, a million qubits for the sixth) are from memory; the roadmap page is served as an image. The text says only “no date given.”
- **The NIST 2030 and 2035 deadlines** are taken from summaries of the final IR 8547; I did not open the report text itself. The summaries disagree on which key lengths the 2030 date applies to.
- **96 logical qubits at QuEra (January 2026)** — only on an aggregator site with no link to a paper. Not included in the text.
- **1180 atoms at Atom Computing** — secondary source. Not included in the text.
- **The Alice & Bob estimate (October 2026): 22,593 qubits of a special kind for RSA-2048** — a press release from a company that makes such qubits. Not included in the text; if included, then with this caveat.
- **“From 53 qubits to a hundred and fifty in seven years”** — the 53 qubits of Google's 2019 Sycamore chip are from memory, not checked by search.
- **“A logical gate is thousands of times slower than an ordinary one”** — a rough paraphrase of the conclusion of Babbush et al. (2021); I read the paper itself only as summarized by search. Cross-check before publication.
- **“Chemists still cannot compute how it works”** about FeMoco — a commonplace of reviews; no exact reference.
- **“Harvest now, decrypt later”** — a well-known argument; no specific document reference picked.
- **Nighthawk r2: “120 programmable and 458 physical qubits”** — so IBM's documentation says (September 2026); I did not understand what it means. Not included in the text.
- The books from the note `Sources/Not read yet.md` are described from memory, not from the text; for Feynman and for Nielsen and Chuang, check that Russian editions exist and their titles. Aaronson's lecture notes are not on the list: availability not checked.

**Simplifications:**
- The comparison “100 exist, a million needed” is rough: the RSA estimates assume 0.1% error per gate, a 1 µs cycle and nearest neighbors on a square grid; today's chips have a two-qubit gate error of 0.14–0.33%, so the condition is not yet met.
- “The estimate fell two-hundredfold” is 20 million / 100 thousand, and the last figure is a preprint with a different code and bolder assumptions about connectivity between qubits.
- The FeMoco estimates from different years were made for different models of the molecule and different assumptions; they cannot be compared directly — the text smooths this over with “again a creeping mark.”
- “Six orders of magnitude” between Google's logical qubit error and the one needed for Shor is a rough estimate: tens of millions of logical gates on a thousand logical qubits require an error on the order of $10^{-9}$–$10^{-10}$ per operation.
- Problem 2: the 27×27 grid and 1457 qubits are my calculation ($\ln1430/\ln2.14\approx9.5$ steps, that is, 10 steps from 7×7; $2\cdot27^2-1=1457$).
- Problem 4: “about ten perfect qubits for 21” is an order of magnitude and depends on the circuit; cross-check with chapter 12.

**Debatable:** whether to name companies and models in the text. They will be stale within a year. Proposal: in the main text, only the ruler and the kinds of claims; move the tables with names into a block dated “as of…”, updated separately from the chapter.

## Sources

**Reviewed notes**
- [[de Wolf]] — §1.1 and ch. 9, 11, 18; §21.6 — simulating quantum systems as the original idea; “the threshold as an engineering problem.”
- [[Watrous — algorithms and errors]] — 6.2, p. 176; 8.5, p. 252 — which speedups count as interesting; Grover does not solve everything.
- [[Wong — many qubits and algorithms]] — ch. 5 (introduction), §8.2 — the word NISQ, what to study next.
- [[Quantum Country]] — the tone of honest admissions that “nobody knows how to do this yet.”
- the note `Sources/Not read yet.md` — the list of books for the “Where to read next” section.

**What exists**
- Google Quantum AI, Willow spec sheet (2024) — https://quantumai.google/static/site-assets/downloads/willow-spec-sheet.pdf
- Google, “Meet Willow” (Dec 9, 2024) — https://blog.google/technology/research/google-willow-quantum-chip/ — 105 qubits, 5 minutes versus $10^{25}$ years, “no applications yet.”
- IBM Quantum, processor types (read 11.2026) — https://quantum.cloud.ibm.com/docs/en/guides/processor-types — Heron 156, Nighthawk 120.
- IBM, press release of Nov 12, 2025 — https://newsroom.ibm.com/2025-11-12-ibm-delivers-new-quantum-processors,-software,-and-algorithm-breakthroughs-on-path-to-advantage-and-fault-tolerance — Nighthawk, Loon, gate plans.
- Quantinuum, “Introducing Helios” (11.2025) — https://quantinuum.com/blog/introducing-helios-the-most-accurate-quantum-computer-in-the-world
- Manetsch et al., Nature (2025) — https://arxiv.org/abs/2403.12021 — 6100 atoms.

**What has been shown**
- Google Quantum AI, “Quantum error correction below the surface code threshold,” Nature 638, 920 (2025) — https://arxiv.org/abs/2408.13687
- Bluvstein et al., Nature 649 (2026) — https://www.nature.com/articles/s41586-025-09848-5 — 448 atoms.
- Quantinuum, press release of Oct 19, 2026 — https://www.quantinuum.com/press-releases/quantinuum-breaks-error-correction-world-record-by-10x-validating-its-leading-path-to-fault-tolerant-quantum-computing-by-2029
- Google Research, “A verifiable quantum advantage” (Oct 22, 2025) — https://research.google/blog/a-verifiable-quantum-advantage/
- IBM, “Quantum advantage through trusted quantum computation” (Jul 30, 2026) — https://www.ibm.com/quantum/blog/quantum-advantage
- Technology.org, “IBM's Quantum Advantage Claim and the 37.3-Minute Reply” (Sep 7, 2026) — https://www.technology.org/2026/09/07/ibm-quantum-advantage-verified-classical-response/ — secondary source.

**What does not exist and how many are needed**
- “Integer factorization records,” Wikipedia — https://en.wikipedia.org/wiki/Integer_factorization_records — 21, year 2012.
- Gidney, “How to factor 2048 bit RSA integers with less than a million noisy qubits” (05.2025) — https://arxiv.org/abs/2505.15917 — and the comparison with the 20 million of 2019.
- Webster et al., “The Pinnacle Architecture…” (02.2026, preprint) — https://arxiv.org/abs/2602.11457
- Babbush, Zalcman, Gidney et al., “Securing Elliptic Curve Cryptocurrencies against Quantum Vulnerabilities…” (03.2026, preprint) — https://arxiv.org/abs/2603.28846
- The Quantum Insider on the Alice & Bob estimate (Oct 29, 2026) — https://thequantuminsider.com/2026/10/29/alice-bob-22593-qubits-break-rsa-2048/

**What is promised**
- IBM, “IBM lays out clear path to fault-tolerant quantum computing” (Jun 10, 2025) — https://www.ibm.com/quantum/blog/large-scale-ftqc
- Google Quantum AI, roadmap and milestone 2 — https://quantumai.google/roadmap , https://quantumai.google/qecmilestone
- Quantinuum — the same press release of Oct 19, 2026 (Sol, Apollo).

**Benefit and its limits**
- “Fast quantum simulation of electronic structure by spectrum amplification” (2025) — https://arxiv.org/abs/2502.15882 — FeMoco: 4.5 million qubits, 8.6 hours; comparison with the 2021 estimate.
- “A Denser Planar Surface Code” (05.2026, preprint) — https://arxiv.org/abs/2605.30455 — FeMoco: 89 thousand qubits.
- NIST IR 8547, final version (Oct 27, 2026) — https://csrc.nist.gov/pubs/ir/8547/final
- Babbush et al., “Focus beyond quadratic speedups for error-corrected quantum advantage,” PRX Quantum (2021) — https://arxiv.org/abs/2011.04149
