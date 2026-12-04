# How a Quantum Computer Thinks

![The cover: the book title over a live interference field](public/og/en/cover.jpg)

**An interactive book about quantum computers in which every figure is a live simulation.**

A quantum computer does not "try every answer at once". It arranges a calculation so that the
wrong answers cancel each other out, the way waves do. This book shows that cancelling step by step,
with figures you can grab, turn and break. Formulas come one at a time, after the figure they describe.

Available in English, Russian, Korean and Hebrew.

## Chapters

| | Chapter | |
| --- | --- | --- |
| 0 | Why a quantum computer | ✅ |
| 1 | Bit and qubit | ✅ |
| 2 | Measurement | ✅ |
| 3 | Gates are rotations | ✅ |
| 4–6 | Phase, amplitudes, the bomb you must not touch | soon |
| 7–9 | Two qubits, entanglement, teleportation | soon |
| 10–12 | Deutsch–Jozsa, Grover, Shor | soon |
| 13–15 | Hardware, noise and error correction, what comes next | soon |

## Run it

```sh
docker compose up
```

Then open http://localhost:8000. The first start builds the image and takes a few minutes.

Built with Laravel, Inertia (SSR), React and three.js. To work on the book without Docker, see
[`AGENTS.md`](AGENTS.md): it has the native setup, the commands, the checks and the project rules.

## Contributing

Corrections, native-speaker reviews of the Korean and Hebrew translations and new translations are
the most welcome. Open an issue before starting a whole chapter.

## License

Code is [MIT](LICENSE). The book itself (text, translations, notes, images) is
[CC BY-NC-SA 4.0](LICENSE-CONTENT).

© 2026 Aleksei Pereslytskikh
