---
tags: [chapter]
number: 6
part: II. Interference
status: not written
---
# 6. The bomb you must not touch (Russian: «Бомба, которую нельзя трогать»)

## Chapter question

Can you find out that a bomb is real without setting it off?

The setup is built so that the answer seems obvious: you can't. The bomb goes off from a single photon. Testing it means sending at least something to it, and any touch is an explosion. The reader has no ready answer, because all ordinary experience says: to learn about an object, you have to do something to it. The chapter shows an experiment in which you learn about the bomb from a photon that never reached it.

## Grounding

- The interferometer: two half-silvered mirrors, two paths, a bright and a dark detector (chapter 5).
- The half-silvered mirror works like $H$; the paths are $\lvert0\rangle$ (upper) and $\lvert1\rangle$ (lower) (chapter 5).
- The rule: multiply along a path, add across paths, square at the end (chapter 5).
- The dark detector is silent because the two paths cancel each other; a shutter on one path makes it click (chapter 5).
- A measurement in the middle removes one of the paths (chapters 2 and 5).
- The arrow's tilt $\theta$ and the chances: $\cos^2\tfrac\theta2$ and $\sin^2\tfrac\theta2$ (chapter 2).

## What the reader takes away

1. A click of the dark detector means: something that catches photons stands on the path. Yet the photon itself did not go there — otherwise there would have been an explosion.
2. The simple setup finds a working bomb without an explosion in a quarter of tries, and with repeats it saves a third of the working bombs. A setup with frequent weak checks saves almost all of them.
3. There is nothing here beyond chapter 5: the outcome is affected not only by what happened but also by what could have happened. Remove a possible path, and the count changes.

## Line of exposition

| Step | What is in the scene or picture | What we say | What notation appears |
| --- | --- | --- | --- |
| 1 | Scene: a bomb warehouse. A working bomb has a sensor that fires from a single photon; a dud has no sensor, and the photon flies straight through | We need to pick out the working ones, but any test with light sets them off | — |
| 2 | **Bet.** Question: what fraction of working bombs can be found without setting them off? Options: “none”, “a third”, “almost all” | Almost everyone answers “none”, and by ordinary logic that is right | — |
| 3 | Scene: the interferometer from chapter 5, empty; only the bright detector clicks | Recall: with nothing in the way, the dark detector is silent | — |
| 4 | Scene: we put a dud on the lower path | The photon flies through it, both paths are open, the dark detector is silent | to the dark one: $\tfrac12-\tfrac12=0$ |
| 5 | Scene: we put a working bomb on the lower path; the reader presses “send a photon” | Now the bomb is a measurement: it “asks” whether the photon is on the lower path | — |
| 6 | Scene: the “explosion” outcome | Half the time the photon turns out to be on the lower path | chance of explosion $\left(\tfrac{1}{\sqrt2}\right)^2=\tfrac12$ |
| 7 | Scene: no explosion; the upper path is highlighted | No explosion — so the photon is on the upper path, and it has only one path | — |
| 8 | Scene: the second mirror, the photon goes to one of the detectors | There is nothing to cancel it: the second mirror splits it equally | $\tfrac12\cdot\tfrac12=\tfrac14$ and $\tfrac12\cdot\tfrac12=\tfrac14$ |
| 9 | Scene: the dark detector clicked, the bomb is intact and highlighted | With a dud this detector could not have clicked: the bomb works, and it is intact | — |
| 10 | Picture: a table of outcomes for a working bomb and a dud | Three outcomes: explosion, “don't know”, “found” | 50%, 25%, 25% |
| 11 | Scene: after a click of the bright detector — a “another photon” button; a counter of saved bombs | When the answer is “don't know”, we try again; in each round half as many are found as are blown up | $\tfrac13$ and $\tfrac23$ |
| 12 | **Bet.** Question: can more than half be saved? | Yes, if you check often and a little at a time | — |
| 13 | Scene: the photon goes around a loop $N$ times; on each lap the arrow on the sphere is tilted by a small angle, the bomb checks after each tilt; slider $N$ | Without the bomb the tilts add up to a half turn; with the bomb the arrow returns to zero every time | $\left(\cos^2\tfrac{90^\circ}{N}\right)^N$ |
| 14 | Picture: a timeline — 1993, 1995, 1999; the last one labelled “73%” | This is not just a calculation: the experiment was done | — |

## Formulas in order

The chapter has no new notation. Everything is computed with what has already been introduced.

### Three outcomes for a working bomb

$$\text{explosion: }\left(\tfrac{1}{\sqrt2}\right)^2=\tfrac12,\qquad\text{bright detector: }\tfrac12\cdot\tfrac12=\tfrac14,\qquad\text{dark detector: }\tfrac12\cdot\tfrac12=\tfrac14$$

- Read as: “a half, a quarter, a quarter”.
- Symbols: $\tfrac{1}{\sqrt2}$ is the amplitude of the lower path after the first mirror. After that come chances: $\tfrac12$ is the chance that there was no explosion, the second factor $\tfrac12$ is the chance of each detector for a photon that has one path left.
- Scene: the interferometer with a working bomb.
- Meaning: the bomb removed one of the two paths, and the cancellation at the dark detector disappeared.
- Number: out of 1000 working bombs, about 500 will explode, about 250 will give “don't know”, about 250 will be found intact.

Here chances are multiplied, not amplitudes: the bomb acted as a measurement, and after it the count goes as for a coin (chapter 5, “If you peek”).

### The dud

$$\text{to the dark detector: }\tfrac12-\tfrac12=0,\qquad\text{to the bright one: }\tfrac12+\tfrac12=1$$

- This is the chapter 5 calculation unchanged: both paths are open.
- Meaning: with a dud the dark detector never clicks.

### Repeats

$$\tfrac14+\tfrac14\cdot\tfrac14+\tfrac14\cdot\tfrac14\cdot\tfrac14+\ldots=\tfrac13$$

- Read as: “a quarter, plus a quarter of a quarter, plus a quarter of a quarter of a quarter and so on — a third in total”.
- Symbols: the first term is found on the first try; the second is first “don't know” (chance $\tfrac14$), then found (chance $\tfrac14$).
- Scene: the “another photon” button and the counter.
- Meaning: if you keep trying until a definite answer, every third working bomb stays intact.
- How to see it without the sum: in each round half explode and a quarter are found. There are always half as many found as blown up. So in the end a third are found and two thirds blown up.
- Number: out of 300 working bombs, about 100 are found intact, about 200 blown up.

### Frequent checks

$$\text{chance of finding without explosion}=\left(\cos^2\tfrac{90^\circ}{N}\right)^N$$

- Read as: “cosine squared of ninety degrees over N, to the power N”.
- Symbols: $N$ is the number of laps. On each lap the arrow on the sphere is tilted by $\tfrac{180^\circ}{N}$. By the rule of chapter 2, the chance of staying at zero at tilt $\theta$ is $\cos^2\tfrac\theta2$; half of $\tfrac{180^\circ}{N}$ is $\tfrac{90^\circ}{N}$. The power $N$ is because the check has to be survived $N$ times in a row.
- Scene: a photon on a ring, slider $N$.
- Meaning: the smaller the steps, the smaller the chance of explosion on each, and this decrease beats the growth in the number of steps.
- Numbers:

| Laps $N$ | Tilt per lap | Chance of explosion on one lap | Found without explosion | Explosion |
| --- | --- | --- | --- | --- |
| 2 | $90^\circ$ | 50% | 25% | 75% |
| 4 | $45^\circ$ | ≈ 14.6% | ≈ 53% | ≈ 47% |
| 10 | $18^\circ$ | ≈ 2.4% | ≈ 78% | ≈ 22% |
| 20 | $9^\circ$ | ≈ 0.6% | ≈ 88% | ≈ 12% |
| 50 | $3.6^\circ$ | ≈ 0.1% | ≈ 95% | ≈ 5% |
| 100 | $1.8^\circ$ | ≈ 0.02% | ≈ 97.6% | ≈ 2.4% |

Other books write the same formula in radians: $\cos^{2N}\tfrac{\pi}{2N}$. For large $N$ the chance of explosion is approximately $\tfrac{\pi^2}{4N}\approx\tfrac{2.5}{N}$.

## Theory

### A problem that should have no solution

Imagine a bomb warehouse. [scene: warehouse] Each bomb has a sensor so sensitive that it fires from one single photon. Some of the bombs are duds: they have no sensor, and the photon flies through the empty space. We need to pick out the working ones.

You can't shine light on a bomb: a working one will explode. You can't not shine light either: then you learn nothing. Place your bet: what fraction of working bombs can be found while keeping them intact? [scene: bet]

Almost everyone answers “none”. That is an honest answer: to learn something about an object, you have to touch it with something. The problem was devised by the physicists Avshalom Elitzur and Lev Vaidman in 1993, and they got a different answer.

### The interferometer as an instrument

Let's take the interferometer from chapter 5. [scene: empty interferometer] The photon passes the first half-silvered mirror, it has two paths, the second mirror brings them together. At the dark detector the paths arrive with hands pointing toward each other:

$$\tfrac12-\tfrac12=0$$

It is always silent.

Let's put a bomb on the lower path so that the path goes through the place where the sensor should be. [scene: dud] If the bomb is a dud, the photon does not notice it. Both paths are open, nothing has changed, the dark detector is silent.

### A working bomb is a measurement

Now there is a working bomb on the lower path. [scene: working bomb, “send a photon” button] Its sensor does the same as a measurement in the middle of a circuit: it “asks” whether the photon is here. There can be two answers.

First: the photon is here. The amplitude of the lower path is $\tfrac{1}{\sqrt2}$, the chance is its square, one half. The bomb explodes. [scene: explosion]

Second: the photon is not here. The chance is also one half. There was no explosion — so the photon is on the upper path. And now it has only one path. [scene: upper path highlighted]

From here on everything is as with the shutter in chapter 5. The photon reaches the second mirror. There is nothing to cancel it, and the mirror splits it equally between the detectors. Each gets half of a half, that is, a quarter.

### A click that could not have happened

Let's collect the outcomes in a table. [picture: table of outcomes]

| What happened | Dud | Working bomb | What we learned |
| --- | --- | --- | --- |
| Explosion | never | 50% | it worked, but it is gone |
| The bright detector clicked | always | 25% | nothing: this happens in both cases |
| The dark detector clicked | never | 25% | it works and is intact |

Look at the last row. With a dud the dark detector cannot click. If it clicked, the bomb works. And since it did not explode, the photon did not reach it. [scene: click of the dark detector, the bomb intact]

Now this is strange. We learned about the bomb from a photon that was somewhere else. There is no miracle here, and we introduced no new rules. The bomb did nothing to the photon. It removed one of its possible paths, and in chapter 5 we saw: remove a path, and the cancellation disappears. The count is affected not only by what happened but also by what could have happened.

### How many bombs can be saved

A quarter is already more than “none”. Can we do better?

When the bright detector clicks, we have learned nothing, but the bomb is intact. Let's send another photon. [scene: “another photon” button, counter] And again: half — explosion, a quarter — found, a quarter — don't know. In each round half as many are found as are blown up. So it is the same in the end: a third of the working bombs are found, two thirds are blown up.

$$\tfrac14+\tfrac14\cdot\tfrac14+\tfrac14\cdot\tfrac14\cdot\tfrac14+\ldots=\tfrac13$$

[more detail: Elitzur and Vaidman showed that with mirrors that split the light unequally, the fraction can be pushed up almost to a half. In this setup you cannot go higher.]

### Often and a little at a time

One more bet: can more than half be saved? [scene: bet]

Yes, and here is the idea. Half the bombs explode because the first mirror at once sends the amplitude $\tfrac{1}{\sqrt2}$ toward the bomb. What if we send a little at a time?

Let's do this. [scene: photon goes around a ring, a sphere with an arrow next to it] The photon goes around the loop $N$ times. On each lap the device tilts the arrow slightly from $\lvert0\rangle$ toward $\lvert1\rangle$ — by the angle $\tfrac{180^\circ}{N}$. The lower path, as before, goes through the bomb.

If the bomb is a dud, the tilts add up. Over $N$ laps they accumulate to $180^\circ$: the arrow arrives at $\lvert1\rangle$.

If the bomb works, after each tilt it checks whether the photon is on the lower path. The arrow is tilted only very slightly, and the chance of explosion is small. And when there is no explosion, the arrow returns to $\lvert0\rangle$, and everything starts over. After $N$ laps it is still at zero.

At the end we look where the arrow is. At one — the bomb is a dud. At zero — it works and is intact. There is no “don't know” answer anymore.

It remains to compute the chance of surviving to the end. By the rule of chapter 2, at tilt $\theta$ the chance of staying at zero is $\cos^2\tfrac\theta2$. Here $\theta=\tfrac{180^\circ}{N}$, and the check has to be survived $N$ times:

$$\left(\cos^2\tfrac{90^\circ}{N}\right)^N$$

At $N=4$ this is about 53%. At $N=20$ about 88%. At $N=100$ almost 98%. [scene: slider N and a bar] The more frequent the check, the more surely the arrow stays in place.

[margin note: this is called the quantum Zeno effect — frequent measurement keeps a state from changing.]

### It has been done

The experiment was performed. In 1995 Paul Kwiat and colleagues demonstrated such an experiment with single photons and proposed the setup with frequent checks. In 1999 their experiment managed to detect an object without absorbing a photon in 73% of cases — more than the half that was the limit of the first setup. [picture: timeline] Instead of bombs there were ordinary opaque objects.

## Check questions

**The problem and the instrument**
- What amount of light sets off the sensor of a working bomb? — A single photon.
- A dud stands on the path. How often does the dark detector click? — Never.
- Which action from chapter 5 is a working bomb on the path equivalent to? — A measurement in the middle.

**Three outcomes**
- With what chance does a working bomb explode from the first photon? — 50%.
- With what chance is a working bomb found intact with the first photon? — 25%.
- The bright detector clicked. What did we learn about the bomb? — Nothing.
- The dark detector clicked. Did the photon reach the bomb? — No.

**Repeats and frequent checks**
- What fraction of working bombs do repeats save in the simple setup? — A third.
- The bomb is a dud. Where will the arrow end up after $N$ small tilts? — At one.
- What happens to the chance of explosion as the number of laps grows? — It decreases.

## Misconceptions

| What people think | What is actually true | Where in the chapter we dispel it |
| --- | --- | --- |
| The photon did graze the bomb after all, just weakly | The sensor fires from one photon; if the photon had reached it, there would have been an explosion. The bomb removed a path; it did not “nudge” the photon | “A click that could not have happened” |
| The photon split in two, and one half “felt” the bomb | The photon does not split: it is either entirely at the bomb (explosion) or entirely at a detector | “A working bomb is a measurement” |
| The method does not risk the bomb at all | In the simple setup half of the working bombs explode from the first photon, and with repeats two thirds | Table of outcomes, “How many bombs can be saved” |
| A click of the bright detector means the bomb is a dud | It also happens with a working bomb, a quarter of the time; this outcome tells nothing | Table of outcomes, middle row |
| This is information transfer faster than light or “out of nowhere” | The photon went through the device at ordinary speed; it brought the information itself, by arriving at the dark detector | The paragraph “There is no miracle here” |
| The more often you check, the greater the risk | With small steps the chance of explosion per step falls faster than the number of steps grows | “Often and a little at a time”, the table by $N$ |
| This is a thought experiment that cannot be tested | It was performed in 1995, and in 1999 it reached 73% | “It has been done” |
| This requires new laws | The whole calculation is the hand addition from chapter 5 and the chance rule from chapter 2 | “Formulas in order”: no new notation |

## Problems

1. **Checking a batch.** Given: 20 bombs, some of them duds; an interferometer, one photon per bomb. Do: check them all and sort them into three boxes — “works”, “don't know”, “exploded”. Understand: a bomb goes into the “works” box only after a click of the dark detector; the “don't know” box holds both duds and working ones.
2. **To the end.** Given: 300 working bombs, as many photons as you like. Do: before running, predict how many will remain intact if each is checked until a definite answer; then run. Understand: half as many are found as are blown up, the total is about 100.
3. **How many times bright.** Given: one bomb, the bright detector clicked five times in a row. Do: choose from three answers — “definitely a dud”, “probably a dud”, “nothing can be said”. Understand: for a working bomb such a streak has chance $\left(\tfrac14\right)^5=\tfrac{1}{1024}$; confidence grows but never becomes certainty. Answer: “probably a dud”.
4. **How many laps.** Given: the frequent-check setup and slider $N$. Do: find the smallest $N$ at which more than half of the working bombs stay intact; then more than 90%. Understand: splitting the steps pays off, but the gain slows as $N$ grows. Answer: $N=4$ (≈ 53%) and $N=24$ (≈ 90.2%).
5. **How it differs from the shutter.** Given: the chapter 5 interferometer with a shutter and an interferometer with a working bomb, the counter readings for both. Do: compare the dark detector's readings. Understand: the numbers are the same (25%); the bomb is the same shutter, which also reports that the photon hit it.

## To verify

- **The chapter's source is web search, not the notes already read.** The Elitzur and Vaidman paper was read through a page summary of ar5iv, the papers of Kwiat et al. only by their abstracts. The full texts were not read.
- **The numbers 50% / 25% / 25% and $\tfrac13$** match the original paper (sections 2 and 4, the sum $\sum(1/4)^n=1/3$) and were recomputed independently. Blown up with repeats: $\tfrac12\cdot\left(1+\tfrac14+\tfrac{1}{16}+\ldots\right)=\tfrac23$.
- **“Almost to a half”** — per the paper: with unequal mirrors the ratio of “found” to “explosion” tends to 1, that is, about half of the working bombs are saved. The paper says “about a half”; the limit $\tfrac{a^2}{1+a^2}\to\tfrac12$ was computed independently from its probabilities ($a^2b^2$ for the dark detector, $b^2$ for the explosion).
- **The formula $\cos^{2N}\tfrac{\pi}{2N}$** was recomputed: $N=2$ — 0.25; 4 — 0.5308; 10 — 0.7805; 20 — 0.8838; 50 — 0.9518; 100 — 0.9756; 24 — 0.9022; 23 — 0.8982. The approximation for the chance of explosion $\tfrac{\pi^2}{4N}$ is taken from the Wikipedia page and checked: at $N=100$ it gives 2.47% versus the exact 2.44%.
- **The frequent-check setup is described in terms of the arrow's tilt — this is our model.** In Kwiat's experiment (1999), judging by the abstract and search results, the photon's polarization is rotated in small steps, and the object stands in the path of one of the polarizations. The correspondence “polarization — arrow on the sphere, polarization rotation step $\tfrac{90^\circ}{N}$ — arrow tilt $\tfrac{180^\circ}{N}$” has not been checked against the full text of the paper. Not verified.
- **1995.** The paper Kwiat, Weinfurter, Herzog, Zeilinger, Kasevich, Phys. Rev. Lett. 74, 4763 (1995): per the abstract — a preliminary demonstration with single photons in a Michelson interferometer and the claim that the fraction can be made arbitrarily close to 1. What fraction was obtained in the 1995 experiment itself — not verified. Wikipedia dates the first experiment to 1994 — not verified.
- **1999.** Kwiat, White, Mitchell, Nairz, Weihs, Weinfurter, Zeilinger, Phys. Rev. Lett. 83, 4725 (1999): per the abstract — up to 73% observed, 85% shown to be achievable. How exactly the paper defines “efficiency” (presumably the ratio of “found” to the sum of “found” and “absorbed”) has not been checked against the full text. With such a definition the simple setup gives $\tfrac{1/4}{1/4+1/2}=\tfrac13$, which agrees with our count.
- **The phrase “73% of cases” in the text is a simplification** pending clarification of the definition of efficiency.
- **Names.** The Russian spellings «Авшалом Элицур», «Лев Вайдман», «Пол Квят» (Avshalom Elitzur, Lev Vaidman, Paul Kwiat) are transliterations; the established Russian spelling has not been checked.
- **The Zeno effect.** The origin of the name (Zeno's arrow paradox) and the authors of the term are not named in the text: not verified.
- **The words “the photon did not reach the bomb” and “interaction-free measurement”** are a matter of dispute over interpretation. In the original paper the argument is: there is one photon, and if it had interacted with the object, it could not have reached the detector. There is a review by Vaidman on the paradoxes of such measurements (arXiv:quant-ph/0102049) and his own review article (arXiv:0801.2777) — found by search, not read. The chapter text sticks to the cautious wording: “the bomb removed a path”.
- **Ideal devices.** The count assumes lossless mirrors and detectors that catch every photon. In a real experiment losses reduce the fraction (the 1999 abstract mentions the dependence on losses).
- **The bomb as a measurement.** It is assumed that the sensor fires with probability 1 if the photon is on the lower path. A bomb that does not always fire (a “semi-transparent” one) is a separate case, not considered in the chapter.
- **The half-silvered mirror as $H$** is a simplification from chapter 5; it does not affect the numbers in this chapter.

## Sources

The hub notes already read ([[Wong — one qubit]], [[Watrous — foundations]], [[de Wolf]], [[Quantum Country]]) do not contain the experiment — this is noted in each of them. Only the grounding is taken from them:

- [[de Wolf]] — §1.4, p. 9 — the calculation $HH=I$ as a model of the interferometer; ex. 2.11, p. 21 — an outside observer destroys interference.
- The chapter 5 note — the interferometer, the shutter, the rule for adding paths.

Found by web search 2026-11-11:

- Elitzur A. C., Vaidman L. “Quantum mechanical interaction-free measurements”. Foundations of Physics 23, 987 (1993). Preprint: https://arxiv.org/abs/hep-th/9305002 ; HTML text: https://ar5iv.labs.arxiv.org/html/hep-th/9305002 — the statement of the bomb problem, a Mach–Zehnder-type interferometer with detectors D1 and D2, outcomes 1/2, 1/4, 1/4, a fraction of 1/3 with repeats, improvement to “about a half” with unequal mirrors. Read as a page summary, not in full.
- Kwiat P., Weinfurter H., Herzog T., Zeilinger A., Kasevich M. A. “Interaction-free measurement”. Phys. Rev. Lett. 74, 4763–4766 (1995). Publication record: https://experts.illinois.edu/en/publications/interaction-free-measurement/ — an experiment with single photons, the idea of repeated weak checks. Only the abstract was read.
- Kwiat P. G., White A. G., Mitchell J. R., Nairz O., Weihs G., Weinfurter H., Zeilinger A. “High-efficiency quantum interrogation measurements via the quantum Zeno effect”. Phys. Rev. Lett. 83, 4725–4728 (1999). https://arxiv.org/abs/quant-ph/9909083 — 73% in the experiment, 85% achievable, the 50% limit of the original setup exceeded. Only the abstract was read.
- Wikipedia, “Elitzur–Vaidman bomb tester”: https://en.wikipedia.org/wiki/Elitzur%E2%80%93Vaidman_bomb_tester — a summary table of outcomes, the formula $\cos^{2T}\tfrac{\pi}{2T}$ and the approximation $\tfrac{\pi^2}{4T}$, the date of the first experiment (1994). An overview page; facts from it are marked above as not verified where they are not confirmed by the papers.
- Vaidman L. “The Elitzur–Vaidman interaction-free measurements”, https://arxiv.org/abs/0801.2777 ; Vaidman L., review on paradoxes, https://arxiv.org/abs/quant-ph/0102049 — found, not read; needed for the section on interpretation.
- Kwiat P., Weinfurter H., Zeilinger A., an article in Scientific American on interaction-free measurements (link in the search results: https://personal.utdallas.edu/~son051000/chem3322/sci_amer_interactionfree.pdf) — found, not read; title and year not verified. Probably the best source for a popular presentation of the 1999 setup.

Concepts: [[Interference]], [[Measurement]], [[Amplitude]], [[H gate]], [[Born rule]].
