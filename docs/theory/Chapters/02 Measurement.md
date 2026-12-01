---
tags: [chapter]
number: 2
part: I. One qubit
status: in the book
---
# 2. Measurement (Russian: «Измерение»)

## Chapter question

What will be left of the arrow if you look at it?

The reader has a ready answer from everyday life: to look means to find out without changing anything. A coin under the palm lies on the same side before and after the glance. With a qubit this answer is wrong, and the chapter shows it by experiment rather than announcing it.

## Grounding

- [[Qubit]] — an arrow from the center of a sphere; it has two angles, the tilt $\theta$ and the turn $\varphi$ (chapter 1).
- Names of four points: $\lvert0\rangle$ on top, $\lvert1\rangle$ at the bottom, $\lvert+\rangle$ and $\lvert-\rangle$ on the equator (chapter 1).
- To the question “zero or one?” a qubit answers with one bit; the odds depend only on the tilt (chapter 1).
- Numbers from the picture: $60^\circ$ gives 75 to 25, $45^\circ$ gives 85 to 15; the rule was promised (chapter 1).
- “Contributions” of the options that can cancel each other (chapter 0) — here they get their real name.

## What the reader takes away

1. [[Measurement]] answers with one random bit and puts the arrow on the pole that came up. The former direction is erased.
2. A state is written with two numbers — amplitudes: $\alpha\lvert0\rangle+\beta\lvert1\rangle$. The chance of an answer equals the square of its amplitude, hence $\alpha^2+\beta^2=1$.
3. A qubit is not a coin under the palm: before measurement it has no ready answer that we merely don't know.

## Line of exposition

| Step | What is in the scene or picture | What we say | What notation appears |
| --- | --- | --- | --- |
| 1 | A coin under the palm; the palm is lifted, lowered, lifted again. **Bet:** “What changed in the coin when it was looked at?” | Nothing: only our knowledge changed | — |
| 2 | Scene: the arrow at $60^\circ$; the question — and the arrow snaps to the top pole, the former direction remains as a dashed line | The answer is zero; the arrow now stands at zero | — |
| 3 | **Bet:** “Let's ask the same arrow again. What will come up?” Then the second and third measurement | The same zero, now for certain: the measurement moved the arrow | — |
| 4 | A thousand freshly prepared arrows at $60^\circ$; a rain of cyan and magenta marks, the counter near 750 and 250 | One answer says almost nothing about the arrow; a thousand tell you the tilt | — |
| 5 | The same scene for the arrow $\lvert+\rangle$: equally, about 500 and 500 | This is the “equal” state; let's write it in terms of $\lvert0\rangle$ and $\lvert1\rangle$ | $\tfrac{1}{\sqrt2}\lvert0\rangle+\tfrac{1}{\sqrt2}\lvert1\rangle$, the word “amplitude” |
| 6 | Odds bars: above each, the number from the notation and its square | The chance of an answer equals the square of the amplitude | $\left(\tfrac{1}{\sqrt2}\right)^2=\tfrac12$ |
| 7 | **Bet:** on screen, a notation with the numbers 0.6 and 0.8. “What is the chance of zero?” | Not 60%: then together with 80% it would make 140% | $0.6\lvert0\rangle+0.8\lvert1\rangle$ |
| 8 | Bars: 36% and 64%; the arrow on the sphere slightly below the equator | The squares give 36 and 64, together exactly a hundred | $0.6^2+0.8^2=1$ |
| 9 | The numbers in the notation are replaced by letters | Any state in this chapter is written the same way | $\alpha\lvert0\rangle+\beta\lvert1\rangle$ |
| 10 | Picture: a quarter circle of radius 1, a point with coordinates $\alpha$ and $\beta$; a slider moves the point | Some answer is certain to come up, so the squares add up to one | $\alpha^2+\beta^2=1$ |
| 11 | Two pictures side by side: a cross-section of the sphere (a semicircle from $\lvert0\rangle$ to $\lvert1\rangle$) and the quarter circle of amplitudes; one slider moves both points | On the sphere it is $180^\circ$ from zero to one, on the amplitude picture $90^\circ$: the angle is half as large | $\alpha=\cos\tfrac{\theta}{2}$, $\beta=\sin\tfrac{\theta}{2}$ |
| 12 | The notation under the collapse scene: the numbers in front of the kets jump to 1 and 0 | After the answer “zero” the notation is different; the former numbers cannot be recovered | $1\cdot\lvert0\rangle+0\cdot\lvert1\rangle$ |
| 13 | Two boxes of a thousand qubits each: in one all arrows are at $\lvert+\rangle$, in the other a mix of $\lvert0\rangle$ and $\lvert1\rangle$. **Bet:** “Can the boxes be told apart?” Then the button “turn all arrows a quarter turn” | Directly — no; after the same turn — yes. So the qubit on the equator was neither zero nor one | — |
| 14 | Convergence picture: the share of zeros approaches the true chance | Odds are learned by statistics; precision grows slowly. And measurement does not see the turn at all | — |

## Formulas in order

### The first notation with amplitudes

- **Notation:** $\tfrac{1}{\sqrt2}\lvert0\rangle+\tfrac{1}{\sqrt2}\lvert1\rangle$.
- **Read aloud:** “one over root two ket zero plus one over root two ket one”.
- **Symbols:** $\lvert0\rangle$ and $\lvert1\rangle$ are the two possible answers; the number in front of each is its [[Amplitude]]; the plus means both answers take part in the state. $\tfrac{1}{\sqrt2}\approx0.707$.
- **Scene:** the arrow at the point $\lvert+\rangle$ and a rain of 1000 measurements split equally.
- **In plain words:** this is another way of writing the state $\lvert+\rangle$: zero and one have the same weight.
- **Numbers:** $0.707^2\approx0.5$; out of 1000 measurements, about 500 zeros.
- Such a sum is called a [[Superposition]]. The word means only “a sum of $\lvert0\rangle$ and $\lvert1\rangle$ with numbers”, nothing beyond that.

### The square rule

- **Notation:** chance of an answer $=$ (amplitude)$^2$.
- **Read aloud:** “the chance equals the square of the amplitude”.
- **Symbols:** a square is a number multiplied by itself.
- **Scene:** odds bars, each with its amplitude and its square above it.
- **In plain words:** to find how often an answer comes up, multiply its amplitude by itself.
- **Numbers:** $\left(\tfrac{1}{\sqrt2}\right)^2=\tfrac12$, i.e. 50%. This is the [[Born rule]]; in the chapter it is taken as a fact, without derivation.

### The numbers 0.6 and 0.8

- **Notation:** $0.6\lvert0\rangle+0.8\lvert1\rangle$.
- **Read aloud:** “zero point six ket zero plus zero point eight ket one”.
- **Scene:** bars of 36% and 64%; the arrow with a tilt of about $106^\circ$, slightly below the equator.
- **In plain words:** one comes up almost twice as often as zero.
- **Numbers:** $0.6^2=0.36$; $0.8^2=0.64$; $0.36+0.64=1$. Out of 1000 measurements, about 360 zeros.

### General form

- **Notation:** $\alpha\lvert0\rangle+\beta\lvert1\rangle$.
- **Read aloud:** “alpha ket zero plus beta ket one”.
- **Symbols:** $\alpha$ is the amplitude of zero, $\beta$ the amplitude of one. In this chapter both numbers are between 0 and 1.
- **Scene:** the same notation in which the numbers were replaced by letters; a slider changes both numbers at once.
- **In plain words:** a state is two numbers, one for each possible answer.
- **Numbers:** $\alpha=0.6$, $\beta=0.8$; or $\alpha=1$, $\beta=0$ — that is $\lvert0\rangle$.

### Normalization

- **Notation:** $\alpha^2+\beta^2=1$.
- **Read aloud:** “alpha squared plus beta squared equals one”.
- **Symbols:** $\alpha^2$ is the chance of zero, $\beta^2$ the chance of one, 1 is 100%.
- **Scene:** a point on a quarter circle of radius 1; $\alpha$ is its horizontal distance, $\beta$ its vertical distance.
- **In plain words:** one of the two answers is certain to come up.
- **Derivation:** there is no third answer, so the chance of zero and the chance of one together give 100%. The chances are $\alpha^2$ and $\beta^2$. Hence $\alpha^2+\beta^2=1$.
- **Numbers:** $0.36+0.64=1$; $0.5+0.5=1$; $0.75+0.25=1$.

### Amplitudes and tilt

- **Notation:** $\alpha=\cos\tfrac{\theta}{2}$, $\beta=\sin\tfrac{\theta}{2}$.
- **Read aloud:** “alpha equals the cosine of half theta, beta the sine of half theta”.
- **Symbols:** $\theta$ is the arrow's tilt from chapter 1; $\tfrac{\theta}{2}$ is the angle of the point on the amplitude picture.
- **Scene:** two pictures side by side with a shared slider: the semicircle of the sphere's cross-section and the quarter circle of amplitudes.
- **In plain words:** on the sphere the path from zero to one takes $180^\circ$, on the amplitude picture $90^\circ$, so the angle is halved.
- **Numbers:**

| $\theta$ | $\tfrac{\theta}{2}$ | $\alpha$ | $\beta$ | Chance of zero $\alpha^2$ | Chance of one $\beta^2$ |
| --- | --- | --- | --- | --- | --- |
| $0^\circ$ | $0^\circ$ | 1 | 0 | 100% | 0% |
| $45^\circ$ | $22.5^\circ$ | 0.924 | 0.383 | 85.4% | 14.6% |
| $60^\circ$ | $30^\circ$ | 0.866 | 0.5 | 75% | 25% |
| $90^\circ$ | $45^\circ$ | 0.707 | 0.707 | 50% | 50% |
| $106.3^\circ$ | $53.1^\circ$ | 0.6 | 0.8 | 36% | 64% |
| $180^\circ$ | $90^\circ$ | 0 | 1 | 0% | 100% |

- **The same without trigonometry:** chance of zero $=\dfrac{1+h}{2}$, where $h$ is the height of the arrow's tip above the center of the sphere (from $-1$ at the bottom to $1$ at the top). At $\theta=60^\circ$ the height is $0.5$, the chance of zero $0.75$. Put differently: the height of the tip equals the chance of zero minus the chance of one.

### State after measurement

- **Notation:** after the answer “zero” — $1\cdot\lvert0\rangle+0\cdot\lvert1\rangle=\lvert0\rangle$; after the answer “one” — $\lvert1\rangle$.
- **Scene:** the arrow at a pole, the former direction as a dashed line.
- **In plain words:** after the answer the qubit really is in the state it named.
- **Numbers:** it was $0.6$ and $0.8$; zero came up — now it is $1$ and $0$; a second measurement gives zero with chance $1^2=100\,\%$.

## Theory

### A coin under the palm

Toss a coin and, without looking, cover it with your palm. While the palm is down, you will say: “heads or tails, equally likely”. You lift the palm — tails. Cover it and lift again — the same tails.

What changed in the coin when you looked at it? Nothing. It was lying tails up under the palm too. Only your knowledge changed. Let's remember this picture: it is very similar to what comes next, and in one place it parts ways with it.

### A question that moves the arrow

[scene: the arrow at $60^\circ$; the question — and the arrow snaps to the top pole, the former direction remains as a dashed line]

Here is a qubit with its arrow at $60^\circ$. We ask it the only question it understands: “zero or one?” This question is called a measurement. The answer is zero. With odds of three to one that is how it should have turned out, but one could have come up as well.

Now a bet: what will come up if the same arrow is asked again?

Zero again, and a third time zero. The first answer was random; the rest repeat it. The arrow no longer stands at $60^\circ$: it stands at the top pole. Measurement does not peek at the arrow, it moves it.

[margin note: this is not the crudeness of an instrument that will someday be made more careful. Learning the answer and leaving a tilted arrow in place is impossible in principle.]

### A thousand arrows

[scene: a thousand freshly prepared arrows, a rain of cyan and magenta marks]

Since one arrow gives one bit and breaks, all that remains is to prepare identical arrows again and again. A thousand arrows at $60^\circ$ — about 750 zeros. A thousand arrows at the point $\lvert+\rangle$ — about 500.

One answer says almost nothing about the arrow. Many answers tell you its tilt. What remains is to find the rule that links tilt and odds.

### Amplitude

Let's start with the state $\lvert+\rangle$, where the odds are equal. It is written like this:

$$\lvert+\rangle=\tfrac{1}{\sqrt2}\lvert0\rangle+\tfrac{1}{\sqrt2}\lvert1\rangle$$

On the right stand both possible answers, and in front of each, a number. This number is called the amplitude. Here the amplitudes are equal, about $0.707$. Now it is clear where the plus in the point's name comes from.

Why such an awkward number? Because it works through its square:

> The chance of getting an answer equals the square of its amplitude.

The square of $\tfrac{1}{\sqrt2}$ is $\tfrac12$. Zero comes up in half the cases, and so does one.

Why the square and not the number itself? We do not derive this: that is how the world is made, and experiment confirms it.

[margin note: such a sum is called a superposition. The word means only one thing: “a sum of $\lvert0\rangle$ and $\lvert1\rangle$ with numbers”.]

### From numbers to letters

One more bet. Here is a state:

$$0.6\lvert0\rangle+0.8\lvert1\rangle$$

What is the chance of zero?

Almost everyone first answers: 60%. But then the chance of one is 80%, and together 140%. That cannot be. Let's compute by the rule: $0.6^2=0.36$ and $0.8^2=0.64$. Zero comes up in 36% of cases, one in 64%.

[picture: bars of 36% and 64%; the arrow on the sphere slightly below the equator]

Now the numbers can be replaced by letters. Any state in this chapter is written as:

$$\alpha\lvert0\rangle+\beta\lvert1\rangle$$

Here $\alpha$, “alpha”, is the amplitude of zero, and $\beta$, “beta”, is the amplitude of one.

Can these two numbers be anything? No. A qubit has no third answer, so the chances of zero and one together give 100%. The chances are the squares of the amplitudes, therefore

$$\alpha^2+\beta^2=1$$

This condition means: some answer is certain to come up.

### Where the half angle comes from

This is the hardest piece of the chapter. If it doesn't go well, read the last paragraph of the section and move on.

[picture: on the left a cross-section of the sphere, on the right a quarter circle with the point $(\alpha,\beta)$; one slider moves both points]

Let's mark $\alpha$ horizontally and $\beta$ vertically. The condition $\alpha^2+\beta^2=1$ says the point lies on a circle of radius 1. The state $\lvert0\rangle$ is the point $(1,0)$, the state $\lvert1\rangle$ the point $(0,1)$. Between them is a quarter circle, $90^\circ$.

But on the sphere there are $180^\circ$ between $\lvert0\rangle$ and $\lvert1\rangle$: two answers that exclude each other stand at opposite poles. The same states are spread twice as wide on the sphere as on the amplitude picture. So the tilt $\theta$ corresponds to the angle $\tfrac{\theta}{2}$ on the second picture:

$$\alpha=\cos\tfrac{\theta}{2},\qquad\beta=\sin\tfrac{\theta}{2}$$

Let's check on a familiar case: at $\theta=60^\circ$ we get $\alpha=\cos30^\circ\approx0.866$, and the square is $0.75$. Three cases out of four.

The section's conclusion without formulas: the odds are tied evenly not to the angle but to the height of the arrow's tip. Raise the tip by a quarter of the sphere's height and the chance of zero grows by a quarter.

### A qubit is not a coin

Back to the coin. The resemblance is complete: before the glance “equally likely”, after it a definite answer, on a repeated glance the same one. Perhaps the arrow on the equator is just a coin that already lies as zero or one, and we don't know which?

[scene: two boxes of a thousand qubits each and the button “turn all arrows a quarter turn”]

Let's check. In the first box there are a thousand arrows at the point $\lvert+\rangle$. In the second, “coins”: half the arrows stand at $\lvert0\rangle$, half at $\lvert1\rangle$. Measure — both boxes give about 500 zeros. They cannot be told apart.

Now, before measuring, let's turn each arrow a quarter turn, with the motion that lifts $\lvert+\rangle$ to the top. The first box gives a thousand zeros out of a thousand. In the second, the arrows from the poles land on the equator, and there will again be about five hundred zeros.

The boxes are different. So the qubit on the equator was not secretly zero or one. It had its own definite state — the direction of the arrow — but the answer to our question was not in it until we asked.

### What measurement does not see

Statistics approaches the odds slowly: to make the share of zeros ten times more precise, you need a hundred times more measurements. And even infinitely many measurements reveal only the tilt. The turn $\varphi$ does not take part in this chapter's amplitudes at all; to write it down we will need the minus sign, and to see it, gates.

## Check questions

**A coin under the palm**

- What changes in the coin when the palm is lifted? — Nothing.
- What changes for the observer when they see the coin? — Their knowledge.

**A question that moves the arrow**

- How many bits does one measurement of a qubit report? — One.
- Where is the arrow after the answer “zero”? — At the top pole.
- A qubit was measured and gave one. What will an immediate repeat measurement give? — One, for certain.

**A thousand arrows**

- About how many zeros will 1000 arrows with a tilt of $60^\circ$ give? — About 750.
- Can the arrow's tilt be learned from a single measurement? — No.

**Amplitude**

- What is the number in front of $\lvert0\rangle$ in the state notation called? — Amplitude.
- How do you get the chance of an answer from the amplitude? — Square it.
- What is the square of $\tfrac{1}{\sqrt2}$? — One half.

**From numbers to letters**

- What is the chance of zero for the state $0.6\lvert0\rangle+0.8\lvert1\rangle$? — 36%.
- What is $\alpha^2+\beta^2$ for any qubit state? — One.
- Why do the squares of the amplitudes add up to one? — Some answer will come up.

**Where the half angle comes from**

- How many degrees are there between $\lvert0\rangle$ and $\lvert1\rangle$ on the sphere? — 180.
- How many degrees between them on the amplitude picture? — 90.
- What is the amplitude of zero at a tilt of $60^\circ$? — $\cos30^\circ\approx0.87$.

**A qubit is not a coin**

- Will a direct measurement distinguish a box of $\lvert+\rangle$ arrows from a box of “coins”? — No.
- How many zeros will a thousand $\lvert+\rangle$ arrows give after being lifted to the top by a quarter turn? — A thousand.
- Did the arrow on the equator have a ready answer before measurement? — No.

**What measurement does not see**

- How many times more measurements are needed to make the share ten times more precise? — A hundred.
- Which of the arrow's two angles does not affect the odds? — The turn.

## Misconceptions

| What people think | What is actually true | Where in the chapter we dispel it |
| --- | --- | --- |
| To measure is to peek without changing anything | Measurement puts the arrow on the pole that came up; the former tilt is erased | The collapse scene and the bet about the second measurement |
| The arrow changes because the instrument is crude | It is not the instrument: learning the answer and keeping the tilted arrow is impossible in principle | The margin note in the section “A question that moves the arrow” |
| A qubit on the equator is a coin under the palm: it is already zero or one, we just don't know | A box of such “coins” and a box of $\lvert+\rangle$ arrows behave differently after the same turn | Section “A qubit is not a coin” |
| The amplitude is the chance | The chance equals the square of the amplitude; $0.6$ gives 36%, not 60% | The bet about $0.6$ and $0.8$ |
| The amplitudes add up to one | Their squares add up to one: $0.6+0.8=1.4$, while $0.36+0.64=1$ | Section “From numbers to letters”, the derivation of normalization |
| Superposition is “both zero and one at once” | It is a sum of $\lvert0\rangle$ and $\lvert1\rangle$ with numbers; on the sphere, one definite point | The margin note in the section “Amplitude” |
| By measuring one qubit carefully many times, you can learn its amplitudes | One qubit gives one bit; amplitudes are learned only from many identically prepared qubits | Section “A thousand arrows” |
| Since it is random, nothing definite can be said about the qubit | The state is definite (the arrow's direction); only the answer to the question is random | The last paragraph of the section “A qubit is not a coin” |
| Half the tilt is half the chance: at $45^\circ$ it will be 75 to 25 | The odds are even in the height of the tip, not in the angle: at $45^\circ$ it is 85 to 15 | Section “Where the half angle comes from”, the conclusion without formulas |
| Measurement always changes the qubit | Measurement leaves alone an arrow that already stands at a pole | Scene: the second and third measurement in a row |

## Problems

1. **The second question** (exists). Given: an arrow from the equator was measured and gave one, then immediately measured again. Do: choose what will come up. Understand: after the first answer the arrow is at the bottom pole, there is no more randomness.
2. **Sixty or thirty-six** (new, on the odds bars). Given: two amplitude sliders that move together so that $\alpha^2+\beta^2=1$; the odds are hidden, there is a “measure 1000 times” button. Do: before measuring, write down a forecast of the number of zeros for $\alpha=0.6$; then find amplitudes at which zero comes up in 9 cases out of 10. Answers: 360; $\alpha\approx0.95$, $\beta\approx0.32$. Understand: the chance is the square of the amplitude, and it is the squares, not the numbers themselves, that add up to one.
3. **Two boxes** (exists). Given: in one box the arrow is at $80^\circ$, in the other at $100^\circ$ (chances of zero 58.7% and 41.3%). Do: use measurements to decide where the arrow is higher. Understand: a small difference is visible only with large statistics.
4. **The price of precision** (exists). Given: 100 measurements give an error of about 5%. Do: choose how many are needed for 0.5%. Answer — 10,000. Understand: the error falls as the square root of the number of measurements.
5. **Coins or arrows** (new, the scene of the section “A qubit is not a coin”). Given: two closed boxes of a thousand qubits each, buttons “measure” and “turn all a quarter turn, then measure”; a box can be refilled. Do: determine which box holds $\lvert+\rangle$ arrows and which a mix of $\lvert0\rangle$ and $\lvert1\rangle$. Understand: direct measurement does not distinguish the boxes, while a turn before measurement distinguishes them for certain; “we don't know the answer” and “there is no answer yet” are different things.

## What is already in the book and what to add

Based on `resources/js/pages/measure/content/ru.ts`.

**Stays as is**

- The collapse scene: the arrow at $60^\circ$, the snap to the pole, the dashed former direction, a thousand arrows.
- The section “A question that breaks” with the experiment “measure and measure again” and the note “this is not crudeness of instruments”.
- The section “How many times to ask” with the convergence picture; the sidebar with $\sqrt{p(1-p)/N}$ stays as a “more detail” sidebar (the numbers are correct: 5% at $N=100$, 0.5% at $N=10\,000$).
- The section “What measurement does not see” and the problems “Two boxes”, “The second question”, “The price of precision”.

**Add**

- The coin under the palm — at the very beginning, before the scene, in three or four sentences and a bet.
- A new section “Amplitude” after the scene: the notation $\tfrac{1}{\sqrt2}\lvert0\rangle+\tfrac{1}{\sqrt2}\lvert1\rangle$, the word “amplitude”, the square rule, the phrase “why the square — we don't derive”.
- A new section “From numbers to letters”: the bet about $0.6$ and $0.8$, bars of 36 and 64, the general form, the derivation of normalization.
- A new section “Where the half angle comes from” with a picture of two linked images; the sidebar `angle.math` from chapter 1 moves here, unfolded into the main text.
- A new section “A qubit is not a coin” with two boxes. A new scene or picture is needed: turning all arrows a quarter turn.
- In the scene — a line with the arrow on the equator (currently the whole scene runs at $60^\circ$); the first notation with amplitudes rests on it.
- Under the collapse scene — the state notation in which the amplitudes become 1 and 0 after the answer.
- Check questions after each section; the problems “Sixty or thirty-six” and “Coins or arrows”.

**Rearrange and fix**

- The introduction currently begins with “how do you find out where the arrow points?”. The chapter question per [[Contents]] is different: “what will be left of the arrow if you look at it?”. The coin at the start poses exactly that.
- Order of sections: coin → scene → “A question that breaks” → amplitude → from numbers to letters → half angle → not a coin → “How many times to ask” → “What measurement does not see”.
- The heading “A question that breaks” can stay; in the note above, the section is called “moves” — that word is more precise: the arrow is not damaged, it ends up at a pole.
- The note's phrase “learning the answer without changing the arrow is impossible in principle” needs a caveat: measurement does not change an arrow at a pole. The word “tilted” is enough.
- Add an item about amplitudes to the chapter summary; shorten the item about the square root of the number of measurements.

## To verify

- **Simplification: the amplitudes are real and non-negative.** In this chapter $\alpha$ and $\beta$ lie between 0 and 1, so the notation covers only one line on the sphere — the meridian from $\lvert0\rangle$ through $\lvert+\rangle$ to $\lvert1\rangle$ ($\varphi=0$). The state $\lvert-\rangle$ and all arrows with a different turn cannot be written yet. The rule in exact form is “the squared modulus of the amplitude”; for our numbers it is the same. The minus sign and the turn arrive in chapter 4.
- **Simplification: the explanation of the half angle.** The argument “$180^\circ$ on the sphere, $90^\circ$ on the amplitude picture” explains why the angle is halved at the ends and in the middle, but does not prove that the relation is exactly $\tfrac{\theta}{2}$ and not some other stretching. The honest reason is that this is how the sphere is defined: the height of the tip equals $\alpha^2-\beta^2$ (checked: $\cos\theta=\cos^2\tfrac{\theta}{2}-\sin^2\tfrac{\theta}{2}$). Why opposite points of the sphere are always mutually exclusive answers to some question is not proved in the chapter (in Wong it is exercise 3.8, via the inner product). Perhaps the chapter should say directly: “the sphere is drawn so that the height of the tip shows the difference of the odds”.
- **Simplification: measurement only along the vertical.** There is one question in the chapter — “zero or one?”. Wong introduces measurement along other axes right away; we don't take that (my decision): turning the arrow before measurement gives the same thing and prepares chapter 3.
- **The two-box experiment runs ahead.** “A quarter turn” is essentially a gate, and gates are introduced in chapter 3. Justification: the reader already moved the arrow by hand in chapter 1. If this is judged a violation of the order, the fallback is to keep the claim and the promise in chapter 2 and move the experiment to chapter 3 (there it coincides with “$H$ returns $\lvert+\rangle$ to $\lvert0\rangle$”). The count is checked: the turn taking $\lvert+\rangle$ to $\lvert0\rangle$ takes $\lvert0\rangle$ to $\lvert-\rangle$ and $\lvert1\rangle$ to $\lvert+\rangle$ — both on the equator, odds equal.
- **What exactly the box experiment refutes.** Only one explanation: “a qubit on the equator is already zero or one, we just don't know”. It does not prove that a qubit has no hidden properties at all: for a single qubit the model “hidden arrow direction” is consistent. The full argument is the game with a referee in chapter 8. In the chapter text the conclusion is phrased narrowly (“was not secretly zero or one”); it must not be broadened.
- **The coin: whose knowledge.** Watrous has a caveat that the probabilistic state of a coin is the observer's knowledge and differs between people. It is not used in the draft; it could be added as a margin note.
- **“Why the square — that is how the world is made”.** The wording is taken from `Language.md`. There exist derivations of the square rule from other assumptions; the book does not have them and does not need them.
- **The name “Born rule”** and the date (Max Born, 1926) — from memory; the reviewed notes contain no history. In the draft the name appears only in the formulas section.
- **The word “superposition” is introduced here**, not in chapter 1 — my decision, see the chapter 1 note.
- **Numbers checked:** $0.6^2+0.8^2=1$; the tilt for $0.6$ and $0.8$ is $2\arccos0.6\approx106.26^\circ$, the tip height $-0.28=0.36-0.64$; $\cos^2 22.5^\circ\approx0.854$; $\cos^240^\circ\approx0.587$, $\cos^250^\circ\approx0.413$; for 90% you need $\alpha=\sqrt{0.9}\approx0.949$, $\beta\approx0.316$; the spread of the number of zeros for 1000 measurements at a chance of 75% is about 14.
- **The existing note “this is not crudeness of instruments”** is right in substance, but the phrase “experiments confirm this” refers to nothing. The box experiment could become that reference.

## Sources

- [[Wong — one qubit]] — 2.3.1, pp. 83–85 — the cycle “estimate on the sphere → calculation → cross-check”; the word “amplitude” appears when a probability is obtained from a number; collapse is demonstrated by repeated measurement (ex. 2.7). 2.2.2, p. 76 — $\tfrac{1}{\sqrt2}$ as the first “equal” state. In the note's section “What the source lacks”: the half angle is not explained — our section closes this gap.
- [[Quantum Country]] — QCVC, “General states of a qubit” — first $0.6$ and $0.8$, then $\alpha$ and $\beta$; “Measuring a qubit” — amplitudes cannot be read directly, one qubit gives one bit; normalization as “probabilities add up to one”.
- [[Watrous — foundations]] — lesson 1, p. 7 — the coin under the palm: before the glance, after the glance, after the second glance; pp. 17–18 — the rule on numerical examples. The note's section “Where the move does not pay off”: the author does not show the difference between a qubit and a coin at this point — we show it with the box experiment.
- [[de Wolf]] — §1.2.2, p. 4 — normalization is derived from probabilities adding up to one; §1.3, p. 8 — “amplitudes become probabilities only when squared”; p. 7 — gates are reversible, measurement is not (not used in the chapter, suitable as a bridge to chapter 3).
- Our own: the section “Where the half angle comes from” (two pictures with a shared slider, the tip-height rule), the two-box experiment, the 140% bet.
