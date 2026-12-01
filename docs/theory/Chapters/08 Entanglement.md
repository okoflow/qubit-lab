---
tags: [chapter]
number: 8
part: III. Many qubits
status: not written
---
# 8. Entanglement (Russian: «Запутанность»)

## Chapter question

Can you win a game more often than any agreed strategy allows?

The reader has no ready answer, because they are sure of the opposite: if two people cannot talk to each other, all they can do is agree in advance. The chapter shows a game in which the best agreed strategy wins 3 times out of 4, while the pair of qubits from the previous chapter wins about 85 times out of 100.

## Grounding

- The state $\tfrac{1}{\sqrt2}\lvert00\rangle+\tfrac{1}{\sqrt2}\lvert11\rangle$ from the circuit “$H$, then CNOT”; it has no two separate arrows, the sign $ad=bc$ does not hold (chapter 7).
- Order: left symbol — first qubit — top row (chapter 7).
- [[Measurement]] of one qubit of two: add up the chances, cross out the rest (chapter 7); [[CNOT]] and [[H gate]].
- Chance from the tilt of the arrow: $\cos^2\tfrac{\theta}{2}$ (chapter 2).
- A coin under the palm as the image of ordinary randomness (chapter 2).
- $\lvert+\rangle$, $\lvert-\rangle$ and the fact that $H$ turns them into $\lvert0\rangle$ and $\lvert1\rangle$ (chapters 1, 3, 4).

## What the reader takes away

1. An [[Entanglement|entangled]] pair ([[Bell states]]) is not two coins laid down the same way in advance: it answers in agreement at any tilt of the instruments.
2. In the game with a referee ([[CHSH game]]) any agreed strategy gives at most 75%, while an entangled pair gives about 85%. This is a measurable difference, and experiment has confirmed it.
3. Entanglement does not transmit messages: to each player the answers look like pure randomness; the correlation is visible only when the results are compared.

## Line of exposition

| Step | What is in the scene or picture | What we say | What notation appears |
| --- | --- | --- | --- |
| 1 | The circuit “$H$, CNOT”; the pair is carried to opposite ends of the screen — to Alice and Bob. 1000 measurements: the answers always match | Reminder: we have already made this pair; it has a name | $\tfrac{1}{\sqrt2}(\lvert00\rangle+\lvert11\rangle)$ — Bell state; the word “entanglement” |
| 2 | Next to it a second pair: a coin was tossed, the result written on two slips of paper and sent out in envelopes. Also always matches | No difference is visible so far. An honest question: is there one? | — |
| 3 | Rules of the game: a referee, two rooms, one question card each (0 or 1), one answer each | You must answer the same, except when both got a one — then differently | rules table |
| 4 | **Bet.** The reader picks Alice's and Bob's answers to each card (4 switches) and runs 1000 rounds | Try to come up with an agreed strategy that always wins | — |
| 5 | All 16 agreed strategies in a grid, each with its score; the maximum is 3 out of 4 | The four requirements cannot all be met at once; a shared coin does not help | 75% |
| 6 | One qubit and an instrument that can be tilted; probability bars | You can measure not only “up — down”: the instrument is tilted, and the chance is computed from the angle between the arrow and the instrument | $\cos^2\tfrac{\theta}{2}$ (already known) |
| 7 | A Bell pair, two instruments with a common tilt. **Bet:** will the answers match if both instruments are laid on their side? | They always match — at any common tilt | $\tfrac{1}{\sqrt2}(\lvert{+}{+}\rangle+\lvert{-}{-}\rangle)$ |
| 8 | The instruments are tilted differently, a slider for the angle between them; a match counter | The larger the angle between the instruments, the rarer the matches | chance of a match $\cos^2\tfrac{\delta}{2}$ |
| 9 | A clock face with four directions: two for Alice (0° and 90°), two for Bob (45° and −45°) | In three cases out of four the instruments are 45° apart, in the fourth 135° | $\cos^2 22.5^\circ\approx0.854$ |
| 10 | **Bet**, then 1000 rounds with a Bell pair; the score next to the best agreed strategy | About 854 wins versus 750 | 85% versus 75% |
| 11 | Only Alice's room: her answers in a row; meanwhile Bob turns his instrument | Whatever Bob does, Alice gets exactly equal numbers of zeros and ones | $\tfrac12$ |
| 12 | The two lists of answers are laid side by side — the matches light up | The correlation is visible only on comparison, and comparison goes by ordinary mail | — |
| 13 | In the margin: a timeline 1935 — 1964 — 1969 — 1972 — 1982 — 2015 — 2022 | The Einstein–Bohr debate was turned into an experiment, and the experiment was carried out | — |

## Formulas in order

### 1. The Bell state

$$\tfrac{1}{\sqrt2}\lvert00\rangle+\tfrac{1}{\sqrt2}\lvert11\rangle=\tfrac{1}{\sqrt2}\bigl(\lvert00\rangle+\lvert11\rangle\bigr)$$

- **Aloud:** “one over the square root of two, in brackets ket zero-zero plus ket one-one”.
- **Symbols:** all familiar; the common factor is taken outside the bracket.
- **Scene:** the circuit “$H$, CNOT”, bars at 50% and 50%, spheres without arrows.
- **In plain words:** both will answer the same, but nobody, including the qubits themselves, “knows” in advance how.
- **Example:** out of 1000 measurements about 500 times 00 and 500 times 11; 01 and 10 never.

A state that cannot be written with $\otimes$ as “the first next to the second” is called entangled. The check is the sign from chapter 7: $ad=\tfrac12$, $bc=0$.

### 2. Rules of the game

| Alice's card | Bob's card | Win if the answers are |
| --- | --- | --- |
| 0 | 0 | the same |
| 0 | 1 | the same |
| 1 | 0 | the same |
| 1 | 1 | different |

- **In plain words:** “answer the same; if both got a one, answer differently”. Each sees only their own card.
- **Example:** the agreed strategy “we always answer 0” wins in the first three rows and loses in the fourth: 3 out of 4.

### 3. The ceiling of an agreed strategy: 75%

An agreed strategy is four answers chosen in advance: $A_0$, $A_1$ (what Alice says to card 0 and to card 1) and $B_0$, $B_1$ (the same for Bob). To always win you need

$$A_0=B_0,\qquad A_0=B_1,\qquad A_1=B_0,\qquad A_1\neq B_1.$$

- **Aloud:** “A zero equals B zero…”.
- **Symbols:** $A_0$ is Alice's answer to card 0; the subscript is the card number; $\neq$ means “not equal”.
- **Scene:** four switches and a grid of 16 agreed strategies.
- **In plain words:** the first three equalities imply that all four answers are the same, and the fourth does not allow this. At least one row of the four loses.
- **Example:** $B_1=A_0=B_0=A_1$, so $A_1=B_1$ — a contradiction. The best score is $\tfrac34=75\,\%$.

### 4. A Bell pair with tilted instruments

$$\tfrac{1}{\sqrt2}\bigl(\lvert00\rangle+\lvert11\rangle\bigr)=\tfrac{1}{\sqrt2}\bigl(\lvert{+}{+}\rangle+\lvert{-}{-}\rangle\bigr)$$

- **Aloud:** “ket plus-plus plus ket minus-minus”.
- **Symbols:** $\lvert{+}{+}\rangle$ means both qubits are in $\lvert+\rangle$, that is, $\lvert+\rangle\otimes\lvert+\rangle$.
- **Scene:** both instruments laid on their side, the answers match.
- **In plain words:** the same state can be read both “vertically” and “horizontally” — and either way the answers are the same.
- **Example (check by expanding brackets):** $\lvert{+}{+}\rangle=\tfrac12(\lvert00\rangle+\lvert01\rangle+\lvert10\rangle+\lvert11\rangle)$, $\lvert{-}{-}\rangle=\tfrac12(\lvert00\rangle-\lvert01\rangle-\lvert10\rangle+\lvert11\rangle)$; the sum is $\lvert00\rangle+\lvert11\rangle$, the terms 01 and 10 canceled each other.

### 5. The chance of a match

$$P_{\text{match}}=\cos^2\frac{\delta}{2}$$

- **Aloud:** “the chance of a match equals cosine squared of half delta”.
- **Symbols:** $\delta$ is the angle between Alice's instrument and Bob's instrument on the sphere; $P$ is the chance (probability).
- **Scene:** a slider for the angle between the instruments, a match counter.
- **In plain words:** this is the formula from chapter 2. Once Alice has her answer, Bob's arrow lines up along Alice's instrument; then Bob measures an ordinary arrow tilted by $\delta$ to his instrument.
- **Example:** $\delta=0$ — 100%; $\delta=45^\circ$ — $\cos^2 22.5^\circ\approx0.854$; $\delta=90^\circ$ — 50%; $\delta=135^\circ$ — $\cos^2 67.5^\circ\approx0.146$; $\delta=180^\circ$ — 0%.

### 6. Strategy and score

Alice: card 0 — instrument up ($0^\circ$), card 1 — on its side ($90^\circ$, toward $\lvert+\rangle$). Bob: card 0 — $45^\circ$, card 1 — $-45^\circ$ (to the other side of vertical).

| Cards | Alice's instrument | Bob's instrument | Angle $\delta$ | Answers needed | Chance of winning |
| --- | --- | --- | --- | --- | --- |
| 0, 0 | $0^\circ$ | $45^\circ$ | $45^\circ$ | the same | $\cos^2 22.5^\circ\approx0.854$ |
| 0, 1 | $0^\circ$ | $-45^\circ$ | $45^\circ$ | the same | $\approx0.854$ |
| 1, 0 | $90^\circ$ | $45^\circ$ | $45^\circ$ | the same | $\approx0.854$ |
| 1, 1 | $90^\circ$ | $-45^\circ$ | $135^\circ$ | different | $1-\cos^2 67.5^\circ\approx0.854$ |

$$\cos^2 22.5^\circ=\frac{2+\sqrt2}{4}\approx0.8536$$

- **In plain words:** in each of the four rows the chance is the same, about 85%. No row loses for certain — unlike an agreed strategy.
- **Example:** over 1000 rounds, 854 wins on average; the best agreed strategy gets 750.

### 7. What one player sees

$$\tfrac12\cos^2\tfrac{\delta}{2}+\tfrac12\Bigl(1-\cos^2\tfrac{\delta}{2}\Bigr)=\tfrac12$$

- **Symbols:** the first term is “Bob got 0 and Alice matched”, the second “Bob got 1 and Alice did not match”; both give Alice the answer 0.
- **Scene:** the list of Alice's answers for any position of Bob's instrument.
- **In plain words:** Alice's chance of zero is exactly one half, wherever Bob turned his instrument and whether he measured at all.
- **Example:** at $\delta=45^\circ$: $0.5\cdot0.854+0.5\cdot0.146=0.5$.

## Theory

### A pair that answers the same

[scene: the circuit “$H$, CNOT”; the finished pair is carried apart — the top qubit goes to Alice, the bottom one to Bob]

At the end of the previous chapter we got a strange state:

$$\tfrac{1}{\sqrt2}\bigl(\lvert00\rangle+\lvert11\rangle\bigr).$$

It has a name — the Bell state, after the physicist John Bell. Let's recall what we know about it. The qubits always answer the same. They have no separate arrows: the pair cannot be written as “the first next to the second”. Such states are called entangled, and the phenomenon itself entanglement.

Let's give the first qubit to Alice and the second to Bob, and let them travel even to different cities. The pair will remain a pair. Alice measures her qubit and sees, say, a one. From that moment she knows what Bob will see.

It sounds like a miracle. But let's not rush.

### How is this better than a coin?

[scene: a coin is tossed, the result is written on two slips of paper, the slips travel in envelopes to Alice and Bob]

Let's toss a coin, write the result on two slips of paper, and send them out in envelopes. Alice opens her envelope — and immediately knows what is in Bob's envelope. The answers are random and always match. No quantum physics.

At this point almost everyone thinks: so it's the same with qubits — they simply “agreed” in advance. This is a reasonable guess. Einstein defended it. And as long as we measure the qubits in the ordinary way, a Bell pair really cannot be told apart from two slips of paper.

To see the difference, we need a task where the slips lose.

### The game with a referee

[picture: a referee, two closed rooms, cards and answers]

Alice and Bob play as one team. Before the game they can agree on anything they like. Then they are taken to separate rooms, and they can no longer talk. The referee gives each a card: it has 0 or 1 on it, chosen at random. Each answers with one symbol, 0 or 1.

The winning rule: **the answers must match. But if both got card 1, the answers must differ.**

The difficulty is that Alice does not see Bob's card, and Bob does not see Alice's.

[scene: four switches — what Alice answers to 0 and to 1, what Bob answers; a “1000 rounds” button]

Try to find an agreed strategy that always wins. Place your bet: will it work?

It won't. Here is why. An agreed strategy is four answers chosen in advance: $A_0$ and $A_1$ for Alice (to card 0 and to card 1), $B_0$ and $B_1$ for Bob. To win in all four cases you need

$$A_0=B_0,\qquad A_0=B_1,\qquad A_1=B_0,\qquad A_1\neq B_1.$$

The first three equalities imply that all four answers are the same. Then the fourth condition is violated. At least one case out of four is lost, and the best possible score is 3 out of 4, that is, 75%. That is what, for example, the agreed strategy “we always answer 0” gives.

Maybe the coin slips will help? No. The coin only chooses which agreed strategy to use in this round. Each wins at most 75% of the time, so their mixture does too.

### The instrument can be tilted

Now let's give the players a Bell pair. But first, one new skill.

[scene: one qubit and a frame-shaped instrument that can be tilted]

Until now a measurement asked the arrow: “up or down?”. The instrument can be tilted to ask: “along me or against me?”. The chance is computed by the same formula from chapter 2, only $\theta$ is now the angle between the arrow and the instrument: $\cos^2\tfrac{\theta}{2}$. [more detail: tilting the instrument is the same as rotating the arrow with a gate the other way and measuring as usual]

[scene: a Bell pair, two instruments; first both tilt together]

Let's lay both instruments on their side. Bet: will the answers match now? They match, and again always. And at any other common tilt too. The same state can be written with $\lvert+\rangle$ and $\lvert-\rangle$:

$$\tfrac{1}{\sqrt2}\bigl(\lvert00\rangle+\lvert11\rangle\bigr)=\tfrac{1}{\sqrt2}\bigl(\lvert{+}{+}\rangle+\lvert{-}{-}\rangle\bigr).$$

[more detail: expand the brackets on the right — the terms 01 and 10 cancel each other]

Now this is strange. A slip of paper holds one answer to one question. A Bell pair answers any question in agreement.

Now let's tilt the instruments differently. Let the angle between them be $\delta$. When Alice gets her answer, Bob's qubit becomes an ordinary arrow pointing along Alice's instrument. It is tilted by $\delta$ to Bob's instrument. So

$$P_{\text{match}}=\cos^2\frac{\delta}{2}.$$

The further apart the instruments are, the less often the answers match.

### 85% instead of 75%

[picture: a semicircle with four directions — two for Alice, two for Bob]

Here is the strategy. For card 0 Alice sets her instrument vertical, for card 1 on its side, at $90^\circ$. For card 0 Bob tilts his instrument by $45^\circ$, for card 1 by $45^\circ$ to the other side. Each tells the referee what the instrument showed.

Let's count the angles. In three cases out of four the instruments are $45^\circ$ apart, and the answers match with chance $\cos^2 22.5^\circ\approx0.854$. These are exactly the cases where they need to match. In the fourth, when both have card 1, the instruments are $135^\circ$ apart. The answers match with a chance of only $0.146$ — and here they need to differ. The chance of winning is again $0.854$.

[scene: 1000 rounds; the Bell pair's score next to the score of the best agreed strategy]

The result: about 85 wins out of 100 versus 75. The difference is small, but no agreed strategy can cover it: we proved the 75% ceiling. So a Bell pair is not slips of paper with answers written in advance. It has no answers written in advance.

[in the margin: quantum physics does not give more than 85% either — this ceiling has also been proved.]

### Why this is not a telegraph

If Bob's qubit “finds out” what Alice did, couldn't messages be sent faster than light this way? No, and here is what prevents it.

[scene: only Alice's room; off-screen Bob turns his instrument]

Look at Alice's answers alone. Zeros and ones come equally and without any order. This will be so wherever Bob turned his instrument and whether he measured at all. From her answers Alice can learn nothing about Bob, and Bob nothing about her.

The correlation appears only when the two lists are laid side by side. And for that the lists must be sent in the ordinary way — no faster than light.

[in the margin: history. In 1935 Einstein, Podolsky and Rosen claimed that the quantum description is incomplete: particles must have predetermined answers. In 1964 John Bell showed that this can be tested by experiment. In 1969 Clauser, Horne, Shimony and Holt devised a convenient test — our game grew out of it; the first experiment was carried out in 1972. For such experiments Alain Aspect, John Clauser and Anton Zeilinger received the 2022 Nobel Prize.]

## Check questions

**A pair that answers the same**
- What is the state $\tfrac{1}{\sqrt2}(\lvert00\rangle+\lvert11\rangle)$ called? — The Bell state.
- Does a qubit from a Bell pair have its own arrow? — No.
- Alice saw a one. What will Bob see with the same measurement? — A one.

**How is this better than a coin**
- Can an ordinary measurement tell a Bell pair apart from two identical slips of paper? — No.

**The game with a referee**
- For which cards must the players' answers differ? — When both are ones.
- What fraction of rounds does the best agreed strategy win? — Three quarters.
- Does a shared coin help win more than 75%? — No.

**The instrument can be tilted**
- Both instruments are tilted the same way. How often do the Bell pair's answers match? — Always.
- The angle between the instruments is $90^\circ$. What is the chance of a match? — 50%.
- Which formula gives the chance of a match at angle $\delta$? — $\cos^2\tfrac{\delta}{2}$.

**85% instead of 75%**
- What is the angle between the instruments when both got card 1? — $135^\circ$.
- How many rounds out of a hundred does a Bell pair win on average? — About 85.

**Why this is not a telegraph**
- What do Alice's answers look like if you don't see Bob's? — Random, half and half.
- What is needed to notice the correlation between the answers? — Compare the two lists.

## Misconceptions

| What people think | What is actually true | Where in the chapter we dispel it |
| --- | --- | --- |
| Entangled qubits simply “agreed” in advance, like two identical slips of paper | Answers written in advance give at most 75% in the game; a Bell pair gives 85% | Sections “How is this better than a coin?” and “85% instead of 75%” |
| Alice's qubit is in the state $\lvert00\rangle$, Bob's in $\lvert11\rangle$ (or “half of the sum each”) | Half of a pair has no state-arrow of its own; the notation refers to the pair as a whole | First section, spheres without arrows |
| Measure one — the other instantly receives a signal | The second player's chances stay 50/50 whatever the first does; there is no signal | Section “Why this is not a telegraph” |
| Entanglement lets you communicate faster than light | The correlation is visible only on comparison, and comparison goes over an ordinary channel | Same place |
| A Bell pair lets you always win | Only about 85%; this is also a ceiling | Margin note in the section about 85% |
| Einstein thought quantum mechanics was wrong | He thought it incomplete: the predictions are right, but something else must stand behind them | History note |
| Bell experiments proved that particles influence each other at a distance | They ruled out the combination “answers are predetermined and everything influences only its neighbors”; which of the two parts to drop, the experiment does not say | History note, “To verify” |
| Entanglement is a rare, fragile miracle that is hard to create | Two gates make it: $H$ and CNOT | First section, reference to chapter 7 |

## Problems

1. **Beat the referee without qubits.** Given: four switches ($A_0$, $A_1$, $B_0$, $B_1$), 1000 rounds. Do: find all agreed strategies scoring 75% and make sure there is none better (a grid of 16 options). Understand: the ceiling is not bad luck but a contradiction among the four requirements.
2. **Matches by angle.** Given: a Bell pair, Alice's instrument vertical, Bob's instrument with a slider. Do: before the experiment, state the chance of a match at $60^\circ$ (75%), $90^\circ$ (50%), $120^\circ$ (25%); check with 1000 measurements each. Understand: the formula $\cos^2\tfrac{\delta}{2}$ and its connection to chapter 2.
3. **Pick the angles.** Given: the game with a Bell pair, four sliders — two instrument positions for each player. Do: get a score above 80%. Understand: you need three “close” pairs of directions and one “far” one; the best angles are $0^\circ$, $90^\circ$ and $\pm45^\circ$.
4. **Telegraph.** Given: Bob wants to send Alice one bit by choosing how to tilt his instrument (or not measuring at all); they have 1000 pairs. Alice sees only her own answers. Do: try to guess from Alice's list what Bob chose. Understand: the fraction of zeros for Alice is always about 50%; there is no signal.
5. **Another pair.** Given: a circuit that prepares $\tfrac{1}{\sqrt2}(\lvert01\rangle-\lvert10\rangle)$ ($X$ on both qubits before “$H$, CNOT”). Do: make sure that at any common tilt of the instruments the answers are always different; play the previous strategy and see about 15% wins; fix it with one change (Bob answers the opposite) and get 85%. Understand: “always different” is just as strong a correlation as “always the same”. (The pair with the plus sign, $\tfrac{1}{\sqrt2}(\lvert01\rangle+\lvert10\rangle)$, does not work for this problem: with the previous angles it gives 50%.)

## To verify

- **Angle on the sphere and half the angle.** [[Formula ladder]] (step 21) and [[Contents]] say “$\cos^2$ of the angle between the measurement directions”. That is correct for angles in the amplitude notation ($\pi/8$ in Watrous and de Wolf). On the sphere the book uses, angles are twice as large, and the formula is $\cos^2$ of **half** the angle, as in chapter 2. Throughout this note the angles are sphere angles: $45^\circ$ and $135^\circ$ between the instruments, $22.5^\circ=\pi/8$ under the cosine. The wording in the ladder should be fixed.
- **The strategy's score.** Checked with a script (enumerating outcomes for the state $\tfrac{1}{\sqrt2}(\lvert00\rangle+\lvert11\rangle)$, amplitude angles $0$, $\pi/4$ for Alice and $\pi/8$, $-\pi/8$ for Bob): in each of the four cases the chance of winning is $0.8536=\tfrac{2+\sqrt2}{4}$; Alice's chance of zero is $0.5$ in all cases. Enumerating the 16 agreed strategies: maximum 3 out of 4.
- **“Bob's arrow lines up along Alice's instrument.”** True for this state and for instruments tilted in one plane — the one passing through $\lvert0\rangle$, $\lvert1\rangle$, $\lvert+\rangle$, $\lvert-\rangle$. If Alice got the answer “against the instrument”, Bob's arrow lines up against it; this does not affect the chance of a match. For directions outside this plane (with a rotation $\varphi$) Bob's arrow lines up in the mirrored direction — in the scene the instruments' tilt must be restricted to one plane.
- **“Measurement along a tilted instrument”** is a new skill that is not in the formula ladder. In the chapter it is introduced with one scene and reduced to the formula from chapter 2. If tilting the instrument does not appear in chapters 2–4, this scene must be done especially carefully. Implementation in the simulator: rotate the qubit about the $Y$ axis by $-\delta$ and measure as usual.
- **Instantaneity.** The sentence “from that moment she knows what Bob will see” is about Alice's knowledge, not about an effect on Bob's qubit. Wording like “Bob's qubit changes instantly” is better avoided in the main text; in the telegraph section the word “finds out” is in quotes.
- **What exactly is refuted.** The experiments rule out theories where answers are predetermined **and** influence does not travel faster than light, both at once (“local realism”). Nonlocal hidden-variable theories (pilot wave) are not ruled out. The main text says it cautiously: “it has no answers written in advance” is a simplification that presupposes no communication; a caveat in the margin should be kept.
- **Problem 5.** For $\tfrac{1}{\sqrt2}(\lvert01\rangle-\lvert10\rangle)$ the chance of a match equals $\sin^2\tfrac{\delta}{2}$ (computed by hand: the match amplitude is $\tfrac{1}{\sqrt2}\sin$ of the difference of the angles), hence $1-0.854=0.146$ with the previous strategy. For $\tfrac{1}{\sqrt2}(\lvert01\rangle+\lvert10\rangle)$ the chance of a match depends on the sum of the angles, and the same strategy gives exactly 50%.
- **The 85% ceiling** (Tsirelson's bound): the fact is correct; the year of publication (1980) is not verified and is not included in the text.
- **History, checked by web search:** EPR — 1935, Physical Review; Bell — 1964, the paper “On the Einstein Podolsky Rosen paradox”, journal Physics, vol. 1, p. 195; Clauser, Horne, Shimony, Holt — 1969; Freedman and Clauser — 1972, Phys. Rev. Lett. 28, 938; Aspect's experiments switching the instruments while the photons were in flight — 1982; three “loophole-free” experiments (Delft, NIST, Vienna) — 2015; the 2022 Nobel Prize in Physics — Aspect, Clauser, Zeilinger. Links: https://physicstoday.aip.org/news/demonstrations-of-quantum-entanglement-earn-the-2022-nobel-prize-in-physics , https://www.quantamagazine.org/pioneering-quantum-physicists-win-nobel-prize-in-physics-20221004/ , https://amp.spie.org/news/6293-testing-quantum-theory-in-a-photon-pair-experiment , https://en.wikipedia.org/wiki/Bell_test . Primary sources (the papers themselves) were not opened.
- **The game and the original experiment.** In 1969 it was an inequality for averages ($S\le2$ versus $2\sqrt2$), not a game; the game formulation appeared later. The sentence “our game grew out of it” takes this into account. Who first wrote it as a game is not verified.
- **The names Alice and Bob** have not appeared in the book before this chapter; they are introduced here without explanation, as the players' names.
- **Counting “85 out of 100”.** The exact value is 85.36%; “about 854 out of 1000” and “about 85 out of 100” are consistent.

## Sources

- [[Watrous — foundations]] — lesson 4, pp. 94–95 (two matching coins versus a Bell pair; the honest admission that by simple signs they are indistinguishable), pp. 107–111 (the game with a referee: rules as a table, the 3/4 ceiling, randomness does not help), pp. 118–122 (geometry: angles and $\cos^2$ of the difference), pp. 35, 50 (partial measurement does not transmit a signal).
- [[de Wolf]] — §1.3 and footnote 9 (a shared coin as the right grounding for the pair), §17.1 (the two-step move “the coin explains everything → a game where it doesn't”; the caveat about the combination “locality and realism”), §17.2 (the ceiling via four incompatible equalities; the quantum strategy via a single angle $\pi/8$). The text was not translated; the order of reasoning was taken.
- [[Wong — many qubits and algorithms]] — §6.1 (entanglement via measuring one qubit), §6.2.1 (EPR: what was claimed), §6.2.5 (notation with $\lvert{+}{+}\rangle$ and $\lvert{-}{-}\rangle$; a failed attempt to send a message — problem 4), §6.2.4 (caveats about the experiments).
- [[Quantum Country]] — QCVC (the pair as the result of the $H$ + CNOT circuit, not as a definition); QM (part of a pair has no state of its own).
- Our own: translating the angles onto the sphere and deriving the chance of a match from the formula of chapter 2; problem 5; picking angles with sliders (problem 3).
