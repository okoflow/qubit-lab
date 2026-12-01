---
tags: [chapter]
number: 1
part: I. One qubit
status: in the book
---
# 1. Bit and qubit (Russian: «Бит и кубит»)

## Chapter question

How much do you need to know about the arrow to know everything about it?

For a bit the answer is known: one word, “zero” or “one”. About a [[Qubit]] the reader has only heard “it is zero and one at once”, and no number can be extracted from that phrase. The chapter's answer — two angles — is surprising twice over: there is more than one of them, and each can be set to any precision, yet the qubit still answers with the same single bit.

## Grounding

- From chapter 0: a switch with two positions — the image of a bit.
- From chapter 0: a quantum computer stores “contributions” of the options; what a contribution is has not been said yet.
- The notation $2^n$ is not needed here.

## What the reader takes away

1. A qubit is an arrow from the center of a sphere. The top point is called $\lvert0\rangle$, the bottom one $\lvert1\rangle$, and between them lies a whole surface of other states.
2. The arrow is fully specified by two angles: the tilt $\theta$ and the turn $\varphi$.
3. To the question “zero or one?” the qubit answers with a single bit, and the odds depend only on the tilt. The turn does not take part in the answer, but it exists.

## Line of exposition

| Step | What is in the scene or picture | What we say | What notation appears |
| --- | --- | --- | --- |
| 1 | A coin on a table, then a switch: two points, the top one cyan, the bottom one magenta, a toggle jumping between them | A bit is any thing with two positions; there is no third | — |
| 2 | The same two points, each gets a label | The positions have names, and they are written in special brackets | $\lvert0\rangle$, $\lvert1\rangle$ |
| 3 | The two points move apart, a sphere stretches between them | Zero and one stayed in place, and a surface appeared between them | — |
| 4 | An arrow grows from the center of the sphere and visits several points | The qubit is this arrow; it can point at any point of the sphere | — |
| 5 | **Bet.** The arrow lies down on the equator. Question: “What will the qubit answer to the question ‘zero or one?’” | Options: “neither”, “half”, “sometimes zero, sometimes one” | — |
| 6 | The arrow on the equator is asked ten times in a row (a fresh one each time); cyan and magenta marks fall | The answer is always one bit; the closer the arrow is to a pole, the more often that pole's value comes up | — |
| 7 | Two opposite points light up on the equator | These two points have names too | $\lvert+\rangle$, $\lvert-\rangle$ |
| 8 | The arrow is handed to the reader (gold): set it so that zero comes up in three cases out of four | Try it: this is not halfway to the equator | — |
| 9 | Picture “Angle and odds”: a cross-section of the sphere, a tilt slider, odds bars | Tilt is measured as an angle from the top | $\theta$ |
| 10 | The same picture at 45°: the bars show 85 and 15, not 75 and 25 | The odds change unevenly; we will learn the rule in the next chapter | — |
| 11 | **Bet.** Picture “Two knobs”: side view and top view. Question before the slider: “Let's turn the arrow around the vertical axis. What happens to the odds?” | Nothing: the height of the tip did not change | $\varphi$ |
| 12 | A table in the picture: four named points and their angles | Two angles are the arrow's full address, like latitude and longitude | $(\theta,\varphi)$ |
| 13 | The sphere with the arrow, one falling bit beneath it | To describe a qubit you need two numbers; it gives back one bit | — |

## Formulas in order

### $\lvert0\rangle$ and $\lvert1\rangle$

- **Notation:** $\lvert0\rangle$, $\lvert1\rangle$.
- **Read aloud:** “ket zero”, “ket one”.
- **Symbols:** the bar on the left and the angle on the right are one bracket, called a ket; inside it stands the name of the state. The whole symbol is read as a unit, like a letter, and is not taken apart. See [[Ket notation]].
- **Scene:** the top (cyan) and bottom (magenta) points of the sphere; before the sphere opens up, the two positions of the switch.
- **In plain words:** $\lvert0\rangle$ is “the arrow points straight up, the answer is certainly zero”; $\lvert1\rangle$ is “straight down, the answer is certainly one”.
- **Numbers:** for $\lvert0\rangle$, 1000 measurements give 1000 zeros; for $\lvert1\rangle$, 1000 ones.
- **Trap:** $\lvert0\rangle$ is not the number zero and not “nothing”. It is the name of a state, just as legitimate as $\lvert1\rangle$.

### $\lvert+\rangle$ and $\lvert-\rangle$

- **Notation:** $\lvert+\rangle$, $\lvert-\rangle$.
- **Read aloud:** “ket plus”, “ket minus”.
- **Symbols:** the same bracket; the plus and minus inside are, for now, just names, like “east” and “west”. Why exactly these signs becomes clear in chapter 2 (plus) and chapter 4 (minus).
- **Scene:** two opposite points of the equator.
- **In plain words:** the arrow lies on the equator; zero and one come up equally often.
- **Numbers:** for both, 1000 measurements give about 500 zeros (usually between 470 and 530).

### Tilt $\theta$

- **Notation:** $\theta$, from $0^\circ$ to $180^\circ$.
- **Read aloud:** “theta”.
- **Symbols:** a Greek letter; the angle between the arrow and the upward direction.
- **Scene:** picture “Angle and odds”, the tilt slider.
- **In plain words:** how far the arrow has leaned from zero toward one.
- **Numbers** (for now the odds are taken from the picture, without a formula):

| $\theta$ | Where the arrow is | Chance of zero | Chance of one |
| --- | --- | --- | --- |
| $0^\circ$ | $\lvert0\rangle$ | 100% | 0% |
| $37^\circ$ | — | 90% | 10% |
| $45^\circ$ | — | 85% | 15% |
| $60^\circ$ | — | 75% | 25% |
| $90^\circ$ | equator | 50% | 50% |
| $120^\circ$ | — | 25% | 75% |
| $180^\circ$ | $\lvert1\rangle$ | 0% | 100% |

### Turn $\varphi$

- **Notation:** $\varphi$, from $0^\circ$ to $360^\circ$.
- **Read aloud:** “phi”.
- **Symbols:** a Greek letter; the angle by which the arrow is turned around the vertical axis, seen from above. It is measured from the point $\lvert+\rangle$.
- **Scene:** picture “Two knobs”, top view.
- **In plain words:** in which compass direction the arrow is leaning.
- **Numbers:** at $\theta=60^\circ$ the chance of zero is 75% at $\varphi=0^\circ$, at $\varphi=90^\circ$, and at $\varphi=217^\circ$ alike.

### The arrow's address $(\theta,\varphi)$

| Name | $\theta$ | $\varphi$ |
| --- | --- | --- |
| $\lvert0\rangle$ | $0^\circ$ | any |
| $\lvert1\rangle$ | $180^\circ$ | any |
| $\lvert+\rangle$ | $90^\circ$ | $0^\circ$ |
| $\lvert-\rangle$ | $90^\circ$ | $180^\circ$ |

In one sentence: two angles are the arrow's full address, like the latitude and longitude of a point on a globe. At the poles the turn is undefined, like longitude at the North Pole.

## Theory

### The bit

How much do you need to say to describe a coin on a table? One word: heads or tails. The same is needed to describe a switch: on or off. A coin, a switch, a pit on a disc are different things, but the knowledge about them is the same size. This size is called a bit: one choice out of two.

[scene: two points one above the other, the top one cyan, the bottom one magenta; a toggle jumps between them]

The two positions of a bit are customarily called zero and one. In this book zero is always on top, one at the bottom.

### Names of the poles

Soon there will be more than two points, and each will need a name. Physicists write the names of states in special brackets: $\lvert0\rangle$ and $\lvert1\rangle$. They are read “ket zero” and “ket one”. The bar and the angle are one bracket, not two signs; there is no need to take it apart, just as one does not take a letter apart.

One caveat right away. $\lvert0\rangle$ is not the number zero and not emptiness. It is a name: “the state in which the answer is certainly zero”.

[margin note: this notation was invented by the physicist Paul Dirac. A bracket is “bracket” in English; he called the left half bra and the right half ket. We will not need the left half for a long time.]

### From two points to a sphere

[scene: the two points move apart, a sphere stretches between them; an arrow grows from the center]

Now the chapter's main move. Let's pull the two points apart. Zero and one stayed in their places, top and bottom, and a surface appeared between them — a sphere.

A qubit is an arrow from the center of the sphere. It can point at $\lvert0\rangle$, at $\lvert1\rangle$, and at any other point of the surface. A bit has two positions. A qubit has as many as there are points on the sphere.

People often say about a qubit: “it is zero and one at once”. We will not use this phrase. It does not tell you what can be done with a qubit or what an experiment will show. The arrow is more honest: at every moment it points at one definite point.

[margin note: the sphere is a map of states, not the shape of the qubit. The qubit itself can be an atom, a particle of light, or a tiny superconducting ring. The arrow does not show where it “points” in the room.]

### One question

Place your bet. The arrow lies on the equator, exactly between zero and one. We ask the qubit: “zero or one?” What will it answer?

[scene: the arrow on the equator is asked ten times, prepared afresh each time; cyan and magenta marks fall mixed together]

Not “half” and not “neither”. It answers either zero or one — a whole bit. Which of the two comes up cannot be said in advance, but the odds are known: on the equator they are equal. The closer the arrow is to the top pole, the more often zero comes up; the closer to the bottom, the more often one. At the poles themselves there is no randomness.

This question is called a measurement. What it does to the arrow is the topic of the next chapter; for now it is enough that the answer is one bit.

The two points of the equator have names too: $\lvert+\rangle$ and $\lvert-\rangle$, “ket plus” and “ket minus”. They lie opposite each other. For now these are just names, like “east” and “west”; where the plus and minus come from will become clear later.

### Tilt

[scene: the arrow is handed to the reader; the task is zero in three cases out of four]

Now the arrow is yours. Set it so that zero comes up in three cases out of four. Almost everyone first puts the arrow halfway from the top to the equator. That is not the spot.

[picture: a cross-section of the sphere, a tilt slider, odds bars]

How far the arrow has leaned from the top is measured as an angle. It is denoted by the Greek letter $\theta$, “theta”, and we will call it the tilt. For $\lvert0\rangle$ the tilt is $0^\circ$, on the equator $90^\circ$, for $\lvert1\rangle$ $180^\circ$.

Three cases out of four come at $\theta=60^\circ$. And halfway to the equator, at $45^\circ$, the odds are 85 and 15. That is strange: the odds do not change evenly with the angle. The rule by which the tilt turns into odds we will find in chapter 2.

### Turn

Tilt is not the only thing that can be changed. Without touching the tilt, the arrow can be led around in a circle about the vertical axis, like a compass needle.

Bet: what happens to the odds if the arrow is turned this way?

[picture: side view and top view; turn slider]

Nothing. The question “zero or one?” senses only the height of the arrow's tip, and that did not change.

The angle of the turn is denoted by the letter $\varphi$, “phi”. It runs from $0^\circ$ to $360^\circ$. Let's agree to measure it from the point $\lvert+\rangle$: there $\varphi=0^\circ$, and at the point $\lvert-\rangle$ opposite it is $180^\circ$.

### Two numbers and one bit

Here is the answer to the chapter's question. To know everything about the arrow, you need to know two angles: the tilt $\theta$ and the turn $\varphi$. That is its full address, like the latitude and longitude of a point on a globe.

The count comes out strange. A bit is described by one word. A qubit by two numbers, and each can be set to any precision: $60^\circ$, $60.5^\circ$, $60.517^\circ$. Yet when measured the qubit gives back the same single bit, and one of the two numbers, the turn, does not take part in the answer at all.

The turn looks superfluous. Remember it: everything quantum computers are built for runs on it. It will return in chapter 4 under the name “phase”.

[more detail: this sphere is called the Bloch sphere — see [[Bloch sphere]]. Other books write angles in radians: $90^\circ$ there looks like $\tfrac{\pi}{2}$.]

## Check questions

**The bit and names of the poles**

- How many positions does a bit have? — Two.
- How is $\lvert0\rangle$ read? — Ket zero.
- Is the state $\lvert0\rangle$ equal to the number zero? — No, it is a name.

**From two points to a sphere**

- What on the sphere depicts the qubit's state? — An arrow from the center.
- Where on the sphere is the state $\lvert1\rangle$? — At the bottom.
- How many points of the sphere are available to the qubit's arrow? — Any.

**One question**

- How many bits does a qubit give in answer to the question “zero or one”? — One.
- The arrow lies on the equator. What is the chance of getting zero? — Half.
- What are the two opposite points of the equator named in this chapter called? — $\lvert+\rangle$ and $\lvert-\rangle$.

**Tilt**

- Which letter denotes the arrow's tilt from the top? — $\theta$.
- What is the tilt of an arrow lying on the equator? — $90^\circ$.
- At what tilt does zero come up in three cases out of four? — $60^\circ$.

**Turn**

- Do the odds change when the arrow is led around the vertical axis? — No.
- Which letter denotes the arrow's turn? — $\varphi$.
- What is the turn at the point $\lvert-\rangle$? — $180^\circ$.

**Two numbers and one bit**

- How many numbers are needed to fully describe a qubit's arrow? — Two.
- Which of the two angles do the measurement odds depend on? — The tilt.

## Misconceptions

| What people think | What is actually true | Where in the chapter we dispel it |
| --- | --- | --- |
| A qubit is zero and one at the same time | At every moment the arrow points at one definite point of the sphere; “between the poles” is not “in two places at once” | Section “From two points to a sphere”, directly in the text |
| A qubit on the equator answers “half” or something in between | The answer is always a whole bit; what sits in the middle is the odds, not the answer itself | The bet before the section “One question” |
| $\lvert0\rangle$ is zero, that is, “nothing” | It is the name of the state “certainly zero”; it is no worse than $\lvert1\rangle$ | The caveat paragraph in the section “Names of the poles” |
| The sphere is the shape of the qubit, and the arrow shows a direction in space | The sphere is a map of states; the carrier can be anything | The margin note after the sphere appears |
| The odds grow evenly with the angle: halfway to the equator is 75 to 25 | At $45^\circ$ the odds are 85 to 15; the odds are tied evenly not to the angle but to the height of the tip (chapter 2) | The “three out of four” task and the picture “Angle and odds” |
| Since the turn does not change the odds, it means nothing | Arrows with different turns are different states; we will learn to tell them apart in chapters 3–4 | Section “Turn” and the problem “East and west” |
| A qubit can store infinitely much data, since the angles can be set to any precision | Only one bit can be read per measurement; why — chapter 2 | Section “Two numbers and one bit” |
| $\lvert+\rangle$ is “greater than zero”, $\lvert-\rangle$ is “less than zero” | These are names of two points of the equator; their odds are the same | The paragraph about the names of the equator points |

## Problems

1. **Where is the arrow** (new, the first and simplest; after Wong's exercise 2.3). Given: a sphere and five descriptions — “certainly zero”, “certainly one”, “equally”, “zero more often”, “one more often”. Do: for each, put the arrow in a suitable place. Understand: the descriptions “equally”, “zero more often” and “one more often” correspond not to one point but to whole regions of the sphere — the equator, the upper and the lower halves.
2. **Nine out of ten** (exists). Given: a tilt slider and a “measure 1000 times” button, the odds hidden. Do: get about 900 zeros. Answer — about $37^\circ$. Understand: the odds are tied to the angle unevenly, and they can be learned only from many measurements.
3. **Hidden arrow** (exists). Given: a qubit in a box, a “measure again” button. Do: recover the tilt from the share of zeros. Understand: measurements reveal the tilt, and the more of them, the more precisely.
4. **East and west** (exists). Given: an arrow on the equator that was turned to the opposite side. Do: choose what happened to the odds. Understand: they did not change; but the arrows are different. The problem text should name the points by their new names: “from $\lvert+\rangle$ to $\lvert-\rangle$”.
5. **Address** (new). Given: two sliders, $\theta$ and $\varphi$, and four cards with the names $\lvert0\rangle$, $\lvert1\rangle$, $\lvert+\rangle$, $\lvert-\rangle$. Do: bring the arrow to each named point and write down its angles; then the reverse: from the angles $(90^\circ,180^\circ)$ name the point. Understand: two angles are the full address; at the poles the turn changes nothing.

## What is already in the book and what to add

Based on `resources/js/pages/qubit/content/ru.ts`.

**Stays as is**

- The introduction with the coin and the refusal of the phrase “both zero and one at once”.
- The scene: bit → sphere → arrow → one question → “the arrow is yours”.
- The pictures “Angle and odds” and “Two knobs”, the remark about 45° and 85/15.
- The summary about “two numbers and one bit” and three problems.

**Add**

- The names $\lvert0\rangle$ and $\lvert1\rangle$: in the first line of the scene (“zero on top, one at the bottom”) or right after it, as a separate paragraph with the read-aloud form and the caveat “this is not the number zero”.
- The names $\lvert+\rangle$ and $\lvert-\rangle$: after the scene line about “one question”, when the reader has already seen the arrow on the equator. The scene currently does not show the equator separately — a line “arrow on the equator, answers half and half” is needed.
- The letters $\theta$ and $\varphi$: in the pictures “Angle and odds” and “Two knobs” the tilt and turn already exist as words and sliders; add one paragraph each, “this angle is denoted by the letter…”, and labels on the pictures' axes.
- The address table of the four points.
- A bet before the arrow on the equator and a bet before the turn slider (currently the text immediately says the odds don't budge).
- The margin note “the sphere is a map, not the shape of the qubit”.
- Check questions after the sections; the problems “Where is the arrow” and “Address”.

**Rearrange**

- Remove the sidebar `angle.math` (“the chance of zero equals cos²(θ/2)…”) from chapter 1: per the [[Formula ladder]] it is step 8, and it is unfolded in the main text of chapter 2. In its place here stays the promise: “we will find the rule in the next chapter”.
- Keep the phrase `angle.after` about “a coin with an off-center center of mass”, but check it against chapter 2: there the coin under the palm becomes the main contrast, and the two coin images must not conflict.
- Problem “East and west”: replace “east” and “west” with $\lvert+\rangle$ and $\lvert-\rangle$, or keep the words and add the names in parentheses.

## To verify

- **Simplification: “a qubit is an arrow on a sphere”.** True for a single qubit not linked to others. A qubit from an entangled pair has no arrow of its own (chapter 8), and a “noisy” qubit has an arrow shorter than the radius (chapter 14). In chapter 1 we keep silent about this.
- **Simplification: the odds are given without the rule.** The numbers in the tilt table are taken from $\cos^2\tfrac{\theta}{2}$ and recomputed: $37^\circ\to90\,\%$ (exactly $36.87^\circ$), $45^\circ\to85.4\,\%$, $60^\circ\to75\,\%$, $120^\circ\to25\,\%$. The formula itself is not shown in chapter 1.
- **Which point of the equator is $\lvert+\rangle$.** By common convention it is the point on the $x$ axis, and $\varphi$ is measured from it. Needs checking against the scene: where the $x$ axis points in `widgets/qubit-stage`, in which direction $\varphi$ grows in the top view, and whether this matches the “east” of the problem. For Hebrew the scene is mirrored — check that the labels $\lvert+\rangle$ and $\lvert-\rangle$ do not swap meaning as a result.
- **Degrees or radians.** The book uses degrees, and for chapters 1–3 this is more convenient. In chapter 4 (phase, $S$ and $T$ as “a quarter and an eighth of a turn”) decide whether we stay in degrees and fractions of a turn. Here radians are mentioned once in the sidebar.
- **The word “superposition” is not introduced in chapter 1** — my decision. Without the sum notation it would mean only “the arrow is not at a pole”, which is an empty definition. The word arrives in chapter 2 together with the plus between $\lvert0\rangle$ and $\lvert1\rangle$. If it is decided to introduce it earlier, the place is after the section “From two points to a sphere”.
- **Two more named equator points** ($\lvert i\rangle$ and $\lvert-i\rangle$ in Wong) are not named in chapter 1: their names contain the letter $i$, which the book postpones to the sidebar of chapter 4.
- **Dirac and “bra-ket”.** In Wong (2.2.1) the notation is called Dirac notation; that Dirac himself coined the words bra and ket is from memory, not checked against a source.
- **The name “Bloch sphere”** (after Felix Bloch) — from memory; the reviewed notes do not state the origin of the name.
- **“Usually between 470 and 530 zeros out of 1000”** — that is about two standard deviations ($\sqrt{1000\cdot0.25}\approx15.8$), i.e. about 95% of runs; computed.
- **Measurement is named in chapter 1 but not explained.** The scene line “you can ask the qubit only one thing” stays; what happens to the arrow after the answer, chapter 1 does not say. Make sure the ten answers in the scene come from ten freshly prepared arrows, otherwise the scene contradicts chapter 2.

## Sources

- [[Wong — one qubit]] — 2.2.1–2.2.2, pp. 74–79 — ket as a label without vectors; the order “poles → equator → named points → any point”; the closing frame “a qubit is any point of the sphere”. 2.4, pp. 90–96 — the angles $\theta$ and $\varphi$ as coordinates. Ex. 2.3, p. 79 — the problem “Where is the arrow”. 2.5, p. 97 — different carriers, the same information (margin note).
- [[Quantum Country]] — QCVC, “Connecting qubits to bits” — $\lvert0\rangle$ is a single symbol, like a digit, and it is not zero; “What does the quantum state mean?” — refusal of “simultaneously 0 and 1” without replacing it with another metaphor.
- [[Watrous — foundations]] — 1.1, pp. 4–6 — ket as a label “it is known for certain that $a$”; 1.2, p. 13 — a qubit as a bit that is allowed other states.
- [[de Wolf]] — §1.3, p. 7 — comparison of the qubit with the bit (only as a cross-check; his order is the reverse of ours).
- Our own: the switch unfolding into a sphere, the bets, the count “two numbers — one bit”, the comparison with latitude and longitude.
