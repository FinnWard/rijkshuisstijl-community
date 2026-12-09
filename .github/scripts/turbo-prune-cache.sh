#!/usr/bin/env bash
# Shrink the local turbo cache to the entries used by the turbo runs in this job.
#
# Every turbo invocation in CI passes `--summarize`, which records the hash of each task in .turbo/runs/*.json.
# Anything in .turbo/cache that none of those runs used is stale: drop it, so the GitHub Actions cache we save
# afterwards never grows beyond what one run needs.
set -euo pipefail

cache_dir=".turbo/cache"
runs_dir=".turbo/runs"

if [[ ! -d "$cache_dir" ]]; then
  echo "No turbo cache to prune."
  exit 0
fi

if ! compgen -G "$runs_dir/*.json" > /dev/null; then
  echo "No turbo run summaries found; keeping the cache as is."
  exit 0
fi

keep="$(mktemp)"
trap 'rm -f "$keep"' EXIT
jq -r '.tasks[].hash' "$runs_dir"/*.json | sort -u > "$keep"

removed=0
for entry in "$cache_dir"/*; do
  [[ -e "$entry" ]] || continue
  name="$(basename "$entry")"
  # Entries are named <hash>.tar.zst and <hash>-meta.json
  hash="${name%%[.-]*}"
  if ! grep -qxF "$hash" "$keep"; then
    rm -rf "$entry"
    removed=$((removed + 1))
  fi
done

echo "Pruned ${removed} stale turbo cache entries; $(wc -l < "$keep") task hashes kept."
du -sh "$cache_dir" || true
