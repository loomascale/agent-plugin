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
  node -e 'const f=process.argv[1],m=require("./"+f);for(const c of m.interface.capabilities||[])if(c.length>120)console.log(f,"capability",c.length,c);const l=(m.interface.longDescription||"").length;if(l>4000)console.log(f,"longDescription",l);(m.interface.defaultPrompt||[]).forEach((p,i)=>{if(p.length>128)console.log(f,"defaultPrompt",i+1,p.length,p)});const n=m.extensions?.["com.openai"]?.review?.test_cases?.positive?.length;if(n!==undefined&&n!==5)console.log(f,"positive test cases",n)' "$f"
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
- **Each server in `plugins/<name>/mcp.json` must declare `extensions.com.openai.auth.type`.**
  Without it, the portal rejects the upload with "Declare extensions.com.openai.auth.type for
  the MCP server." The portal reads auth from `mcp.json`. LoomaScale servers use OAuth with
  dynamic client registration. OAuth also needs explicit `authorizationUrl` and `tokenUrl`
  (else "Declare both authorizationUrl and tokenUrl for OAuth."); the values come from
  `https://api.loomascale.com/.well-known/oauth-authorization-server`:

  ```json
  "extensions": {"com.openai": {"auth": {
    "type": "oauth",
    "authorizationUrl": "https://api.loomascale.com/oauth/authorize",
    "tokenUrl": "https://api.loomascale.com/oauth/token",
    "registrationUrl": "https://api.loomascale.com/oauth/register",
    "client": {"mode": "dcr"}
  }}}
  ```

  Do not add it to `.mcp.json`: Codex rejects an `extensions` field there and drops the
  server (openai/codex#53658).

## Review test cases

"Add review information -> Test cases" requires **exactly 5 test cases** per plugin: "Please
provide exactly 5 test cases that we can use to test your MCP server's functionality. Ensure
you have coverage over all the major use cases that you intend to support and include all
information required to successfully run the test case."

- They live in `.codex-plugin/plugin.json` under `extensions.com.openai.review.test_cases`.
  **`positive` must have exactly 5 entries**, each with `description`, `prompt`,
  `tools_triggered` and `expected_behavior`. `negative` lists prompts the plugin must not act
  on (`description`, `prompt`, `expected_behavior`). The check script above flags a wrong count.
- Cover the major use cases the listing claims: the `getting-started-*` skill plus one case
  per capability group. A capability with no test case is a claim the reviewer cannot check.
- Write each case against the live tool schemas and descriptions: expect only what a tool
  returns, and use only argument combinations it accepts.
- For a plugin with write tools, include one write case that runs as a dry run and is applied
  only after approval.

Capabilities, keywords and descriptions are public copy: finish changes with the
`SEO-GEO-AEO-Skill` audit (see the global instructions).

# Claude plugin directory: disclose write tools

Claude's review refuses a plugin whose server has tools that send, publish, delete, pay or
change access when the README, manifest and component descriptions do not say so. Every
plugin README has a `## What can the LoomaScale MCP server change in my accounts?` section
listing, in plain words, what that endpoint's tools can send, publish, delete, spend and
change access to, and the `.claude-plugin` / `.grok-plugin` descriptions and
`.claude-plugin/marketplace.json` end with an "After your approval its tools can ..." clause.
Derive the lists from the endpoint's slice in the backend's `McpEndpoint.java`: ga4, gtm, gsc,
gmc, gbp and reddit carry the full toolset, not just their product. When a write tool is added
to an endpoint, update that plugin's section and description in the same change.

# Claude plugin directory: one image, named only by `icon`

Claude's automated review refuses a new plugin that ships any image or font besides its
listing icon, or whose text names an image or font file. That counts the icon too, and it
counts every file in the plugin folder, the other agents' manifests included. In a plugin
whose `.claude-plugin/plugin.json` sets `icon`:

- Keep exactly one image, `assets/icon.png` (512×512 PNG; the live 385px icon did not render in the listing), and no fonts.
- Only the Claude `icon` field may name it. Leave `logo`/`composerIcon` out of the Codex,
  Cursor, Grok and Antigravity manifests, and keep image file names and remote image URLs out
  of skills and the README (skills use emoji glyphs for provider icons).
- `scripts/build-openai-zip.sh` adds the Codex `logo` and `composerIcon` back into the
  OpenAI zip.
- `validate-template.mjs` fails on a violation.

In an update to a live plugin, keep every image and font as it is in the live version, or
remove them all.

The same review refuses text anywhere in the plugin folder that reads like setup:
- install steps or the word "install"
- shell or package-manager commands (`npm`, `curl` and the like)
- `$VARIABLES`, Codex `$skill` invocations included
- settings or credentials file names such as `.mcp.json` and `config.yaml`
- `--options`, CSS custom properties included
- `window.*` code

Keep setup steps in the repository-root README, which sits outside every plugin folder,
and link to it without an `#install` anchor. The check also reads plain verbs as install
steps: "pull", "add" and "fetch" next to a product name ("pull GA4 to add a source")
were enough to flag a skill. `validate-template.mjs` warns on matches.
Allowed: `$schema` keys and the manifests' `mcpServers` path.

# Claude plugin directory: name the ad-library data source

Claude's review refuses a server that serves another company's branded API with
LoomaScale's credentials unless the listing names the party it relays to. The Google,
Meta and TikTok ad-library tools get their data from SearchApi (searchapi.io) under
LoomaScale's key (`SearchApi*Client.java` in the backend), not from Google, Meta or
TikTok APIs. Wherever a skill, README or description claims competitor or ad-library
research, say the records are sourced from SearchApi and that the user connects no
Google, Meta or TikTok account for it. If the backend changes provider, change the name
everywhere in the same change.

# Shared skills

`loomascale-ga4`, `-gtm`, `-gsc`, `-gmc`, `-gbp` and `-reddit` serve every LoomaScale tool, so they ship the
all-in plugin's skills. `plugins/loomascale/skills/` is the only place to edit them, and it
must stay a real directory there: Codex reads it through `skills: ./skills/`, Grok Build and
Antigravity from the plugin's own `skills/`, Gemini CLI through the root `skills` symlink.
After any skill edit run `make skills` (`node scripts/shared-skills.mjs`): it regenerates the
slice copies, changing only each `agents/openai.yaml` MCP server name and URL.
`validate-template.mjs` fails on a stale copy. Never edit the copies by hand.
