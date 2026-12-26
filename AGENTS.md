# Repository layout: edit `src/`, never `plugins/`

`src/<name>/` is the source: every client's manifest, the MCP configs, `README.md`, `assets/`
and the skills. `scripts/generate.mjs` (`make generate`) writes one folder per client,
`plugins/<store>/<name>/` for `claude`, `codex`, `cursor`, `grok`, `antigravity` and
`agent-plugins` (Hermes Agent), plus the Codex marketplace `.agents/plugins/marketplace.json`.
Each generated folder holds only that client's manifest and MCP config, the README, the skills
and the images its manifest names, so it goes to that client's review as it is. The Claude
folder gets the plugin's one source image at the path its `icon` names, and no other image.

- Never edit `plugins/` or `.agents/` by hand; run `node scripts/generate.mjs` after any change
  under `src/` or to `.claude-plugin/marketplace.json`, and commit both.
- `node scripts/validate-template.mjs` (`make check`) fails when `plugins/` is out of date.
- `plugins/loomascale/` is a generated copy of `plugins/claude/loomascale/` (`LEGACY_PATHS` in
  `generate.mjs`): the published Claude directory listing "Ads & Marketing Insights by LoomaScale"
  reads that fixed path, and without it every push fails with "No files at the plugin path".
  Never remove it.
- `github.com/loomascale/loomascale-*` are generated copies of `plugins/grok/loomascale-*`, one
  repo each, because grok-build.directory allows one listing per repo. Never edit them; after a
  release run `node scripts/export-mirrors.mjs --push`.
- Marketplaces point at their own client's folders: `.claude-plugin/marketplace.json` at
  `./plugins/claude/<name>`, `.cursor-plugin/marketplace.json` at `./plugins/cursor/<name>`.
- A file a new client needs goes into `src/<name>/` and the client's entry in `STORES` in
  `scripts/generate.mjs`.

# Claude sub-plugins: one per integration, one server

Claude lists the all-in `loomascale` plugin plus one plugin per integration
(`loomascale-google-ads`, `loomascale-meta-ads`, ...), the way Markifact does. They are
Claude-only: the `src/loomascale-*` slices have no `.claude-plugin/`, and the other clients keep
the slice plugins and endpoints.

- Every sub-plugin is defined in `src/claude-plugins.json` and connects to the all-in server
  `https://api.loomascale.com/mcp` (the `ALL` endpoint, every tool) with the all-in skills.
  `generate.mjs` writes each `plugins/claude/<id>/`: manifest with `displayName`
  "`{integration} by LoomaScale`", icon, `.mcp.json` and a README rendered from the entry plus
  the all-in README's Skills, change-disclosure and authentication sections.
- Keep the "by LoomaScale" form. Claude's directory policy refused "Google Ads | LoomaScale" with
  "Name could be a brand's own; maker not clear" (Dec 20 2026): a name that holds a brand must
  say who makes it ("<Brand> Reports by <Your name>"), and one refusal makes the directory refuse
  every other plugin from the organization automatically until it is cleared.
  The check is not consistent: it passed "Google Ads by LoomaScale" but refused "Google Keyword
  Planner by LoomaScale" and "Microsoft Ads by LoomaScale", so those two set `displayName` in
  `src/claude-plugins.json` with a noun from its example ("... Research/Reports by LoomaScale").
- Each description carries `scope` (the full toolset) before the disclosure: the directory refused
  "Facebook Ads" with "Listing says less than the product does".
- Don't submit the ad-library plugins (`loomascale-meta-ad-library`,
  `loomascale-facebook-ad-library`) to the directory: refused with "Main purpose is a platform's
  content scraped on vendor servers" (SearchApi), and while one plugin stands refused the
  directory refuses all the others.
- Name each sub-plugin after the integration's highest-volume search term (Google Ads Keyword
  Planner, US). The "Ads Manager" terms rank higher for Meta, Facebook and TikTok but are the
  platforms' own product names, so they stay in descriptions and keywords, not in `displayName`.
- Bullets describe the full toolset: no "read-only" or "only Meta" claims about the whole
  plugin. Its description ends with the all-in disclosure (`disclosure` in the file).
- Add a sub-plugin to `src/claude-plugins.json`, then copy its id, description and version into
  `.claude-plugin/marketplace.json`; `validate-template.mjs` fails when they differ.

# OpenAI plugin manifest limits

The OpenAI plugin portal (platform.openai.com -> Plugins) validates every
`src/*/.codex-plugin/plugin.json` (zipped from `plugins/codex/`) on upload. Other agent manifests (`.claude-plugin`,
`.cursor-plugin`, `.grok-plugin`) are not subject to these limits.

- **`interface.capabilities`: each entry must be 120 characters or fewer.** Over the limit, the
  upload fails with "Enter valid capabilities of 120 characters or fewer." Shorten the wording;
  do not drop a claim or keyword to fit.
- **`interface.longDescription` (the listing's About text): 4,000 characters or fewer.** Over
  the limit, the upload fails with "Description must be 4,000 characters or fewer." Cut
  sentences that repeat another section first; keep every question heading, capability claim
  and stated limit. Aim for about 3,900 so a small edit does not tip it over.
- **Getting started skill: `extensions["com.openai"].onboardingSkill`**, a `./skills/<name>/SKILL.md`
  path. ChatGPT runs it from the "Set up" prompt after install. It is ignored at the manifest's
  top level (Dec 21 2026 upload showed no prompt); `validate-template.mjs` enforces the nesting.
- **`interface.defaultPrompt` (conversation starters): each entry must be 128 characters or
  fewer.** Over the limit, the upload fails with "Conversation starter N: Prompt must be 128
  characters or fewer." The same prompt usually also lives in the plugin's `README.md` and the
  skill's `agents/openai.yaml` `default_prompt`; change all copies together.

Check every plugin before building:

```bash
for f in src/*/.codex-plugin/plugin.json; do
  node -e 'const f=process.argv[1],m=require("./"+f);for(const c of m.interface.capabilities||[])if(c.length>120)console.log(f,"capability",c.length,c);const l=(m.interface.longDescription||"").length;if(l>4000)console.log(f,"longDescription",l);(m.interface.defaultPrompt||[]).forEach((p,i)=>{if(p.length>128)console.log(f,"defaultPrompt",i+1,p.length,p)});const n=m.extensions?.["com.openai"]?.review?.test_cases?.positive?.length;if(n!==undefined&&n!==5)console.log(f,"positive test cases",n)' "$f"
done
```

- **`keywords`: at most 25 entries.**
- **Every keyword should appear in a capability.** Capabilities are what the directory shows,
  so a keyword with no matching capability is a claim the listing does not support. Do not add
  a keyword for something no skill covers.
- **The OpenAI zip must not contain the root `plugin.json`** (the agent-plugins.org
  manifest). It declares no MCP, and the portal rejects the upload with "This package omits
  the plugin's existing MCP". `scripts/build-openai-zip.sh` zips `plugins/codex/<name>/`, which
  never holds it; keep `plugin.json` out of the `codex` entry in `STORES`.
- **No `$schema` in `src/<name>/mcp.json`.** The portal rejects the upload with "`$schema` is
  invalid: Extra inputs are not permitted." (`$schema` stays allowed in manifests.)
  `generate.mjs` adds it back to `plugins/agent-plugins/*/mcp.json` only: Hermes refuses an
  Agent Plugins `mcp.json` without it ("server declaration 'loomascale' has no matching mcp.json
  server").
- **Each server in `src/<name>/mcp.json` must declare `extensions.com.openai.auth.type`.**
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
gmc, gbp and reddit carry the full toolset, not just their product, and every Claude
sub-plugin uses the all-in `/mcp`, so it carries the all-in list. When a write tool is added
to an endpoint, update that plugin's section and description in the same change.

# Claude plugin directory: one image, named only by `icon`

Claude's automated review refuses a new plugin that ships any image or font besides its
listing icon, or whose text names an image or font file. That counts the icon too, and it
counts every file in the plugin folder, so it reads `plugins/claude/<name>/`. In a plugin
whose `.claude-plugin/plugin.json` sets `icon`:

- Keep exactly one image, `src/<name>/assets/icon.png` (512×512 PNG, the site's
  `web-app-manifest-512x512.png`), and no fonts. `generate.mjs` fails on a second image.
- Every Claude manifest sets `"icon": "./.claude-plugin/icon.png"`; `generate.mjs` writes the
  image there, and the Claude folder has no `assets/`. Our icon did not show in the listing as a
  385px RGB PNG under `assets/`; Markifact's listings show theirs from `.claude-plugin/icon.png`
  (512px RGBA), even where the manifest sets no `icon`. `validate-template.mjs` fails on any other
  path, or on an icon that is not a square PNG of at least 512px.
- The Codex `logo` and `composerIcon` and the Cursor and Grok `logo` name `./assets/icon.png`.
- Only the Claude `icon` field may name it in the Claude folder. Other clients' manifests are
  not in it, so the Codex `logo`/`composerIcon` and Cursor `logo` stay in their manifests.
  Keep image file names and remote image URLs out of skills and the README (skills use emoji
  glyphs for provider icons), because every client folder carries them.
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

The plugins in `SHARED_SKILL_PLUGINS` (`scripts/generate.mjs`: `loomascale-ga4`, `-gtm`, `-gsc`,
`-gmc`, `-gbp`, `-reddit`, `-tiktok`, `-tiktokpixel`, `-keywords`, `-youtube`, `-adlibrary`) serve
every LoomaScale tool, so they ship the all-in plugin's skills and have no `skills/` in `src/`.
`src/loomascale/skills/` is the only place to edit them, and it must stay a real directory:
Gemini CLI reads it through the root `skills` symlink. After any skill edit run
`node scripts/generate.mjs`: it copies the skills into every client folder, changing only
each `agents/openai.yaml` MCP server name and URL for the slice plugins.
