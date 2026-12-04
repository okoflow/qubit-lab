# How a Quantum Computer Thinks

![The cover: the book title over a live interference field](public/og/en/cover.jpg)

**An interactive book about quantum computers in which every figure is a live simulation.**

A quantum computer does not "try every answer at once". It arranges a calculation so that the
wrong answers cancel each other out, the way waves do. This book shows that cancelling, step by step,
with figures you can grab, turn and break.

It reads like a series of essays: one long page per chapter, from simple to hard. Where a textbook
would have a picture, there is a real simulation driven by your scrolling and your hands. Formulas
come one at a time, always *after* the figure they describe, and every new symbol is explained in
words next to it.

English is the default reading language and has no address prefix (`/`). Russian (`/ru`), Korean
(`/ko`) and Hebrew (`/he`, right-to-left) live beside it. Russian is still the original text the
other languages are translated from; Korean and Hebrew have not been proofread by native speakers
yet. When your browser language is one of the book's languages, a small corner card suggests it.
Nothing switches language automatically.

## Place your bet

A question in the spirit of chapter 1. Answer it before you open the spoiler.

> A qubit's arrow is tilted 60° away from 0. You measure a thousand such qubits.
> About how many of them come out as 1?

<details>
<summary>Answer</summary>

About **250**. The chance of 0 is cos²(60° / 2) = 0.75, so roughly a quarter of the measurements give 1.
Why the angle is halved is the subject of chapter 2.

</details>

## Chapters

| | Chapter | The moment you will remember | |
| --- | --- | --- | --- |
| 0 | Why a quantum computer | each scroll adds a switch, and the grid of options doubles past the number of atoms in the Universe | ✅ |
| 1 | Bit and qubit | a switch unfolds into a sphere, and the arrow is yours to grab | ✅ |
| 2 | Measurement | the arrow snaps to a pole, and a thousand shots pile up into a histogram | ✅ |
| 3 | Gates are rotations | X, H, Z as turns of the sphere, and why two H's undo each other | ✅ |
| 4 | Phase | what a measurement cannot see | |
| 5 | Amplitudes as clock hands | two paths meet tail to head, and one detector goes dark | |
| 6 | The bomb you must not touch | finding a bomb without setting it off | |
| 7–9 | Two qubits, entanglement, teleportation | two spheres whose arrows vanish into the thread between them | |
| 10–12 | The first advantage (Deutsch–Jozsa), Grover, Shor | amplitude bars pulled up by "reflection about the mean" | |
| 13–15 | Hardware, noise and error correction, what comes next | a descent into a cryostat, from 300 K to 15 mK | |

Chapters 0–3 are written and open; the rest are planned and open one at a time. Nothing is locked:
no accounts, no points, no streaks.

## A real simulator, not drawn animations

Under every figure runs a small state-vector simulator (`resources/js/shared/quantum`, up to 8 qubits,
seeded randomness for reproducible runs). It has no React, no three.js, no DOM:

```ts
import { mulberry32, runOps, sample, zeroState } from "@/shared/quantum";

// H on the first qubit, then CNOT: the Bell state (|00⟩ + |11⟩) / √2
const bell = runOps(zeroState(2), [
  { gate: "H", target: 0 },
  { gate: "CNOT", target: 1, controls: [0] },
]);

sample(bell, 1000, mulberry32(42));
// → { "00": 480, "01": 0, "10": 0, "11": 520 }
```

The two qubits always agree, and no single one of them knows the answer in advance.
That is chapter 8.

## Stack

Laravel 13 and Inertia 3 with server-side rendering, so the text is in the HTML and readable before
any script runs. React 19 with the React Compiler, three.js through React Three Fiber for the scenes,
which load lazily and sleep off-screen. Feature-Sliced Design on the frontend. Biome, ast-grep, knip,
jscpd, PHPStan, Rector, Pint, Pest and `bun test` keep it honest.

## How to run

Requires PHP 8.5+, Composer and Bun. No database is needed (sessions and cache use files).

```sh
composer install && bun install
cp .env.example .env && php artisan key:generate
bun run dev                     # Vite on http://127.0.0.1:5190
php artisan serve               # the book on http://127.0.0.1:8000
```

If old HTML shows up after an edit in development, clear the response cache:
`php artisan responsecache:clear`.

### Production build and static export

Build the client and SSR bundles, then run the SSR server alongside Laravel:

```sh
bun run build
php artisan inertia:start-ssr
```

With the SSR server running, you can export the whole site as static HTML into `public/static`
(every page in every language, plus `sitemap.xml` and `robots.txt`):

```sh
php artisan qubit:export
```

### Checks

| Command | What it does |
| --- | --- |
| `bun run fix && bun run check` | format and lint JS, TS, CSS and JSON (Biome and ast-grep) |
| `bun run types:check` | TypeScript type check |
| `bun run lint:unused` | unused files, exports and types (knip) |
| `bun run lint:duplication` | duplicate code check (jscpd) |
| `bun test` | simulator core, table of contents and chapter calculations |
| `bun run smoke` | server-renders every page in every language |
| `bun run og` | link preview images from the running app (defaults to `http://127.0.0.1:8017`, needs local Chrome) |
| `composer lint`, `composer lint:check` | PHP formatting with Pint (`lint` fixes, `lint:check` reports) |
| `composer types:check` | PHPStan and Larastan |
| `composer refactor:check` | Rector dry run |
| `composer test` | Pest tests (routes, architecture, static export) |

## How to contribute

The most welcome contributions are corrections ("this sentence is wrong"), native-speaker reviews of
the Korean and Hebrew translations, new translations, and figures that make an idea visible. Open an
issue before starting a whole chapter so two people don't write the same one.

The repository carries its own guide for humans and coding agents alike:

- [`AGENTS.md`](AGENTS.md): how the book is built, the rules and the commands. Claude Code reads it
  through [`CLAUDE.md`](CLAUDE.md).
- [`.agents/skills`](.agents/skills): rules for chapters and translations (`book-chapter`), the
  backend, the frontend, the design system and the tooling. Claude Code picks them up from
  `.claude/skills`.
- [`docs/theory`](docs/theory): an Obsidian vault with source reviews, a note per chapter, the
  formula ladder and the language rules. A chapter's text is written from its note.

## License

The repository is dual-licensed.

| What | License | SPDX |
| --- | --- | --- |
| Source code | [MIT](LICENSE) | `MIT` |
| The book: text, translations, notes, preview images | [CC BY-NC-SA 4.0](LICENSE-CONTENT) | `CC-BY-NC-SA-4.0` |

You may share, translate and teach with the book as long as you credit the author, say what you
changed, keep it non-commercial and release adaptations under the same license. Which files count
as the book, and what "non-commercial" means here, is spelled out at the top of
[`LICENSE-CONTENT`](LICENSE-CONTENT). For anything the license does not allow, open an issue.

Credit line: *"How a Quantum Computer Thinks" by Aleksei Pereslytskikh (Qubit Lab), licensed under
CC BY-NC-SA 4.0.*

Third-party packages and web fonts keep their own licenses. The name "Qubit Lab" and the book title
are not licensed as names for other products.

Copyright © 2026 Aleksei Pereslytskikh.
