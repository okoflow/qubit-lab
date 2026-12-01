#!/usr/bin/env sh
set -eu

bun run check
bun run lint:unused
bun run lint:duplication
bun run types:check
bun test

composer lint:check
composer types:check
composer refactor:check
composer test
