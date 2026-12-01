---
tags: [hub]
---
# Qubit Lab theory

The theory hub for the interactive book. This is where we work out what to explain and in what order; the book's chapter text is written from these notes and lives in `resources/js/pages/<chapter>/content/<language>.ts`. The book's concept is in `docs/rethink/BOOK.md`.

## Where to start reading

1. [[Source comparison]] — who explains things in what order, and what follows from that.
2. [[Contents]] — chapters, questions, experiments. Accepted 2026-11-11.
3. [[Formula ladder]] — which notation first appears in which chapter.
4. [[Language]] — the language we write in. Accepted 2026-11-11.

## Sources

Reviewed with one template: order of exposition, notation ladder, explanatory moves, misconceptions, problems, language, what to take into our chapters.

- [[Wong — one qubit]]
- [[Wong — many qubits and algorithms]]
- [[Quantum Country]]
- [[Watrous — foundations]]
- [[Watrous — algorithms and errors]]
- [[de Wolf]]
- [[Not read yet]] — paid books and videos; what we know about them is from memory

## Chapters

One note per chapter: the question, the line of exposition step by step, formulas in order, a theory draft, check questions, misconceptions, problems, what to verify, sources. These are drafts for the book's text, not the text itself.

| Part | Chapters |
| --- | --- |
| Prologue | [[00 Why a quantum computer]] |
| I. One qubit | [[01 Bit and qubit]] · [[02 Measurement]] · [[03 Gates are rotations]] · [[04 Phase]] |
| II. Interference | [[05 Amplitude clocks]] · [[06 The bomb you must not touch]] |
| III. Many qubits | [[07 Two qubits]] · [[08 Entanglement]] · [[09 Teleportation and no-cloning]] |
| IV. Algorithms | [[10 The first advantage]] · [[11 Grover]] · [[12 Shor]] |
| V. Reality | [[13 What it is made of]] · [[14 Noise and error correction]] · [[15 What comes next]] |

## Concepts

34 short notes: definition, notation, how it looks in the picture, how the sources explain it, a common mistake. Index: [[Concepts]].

## What is still undecided

[[Open questions]] — discrepancies with the book's existing text, unverified facts and decisions waiting for the author.

## Vault rules

- We don't rewrite other people's text: the notes describe explanatory moves in our own words, and verbatim quotes are few and short. The author of the de Wolf lecture notes explicitly forbids translations.
- Watrous's course is released under CC BY-SA 4.0. We use it as a model, not as source text, so that the book does not inherit that license.
- A claim about what a source contains comes with a reference to a section or page. Information from memory is marked as such.
- Formulas are in LaTeX: `$...$` and `$$...$$`.
