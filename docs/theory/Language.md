---
tags: [summary, accepted]
---
# The book's language

How we write the theory. Status: **accepted 2026-11-11**. The models come from the source reviews: [[Wong — one qubit]], [[Quantum Country]], [[Watrous — algorithms and errors]], [[de Wolf]]. We take techniques, not phrases: the text of every chapter is written afresh in Russian (the Russian edition is the original; the other languages are translated from it).

## Four requirements

The text must be **simple, friendly, clear and interesting**. This outranks every rule below: if a paragraph follows the rules but fails this check, the paragraph is rewritten.

| Requirement | How to check a paragraph |
| --- | --- |
| Simple | One new idea per paragraph, varied sentence rhythm (short punchy lines mixed with flowing sentences joined by *because*, *so*, *yet*, rather than uniform staccato glued with colons and dashes). No more than one new word per sentence. No “obviously”, “it is easy to show”, “as is well known” (Russian «очевидно», «нетрудно показать», «как известно»). |
| Friendly | The author stands beside the reader, not above them: “let's look”, “try it”. A reader's mistake is an expected step, not a slip: “almost everyone thinks this at first”. |
| Clear | The paragraph can be retold in one sentence. Every word is either ordinary or already explained above. Every claim has something to touch in the picture; captions describe the phenomenon, not the simulator UI. |
| Interesting | A section opens with a question or a surprising result. The reader places a bet before the experiment. At least one moment makes the reader think “now that's strange” from the numbers or the scene itself, without announcing “notice something strange” in the text. |

## Whose language we borrow

| What | From whom | Why |
| --- | --- | --- |
| Tone | Quantum Country | Serious but conversational; the authors say honestly where it is hard and what they themselves don't understand |
| Step size | Wong | One symbol at a time, number before letter, every important point on the sphere has its own name |
| Structure of an algorithm chapter | Wong | The problem → how it is solved the ordinary way → how a quantum computer solves it |
| Honest count of the advantage | Watrous, de Wolf | After every algorithm we say what it beats and by how much |
| Derivations instead of postulates | de Wolf | Normalization and rotation follow from a reason rather than being announced |
| Picture before formula | nobody | This one is ours: no source keeps to this order consistently |

The basis is **Quantum Country's tone at Wong's step size**. Wong alone is not enough: he writes evenly and somewhat drily, and his formulas are more often announced than explained. Quantum Country alone is not enough: it requires linear algebra up front.

## Rules

1. **A chapter starts with a question** the reader has no ready answer to. The definition arrives as the answer.
2. **Scene, then words, then notation.** The reader first sees the phenomenon, then reads what happened, then gets the formula that names it.
3. **One new symbol, one paragraph.** It says how the symbol is read aloud, what it stands for in the picture and why we needed it.
4. **Number before letter.** First $0{,}6\lvert0\rangle+0{,}8\lvert1\rangle$ and 36 % on the bar, then $\alpha$ and $\beta$. (The Russian edition writes a decimal comma and a space before the percent sign; other languages follow their own conventions, formatted with `Intl`.)
5. **After a formula, one sentence on what it means.** Short, in ordinary words.
6. **We warn about hard parts in advance** and say what can be skipped without losing the thread.
7. **We say what we don't explain.** If a rule is taken as a fact, we write exactly that: “we accept this without derivation”.
8. **Address: informal “you” and “we”** (Russian «ты» and «мы»). The finished chapters already address the reader informally («ты»), and it is friendlier. “We” is the author together with the reader: “let's rotate the arrow”, “let's see what came out”.
9. **A term is introduced once** and doesn't change afterwards. On first appearance, the English word goes next to it if the reader will meet it elsewhere: in Russian, «гейт (gate)», «запутанность (entanglement)».
10. **We name a misconception directly** and put the correct statement next to it. We don't use the word “parallel” about a quantum computer (Russian «параллельно»).
11. **After an algorithm, the count:** how many steps an ordinary computer needs, how many a quantum one needs, and in what sense this is an advantage.
12. **An analogy lives for one paragraph.** A coin, a phone book, a chord help to enter the topic, but next to it we say where the analogy stops working.

## Write this, not that

| This | Not this | Why |
| --- | --- | --- |
| The arrow points up. This state is written $\lvert0\rangle$ and read “ket zero”. | The basis state $\lvert0\rangle$ corresponds to the north pole of the Bloch sphere. | First what is visible, then the name |
| The number in front of $\lvert0\rangle$ is called the amplitude. Its square is the chance of seeing zero. | The probability of an outcome is determined by the squared modulus of the corresponding amplitude. | Short sentences, one fact in each |
| Here comes the hardest piece of the chapter. If it doesn't click, read the conclusion at the end of the section and move on. | It is easy to show that… | Honesty about difficulty |
| Why the square and not the number itself? We don't derive this: that's how the world works, and experiment confirms it. | According to the measurement postulate… | We say what is accepted without explanation |
| A quantum computer doesn't try all the options at once. It arranges things so that the wrong answers cancel each other out. | A quantum computer computes all the options in parallel. | The misconception is named and replaced |
| An ordinary computer needs half a million tries on average, a quantum one about eight hundred steps. That is noticeably faster, but it is not instant. | Grover gives a quadratic speedup. | Numbers before the term |

## Format around the text

- **Margin note** — history, a caveat, a “common misconception”. No more than three sentences.
- **“More detail” sidebar** — a derivation or calculation the text can be read without.
- **Check questions** — two or three short questions after a section with a one- or two-word answer, modeled on Quantum Country's cards (question 13–16 words, answer 1–6). No points and no spaced repetition. Decided to do this, see [[Contents]].
- **Problems at the end of a chapter** — on the same simulation; the best format for algorithms is the “black box”: find the answer with the algorithm, then open the box and check by brute force ([[Wong — many qubits and algorithms]]).

## Terms

Russian terms used in the original edition, with the English term and notes on Russian wording.

| Russian | English | Note |
| --- | --- | --- |
| «кубит» | qubit | |
| «состояние» | state | not «вектор состояния» (state vector) before chapter 3 |
| «амплитуда» | amplitude | introduced in chapter 2 together with the square rule |
| «измерение» | measurement | «схлопывание» (collapse) is an image, not a term |
| «гейт» | gate | not «вентиль» (valve, the older Russian term) |
| «схема» | circuit | not «цепь» (electrical circuit) |
| «фаза» | phase | global and relative, from chapter 4 |
| «запутанность» | entanglement | |
| «оракул» | oracle | in the text first “a box with a question” («ящик с вопросом») |
| «фазовая отдача» | phase kickback | there is no established Russian translation; this one was chosen for clarity |
| «исправление ошибок» | error correction | |
