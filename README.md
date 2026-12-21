# LoomaScale MCP plugins for Cursor: Google Ads and Meta Ads

LoomaScale's Model Context Protocol (MCP) plugins connect Cursor, Claude Code, Codex,
Gemini CLI, Google Antigravity and Grok Build to advertising and marketing data. Use the main
plugin for Google Ads and Meta Ads audits, approved campaign changes and public competitor ad research,
or choose a focused plugin for Meta Ads, TikTok Ads, Reddit Ads or YouTube ads alone, analytics, tracking, organic search, product feeds or local business listings.

The hosted service supports Google Ads, Meta Ads (Facebook and Instagram), TikTok Ads, LinkedIn Ads,
Reddit Ads, Google Analytics 4, Google Tag Manager, Google Search Console, Google Merchant Center and Google Business Profile.
Competitor research uses Google Ads Transparency Center, Meta Ad Library and TikTok's ad library (Europe only). Every
change is shown to you first and runs only after you approve it. Ad budgets are also
checked against a daily spend cap you set.

## Which LoomaScale MCP plugin should I install?

Install `loomascale` for Google Ads, Meta Ads and the other supported integrations
through one MCP connection. Choose a focused plugin when you want Google Ads first in setup, or only need Meta Ads, Meta Pixel and Conversions API checks, TikTok Ads, LinkedIn Ads, Reddit Ads, Microsoft Ads, YouTube ads, Google Ads
keyword research, competitor ad research, Google Analytics 4, Google Tag Manager, Google Search Console, SEO across Search Console and GA4, Google Merchant Center, or Google Business Profile.
The table links to each plugin's setup and examples.

| Plugin | MCP endpoint | Use it for |
|---|---|---|
| [Google Ads and Meta Ads MCP (`loomascale`)](plugins/cursor/loomascale) | `https://api.loomascale.com/mcp` | Google Ads and Meta Ads audits, campaign management and public competitor ad analysis; TikTok Ads reporting and budget changes; LinkedIn Ads, Reddit Ads, GA4, GTM, GSC, GMC and Google Business Profile analysis |
| [Meta Ads MCP (`loomascale-meta`)](plugins/cursor/loomascale-meta) | `https://api.loomascale.com/mcp/meta` | Facebook and Instagram ad audits, delivery and Meta Pixel diagnosis, Meta Ad Library research, approved campaign changes |
| [Meta Pixel MCP (`loomascale-metapixel`)](plugins/cursor/loomascale-metapixel) | `https://api.loomascale.com/mcp/metapixel` | Read-only Meta Pixel and Conversions API checks: event counts by browser and server, Event Match Quality and Meta's suggested fixes |
| [TikTok Ads MCP (`loomascale-tiktok`)](plugins/cursor/loomascale-tiktok) | `https://api.loomascale.com/mcp/tiktok` | TikTok Ads audits, video creative and audience analysis, delivery and ad review diagnosis, previewed changes and paused Smart+ campaigns first, plus Google Ads, Meta, LinkedIn and Reddit Ads tools |
| [Google Ads MCP (`loomascale-tiktokpixel`)](plugins/cursor/loomascale-tiktokpixel) | `https://api.loomascale.com/mcp/tiktokpixel` | Google Ads first: wasted spend in search terms, negative keywords, conversion tracking audits, Keyword Planner research, paused campaign launches and approved changes, plus Meta, TikTok, LinkedIn and Reddit Ads tools |
| [Reddit Ads MCP (`loomascale-reddit`)](plugins/cursor/loomascale-reddit) | `https://api.loomascale.com/mcp/reddit` | Reddit Ads reports by campaign, subreddit and keyword, ad rejections, Reddit Pixel event checks and approved budget, bid and targeting changes first, plus Google Ads, Meta, TikTok and LinkedIn Ads tools |
| [Microsoft Ads MCP (`loomascale-msads`)](plugins/cursor/loomascale-msads) | `https://api.loomascale.com/mcp/msads` | Microsoft Ads (Bing Ads) reports, search terms, placements, UET and conversion goal checks, keyword research, and approved status, budget, bid and negative keyword changes |
| [LinkedIn Ads MCP (`loomascale-linkedin`)](plugins/cursor/loomascale-linkedin) | `https://api.loomascale.com/mcp/linkedin` | LinkedIn Ads reports, leads by job title, seniority and industry, waste audits and previewed campaign changes |
| [Google Ads Keyword Planner MCP (`loomascale-keywords`)](plugins/cursor/loomascale-keywords) | `https://api.loomascale.com/mcp/keywords` | Google Ads keyword research first: keyword ideas, search volume, bid ranges, campaign forecasts and ad group fit, plus the full Google Ads, Meta, TikTok, LinkedIn and Reddit Ads tools |
| [Google, Meta and TikTok Ad Library MCP (`loomascale-adlibrary`)](plugins/cursor/loomascale-adlibrary) | `https://api.loomascale.com/mcp/adlibrary` | Competitor ad research in the Google Ads Transparency Center, Meta Ad Library and TikTok ad library (Europe only), no ad account needed, plus Google Ads, Meta, TikTok, LinkedIn and Reddit Ads tools once connected |
| [YouTube Ads MCP (`loomascale-youtube`)](plugins/cursor/loomascale-youtube) | `https://api.loomascale.com/mcp/youtube` | YouTube ad reports by in-stream, in-feed and Shorts, video watch rates, wasted spend, paused Demand Gen launches and approved changes first, plus the full Google Ads, Meta, TikTok, LinkedIn and Reddit Ads tools |
| [Google Analytics 4 MCP (`loomascale-ga4`)](plugins/cursor/loomascale-ga4) | `https://api.loomascale.com/mcp/ga4` | Google Analytics 4 traffic, conversion and funnel reports first, plus Google Ads, Meta, TikTok, LinkedIn and Reddit Ads tools |
| [Google Tag Manager MCP (`loomascale-gtm`)](plugins/cursor/loomascale-gtm) | `https://api.loomascale.com/mcp/gtm` | Google Tag Manager tracking audits and confirmed publishes first, plus Google Ads, Meta, TikTok, LinkedIn and Reddit Ads tools |
| [Google Search Console MCP (`loomascale-gsc`)](plugins/cursor/loomascale-gsc) | `https://api.loomascale.com/mcp/gsc` | Google Search Console clicks, keyword opportunities, indexing and sitemaps first, plus Google Ads, Meta, TikTok, LinkedIn and Reddit Ads tools |
| [SEO MCP (`loomascale-seo`)](plugins/cursor/loomascale-seo) | `https://api.loomascale.com/mcp/seo` | SEO from your own Search Console and GA4 data: queries near page one, traffic drops, indexing and organic conversions |
| [Google Merchant Center MCP (`loomascale-gmc`)](plugins/cursor/loomascale-gmc) | `https://api.loomascale.com/mcp/gmc` | Google Merchant Center disapprovals, feed errors and product updates first, plus Google Ads, Meta, TikTok, LinkedIn and Reddit Ads tools |
| [Google Business Profile MCP (`loomascale-gbp`)](plugins/cursor/loomascale-gbp) | `https://api.loomascale.com/mcp/gbp` | Google Business Profile local SEO performance, Google reviews with approved replies and business listing updates first, plus Google Ads, Meta, TikTok, LinkedIn and Reddit Ads tools |


## How do I get started with LoomaScale?

Start with the full plugin’s [getting-started skill](src/loomascale/skills/getting-started/SKILL.md).
It checks your connections and plan access, then shows one connected account’s
last 30 days beside the 30 days before. Choose
a follow-up such as finding costly search terms, comparing ads with website
conversions, or researching competitors’ ads. If you’re new, connect a source
directly from the menu.

In Codex, use `$getting-started`. In Claude Code, Cursor or Grok Build, ask: "Help me get
started with LoomaScale for my business." See the
[getting-started guide](src/loomascale/README.md#how-do-i-get-started-with-loomascale)
for what to expect.

The GA4, Tag Manager, Search Console, Merchant Center, Business Profile and Reddit Ads
plugins open the same getting-started skill, with their own source checked first. The other
focused plugins open their own getting-started skill: Meta Ads, TikTok Ads, LinkedIn Ads, Microsoft Ads and
YouTube Ads compare two weeks of spend and results, the pixel plugins check that events
arrive, SEO shows the queries closest to page one, and Keyword Planner and Ad Library run one
sample search.

## How can I analyze competitors' ads?

Install `loomascale` and use its
[competitor-ad-research skill](src/loomascale/skills/competitor-ad-research/SKILL.md)
to compare competitors' Google Ads, Meta Ads and TikTok Ads creatives, messaging, offers and disclosed
landing pages. TikTok's public library covers ads shown in Europe only. Results include public ad-library links, dates and coverage limits.
LoomaScale sign-in is required; connecting your own ad account is unnecessary.
Public records do not reveal private budgets, conversions or ROAS.

Example: "Research example.com's Google ads in the US and compare its messaging with
the Meta ads from the competitor's official Page. Cite examples and explain any coverage limits."

See the [Google Ads and Meta Ads MCP guide](src/loomascale/README.md) for skills, example prompts and what the tools can change.

## Install

You need a [LoomaScale](https://loomascale.com) account. Public competitor ad research
does not require an ad-account connection. Connect the matching integration to inspect
or manage your own accounts. The 7-day free trial and the Free plan that
follows it both cover all plugins. The Free plan is read-only, with
1 advertising account and 1 property (GA4, Search Console, Merchant Center or Tag Manager)
per 30 days, and does not include competitor ad research.

### Claude Code

```text
/plugin marketplace add loomascale/agent-plugin
/plugin install loomascale@loomascale
```

Then run `/mcp`, pick the server, and finish sign-in in the browser. Guides:
[Connect Claude Code to Google Ads](https://loomascale.com/connect-claude-code-to-google-ads),
[Connect Claude Code to Meta Ads](https://loomascale.com/connect-claude-code-to-meta-ads).

#### Which LoomaScale plugins can I install in Claude Code?

Claude Code lists the all-in `loomascale` plugin and one plugin per integration. All of them
connect to the same server, `https://api.loomascale.com/mcp`, with the same skills, so one is
enough. Install the one named after the integration you work in, for example
`/plugin install loomascale-google-ads@loomascale`. The focused plugins in the table at the top
are for Codex, Cursor and Grok Build.

| Integration | Claude plugin |
|---|---|
| Google Ads | `loomascale-google-ads` |
| Google Business Profile | `loomascale-google-business-profile` |
| Google Analytics | `loomascale-google-analytics` |
| Google Search Console | `loomascale-google-search-console` |
| Google Tag Manager | `loomascale-google-tag-manager` |
| Meta Ad Library | `loomascale-meta-ad-library` |
| Facebook Ad Library | `loomascale-facebook-ad-library` |
| SEO | `loomascale-seo` |
| Meta Ads | `loomascale-meta-ads` |
| Google Merchant Center | `loomascale-google-merchant-center` |
| Google Keyword Planner | `loomascale-google-keyword-planner` |
| Facebook Ads | `loomascale-facebook-ads` |
| TikTok Ads | `loomascale-tiktok-ads` |
| Reddit Ads | `loomascale-reddit-ads` |
| Microsoft Ads | `loomascale-microsoft-ads` |
| YouTube Ads | `loomascale-youtube-ads` |
| LinkedIn Ads | `loomascale-linkedin-ads` |
| Instagram Ads | `loomascale-instagram-ads` |
| Meta Pixel | `loomascale-meta-pixel` |

### Codex

```text
codex plugin marketplace add loomascale/agent-plugin
codex plugin add loomascale@loomascale
codex mcp login loomascale
```

Guides: [Connect Codex to Google Ads](https://loomascale.com/connect-codex-to-google-ads),
[Connect Codex to Meta Ads](https://loomascale.com/connect-codex-to-meta-ads).

### How do I connect Cursor to Google Ads and Meta Ads?

Create or merge the following configuration in `.cursor/mcp.json` in your project.
For access across projects, use `~/.cursor/mcp.json` instead. Complete LoomaScale
sign-in in your browser when Cursor prompts you, then ask for a read-only account audit.
No API key is needed.

```json
{
  "mcpServers": {
    "loomascale": {
      "url": "https://api.loomascale.com/mcp"
    }
  }
}
```

For a focused connection, use its plugin ID and endpoint from the table above.
Manual MCP setup connects the hosted tools; a plugin installation also includes the
bundled workflow skills. See the [official Cursor MCP setup guide](https://cursor.com/docs/mcp).

### How do I connect Gemini CLI to Google Ads and Meta Ads?

Install the main `loomascale` plugin as a Gemini CLI extension. The extension adds the
hosted MCP server and the bundled workflow skills.

```text
gemini extensions install https://github.com/loomascale/agent-plugin
```

Restart Gemini CLI and run `/mcp auth loomascale`. Then finish LoomaScale sign-in in the
browser and ask for a read-only account audit. No API key is needed. Run
`gemini extensions update loomascale` to get new versions. Gemini CLI supports only the
main plugin, because it reads `gemini-extension.json` from the repository root. See the
[official Gemini CLI extensions guide](https://geminicli.com/docs/extensions/).

### How do I connect Google Antigravity to Google Ads and Meta Ads?

Install the main `loomascale` plugin with the Antigravity CLI. The plugin adds the hosted
MCP server and the bundled workflow skills.

```text
agy plugin install https://github.com/loomascale/agent-plugin/tree/main/plugins/antigravity/loomascale
```

Open `/plugin`, expand **loomascale** under Installed and choose **Sign in**. Then finish
LoomaScale sign-in in the browser and ask for a read-only account audit. No API key is
needed. Antigravity reads `.antigravity-plugin/plugin.json` and `mcp_config.json` from the
plugin folder. See the
[official Antigravity plugin guide](https://antigravity.google/docs/build-plugins/).

### Grok Build

Open `/plugin`, search for **LoomaScale**, and install.

### How do I connect Hermes Agent to Google Ads and Meta Ads?

Install the plugin from the Hermes plugin catalog, then sign in in your browser. The
package marks the LoomaScale server `trust: untrusted`, so Hermes asks before every
write-capable call.

```text
hermes plugins install loomascale
hermes plugins enable loomascale
hermes mcp login loomascale
```

Without the plugin, add the server and sign in. No API key is needed.

```text
hermes mcp add loomascale https://api.loomascale.com/mcp --auth oauth
hermes mcp login loomascale
```

Then set `trust: untrusted` on the server in `~/.hermes/config.yaml`, the same approval
gate the plugin package sets, so write tools that change live campaigns, budgets and
bids ask before they run:

```yaml
mcp_servers:
  loomascale:
    url: https://api.loomascale.com/mcp
    auth: oauth
    trust: untrusted
```

### ChatGPT and Claude on the web

Use the published LoomaScale app instead:
[Connect ChatGPT to Google Ads](https://loomascale.com/connect-chatgpt-to-google-ads),
[Connect Claude to Google Ads](https://loomascale.com/connect-claude-to-google-ads).

## How does LoomaScale authentication work?

The plugins hold no credentials. The server uses OAuth 2.1 with PKCE and dynamic client
registration. Your client finds the authorization server from the first `401`, registers
itself, opens the browser for consent and stores the token. You don't paste an API key
anywhere. Google, Meta, TikTok, LinkedIn and Reddit are connected in the LoomaScale dashboard.

## Repository layout

```text
src/<name>/                       Source: edit here
  .claude-plugin/plugin.json      Claude Code manifest
  .codex-plugin/plugin.json       Codex manifest
  .cursor-plugin/plugin.json      Cursor manifest
  .grok-plugin/plugin.json        Grok Build manifest
  .antigravity-plugin/plugin.json Antigravity manifest (main plugin only)
  plugin.json                     agent-plugins.org manifest for Hermes Agent (main plugin only)
  .mcp.json                       MCP server (Claude Code, Grok Build)
  mcp.json                        MCP server (Codex, Cursor, Hermes Agent)
  mcp_config.json                 MCP server (Antigravity, main plugin only)
  skills/                         Agent Skills (src/loomascale/skills is shared)
  assets/                         Logo
  README.md
plugins/<store>/<name>/           Generated: what each client installs
.claude-plugin/marketplace.json   Claude Code marketplace -> plugins/claude/
.agents/plugins/marketplace.json  Codex marketplace -> plugins/codex/ (generated)
.cursor-plugin/marketplace.json   Cursor marketplace -> plugins/cursor/
gemini-extension.json             Gemini CLI extension (main plugin only)
skills -> src/loomascale/skills   Skills for the Gemini CLI extension
scripts/generate.mjs              Writes plugins/ from src/
scripts/build-openai-zip.sh       Zips plugins/codex/ for the OpenAI portal
scripts/validate-template.mjs     Manifest and repository validator
scripts/validate-template.test.mjs Validation regression tests
scripts/schemas/                  Pinned official Cursor JSON schemas
```

### Why does each client get its own plugin folder?

Each folder under `plugins/<store>/` holds only one client's manifest, MCP config, skills and
images, so it passes that client's plugin directory review as it is. Clients install only the
plugin folder, and each review reads every file in it.

`scripts/generate.mjs` writes `plugins/claude`, `plugins/codex`, `plugins/cursor`,
`plugins/grok`, `plugins/antigravity` and `plugins/agent-plugins` from `src/`. Edit `src/`,
then run `node scripts/generate.mjs`; the validator fails when `plugins/` is out of date.

### How do I validate the plugin folders?

From the repository root, install the validation dependencies and run both checks:

```sh
npm ci
npm run validate
npm test
```

`npm run validate` first checks that `plugins/` matches `src/`. It then checks the Cursor
manifests against pinned copies of the [official Cursor JSON schemas](https://github.com/cursor/plugins/tree/main/schemas)
in `scripts/schemas/`, the marketplace paths, and the Claude folders against the directory
review's image and setup-text rules. Validation runs
offline after dependencies are installed. You can also invoke it directly with
`node scripts/validate-template.mjs`.

## Questions

### Can the model spend money without asking?

No. Every budget change, status change, activation and campaign creation is shown to you
first. It runs only after you confirm it, and the server then checks it against your
daily spend cap. New campaigns are created paused.

### Do I need a Google Ads developer token or Meta app?

No. Sign in to LoomaScale once in the browser. LoomaScale holds the platform connections.

### Does it work with a Google Ads manager (MCC) account?

Yes. Connect a manager (MCC) account, then choose a client account your Google login can access and that is enabled in LoomaScale. Reports and changes target that client account.

## Who builds this

[LoomaScale](https://loomascale.com) is an AI operator for Google Ads and Meta Ads, built
by Andrii Pasika. [Privacy](https://loomascale.com/privacy),
[terms](https://loomascale.com/terms), [contact](https://loomascale.com/contact).
LoomaScale is an independent product, not affiliated with or endorsed by Google, Meta or
LinkedIn.

## Self-hosting

The open-source Google Ads and Meta Ads tools run against your own accounts:
[loomascale/ads-mcp](https://github.com/loomascale/ads-mcp).

## License

MIT. See [LICENSE](LICENSE). Some skills adapt MIT-licensed work; see [third-party notices](THIRD_PARTY_NOTICES.md).
