#!/usr/bin/env bash
# Builds dist/<plugin>.zip for platform.openai.com -> Plugins -> "Create draft from ZIP",
# from the generated Codex folders plugins/codex/<plugin>/ (scripts/generate.mjs). Those
# folders already hold only what OpenAI accepts, so they are zipped as they are, except for
# one rename: the OpenAI portal requires the existing plugin's app ID as the name, while
# Codex installs from this repo require plugin.json name == marketplace entry name
# ("loomascale"). So the repo keeps "loomascale" and only the uploaded loomascale.zip
# carries the app ID.
set -euo pipefail

APP_ID="app-6a6a442345f88191b23be1e01237d551"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
STAGE="$(mktemp -d)"
trap 'rm -rf "$STAGE"' EXIT

node "$ROOT/scripts/generate.mjs" --check
mkdir -p "$ROOT/dist"

for dir in "$ROOT"/plugins/codex/*/; do
  name="$(basename "$dir")"
  cp -R "$dir" "$STAGE/$name"
  find "$STAGE/$name" -name .DS_Store -delete

  label="$name"
  if [ "$name" = "loomascale" ]; then
    node -e '
const fs = require("fs");
const [id, file] = process.argv.slice(1);
const m = JSON.parse(fs.readFileSync(file, "utf8"));
m.name = id;
fs.writeFileSync(file, JSON.stringify(m, null, 2) + "\n");
' "$APP_ID" "$STAGE/$name/.codex-plugin/plugin.json"
    label="$APP_ID"
  fi

  rm -f "$ROOT/dist/$name.zip"
  (cd "$STAGE" && zip -qr "$ROOT/dist/$name.zip" "$name")
  echo "Built $ROOT/dist/$name.zip (name: $label)"
done
