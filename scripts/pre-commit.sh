#!/usr/bin/env sh
set -eu

(
  for file in "$@"; do
    shift

    case "${file}" in
      *.php) set -- "$@" "${file}" ;;
    esac
  done

  if [ "$#" -gt 0 ]; then
    composer lint -- "$@"
  fi
)

bun x --no-install ultracite fix "$@"
bun x --no-install ast-grep scan --report-style short "$@"
