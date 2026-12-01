.PHONY: zip bump skills

# Copy the all-in plugin's skills into the full-toolset slice plugins (scripts/shared-skills.mjs).
skills:
	node scripts/shared-skills.mjs

# Build dist/<plugin>.zip for every plugin (OpenAI "Create draft from ZIP").
zip: skills
	bash scripts/build-openai-zip.sh

# Bump the patch version of every plugin manifest and marketplace entry.
bump:
	node scripts/bump-patch.mjs
