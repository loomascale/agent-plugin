# OpenAI plugin manifest limits

The OpenAI plugin portal (platform.openai.com -> Plugins) validates every
`plugins/*/.codex-plugin/plugin.json` on upload. Other agent manifests (`.claude-plugin`,
`.cursor-plugin`, `.grok-plugin`) are not subject to these limits.

- **`interface.capabilities`: each entry must be 120 characters or fewer.** Over the limit, the
  upload fails with "Enter valid capabilities of 120 characters or fewer." Shorten the wording;
  do not drop a claim or keyword to fit.
- **`interface.longDescription` (the listing's About text): 4,000 characters or fewer.** Over
  the limit, the upload fails with "Description must be 4,000 characters or fewer." Cut
  sentences that repeat another section first; keep every question heading, capability claim
  and stated limit. Aim for about 3,900 so a small edit does not tip it over.
- **`interface.defaultPrompt` (conversation starters): each entry must be 128 characters or
  fewer.** Over the limit, the upload fails with "Conversation starter N: Prompt must be 128
  characters or fewer." The same prompt usually also lives in the plugin's `README.md` and the
  skill's `agents/openai.yaml` `default_prompt`; change all copies together.

Check every plugin before building:

```bash
for f in plugins/*/.codex-plugin/plugin.json; do
  node -e 'const f=process.argv[1],m=require("./"+f);for(const c of m.interface.capabilities||[])if(c.length>120)console.log(f,"capability",c.length,c);const l=(m.interface.longDescription||"").length;if(l>4000)console.log(f,"longDescription",l);(m.interface.defaultPrompt||[]).forEach((p,i)=>{if(p.length>128)console.log(f,"defaultPrompt",i+1,p.length,p)})' "$f"
done
```

- **`keywords`: at most 25 entries.**
- **Every keyword should appear in a capability.** Capabilities are what the directory shows,
  so a keyword with no matching capability is a claim the listing does not support. Do not add
  a keyword for something no skill covers.
- **The OpenAI zip must not contain the root `plugins/<name>/plugin.json`** (the
  agent-plugins.org manifest). It declares no MCP, and the portal rejects the upload with
  "This package omits the plugin's existing MCP". `scripts/build-openai-zip.sh` strips it; keep
  it that way.

Capabilities, keywords and descriptions are public copy: finish changes with the
`SEO-GEO-AEO-Skill` audit (see the global instructions).

# Shared skills

`loomascale-ga4`, `-gtm`, `-gsc` and `-gmc` serve every LoomaScale tool, so they ship the
all-in plugin's skills. `plugins/loomascale/skills/` is the only place to edit them, and it
must stay a real directory there: Codex reads it through `skills: ./skills/`, Grok Build and
Antigravity from the plugin's own `skills/`, Gemini CLI through the root `skills` symlink.
After any skill edit run `make skills` (`node scripts/shared-skills.mjs`): it regenerates the
slice copies, changing only each `agents/openai.yaml` MCP server name and URL.
`validate-template.mjs` fails on a stale copy. Never edit the copies by hand.
