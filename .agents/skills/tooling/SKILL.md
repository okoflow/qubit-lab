---
name: tooling
description: The checks of this repository and their configs - which command runs what, which tool owns which concern (Biome via Ultracite, ast-grep, TypeScript, knip, jscpd, bun test, smoke; Pint, PHPStan + Larastan + disallowed calls, Rector, Pest), how to add an ast-grep rule with its test, a PHPStan disallowed call or a Pest arch test, and what the lefthook pre-commit and pre-push hooks run. Load before changing `biome.jsonc`, `sgconfig.yml`, `tooling/ast-grep`, `tooling/phpstan`, `tooling/rector`, `tooling/typescript`, `phpstan.neon`, `rector.php`, `pint.json`, `knip.ts`, `.jscpd*.json`, `lefthook.yml`, `scripts/`, `tools/` or the scripts in `package.json` and `composer.json`, when a check fails and it is unclear which tool reported it, and before finishing any change to pick the checks to run. The rules for the code itself are in laravel-backend, frontend-fsd and design-system.
---

# Tooling

One project, no monorepo: configs live in the root and in `config/`. There is no CI; checks run locally through the commands below and the lefthook hooks. Review commands for the config conventions: `reference/hygiene.md`.

`Dockerfile` and `compose.yaml` only run the built book for readers: the image installs production PHP packages, builds the client and SSR bundles, and `docker/start.sh` starts the SSR server and `php artisan serve`. Development and checks stay native. When a build step, a PHP extension or the SSR start changes, update the image and check that `docker compose up --build` serves http://localhost:8000.

## Run everything

```sh
bun run fix && bun run check        # ast-grep fixes and rules, Biome format and lint
bun run types:check                 # TypeScript
bun run lint:unused                 # knip
bun run lint:duplication            # jscpd
bun test                            # unit tests
bun run smoke                       # server render of every page in every locale
bun run build                       # client and SSR bundles

composer lint:check                 # Pint (composer lint fixes)
composer types:check                # PHPStan
composer refactor:check             # Rector dry run (composer refactor applies)
composer test                       # Pest
```

A change is finished when the commands for the touched parts pass: the `bun` block for anything in `resources/`, `tools/` or JS configs, the `composer` block for PHP, both for a config of a check. A check that was not run is named in the report. A command that failed to start is an error, not an empty result.

## Commands

| Command | What it runs | Config |
| --- | --- | --- |
| `bun run fix` | `ast-grep scan --update-all` (applies rule fixes), then `ultracite fix` (Biome format and safe fixes) | `sgconfig.yml`, `biome.jsonc` |
| `bun run check` | `lint:ast` (rule tests, then `ast-grep scan`), then `ultracite check` | same |
| `bun run test:ast` | ast-grep rule tests, `valid` and `invalid` cases, no snapshots | `tooling/ast-grep/tests/` |
| `bun run types:check` | `tsc` for `tooling/typescript/tsconfig.tooling.json`, then the root `tsconfig.json` | `tooling/typescript/`, `tsconfig.json` |
| `bun run lint:unused` | knip twice: default, then production mode for exports and types | `knip.ts` |
| `bun run lint:duplication` | jscpd twice: PHP, then frontend | `.jscpd.json`, `.jscpd.frontend.json` |
| `bun test` | `*.test.ts` next to the code: simulator core, contents, chapter calculations | - |
| `bun run smoke` | renders every page in every locale the way the server does; fails on an unfilled `{name}` placeholder or a raw markup tag | `tools/smoke.tsx` |
| `bun run build` | client bundle and SSR bundle (`bootstrap/ssr`) | `vite.config.ts` |
| `bun run og` | not a check: screenshots link-preview images into `public/og/` from the running app | `tools/og.ts` |
| `composer lint` / `lint:check` | Pint: fix / check | `pint.json` |
| `composer types:check` | ide-helper generation, then PHPStan level 10 with strict rules, deprecation rules, Larastan and disallowed calls | `phpstan.neon`, `tooling/phpstan/` |
| `composer refactor` / `refactor:check` | Rector: apply / dry run | `rector.php`, `tooling/rector/shared.php` |
| `composer test` | `config:clear`, then Pest: arch, routes, export | `phpunit.xml`, `tests/` |

## Gotchas

- `bun run check` does not cover TypeScript types, and `composer lint:check` does not cover PHP types: run the `types:check` of each side.
- The `php-*` ast-grep rules run in `bun run check`, not in a composer script. A PHP-only change still needs `bun run check`.
- `composer types:check` first writes `_ide_helper.php` and `.phpstorm.meta.php` (ignored by git); Larastan needs them to see facades.
- `bun run smoke` has its own page list (`PAGES` in `tools/smoke.tsx`): a new chapter is added there and to the datasets in `tests/Feature/RoutesTest.php`.
- `bun run og` needs the app running and a local Chrome: `php artisan serve --port=8017` with built assets or `bun run dev`, then `bun run og [base-url]` (default `http://127.0.0.1:8017`).
- Page text and meta tags reach the HTML only through the Inertia SSR server (`bun run dev`, or `bun run build` and `php artisan inertia:start-ssr`). Without it `php artisan qubit:export` and `curl` return an empty shell and still succeed.
- In dev the response cache can serve stale HTML: `php artisan responsecache:clear`.
- `smoke` and `build` are not in the hooks; run them by hand after touching pages, texts or the build.

## Owners

Each concern has one owning tool. A rule found in two places stays with the owner and is removed from the other.

| Concern | Owner | Config |
| --- | --- | --- |
| format and general lint of TS, TSX, CSS, JSON | Biome through the Ultracite presets | `biome.jsonc` |
| FSD layer boundaries, banned imports | Biome `noRestrictedImports`, one `overrides` block per layer | `biome.jsonc` |
| code shapes Biome and PHPStan cannot express (TS, CSS, PHP) | ast-grep | `tooling/ast-grep/rules/{css,php,ts}/` |
| TS types | `tsc` | `tsconfig.json`, `tooling/typescript/` |
| unused files, exports, dependencies | knip | `knip.ts` |
| duplication | jscpd | `.jscpd.json`, `.jscpd.frontend.json` |
| PHP format, `final`, `declare(strict_types=1)`, member order, blank lines | Pint | `pint.json` |
| PHP types | PHPStan + Larastan | `tooling/phpstan/shared.neon` |
| banned functions, methods, classes (`config()`, `dd()`, `abort()` outside HTTP) | PHPStan disallowed calls | `tooling/phpstan/disallowed.neon` |
| PHP modernization and dead code | Rector | `tooling/rector/shared.php` |
| invariants of a whole namespace | Pest arch tests | `tests/Unit/ArchTest.php` |
| behaviour | Pest feature tests, `bun test`, `bun run smoke` | `tests/Feature/`, `*.test.ts`, `tools/smoke.tsx` |

- A check is not silenced: no `@phpstan-ignore`, `ignoreErrors`, baseline, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`, `ast-grep-ignore`, and no narrowing of a scope to get a green run. A finding is closed by changing the code or, when the code's purpose differs, by a path-scoped `overrides` block in `biome.jsonc` (the simulator core `resources/js/shared/quantum` works with bits and indices; the three.js scenes set attributes Biome does not know). `// biome-ignore <rule>: <reason>` is allowed on a line where the rule cannot see the invariant, always with a reason.
  Good: `// biome-ignore lint/suspicious/noArrayIndexKey: matrix cells are never reordered`. Bad: `biome-ignore` without a reason; a path added to a rule's `ignores` for one finding. Checked by: review (`hyg-no-ignore`).
- No custom parser or tree walker on top of a tool that can do the job. `scripts/` holds only the hook wrappers, which call the standard commands. `tools/` holds project scripts that are themselves a check (`smoke`) or a generator (`og`).
  Good: a YAML rule and `ast-grep scan`. Bad: a script that walks files and calls a parser. Checked by: review (`hyg-no-custom-runner`).

## Adding a rule

Pick the owner from the table first. A rule lands in one change: the rule, its test, and the "Checked by:" mention in the skill that states the convention.

### ast-grep

1. Create `tooling/ast-grep/rules/<css|php|ts>/<id>.yml`. The id is `<area>-<subject>` in kebab-case: `php-sprintf`, `fsd-no-segmentless-slice`, `styles-no-shadow`.

   ```yaml
   rule:
     pattern: $LEFT . $RIGHT

   id: php-example
   language: php

   message: One English sentence that says what to write instead.
   note: 'laravel-backend: php-example'
   severity: error

   files:
     - '{app,bootstrap,config,routes,tests}/**/*.php'
   ```

   `language` is `php`, `Css` or `Tsx` (`Tsx` also for `.ts`: `languageGlobs` in `sgconfig.yml` parses both as TSX). `note` is `<skill>: <id>`.
2. Create `tooling/ast-grep/tests/<css|php|ts>/<id>.yml` with the same `id` and lists `valid` and `invalid`; each PHP case starts with `<?php`. See `tooling/ast-grep/tests/php/php-sprintf.yml`. There are no snapshots.
3. Add "Checked by: `<id>`" to the convention in the skill named in `note`.
4. `bun run lint:ast` is green: the tests pass, and on the current code the rule is silent or its findings are fixed.

- `files` and `ignores` are written so the rule covers new code without an edit: brace globs over root paths. `*` in a pattern crosses `/`, so an upper depth limit is set with `ignores`.
  Good: `files` with `resources/js/{widgets,features,entities}/*/*.{ts,tsx}` and `ignores` with `resources/js/*/*/*/**`. Bad: a single pattern that assumes one directory level. Checked by: review.
- A node shape needed by two rules goes to `tooling/ast-grep/utils/`, one util per file (`class-name-attribute`, `style-string`). A shape used by one rule is a local `utils:` in its file (`module-body` in `fsd-no-segmentless-slice`).
  Checked by: review.
- A postponed rule stays next to its neighbours with `severity: off`: `scan` skips it, `ast-grep test --include-off` runs its test, `ast-grep scan --error=<id>` turns it on from the command line. `--filter '^php-'` selects the rules of one area. `--inline-rules` cannot see `utils/`.
- An automatic fix is a `fix:` field in the rule; `bun run fix` applies it.

### PHPStan disallowed call

1. Add an entry to `tooling/phpstan/disallowed.neon` under `disallowedFunctionCalls`, `disallowedMethodCalls`, `disallowedStaticCalls` or `disallowedClasses`, with a `# <id>` comment line above the first key, an English `message` that says what to use instead, and `allowIn` for the paths where the call belongs.

   ```neon
   -
       # php-no-debug-helpers
       function:
           - 'dd()'
           - 'dump()'
       message: 'debug output does not stay in the code'
   ```

2. Add the id to the table "PHPStan disallowed calls" in `laravel-backend/SKILL.md` and to the "Checked by:" line of the convention as `` `<id>` (PHPStan) ``.
3. `composer types:check` is green.

The level and the Larastan flags live in `tooling/phpstan/shared.neon`; analysed paths in `tooling/phpstan/app.neon`.

### Pest arch test

Add `arch('<English sentence stating the invariant>')` to `tests/Unit/ArchTest.php`, for example `arch('application classes are final')->expect('App')->classes()->toBeFinal();`. Use it for a property of every class in a namespace. Do not repeat a concern Pint or PHPStan already fixes or reports, unless the arch test is the safety net for a rule Pint fixes silently. Run `composer test`.

### Biome

A project rule is a difference from the Ultracite preset in `biome.jsonc`; the convention is stated in `frontend-fsd` or `design-system`. `overrides` replaces a rule's options as a whole, so each layer block with `noRestrictedImports` repeats the root `paths` next to its own `patterns`.

## Hooks

lefthook has two stages (`lefthook.yml`):

- `pre-commit` runs `scripts/pre-commit.sh` on the staged `*.{php,ts,tsx,json,jsonc,css}` files: `composer lint` (Pint) on the PHP files, `ultracite fix`, then `ast-grep scan`. Fixed files are staged again (`stage_fixed`). ast-grep fixes are not applied here; a finding stops the commit.
- `pre-push` runs `scripts/pre-push.sh` on the whole tree: `bun run check`, `lint:unused`, `lint:duplication`, `types:check`, `bun test`, then `composer lint:check`, `types:check`, `refactor:check`, `test`. It only checks and changes no files.

Hooks are installed with `bun x lefthook install` after `bun install`; `bun x lefthook check-install` verifies them. A new check is added to `scripts/pre-push.sh` and to the command lists in this file, `AGENTS.md` and `README.md` in the same change.
Checked by: review (`hyg-hooks`).

## Config files

- A file keeps only the difference from the tool's default. The shared part lives in `tooling/`; the root file includes it. `config/` holds only Laravel configuration: Laravel loads every PHP file under it, and a tool config there breaks `artisan optimize`.
  Good: `phpstan.neon` is one `includes`; `rector.php` calls `tooling/rector/shared.php`. Bad: a root file that repeats the level and flags. Checked by: review.
- Key order follows the formatter (Biome for `package.json`, `sort-packages` for Composer), otherwise the tool's schema. `$schema` comes first and matches the installed version. Arrays whose order affects execution are not sorted. Config files have no explanatory comment blocks.
  Good: the version in `https://biomejs.dev/schemas/<version>/schema.json` equals `@biomejs/biome` in `package.json`. Bad: a ten-line header in `lefthook.yml`. Checked by: review.
- A script in `composer.json` or `package.json` exists while a hook, another script, `AGENTS.md` or `README.md` calls it.
  Good: `fix:ast`, called by `fix`. Bad: a script nobody knows about. Checked by: review (`hyg-script-has-caller`).
- A new code directory is added to both `paths` in `tooling/phpstan/app.neon` and the default patterns in `tooling/rector/shared.php` (now `tooling/rector`, `app`, `bootstrap/app.php`, `config`, `routes`, `tests`), and to the `files` globs of the `php-*` ast-grep rules.
  Checked by: review.

## Tool notes

- TypeScript: `tooling/typescript/tsconfig.base.json` extends `@tsconfig/bases/strictest` and `vite-react` and turns off the unused-code checks Biome owns. `tsconfig.tooling.json` checks `vite.config.ts` and `knip.ts`. The root `tsconfig.json` maps `@/*` to `resources/js` and includes `resources/js` and `tools`; a new file there is checked without a config change. Layer boundaries are Biome's, not path aliases.
- Biome: generated code (`resources/js/{routes,actions,wayfinder}`, `resources/js/types/generated.d.ts`), `docs`, `vendor` and build output are excluded in `files.includes`.
- knip: entries are `resources/js/pages/**/index.tsx`; the project is `resources/js` and `tools/**/*.tsx`. Unused code is deleted, not added to an ignore list.
- jscpd: PHP (`app`) has a threshold of 1.7 %, the frontend (`resources` without `resources/css`) 1 %. A threshold changes only with a new measurement, never to get a green run.
- Pest: `tests/TestCase.php` disables Vite and the check that Inertia page files exist; `phpunit.xml` sets `QUBIT_RENDER_MODE=ssr`, so the response cache is off in tests. A throwaway test written to verify a step is deleted before the commit.
- Rector: sets and skipped rules are in `tooling/rector/shared.php`. The skipped rules conflict with other owners (Pint owns `declare(strict_types=1)`; PHPDoc tags stay where PHPStan needs them).
