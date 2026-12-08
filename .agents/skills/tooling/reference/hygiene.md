# Hygiene review commands

The `hyg-*` items are review procedures, not automated checks. Run them from the repository root in a POSIX shell when you change a config, a hook, a script or a rule. Each prints candidates to inspect: no output does not prove there is no dynamic reader or duplicated concern.

For `grep` and `git grep`, exit code 1 means no matches and a code above 1 means an error. A finding is closed by changing code or config, not by adding an exception.

## `hyg-hooks`

Hooks are installed, the local lefthook equals the locked version, and the stages match the "Hooks" section of `SKILL.md`: `pre-commit` fixes staged files, `pre-push` only checks the tree.

```sh
bun x --no-install lefthook check-install &&
  test "$(bun x --no-install lefthook version)" = "$(jq -r '.version' node_modules/lefthook/package.json)"

bun x --no-install lefthook dump
cat scripts/pre-commit.sh scripts/pre-push.sh
```

## `hyg-no-custom-runner`

Candidates: a process or parser call in `config/`, `scripts/` and `tools/`. A wrapper that calls the standard CLIs is fine; `tools/og.ts` starts a browser by design.

```sh
git grep -nE 'execSync|spawnSync|child_process|Bun\.spawn|parseFiles' -- config scripts tools
```

## `hyg-one-owner`

Compare the scope and meaning of rules against the "Owners" table in `SKILL.md`, including the Ultracite presets. The command lists where rules are declared; it does not compare semantics.

```sh
git grep -nE '(^id:|toUse|toBeFinal|toUseStrictTypes|function:|method:|class:|noRestrictedImports)' -- tooling/phpstan/disallowed.neon tests/Unit/ArchTest.php tooling/ast-grep/rules biome.jsonc
```

## `hyg-no-ignore`

Suppression directives in tracked files. Markdown, ast-grep test data and the skills are excluded. The first two commands must print nothing. The third prints every `biome-ignore` without a rule name and a reason; for the ones with a reason, check that the rule really cannot see the invariant.

```sh
git grep -nI -E '@phpstan-ignore|phpstan-baseline|ast-grep-ignore|@ts-ignore|@ts-expect-error|@ts-nocheck|eslint-disable' -- ':!*.md' ':!tooling/ast-grep/tests/**' ':!.agents/**'

git grep -nI 'ignoreErrors' -- '*.neon'

git grep -nI 'biome-ignore' -- ':!*.md' ':!.agents/**' | grep -vE 'biome-ignore [a-z/A-Z]+: .+'
```

## `hyg-script-has-caller`

Candidates: a manifest script whose name appears in no hook, no other script, and neither `AGENTS.md` nor `README.md`. Composer event scripts (`post-autoload-dump`, `post-root-package-install`, `post-create-project-cmd`) are called by Composer itself.

```sh
for manifest in package.json composer.json; do
  jq -r '.scripts // {} | keys[]' "${manifest}" |
    grep -vxE 'post-autoload-dump|post-root-package-install|post-create-project-cmd' |
    while read -r script; do
      jq -r --arg script "${script}" '.scripts | to_entries[] | select(.key != $script) | .value | if type == "array" then .[] else . end' "${manifest}" |
        grep -qE "(run|composer|@)[^&|]*${script}($|[^A-Za-z0-9:_-])" && continue
      git grep -qE "(^|[^A-Za-z0-9:_-])${script}($|[^A-Za-z0-9:_-])" -- lefthook.yml 'scripts/*.sh' AGENTS.md README.md || echo "${manifest}: ${script}"
    done
done
```

## `hyg-rule-id-in-skill`

Mismatch between rules and skills in both directions. First output: an ast-grep rule `id` or a `# <id>` entry in `tooling/phpstan/disallowed.neon` that no skill mentions. Second output: an id on a "Checked by:" line with no rule behind it. An id ending in `*` in a skill covers a family.

```sh
rules=$({ grep -rh '^id:' tooling/ast-grep/rules | sed 's/^id: *//'
  grep -hoE '^ *# [a-z]+-[a-z0-9-]+' tooling/phpstan/disallowed.neon | sed 's/.*# //'
} | sort -u)

mentions=$(grep -rhoE '`(php|react|styles|fsd|types|ui|ts)-[a-z0-9-]*\*?`' .agents/skills | tr -d '`' | sed 's/\*$/[a-z0-9-]*/' | sort -u | paste -sd'|' -)

printf '%s\n' "${rules}" | grep -vE "^(${mentions})$" | sed 's/^/rule without skill: /'

grep -rho 'Checked by:.*' .agents/skills |
  grep -oE '`(php|react|styles|fsd|types|ui|ts)-[a-z0-9-]*\*?`' | tr -d '`' | sort -u |
  while read -r id; do
    pattern=$(printf '%s' "${id}" | sed 's/\*$/[a-z0-9-]*/')
    printf '%s\n' "${rules}" | grep -qE "^${pattern}$" || echo "skill without rule: ${id}"
  done
```

A new id prefix (the part before the first `-`) is added to both regular expressions.

## `hyg-env`

Project-owned environment variables (`QUBIT_*`) that a config file reads and `.env.example` does not name. For each `env()` read you add, also check that an empty variable cannot reach the reader as `''`: cast it or normalize it with `?:` in the config file.

```sh
grep -rhoE "env\('QUBIT_[A-Z0-9_]*'" config --include='*.php' | sed "s/^env('//; s/'$//" | sort -u |
  while read -r key; do
    grep -qE "^${key}=" .env.example || echo "not in .env.example: ${key}"
  done
```

## `hyg-config-reader`

A project-owned `config/*.php` file with no reader in the project. A reader is a `#[Config('<file>.…')]` attribute, the `config()` helper or a typed repository method. Files that the framework or a package ships (`app`, `cache`, `responsecache` and the like) are skipped: their reader is in `vendor/`.

```sh
for file in config/*.php; do
  name=$(basename "${file}" .php)
  test -n "$(find vendor/*/*/config -name "${name}.php" -print -quit)" && continue
  git grep -qE "([Cc]onfig|->(string|integer|float|boolean|array|get|set))\('${name}[.']" -- app bootstrap config routes tests resources/views || echo "${file}"
done
```
