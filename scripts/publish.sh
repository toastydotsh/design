#!/usr/bin/env sh
# Publish @toasty/design to ants.land. `ant publish` packs the whole directory,
# so this packs a copy of only the package's files. Pass --dry-run to check the
# payload without uploading.
set -eu

root="$(cd "$(dirname "$0")/.." && pwd)"
bun "$root/scripts/vite-imports.js" --check
stage="$(mktemp -d)"
trap 'rm -rf "$stage"' EXIT INT TERM

cp -R "$root/packages/design/package.json" "$root/packages/design/src" \
  "$root/packages/design/assets" "$root/README.md" "$root/CHANGELOG.md" "$root/LICENSE" "$stage/"
cd "$stage"
ant publish --land "$@"
