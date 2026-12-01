---
tags: [chapter]
number: 4
part: I. One qubit
status: not written
---
# 4. Phase (Russian: «Фаза»)

## Chapter question

Two arrows give the same chances. How do you tell them apart?

There is no ready answer, because so far everything we have learned about the arrow, we learned from chances. If the chances match, it seems the arrows are the same too. But chapter 3 ended with an experiment where the $Z$ gate did not change the chances, and yet the outcome after $H$ became different. So an amplitude has something besides its size.

## Grounding

- The equator points $\lvert+\rangle$ and $\lvert-\rangle$, the tilt angle $\theta$ and the turn angle $\varphi$ (chapter 1).
- Amplitude; the chance equals its square; $\alpha=\cos\tfrac\theta2$, $\beta=\sin\tfrac\theta2$ (chapter 2).
- The rules $H\lvert0\rangle=\lvert+\rangle$, $H\lvert1\rangle=\lvert-\rangle$, $Z\lvert1\rangle=-\lvert1\rangle$ (chapter 3).
- A column of two amplitudes and a 2×2 matrix (chapter 3).
- A negative amplitude has already come up, and an explanation was promised (chapter 3).
- Top view of the sphere: the arrow turning along the equator (the chapter 3 control panel).

## What the reader takes away

1. An amplitude is not just a number but a hand on a clock face: it has a length and an angle. The chance equals the square of the length; the angle does not affect the chance. The angle is called the phase.
2. Only the difference between the angles of the two amplitudes matters — the relative phase. On the sphere this is the turn $\varphi$, the longitude. Turning both hands together changes nothing.
3. Measurement does not see phase, but gates do. $Z$, $S$, $T$ turn the hand at $\lvert1\rangle$ by a half turn, a quarter and an eighth.

## Line of exposition

| Step | What is in the scene or picture | What we say | What notation appears |
| --- | --- | --- | --- |
| 1 | Scene: two spheres side by side, arrows on opposite sides of the equator; the side view is the same for both | Here are $\lvert+\rangle$ and $\lvert-\rangle$: same tilt, different sides | — |
| 2 | **Bet.** Scene: 1000 measurements of each arrow | The bars are the same, 50/50: measurement does not tell them apart | — |
| 3 | **Bet.** Scene: one gate is allowed before measuring; the reader places $H$ | After $H$ the first arrow always gives zero, the second always gives one | $H\lvert+\rangle=\lvert0\rangle$, $H\lvert-\rangle=\lvert1\rangle$ |
| 4 | Picture: the two expressions one under the other, the only difference highlighted | The whole difference is the sign in front of $\lvert1\rangle$ | $\lvert-\rangle=\tfrac{1}{\sqrt2}\lvert0\rangle-\tfrac{1}{\sqrt2}\lvert1\rangle$ |
| 5 | Picture: a clock face without numbers; amplitude $\tfrac{1}{\sqrt2}$ is a hand pointing right, $-\tfrac{1}{\sqrt2}$ is the same hand pointing left | Minus is not “less than zero” but “the hand points the other way” | — |
| 6 | Picture with a slider: the hand on the clock face turns to any angle | Between “right” and “left” there are all the other directions | $r\angle\varphi$ |
| 7 | Picture: a “multiply by $1\angle90^\circ$” button turns the hand a quarter turn | Multiplying by such a hand means turning | $(r_1\angle\varphi_1)\cdot(r_2\angle\varphi_2)=r_1r_2\angle(\varphi_1+\varphi_2)$ |
| 8 | Picture: a clock face and a chance bar; the angle slider moves the hand, the bar stays put | The chance is the square of the hand's length; the angle plays no part in it | chance $=r^2$ |
| 9 | Scene: a sphere and two clock faces under it, light blue for $\lvert0\rangle$ and magenta for $\lvert1\rangle$ | A state has two amplitudes, so there are two clock faces | — |
| 10 | **Bet.** Scene: a “turn both” slider | Both hands turned, and the arrow on the sphere did not budge | global phase |
| 11 | Scene: a “turn only the magenta one” slider | The arrow on the sphere moved along the equator: the difference of angles is the longitude | relative phase $\varphi$ |
| 12 | Picture: a sphere with two angles and the expression under it | Now every point of the sphere has an expression | $\cos\tfrac\theta2\lvert0\rangle+\left(\sin\tfrac\theta2\angle\varphi\right)\lvert1\rangle$ |
| 13 | Control panel: $Z$, $S$, $T$ keys; top view | Three gates are one and the same turn, only by a half turn, a quarter and an eighth | $S\lvert1\rangle=(1\angle90^\circ)\lvert1\rangle$, $SS=Z$, $TT=S$ |
| 14 | Scene: $S$ on $\lvert+\rangle$, then $H$ — bars 50/50 | We have nothing yet to compute what $H$ does with a quarter turn: we need to know how to add hands | — (bridge to chapter 5) |

## Formulas in order

### The “minus” sign in front of $\lvert1\rangle$

$$\lvert+\rangle=\tfrac{1}{\sqrt2}\lvert0\rangle+\tfrac{1}{\sqrt2}\lvert1\rangle,\qquad\lvert-\rangle=\tfrac{1}{\sqrt2}\lvert0\rangle-\tfrac{1}{\sqrt2}\lvert1\rangle$$

- Read as: “ket minus equals one over root two ket zero minus one over root two ket one”.
- Symbols: all familiar from chapters 2 and 3; the only new thing is that we now take the minus seriously.
- Scene: two arrows on opposite sides of the equator.
- Meaning: these states have the same chances and a different sign.
- Number: both have chances $\left(\tfrac{1}{\sqrt2}\right)^2=\left(-\tfrac{1}{\sqrt2}\right)^2=\tfrac12$. After $H$, by the rule of chapter 3: for $\lvert-\rangle$ the top is $\tfrac{1}{\sqrt2}\left(\tfrac{1}{\sqrt2}-\tfrac{1}{\sqrt2}\right)=0$, the bottom is $\tfrac{1}{\sqrt2}\left(\tfrac{1}{\sqrt2}+\tfrac{1}{\sqrt2}\right)=1$. The result is $\lvert1\rangle$.

### A hand on a clock face

$$r\angle\varphi$$

- Read as: “r at angle phi”. For example, $\tfrac{1}{\sqrt2}\angle180^\circ$ is “one over root two at angle one hundred eighty”.
- Symbols: $r$ is the length of the hand; the sign $\angle$ means “at angle”; $\varphi$ is the angle in degrees. The angle is measured from the “right” direction, counterclockwise relative to ordinary clocks.
- Scene: a clock face with one hand and an angle slider.
- Meaning: an amplitude is a hand that has a length and a direction.
- Numbers: $1\angle0^\circ=1$; $1\angle180^\circ=-1$; $\tfrac{1}{\sqrt2}\angle180^\circ=-\tfrac{1}{\sqrt2}$. An angle of $360^\circ$ is the same as $0^\circ$.

This is the only notation for “a hand of length $r$ at angle $\varphi$” in the main text of the book. It does not change until the end.

### Multiplying means turning

$$(r_1\angle\varphi_1)\cdot(r_2\angle\varphi_2)=r_1r_2\angle(\varphi_1+\varphi_2)$$

- Read as: “the lengths multiply, the angles add”.
- Scene: a “multiply by $1\angle90^\circ$” button turns the hand a quarter turn; the length does not change.
- Meaning: multiplying an amplitude by a hand of length 1 means turning it.
- Number: $(1\angle180^\circ)\cdot(1\angle180^\circ)=1\angle360^\circ=1$. This is the familiar “minus times minus gives plus”: two half turns make a full turn.

A hand of length 1 is called a phase, or more precisely a phase factor.

### The chance is the square of the length

$$\text{chance}=r^2$$

- Read as: “the chance equals r squared”.
- Scene: the slider turns the hand, the chance bar stays in place.
- Meaning: in measurement only the length of the hand matters, not its direction.
- Number: the amplitudes $0.8$, $-0.8$ and $0.8\angle90^\circ$ give one and the same chance $0.64$.

The rule from chapter 2, “the chance equals the square of the amplitude”, is now refined: the square of the hand's length.

### Global and relative phase

$$\cos\tfrac\theta2\lvert0\rangle+\left(\sin\tfrac\theta2\angle\varphi\right)\lvert1\rangle$$

- Read as: “cosine of half theta ket zero plus sine of half theta at angle phi ket one”.
- Symbols: $\theta$ is the tilt of the arrow on the sphere, $\varphi$ is its turn along the equator; both angles are from chapter 1. The hand at $\lvert0\rangle$ points right, the hand at $\lvert1\rangle$ is turned by $\varphi$ relative to it.
- Scene: a sphere and two clock faces under it.
- Meaning: the tilt sets the lengths of the two hands, the turn sets the angle between them.
- Numbers: $\lvert+\rangle$ is $\theta=90^\circ$, $\varphi=0^\circ$; $\lvert-\rangle$ is $\theta=90^\circ$, $\varphi=180^\circ$. The state $0.6\lvert0\rangle+(0.8\angle90^\circ)\lvert1\rangle$: chances 36% and 64%, tilt $\theta\approx106^\circ$, turn $90^\circ$.

The relative phase is the difference between the angles of the two hands. The global phase is turning both hands by the same angle; it changes nothing:

$$(1\angle180^\circ)\cdot\bigl(0.6\lvert0\rangle+0.8\lvert1\rangle\bigr)=-0.6\lvert0\rangle-0.8\lvert1\rangle\quad\text{— the same state.}$$

### The $S$ and $T$ gates

$$Z\lvert1\rangle=(1\angle180^\circ)\lvert1\rangle,\qquad S\lvert1\rangle=(1\angle90^\circ)\lvert1\rangle,\qquad T\lvert1\rangle=(1\angle45^\circ)\lvert1\rangle$$

None of the three touches $\lvert0\rangle$: $Z\lvert0\rangle=S\lvert0\rangle=T\lvert0\rangle=\lvert0\rangle$.

- Read as: “S of ket one equals one at angle ninety ket one”.
- Scene: top view of the sphere; the arrow moves along the equator by a half turn, a quarter, an eighth.
- Meaning: this is one and the same gate with a different angle — turning the hand at $\lvert1\rangle$.
- Matrices: $S=\begin{pmatrix}1&0\\0&1\angle90^\circ\end{pmatrix}$, $T=\begin{pmatrix}1&0\\0&1\angle45^\circ\end{pmatrix}$.
- Numbers: $SS=Z$ ($90^\circ+90^\circ=180^\circ$), $TT=S$ ($45^\circ+45^\circ=90^\circ$), $TTTT=Z$. Eight $T$ in a row make a full turn, that is, $I$.

## Theory

### The puzzle of two arrows

[scene: two spheres, arrows on opposite sides of the equator]

Here are two qubits. The first one's arrow is at the point $\lvert+\rangle$, the second's at $\lvert-\rangle$. Their tilt is the same; they are on different sides of the equator. Let's try to tell them apart in the only way we have had: measure each a thousand times. Place your bet: will the bars be different? [scene: two showers of measurements]

The bars are the same: 50/50 for both. Measurement does not tell these two arrows apart. At this point almost everyone decides there is no difference between them.

Now let's allow ourselves one gate before measuring. Let's place $H$. [scene: H, then measurement] The first qubit gives zero a thousand times out of a thousand. The second gives one a thousand times. There is a difference, and it can be seen with certainty.

Let's write both arrows side by side:

$$\lvert+\rangle=\tfrac{1}{\sqrt2}\lvert0\rangle+\tfrac{1}{\sqrt2}\lvert1\rangle,\qquad\lvert-\rangle=\tfrac{1}{\sqrt2}\lvert0\rangle-\tfrac{1}{\sqrt2}\lvert1\rangle$$

They differ by one sign. This is the very minus we met in chapter 3 and put aside. Time to deal with it.

### An amplitude is a hand on a clock face

What does a negative amplitude mean? Let's draw it. [picture: a clock face without numbers, one hand] Draw the amplitude $\tfrac{1}{\sqrt2}$ as a hand pointing right. The amplitude $-\tfrac{1}{\sqrt2}$ is a hand of the same length pointing left. Minus means “the other way”.

But between “right” and “left” there are other directions too. It turns out an amplitude can point in any of them. [picture: a slider turns the hand] To write such an amplitude we need two numbers: the length of the hand and the angle it is turned by. We will write it like this:

$$r\angle\varphi$$

Read as “r at angle phi”. The angle is measured from the “right” direction, counterclockwise relative to ordinary clocks. The old amplitudes have not gone anywhere: $1\angle0^\circ$ is just 1, and $1\angle180^\circ$ is $-1$.

The angle of the hand is called the phase.

[margin note: the clock face here is an image. Real clocks run the other way, and ours has no numbers.]

### Multiplying means turning

How do we multiply such hands? The rule is short: the lengths multiply, the angles add.

$$(r_1\angle\varphi_1)\cdot(r_2\angle\varphi_2)=r_1r_2\angle(\varphi_1+\varphi_2)$$

Let's check it on something familiar. Minus one is $1\angle180^\circ$. Multiply it by itself: length $1\cdot1=1$, angle $180^\circ+180^\circ=360^\circ$, that is, a full turn. The result is a hand pointing right, a one. This is what “minus times minus gives plus” looks like. [picture: two half turns]

Hence the main point: multiplying an amplitude by a hand of length 1 simply turns it. The length does not change.

### Why measurement does not see phase

In chapter 2 the chance was the square of the amplitude. Now let's say it more precisely: the chance equals the square of the hand's length.

$$\text{chance}=r^2$$

The angle does not enter this rule. [picture: a slider turns the hand, the chance bar stays put] The amplitudes $0.8$, $-0.8$ and $0.8\angle90^\circ$ give one and the same chance, 64%. That is why measurement did not tell $\lvert+\rangle$ and $\lvert-\rangle$ apart: their hands have the same lengths, and it does not see direction.

### Global and relative phase

A state has two amplitudes, so there are two hands: one at $\lvert0\rangle$, the other at $\lvert1\rangle$. [scene: a sphere, light blue and magenta clock faces under it]

Let's turn both by the same angle. Bet: what will happen to the arrow on the sphere? [scene: “turn both” slider] Nothing. It did not move. Such a turn is called a global phase, and no experiment will detect it. The reason is simple: a gate acts part by part, so a common turn passes through any gate and stays common, and chances do not care about angles.

Now let's turn only the hand at $\lvert1\rangle$. [scene: “turn the magenta one” slider] The arrow on the sphere moved along the equator. The difference between the angles of the two hands is called the relative phase. On the sphere this is the turn $\varphi$ from chapter 1, the longitude.

Now every point of the sphere has an expression:

$$\cos\tfrac\theta2\lvert0\rangle+\left(\sin\tfrac\theta2\angle\varphi\right)\lvert1\rangle$$

The tilt $\theta$ sets the lengths of the hands, that is, the chances. The turn $\varphi$ sets the angle between them. For $\lvert+\rangle$ the angle is $0^\circ$, for $\lvert-\rangle$ it is $180^\circ$.

[margin note: a common mistake is to think that $-\lvert-\rangle$ and $\lvert-\rangle$ are different states. They are one and the same point of the sphere: both hands were turned at once.]

### Gates that turn the phase

The $Z$ gate from chapter 3 is now clear: it does not touch the hand at $\lvert0\rangle$ and turns the hand at $\lvert1\rangle$ by a half turn. It has two younger brothers. [scene: control panel, Z, S, T keys, top view]

The $S$ gate turns the same hand by a quarter turn, $90^\circ$. The $T$ gate by an eighth, $45^\circ$.

$$S\lvert1\rangle=(1\angle90^\circ)\lvert1\rangle,\qquad T\lvert1\rangle=(1\angle45^\circ)\lvert1\rangle$$

The angles add, so two $S$ give $Z$, and two $T$ give $S$. None of the three changes the chances.

One puzzle remains. Put $S$ on $\lvert+\rangle$, then $H$. [scene] The bars will show 50/50: not “always zero” and not “always one”. To understand why, we need to learn to add hands. That is chapter 5.

[more detail: this is how other books write it. The hand $1\angle90^\circ$ is denoted by the letter $i$ and called the imaginary unit; its property $i\cdot i=-1$ is two quarter turns. The hand $r\angle\varphi$ is written as $re^{i\varphi}$, and the angle is measured not in degrees but in radians: a half turn is $\pi$. Such hands are called complex numbers, the length is the modulus, the angle is the argument or phase. In this notation $S=\begin{pmatrix}1&0\\0&i\end{pmatrix}$, $T=\begin{pmatrix}1&0\\0&e^{i\pi/4}\end{pmatrix}$, and the point $S\lvert+\rangle$ is named $\lvert i\rangle$. Everything we do with hands is arithmetic with complex numbers, only drawn.]

## Check questions

**The puzzle of two arrows**
- How many zeros will a thousand measurements of the arrow $\lvert-\rangle$ give? — About five hundred.
- Which gate before measurement tells $\lvert+\rangle$ from $\lvert-\rangle$ with certainty? — $H$.
- How do the expressions for $\lvert+\rangle$ and $\lvert-\rangle$ differ? — By the sign in front of $\lvert1\rangle$.

**A hand on a clock face**
- Which two numbers define an amplitude hand? — Length and angle.
- How does the amplitude minus one look in the new notation? — $1\angle180^\circ$.
- What happens to the angles when hands are multiplied? — They add.

**Chance and phase**
- An amplitude equals $0.6\angle90^\circ$. What is the chance? — 36%.
- Does the chance change if you turn the hand without changing its length? — No.
- Both hands were turned by the same angle. Did the arrow on the sphere move? — No.

**Phase gates**
- By what angle does the $S$ gate turn the hand at $\lvert1\rangle$? — By 90°.
- Which gate do two $S$ in a row give? — $Z$.
- How many $T$ gates in a row give the $Z$ gate? — Four.

## Misconceptions

| What people think | What is actually true | Where in the chapter we dispel it |
| --- | --- | --- |
| The chances are the same, so the states are the same | $\lvert+\rangle$ and $\lvert-\rangle$ give 50/50, but $H$ tells them apart with certainty | Section “The puzzle of two arrows”, the second bet |
| A negative amplitude is a negative probability | The chance is the square of the hand's length; the minus is a direction | “An amplitude is a hand on a clock face”, “Why measurement does not see phase” |
| Phase is a hidden number that sits “inside” and cannot be learned | Relative phase can be detected: a gate turns it into chances | The experiment with $H$; chapter 5 continues |
| $-\lvert-\rangle$ and $\lvert-\rangle$ are different states | This is a global phase: one point of the sphere, the same result in any experiment | Margin note in the section on global phase |
| Since global phase does not matter, no phase matters | The difference of angles between the two hands matters; it is the longitude on the sphere | Two sliders: “turn both” and “turn one” |
| $Z$, $S$, $T$ are three different gates to memorize | One turn by three different angles: 180°, 90°, 45° | Section “Gates that turn the phase” |
| A gate that does not change chances is useless | It changes what the next gate will do | The $H$–$Z$–$H$ experiment from chapter 3, the puzzle with $S$ |
| Complex numbers are a separate, hard branch of math | They are hands with a length and an angle; the notation with $i$ is another way of writing the same thing | “More detail” sidebar |

## Problems

1. **Which one is minus.** Given: two hidden qubits, one in $\lvert+\rangle$, the other in $\lvert-\rangle$; there are gate keys and measurement, and each qubit can be prepared again. Do: determine which is which with one measurement of each. Understand: measurement itself does not see phase, but $H$ turns it into zero or one.
2. **Same or different.** Given: three pairs of expressions. (a) $\lvert-\rangle$ and $-\lvert-\rangle$; (b) $\lvert+\rangle$ and $\tfrac{1}{\sqrt2}\lvert0\rangle+\left(\tfrac{1}{\sqrt2}\angle90^\circ\right)\lvert1\rangle$; (c) $0.6\lvert0\rangle+0.8\lvert1\rangle$ and $(0.6\angle90^\circ)\lvert0\rangle+(0.8\angle90^\circ)\lvert1\rangle$. Do: for each pair say whether it is one point of the sphere or two; check with the sliders. Understand: global phase changes nothing, relative phase does. Answer: (a) one, (b) two, (c) one.
3. **Without Z.** Given: a control panel with $H$ and $T$; no $Z$ or $S$ keys. Do: bring the arrow from zero to one. Understand: angles add, four $T$ are $Z$, and $HZH$ is $X$. Solution: $H$, $T$, $T$, $T$, $T$, $H$.
4. **A quarter or three quarters.** Given: a hidden gate known to be either $S$ or three $S$ in a row; the arrow before it can be set to $\lvert+\rangle$. Do: find out which of the two it is without a single error. Understand: after $H$ both give 50/50; you first need to turn the phase further with your own $S$ to $0^\circ$ or $180^\circ$, and only then place $H$. Solution: $H$, box, $S$, $H$ — one means $S$, zero means three $S$.
5. **A hundred presses of T.** Given: the arrow at $\lvert+\rangle$, the $T$ gate pressed a hundred times. Where is it? Understand: you only need to count what is left after full turns. $100\cdot45^\circ=4500^\circ$, which is twelve full turns plus $180^\circ$: the arrow is at $\lvert-\rangle$.

## To verify

- **The notation $r\angle\varphi$ is our choice.** It is the notation accepted in electrical engineering (“magnitude–angle” form); books on quantum computing do not use it. The reader will meet it only in our book; the “more detail” sidebar gives the translation into $re^{i\varphi}$. Check that the $\angle$ sign looks good in the book's font and is not confused with “less than”.
- **Degrees, not radians.** In the main text angles are in degrees, because the sliders of chapters 1–3 show degrees. Chapter 11 will have $\tfrac{\pi}{4}\sqrt N$, and radians will have to be introduced there; the sidebar of this chapter mentions this in one sentence.
- **The clock image and the direction of counting.** The angle is counted counterclockwise from the “right” direction — the way the top view of the sphere is set up (the point $\lvert+\rangle$ on the right; in chapter 3 the point $\lvert-\rangle$ is called “west”). Real clocks run the opposite way. The text has a margin note; decide whether to replace the word “clock face” with “circle”.
- **Check in the scene:** in the top view the $S$ gate must turn the arrow counterclockwise, otherwise the notation and the picture will disagree.
- **“Global phase passes through a gate” is an incomplete argument.** It relies on the gate acting part by part (accepted without derivation in chapter 3) and on the chance depending only on the length. Strictly: states that differ by a common factor of length 1 give the same probabilities in any measurement.
- **At the poles the relative phase is undefined**, like longitude at the Earth's pole: one of the hands has length 0. The text does not say this; perhaps a margin note is needed.
- **The expression $\cos\tfrac\theta2\lvert0\rangle+\left(\sin\tfrac\theta2\angle\varphi\right)\lvert1\rangle$** already contains a convention: the hand at $\lvert0\rangle$ points right. This is a choice of global phase, not a property of the state.
- **The puzzle at the end of the chapter.** $HS\lvert+\rangle$: amplitudes $\tfrac12(1+1\angle90^\circ)$ and $\tfrac12(1-1\angle90^\circ)$, each of length $\tfrac{1}{\sqrt2}$, chances 50/50 — verified.
- **Numbers.** $\theta$ for amplitude $0.6$: $2\arccos0.6\approx106.3^\circ$. $100\cdot45^\circ=4500^\circ=12\cdot360^\circ+180^\circ$. Problem 4: $S\cdot S=Z$ (angle $180^\circ$, after $H$ — one), $S^3\cdot S=S^4=I$ (angle $360^\circ$, after $H$ — zero).
- **Feynman, “QED”.** The image of clock-hand arrows is usually associated with this book; it has not been read (see `Sources/Not read yet.md`), so the text does not cite it. Not verified.
- **The $Y$ gate** is not covered in this chapter, although the concept is called [[Y, S, T gates]]. Its matrix contains the hands $1\angle90^\circ$ and $1\angle270^\circ$; decide whether to give it here as a problem.

## Sources

- [[Watrous — foundations]] — 1.2, pp. 17–18, 21 — the two-step puzzle: $\lvert+\rangle$ and $\lvert-\rangle$ are indistinguishable by measurement, $H$ tells them apart with certainty.
- [[Watrous — foundations]] — 3.3, pp. 85–87 — global phase on the pair $\lvert-\rangle$ and $-\lvert-\rangle$.
- [[Wong — one qubit]] — 2.2.2, pp. 77–78 — relative phase as longitude on the equator.
- [[Wong — one qubit]] — 2.4.1, pp. 91–92 — global phase is not visible, relative phase is visible in a different measurement; ex. 2.13 — the “same or different” problem.
- [[Wong — one qubit]] — 2.4.2, pp. 92–94 — the general form with angles $\theta$ and $\varphi$ (ours is in the hand notation).
- [[Wong — one qubit]] — 2.6.3, pp. 103–105 — $Z$, $S$, $T$ as one turn by 180°, 90°, 45°; $S^2=Z$, $T^2=S$; ex. 2.26, 2.31 — large powers of gates.
- [[Wong — one qubit]] — 2.2.3, pp. 80–83 — a primer on complex numbers (ours is only a sidebar).
- [[de Wolf]] — §1.4, p. 9 — the phase gate $R_\varphi$, $Z=R_\pi$, $T=R_{\pi/4}$.
- Concepts: [[Phase]], [[Amplitude]], [[Born rule]], [[Bloch sphere]], [[Z gate]], [[Y, S, T gates]], [[H gate]].
