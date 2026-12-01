---
tags: [chapter]
number: 13
part: V. Reality
status: not written
---
# 13. What it is made of (Russian: «Из чего это сделано»)

## Chapter question

**Why does a qubit live in a refrigerator?** For twelve chapters the qubit was an arrow on a sphere, and a gate was a rotation. The reader has not a single clue for guessing what the arrow is actually made of, what turns it, and why this takes a setup colder than open space. The answer “it's more reliable that way” won't do: we need to show that at room temperature there simply is no qubit.

## Grounding

- [[Qubit]]: an arrow on a sphere, with poles $\lvert0\rangle$ and $\lvert1\rangle$ (chapter 1).
- [[Measurement]] gives only 0 or 1; chances are found from a thousand repeats (chapter 2).
- A gate is a rotation of the arrow: [[X gate]] is half a turn, [[H gate]], [[Z gate]] (chapter 3); [[Y, S, T gates]] (chapter 4).
- [[CNOT]] links two qubits; a [[Quantum circuit]] in several rows (chapter 7).
- [[Entanglement]], and the fact that the arrow cannot be peeked at without spoiling it (chapters 2, 8, 9).
- Grover's and Shor's algorithms need thousands and millions of gates in a row (chapters 11–12).

## What the reader takes away

1. A qubit on a chip is a tiny electrical circuit in which current oscillates; $\lvert0\rangle$ and $\lvert1\rangle$ are the two lowest energy levels of this oscillation. The cold is needed so that heat does not toss the qubit from level to level by itself.
2. A gate is a short microwave pulse: how long it lasts and how strong it is sets the rotation angle; the pulse's delay sets the axis. Readout is microwaves too: next to the qubit stands a “tuning fork” that rings slightly differently for 0 and 1.
3. A superconducting chip is not the only way. Ions, atoms, photons and spins in silicon hold the same $\lvert0\rangle$ and $\lvert1\rangle$; each approach has its own strength and its own trouble, and there is no clear winner.

## Line of exposition

The main scene is a scroll-driven spread: the camera descends along the cryostat's “chandelier” from the room to the chip. On the left is a thermometer with a logarithmic scale, on the right a counter of random flips of the arrow.

| Step | What is in the scene or picture | What we say (one sentence) | What notation appears |
| --- | --- | --- | --- |
| 1 | The arrow on the sphere from chapter 1, next to it a gilded “chandelier” of discs and tubes | Everything we have done so far, someone has to do in metal; here is what it looks like | — |
| 2 | **Bet.** Three cards: open space, Antarctica in winter, the bottom of this setup | Where is it coldest? Choose, then we'll go down and check | — |
| 3 | Top of the chandelier, 300 K. The arrow inside the chip thrashes: the flip counter goes off the scale | At room temperature heat pushes the qubit harder than we do | number: a qubit frequency of about 5 GHz corresponds to a temperature of about 0.24 K |
| 4 | The first disc, about 50 K; the second, about 4 K. The cables get thinner, “silencers” appear on them | Each disc is a stage: it stops the heat coming down from above along the walls and wires | stage figures (table in “Theory”) |
| 5 | At about 4 K the aluminum track on the chip is still gray; below 1 K it “lights up” blue | Below roughly one kelvin the metal stops resisting current; without this the oscillation would die out at once | the word “superconductor” |
| 6 | Stages 0.9 K and 0.1 K; then the mixing chamber, 0.01–0.02 K. Flip counter: a few per million | We're at the bottom: here it is 20,000 times colder than the room, and the qubit is finally quiet. Answer to the bet: space is warmer | — |
| 7 | The chip up close: a cross-shaped capacitor and a junction. Next to it a ladder of energy levels: an ordinary circuit has equal steps, the qubit unequal ones | The two lowest steps are $\lvert0\rangle$ and $\lvert1\rangle$; unequal steps are needed so that a pulse does not kick the qubit up to the third | $\lvert0\rangle$, $\lvert1\rangle$ as energy levels (notation already known) |
| 8 | **Reader action (gold).** A “pulse duration” slider; the arrow on the sphere turns while the pulse is on | A gate is a pulse: hold it longer and the arrow goes further; half a turn is $X$ | $X$, $H$ (notation already known) |
| 9 | A second slider, “pulse delay”: the rotation axis changes. A rotation about the vertical needs no pulse at all | The axis is set by the moment the pulse begins; $Z$, $S$ and $T$ are done simply by shifting the timing reference | $Z$, $S$, $T$ (notation already known) |
| 10 | Two qubits and a coupling between them; the two-row circuit from chapter 7 | The two-qubit gate is the hardest: it is longer and errs more often than a single-qubit one | [[CNOT]] (notation already known) |
| 11 | Next to the qubit, a “tuning fork” resonator. A thousand readouts fall into two clouds of dots | The qubit is not touched directly: we listen to which note its neighbor rings at, and sometimes the clouds get confused | — |
| 12 | A stopwatch: the arrow in $\lvert1\rangle$ slides down to $\lvert0\rangle$ by itself | Even at the bottom a qubit lives tens of millionths of a second; everything has to be done within that time | the symbol $T_1$ (in detail in chapter 14) |
| 13 | Four window cards: ions in a trap, atoms in laser “tweezers”, photons on a chip, an electron in silicon | This is not the only path; let's compare honestly, without naming a winner | — |
| 14 | Summary line: the same circuit on any of the five carriers | From the point of view of information they are all the same thing: two distinguishable states | — |

## Formulas in order

**No new notation in this chapter** (decision from [[Contents]] and [[Formula ladder]]). All that is needed is numbers with units and the gate names already known. The numbers that appear in the text, and how they were obtained:

| Number | Where from | How to say it |
| --- | --- | --- |
| qubit frequency about 5 GHz (typically 3–6 GHz) | Krantz 2019; Kjaergaard 2020 | “the current in the circuit oscillates five billion times a second” |
| 5 GHz ↔ 0.24 K | own conversion: the energy of one “step” of the oscillation divided by Boltzmann's constant, $6.63\cdot10^{-34}\cdot5\cdot10^{9}/1.38\cdot10^{-23}\approx0.24$ K | “heat starts to interfere already at a quarter of a kelvin”; the formula does not go into the text |
| operating temperature 10–20 mK | Krantz 2019 (≈ 20 mK), Kjaergaard 2020 (≈ 10 mK) | “a hundredth of a degree above absolute zero” |
| 300 K / 0.015 K = 20,000 | own calculation | “twenty thousand times colder than the room” |
| chance of random excitation at 20 mK: about 6 per million | own calculation: $0.24/0.02=12$, $e^{-12}\approx6\cdot10^{-6}$ | only a number on the scene's counter; no formula |
| $68\ \text{µs}/40\ \text{ns}\approx1700$ | $T_1$ of the Willow chip and the CZ gate duration from the review | “during a qubit's life about a thousand gates can be run” |

In one sentence, as decided: **[[Universal gate set]]**: any circuit can be built to arbitrary precision from just three gates, $H$, $T$ and CNOT ([[Wong — one qubit]], 4.6). Add in the margin: on a chip the “native” gates are different (a quarter turn by pulse, a timing shift and one two-qubit gate), and a program translates the circuit into them.

## Theory

Draft of the chapter text on how [[Hardware]] works.

### The descent

Let's open the door. Inside is not a box with a microchip but something like an upside-down chandelier: several gilded discs one below the other, with tubes and hundreds of thin cables between them. This is a cryostat, a refrigerator in which each next disc is colder than the one before. The chip with the qubits hangs at the very bottom.

[scene: scrolling moves the camera from top to bottom; thermometer on the left, counter of random arrow flips on the right]

Before we go down, place your bet. Where is it colder: in open space, in Antarctica in winter, or on the bottom disc of this chandelier?

At the top is an ordinary room, about 300 kelvins. A kelvin is a degree counted from the lowest possible temperature: zero kelvins is as cold as it gets. We go down stage by stage.

| Stage | Approximate temperature | What happens here |
| --- | --- | --- |
| room | 300 K | instruments that make the pulses and listen to the response |
| first disc | about 50 K (35 K in the measured setup) | stops heat from the walls |
| second disc | about 4 K (2.85 K) | liquid helium is here already; amplifiers sit here |
| still | about 0.9 K | light helium is pumped out |
| cold plate | about 0.1 K | the last protection before the bottom |
| mixing chamber | 0.01–0.02 K | the chip hangs here |

The numbers in parentheses and those below 1 K come from a paper by engineers at ETH Zurich, who measured their setup stage by stage (Krinner et al., 2019).

[margin note: how hundredths of a kelvin are reached. In the bottom mixing chamber two kinds of helium, light and heavy, are mixed. Light helium, passing into the heavy one, takes heat away, roughly the way evaporating water cools the skin. Hence the name: dilution refrigerator.]

We're at the bottom. Here it is about twenty thousand times colder than the room. And colder than open space: there it is about 2.7 kelvins. Almost everyone bets on space.

### Why so cold

There are two reasons, and both are simple.

The first. A qubit has two states, $\lvert0\rangle$ and $\lvert1\rangle$, and they differ in energy: $\lvert1\rangle$ is slightly higher. Heat is random jostling. If the jostling is stronger than the difference between $\lvert0\rangle$ and $\lvert1\rangle$, the qubit jumps up and down by itself, and the arrow thrashes about without our involvement. For this kind of qubit the difference is very small: heat matches it already at a quarter of a kelvin. So we need to go much lower. At the bottom of the cryostat a random jump up happens a few times per million.

[picture: a temperature slider; at 4 K the arrow trembles, at 0.02 K it stands still]

The second. The chip is made of a metal that becomes a superconductor when cooled: current flows in it without losses. In an ordinary wire an oscillation of current dies out instantly, like sound in cotton wool. In a superconductor it lives long enough for us to work with it.

There is also a third difficulty, rarely mentioned: the wires. Every cable from above is a pipe through which the room's thermal noise flows down. That is why silencers are placed on the stages. In the same setup the signal on its way down is weakened a million times: a hundred times on each of three stages. We muffle our own commands so that heat does not come along with them.

### What a qubit on a chip is

Let's look at the chip magnified. The qubit is not an atom and not an electron. It is an electrical circuit the size of a speck of dust, visible in an ordinary microscope: a metal pad and a tiny junction.

The current in such a circuit swings back and forth like a pendulum, about five billion times a second. The oscillation has energy levels, the steps of a ladder. The lowest one is called $\lvert0\rangle$, the next one $\lvert1\rangle$.

Now here's the strange part: an ordinary circuit has steps of equal height. Push it from $\lvert0\rangle$ to $\lvert1\rangle$, and the same push will send it to the third, the fourth, and no qubit comes out. The junction saves the day: two superconductors separated by an extremely thin layer of insulator. It makes the steps unequal: the second is slightly lower than it should be. Now a push tuned to the first step has no effect on the second. Such a qubit is called a transmon.

[picture: two ladders side by side, equal and unequal; $\lvert0\rangle$ in blue, $\lvert1\rangle$ in magenta]

### What turns the arrow

In chapter 3 a gate was a rotation. Now we can see what makes it: a short microwave pulse. These are the same waves as in a kitchen oven and a phone, only very weak and precisely measured out.

[scene: “pulse duration” slider; while the pulse is on, the arrow turns]

Try it. The pulse is on, and the arrow turns. Hold it long enough to get half a turn: that is $X$. Half as long gives a quarter turn. The rotation axis is set by the moment the pulse begins. And a rotation about the vertical axis, that is $Z$, $S$ and $T$, needs no pulse at all: it is enough to shift the timing reference for all following pulses.

One gate takes tens of billionths of a second. A two-qubit gate is harder: two circuits must be coupled for an instant without touching the third step. It is longer and errs more often. On Google's Willow chip a single-qubit gate errs 3–4 times per 10,000, a two-qubit gate about 33 times per 10,000 (Google data, 2024).

[margin note: any circuit can be built to arbitrary precision from just three gates, $H$, $T$ and CNOT. Such a set is called universal.]

### How the answer is read

A qubit cannot be measured directly: any instrument would heat it. So next to each qubit stands a second circuit, a resonator. It is like a tuning fork: it rings at its own note. The note shifts slightly depending on whether the qubit is in $\lvert0\rangle$ or $\lvert1\rangle$. We send a weak wave to the tuning fork, listen to the response, and from the note learn what was in the qubit.

[picture: a thousand readouts, two clouds of dots, blue and magenta; where the clouds overlap, the readout errs]

The response is very weak, and on its way up it is amplified at every stage. And it is not flawless: on the same chip readout errs about 8 times per 1000.

### How much time we have

Even at the bottom of the cryostat a qubit is not eternal. Put the arrow in $\lvert1\rangle$ and wait: after tens of millionths of a second it slides down to $\lvert0\rangle$ by itself. For Willow this time averages about 68 microseconds. A gate is a thousand times shorter, so during a qubit's life about a thousand gates can be run. Shor's algorithm needs millions. What to do about it is in the next chapter: there this sliding gets a name ([[Decoherence]]), and a remedy is found against it.

### Other ways

The superconducting circuit is the best-known qubit, but not the only one.

[picture: five window cards]

| Carrier | What serves as $\lvert0\rangle$ and $\lvert1\rangle$ | Strength | Trouble |
| --- | --- | --- | --- |
| superconducting circuit | two levels of a current oscillation | fast gates, made like microchips | short-lived, needs a cryostat, only nearby neighbors |
| ions in a trap | two levels of a charged atom | the most accurate gates; any ion can reach any other | gates thousands of times slower |
| neutral atoms | two levels of an atom in laser “tweezers” | thousands of identical atoms, live for seconds | slow gates and readout, atoms get lost |
| photons | properties of a particle of light | almost noiseless, travel through fiber | lost along the way, two photons are hard to make interact |
| spins in silicon | “up” or “down” of an electron | made in microchip factories, long-lived | few qubits so far |

Ions are all identical by nature, while circuits on a chip are slightly different, like two bells from the same workshop. On the other hand, a circuit acts in billionths of a second, an ion in millionths. Who will win is unknown. Perhaps no single one.

From the point of view of information they are all the same thing: two distinguishable states. That is why for twelve chapters we could do without knowing what the arrow is made of.

## Check questions

**The descent**
- Where is it colder: in open space or at the bottom of the cryostat? — At the bottom of the cryostat.
- Roughly how many times colder than the room is the bottom of the cryostat? — Twenty thousand.
- Why are silencers placed on the cables? — To keep out thermal noise.

**Why so cold**
- What does heat do to a qubit if it is stronger than the difference between $\lvert0\rangle$ and $\lvert1\rangle$? — It flips it on its own.
- What does a superconductor give the current oscillation? — It does not die out at once.

**The qubit on a chip**
- How do $\lvert0\rangle$ and $\lvert1\rangle$ differ on a chip? — In the energy of the oscillation.
- Why are the energy steps made unequal? — So as not to land on the third.
- Is a transmon qubit an atom? — No, an electrical circuit.

**Gates and readout**
- What makes the $X$ gate on a chip? — A microwave pulse.
- Which gate errs more often: on one qubit or on two? — On two.
- How is a qubit's state learned without touching it? — From the note of the neighboring resonator.

**Other ways**
- Which carrier has faster gates: the circuit or the ion? — The circuit.
- From the point of view of information, how do an ion and a circuit differ? — Not at all.

## Misconceptions

| What people think | How it really is | Where in the chapter we address it |
| --- | --- | --- |
| The cold is needed because the computer gets very hot, like a laptop processor | The chip hardly heats up. The cold is needed so that heat does not toss the qubit between $\lvert0\rangle$ and $\lvert1\rangle$, and so that the metal becomes a superconductor | “Why so cold” |
| A qubit is a single atom or a single electron | On a superconducting chip the qubit is a circuit visible in a microscope, made of billions of atoms; it becomes quantum thanks to the cold and superconductivity | “What a qubit on a chip is” |
| The big golden chandelier is the quantum computer itself | The chandelier is the refrigerator and wiring. The computer is a fingernail-sized chip at the very bottom | scene steps 1 and 7 |
| The colder the better, and it all comes down to the refrigerator | Below 10–20 mK there is almost no gain: what spoils the qubit is no longer heat but material defects and the wires | “How much time we have”; margin note |
| A gate is a part on the chip, like a transistor | A gate is an event: a pulse that arrived through a cable. The same junction performs all the gates one after another | “What turns the arrow” |
| All quantum computers work in a cryostat | Ions and atoms are held in vacuum with walls at room temperature, and cooled by laser | “Other ways” table |
| Whoever has more qubits is ahead | What matters more is how many gates can be done before the first error; 100 accurate qubits are more useful than 1000 noisy ones | “Other ways” table; bridge to chapters 14 and 15 |

## Problems

1. **Thermometer.** Given: a temperature slider from 300 K to 0.01 K and a counter of random flips of the arrow from $\lvert0\rangle$ to $\lvert1\rangle$. Do: find the temperature below which a flip happens less than once per thousand. Understand: the threshold is not “somewhere near zero” but at a definite place, about 0.035 K for a 5 GHz qubit (own calculation: $0.24/\ln1000$); a qubit with a higher frequency has a higher threshold.
2. **Measure out the pulse.** Given: the arrow in $\lvert0\rangle$, sliders for pulse duration and delay. Do: get $\lvert1\rangle$; then get the arrow on the equator; then turn it along the equator by a quarter turn without sending a single pulse. Understand: a gate is a measured pulse, and $Z$, $S$, $T$ are a timing shift.
3. **Overshoot.** Given: the same duration slider, but the pulse is too short and sharp; the qubit's third step is visible. Do: find the shortest duration at which less than 1% lands on the third step. Understand: a gate cannot be made arbitrarily fast; the unequal but close steps get in the way.
4. **Two clouds.** Given: a qubit readout as a point on a plane, a “read 1000 times” button, a listening-time slider. Do: draw a line between the clouds so that there are fewer than 1% errors. Understand: the longer we listen, the narrower the clouds, but the greater the chance that the qubit falls to $\lvert0\rangle$ by itself in that time.
5. **Qubits in a row.** Given: five qubits in a line, CNOT allowed only between neighbors (as on the IBM processor in [[Wong — many qubits and algorithms]], 5.1). Do: perform a CNOT between the first and the fifth and count how many gates it took. Understand: circuits have only nearby neighbors, and a distant gate is expensive; for ions this problem is solved in one step.

## To verify

**Numbers that go out of date quickly (recheck before publication):**
- errors and $T_1$ of the Willow chip: single-qubit gate 0.035%, two-qubit CZ 0.33%, readout 0.77%, $T_1$ 68 µs, from the chip's spec sheet, December 2024; the second chip of the same generation has 0.14% per two-qubit gate and 98 µs;
- gate durations (40 ns for CZ, a 2014 paper cited in the 2020 review);
- everything in the “Other ways” table: ion accuracy (99.921% on two qubits for Helios, November 2025), number of atoms (6100 in the Caltech array, 2025; 448 in the Harvard experiment), the comparison “gates thousands of times slower”;
- the ratio “lifetime to gate time” for ions (≈ 10⁶) and circuits (≈ 1000) is taken from a 2019 review; it is out of date, do not put it in the text without a fresh source.

**Simplifications:**
- “Heat matches the level difference at 0.24 K” is a conversion of frequency into temperature, done by me; the formula does not go into the book.
- “A few flips per million at 20 mK” is an estimate from the Boltzmann factor. On real chips the qubit is found excited noticeably more often: it is heated by the wires and radiation, not by the plate. Say this in a margin note; I have no number.
- “The axis is set by the moment the pulse begins” is the phase of the carrier wave; it is better not to use the word “phase” in this second sense in this chapter, so as not to confuse it with chapter 4.
- “The resonator rings at a different note” is the shift of the resonator frequency depending on the qubit's state (dispersive readout); in practice one looks not at the frequency but at the shift of the reflected wave.
- “Light helium, passing into the heavy one, takes heat away” is the dissolution of helium-3 in helium-4; the comparison with evaporation is an analogy.
- Stage temperatures: the labels “50 K” and “4 K” are nominal; the values measured by Krinner are 35 K and 2.85 K; the bottom plate of an empty setup is 6 mK, with wiring and chip 10–20 mK.
- The platform table is rough: every row has exceptions (for example, spins and photons also need cold; circuits sometimes have long-range couplings).

**Not checked against a source (a reference is needed):**
- the temperature of open space, 2.7 K (the well-known value of the cosmic microwave background; no reference sought);
- aluminum becomes a superconductor at about 1.2 K; the text says “below roughly one kelvin” without naming the metal;
- “a circuit of billions of atoms” and “the size of a speck of dust” are orders of magnitude from memory;
- “ions and atoms are held with walls at room temperature” is true for many setups, but some ion traps are cooled to a few kelvins;
- photonic circuits need cooled detectors, from memory;
- the 99.22% photon “fusion” fidelity at PsiQuantum comes only from a secondary source and is not included in the text.

**Disputed:** in February 2025 Microsoft announced the Majorana 1 chip with “topological” qubits; in 2026 Nature published a critique of this work and Microsoft's reply. Do not include in the chapter, or give one line: “claimed, disputed”.

## Sources

- [[Wong — one qubit]] — 2.5, pp. 97–98: the list of seven carriers and the idea “from the point of view of information they are all the same”; 4.6.1–4.6.3: the universal set $\{H, T, \text{CNOT}\}$.
- [[Wong — many qubits and algorithms]] — 5.1, pp. 209–219: qubits in a line, a distant CNOT requires swaps (problem 5).
- [[Quantum Country]] — “Quantum wires”: the tension “well stored, poorly controlled” (the motif of the section on wires).
- Krinner et al., “Engineering cryogenic setups for 100-qubit scale superconducting circuit systems”, EPJ Quantum Technology 6, 2 (2019) — https://arxiv.org/abs/1806.07862 — stage temperatures (35 K, 2.85 K, 882 mK, 82 mK, 6 mK), cooling power, 60 dB attenuation (20 dB on each of three stages).
- Krantz et al., “A quantum engineer's guide to superconducting qubits”, Applied Physics Reviews 6, 021318 (2019) — https://arxiv.org/abs/1904.06560 — frequency 3–6 GHz (typically ≈ 5 GHz), operation at ≈ 20 mK, pulses and their envelope, the “virtual” Z rotation, the third step and how to avoid it, readout via a resonator, example $T_1=85$ µs.
- Kjaergaard et al., “Superconducting Qubits: Current State of Play”, Annual Review of Condensed Matter Physics 11, 369 (2020) — https://arxiv.org/abs/1905.13641 — the Josephson junction and unequal levels, ≈ 10 mK, CZ in 40 ns with 99.4% fidelity (a 2014 paper).
- “Dilution refrigerator”, Wikipedia — https://en.wikipedia.org/wiki/Dilution_refrigerator — the principle of dissolving helium-3 in helium-4, phase separation below ≈ 870 mK.
- Google Quantum AI, Willow chip spec sheet (2024) — https://quantumai.google/static/site-assets/downloads/willow-spec-sheet.pdf — gate and readout errors, $T_1$.
- Bruzewicz et al., “Trapped-Ion Quantum Computing: Progress and Challenges” (2019) — https://arxiv.org/abs/1904.04178 — two-qubit gates for ions 1–100 µs, the ratio of lifetime to gate time.
- Quantinuum, “Introducing Helios” (November 2025) — https://quantinuum.com/blog/introducing-helios-the-most-accurate-quantum-computer-in-the-world — 98 ions, 99.921% on a two-qubit gate, all-to-all connectivity.
- Manetsch et al., “A tweezer array with 6100 highly coherent atomic qubits”, Nature (2025) — https://arxiv.org/abs/2403.12021 — 6100 cesium atoms, superposition lifetime 12.6 s.
- Bluvstein et al., “A fault-tolerant neutral-atom architecture for universal quantum computation”, Nature 649 (2026, online 10.11.2025) — https://www.nature.com/articles/s41586-025-09848-5 — up to 448 rubidium atoms.
- Steinacker et al., “Industry-compatible silicon spin-qubit unit cells exceeding 99% fidelity”, Nature 646 (2025) — https://www.nature.com/articles/s41586-025-09531-9 — factory-made spins in silicon, fidelity above 99%, $T_1=9.5$ s.
- PsiQuantum, Omega chipset (February 2025) — https://thequantuminsider.com/2025/02/26/psiquantum-announces-omega-a-manufacturable-photonic-quantum-computing-chipset/ — factory-fabricated photonic circuits.
- Science, “Debate erupts around Microsoft's blockbuster quantum computing claims” (2025) — https://www.science.org/content/article/debate-erupts-around-microsoft-s-blockbuster-quantum-computing-claims — the dispute over Majorana 1.
