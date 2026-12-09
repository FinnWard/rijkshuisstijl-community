#!/usr/bin/env bash
# Run the repository's pinned turbo version, whether or not dependencies are installed.
#
# When every task is a cache hit, CI skips `pnpm install` entirely. turbo only needs the lockfile and the package.json
# files to compute task hashes and restore outputs, so we fetch the exact pinned version with npx in that case.
set -euo pipefail

if [[ -x node_modules/.bin/turbo ]]; then
  exec node_modules/.bin/turbo "$@"
fi

version="$(node --print 'require("./package.json").devDependencies.turbo')"
exec npx --yes "turbo@${version}" "$@"
