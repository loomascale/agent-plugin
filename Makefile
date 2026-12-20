.PHONY: generate check zip bump

# Write plugins/<store>/<plugin>/ and .agents/plugins/marketplace.json from src/ (scripts/generate.mjs).
generate:
	node scripts/generate.mjs

# Fail when plugins/ is out of date, then run the repository validator.
check:
	node scripts/generate.mjs --check
	node scripts/validate-template.mjs

# Build dist/<plugin>.zip for every Codex plugin (OpenAI "Create draft from ZIP").
zip: generate
	bash scripts/build-openai-zip.sh

# Bump the patch version of every source manifest and marketplace entry, then regenerate.
bump:
	node scripts/bump-patch.mjs
