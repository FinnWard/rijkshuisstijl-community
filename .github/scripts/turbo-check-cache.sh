#!/usr/bin/env bash
# Dry-run the given turbo tasks and report whether every one of them is already in the local turbo cache.
#
# Usage: turbo-check-cache.sh <tasks...> [-- <pass-through args>]
# Writes `all-cached=true|false` to $GITHUB_OUTPUT (or stdout when run locally).
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
dry_run="$(mktemp)"
trap 'rm -f "$dry_run"' EXIT

# Pass-through args (after `--`) must come last, so split them off before adding `--dry=json`.
tasks=()
passthrough=()
while [[ $# -gt 0 ]]; do
  if [[ "$1" == "--" ]]; then
    shift
    passthrough=("--" "$@")
    break
  fi
  tasks+=("$1")
  shift
done

"$script_dir/turbo.sh" run "${tasks[@]}" --dry=json "${passthrough[@]}" > "$dry_run"

# Tasks without a matching script in a package show up as "<NONEXISTENT>"; they never run, so ignore them.
misses="$(jq '[.tasks[] | select(.command != "<NONEXISTENT>" and .cache.status != "HIT")] | length' "$dry_run")"
total="$(jq '[.tasks[] | select(.command != "<NONEXISTENT>")] | length' "$dry_run")"

echo "turbo cache: $((total - misses))/${total} tasks cached"
jq -r '.tasks[] | select(.command != "<NONEXISTENT>" and .cache.status != "HIT") | "  miss: \(.taskId)"' "$dry_run" | head -n 50

if [[ "$misses" -eq 0 ]]; then
  all_cached=true
else
  all_cached=false
fi
echo "all-cached=${all_cached}" >> "${GITHUB_OUTPUT:-/dev/stdout}"
