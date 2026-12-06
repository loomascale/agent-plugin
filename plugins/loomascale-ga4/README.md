# Google Analytics 4 (GA4) MCP plugin by LoomaScale

`loomascale-ga4` is a Google Analytics 4 (GA4) MCP plugin for Cursor, Claude Code,
Codex and Grok Build. It connects to your GA4 properties through LoomaScale to
analyze traffic, conversions, revenue and funnels. Requested tracking-setting
changes run only after a dry run and your approval.
It also includes the Google Ads, Meta Ads, TikTok Ads and LinkedIn Ads tools and the
other Google sources, with GA4 offered first when you connect.

The plugin connects your AI assistant to the LoomaScale MCP server at `https://api.loomascale.com/mcp/ga4` and
ships skills that tell the model how to use its tools safely.

Choose the plugin’s first suggested prompt or use `$getting-started` to check your connections and see a snapshot of your last 30 days. See the [getting-started skill](skills/getting-started/SKILL.md).

## What it does

- Google Analytics 4 account and property discovery
- Website traffic, source/medium, channels, users, sessions and engagement reports
- Landing page, event, key event and ecommerce revenue analysis
- Period comparisons to investigate traffic and conversion changes
- Ordered event funnels, completion rates and drop-offs by device
- Realtime activity and event reports for the last 30 minutes
- Conversion attribution, ad cost and ROAS reporting where available in GA4
- Property settings, attribution, custom dimensions, custom metrics, audiences, annotations and change history
- Key event, event rule, enhanced measurement, data redaction and web stream changes, each approved after a dry run
- Custom dimension, custom metric, audience, Google Ads link and attribution changes, each approved after a dry run
- Channel group, annotation, calculated metric, data retention, identity and Google signals changes after a dry run

## Example prompts

- "Show my Google Analytics website traffic and most popular pages for the last seven complete days."
- "Compare my GA4 traffic sources, key events and revenue for the last 30 complete days with the previous 30."
- "Preview marking generate_lead as a GA4 key event counted once per session. Show a dry run for approval; do not apply it."

## Install

You need a [LoomaScale](https://loomascale.com) account with Google Analytics connected.

Claude Code:

```text
/plugin marketplace add loomascale/agent-plugin
/plugin install loomascale-ga4@loomascale
```

Codex CLI:

```text
codex plugin marketplace add loomascale/agent-plugin
codex plugin add loomascale-ga4@loomascale
codex mcp login loomascale-ga4
```

### How do I connect Cursor to Google Analytics 4?

Create or merge this configuration in your project's `.cursor/mcp.json`, or use
`~/.cursor/mcp.json` for access across projects. Complete LoomaScale sign-in in your
browser when Cursor prompts you. No API key is needed; connect Google Analytics 4 in
the LoomaScale dashboard to access your own properties.

```json
{
  "mcpServers": {
    "loomascale-ga4": {
      "url": "https://api.loomascale.com/mcp/ga4"
    }
  }
}
```

Manual MCP setup connects the hosted tools; a plugin installation also includes the
bundled workflow skills. See the [official Cursor MCP setup guide](https://cursor.com/docs/mcp).

For Claude Code and Codex, complete browser sign-in when the client prompts you.

## Skills

These are the all-in plugin's skills, shared as is.

| Skill | What it covers |
|---|---|
| [`getting-started`](skills/getting-started/SKILL.md) | Check connections and plan access, see a 30-day snapshot and choose a single-source audit, a cross-source comparison or public competitor research. |
| [`competitor-ad-research`](skills/competitor-ad-research/SKILL.md) | Analyze competitors' public Google Ads and Meta Ads creatives, messaging, offers, calls to action and disclosed landing pages, with source links and coverage limits. |
| [`cross-source-insights`](skills/cross-source-insights/SKILL.md) | Explain marketing performance using relevant connected Google Ads, Meta Ads (Facebook Ads and Instagram Ads), TikTok Ads, LinkedIn Ads, Reddit Ads, Google Analytics 4 (GA4), Google Tag Manager (GTM), Google Search Console (GSC), Google Merchant Center (GMC) and Google Business Profile (GBP) evidence. |
| [`loomascale`](skills/loomascale/SKILL.md) | Work with connected LoomaScale integrations for Google Ads, Meta Ads (Facebook Ads and Instagram Ads), TikTok Ads, LinkedIn Ads, Reddit Ads, Google Analytics 4 (GA4), Google Tag Manager (GTM), Google Search Console (GSC), Google Merchant Center (GMC) and Google Business Profile (GBP). |
| [`gbp-profile-audit`](skills/gbp-profile-audit/SKILL.md) | Audit a Google Business Profile location for missing or outdated details and rank what to complete first. Read-only until you approve a change. |
| [`gbp-review-management`](skills/gbp-review-management/SKILL.md) | Analyze Google reviews, draft a personal reply to each and publish a reply only after you approve its exact text. |
| [`gbp-local-seo-report`](skills/gbp-local-seo-report/SKILL.md) | Compare Google Search and Maps impressions, calls, direction requests and website clicks period over period, with the search keywords that showed your profile. |

## What can the LoomaScale MCP server change in my accounts?

Depending on the connected platform and granted permissions, these tools can:

- Create, update, activate, pause, and delete advertising campaigns and related resources.
- Change advertising budgets and bidding strategies, which may affect actual advertising spend.
- Create, modify, and publish tracking configurations.
- Create, update, and delete supported analytics and marketing resources.
- Publish business profile updates and replies to customer reviews.

## Questions

### Can it change my GA4 settings without asking?

No. Reports never change settings. Key event, event rule, enhanced measurement, data redaction, web stream, custom dimension, custom metric, audience, Google Ads link, attribution, channel group, annotation, calculated metric, data retention, reporting identity and Google signals changes start with a dry run that shows the exact change, and apply only after you approve it. It can archive a custom dimension, custom metric or audience, remove a Google Ads link, and delete a channel group, annotation or calculated metric when you ask. It cannot install tags or delete properties or data streams. The one change that removes collected data is a shorter data retention period, which makes Google delete older user-level and event-level data; the dry run says so before you approve.

### Do I need this if I already use the `loomascale` plugin?

No. `loomascale-ga4` carries nearly the same tools as the [all-in-one Google Ads and Meta Ads MCP plugin](../loomascale): GA4 plus Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads and the other Google sources. The difference is setup: GA4 is the first source it offers to connect. Install one or the other, not both.

## How does authentication work?

The plugin holds no credentials. The server uses OAuth 2.1 with PKCE and dynamic client
registration: the client finds the authorization server from the first `401`, registers
itself, opens the browser for consent, and stores the token.

Network endpoints:

- `https://api.loomascale.com/mcp/ga4`: MCP server (Streamable HTTP)
- `https://api.loomascale.com/oauth/authorize`, `/oauth/token`, `/oauth/register`: OAuth 2.1 and dynamic client registration
- `https://api.loomascale.com/.well-known/oauth-authorization-server` and `/.well-known/oauth-protected-resource`: discovery metadata
- `https://loomascale.com/oauth-consent`: sign-in and consent screen

Your Google, Meta, TikTok, LinkedIn and Reddit connections live in the LoomaScale dashboard, not in
this plugin. Changes run only after you approve them.

## Files

```text
.claude-plugin/plugin.json   Claude Code manifest
.grok-plugin/plugin.json     Grok Build manifest
.codex-plugin/plugin.json    Codex manifest
.cursor-plugin/plugin.json   Cursor manifest
.mcp.json                    MCP server (Claude Code, Grok Build)
mcp.json                     MCP server (Codex, Cursor)
skills/                      Agent Skills
assets/                      logo
```

Part of [LoomaScale MCP plugins for Cursor and other AI assistants](https://github.com/loomascale/agent-plugin), built by
[LoomaScale](https://loomascale.com). LoomaScale is an independent product, not affiliated with or endorsed by Google, Meta or
LinkedIn. [Privacy](https://loomascale.com/privacy), [terms](https://loomascale.com/terms),
[contact](https://loomascale.com/contact). MIT licensed.
