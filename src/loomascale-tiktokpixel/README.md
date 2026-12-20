# Google Ads MCP plugin by LoomaScale

LoomaScale's Google Ads MCP plugin (`loomascale-tiktokpixel`) connects Cursor, Claude Code,
Codex and Grok Build to your Google Ads accounts through LoomaScale. Use it to find wasted
spend in search terms, add negative keywords, audit conversion tracking, research keywords
with Google Keyword Planner data, launch paused campaigns, and make changes you preview and
approve.
It also includes the Meta Ads, TikTok Ads, LinkedIn Ads and Reddit Ads tools and the other
Google sources, with Google Ads offered first when you connect.

The plugin connects your AI assistant to the LoomaScale MCP server at `https://api.loomascale.com/mcp/tiktokpixel` and
ships skills that tell the model how to use its tools safely.

Choose the plugin’s first suggested prompt or use `$getting-started` to check your connections and see a snapshot of your last 30 days. See the [getting-started skill](skills/getting-started/SKILL.md).

## What it does

- Wasted spend: campaigns, ad groups, ads, keywords and search terms ranked by spend without conversions
- Search terms: the queries that triggered your ads, the keyword each matched and whether it is already excluded; negative keywords and brand exclusions added on approval
- Performance: impressions, clicks, cost, CTR, average CPC, conversions and conversion value by account, campaign, ad group, ad or keyword, split by device, day, hour or network, with search impression share lost to budget or rank
- Conversion tracking: every conversion action with its counting, attribution and primary status, and the conversions each recorded
- Keyword research: Google Keyword Planner ideas, search volume, competition, bid ranges, forecasts and ad group themes
- Launches: Search, Performance Max, Shopping and Demand Gen campaigns, created paused until you activate them
- Approved changes: status, budgets, bidding, targeting, responsive search ads, keywords, sitelinks, callouts, conversion goals, offline conversions and Customer Match lists
- Read-only Google Ads Query Language (GAQL) queries, and comparisons across accounts under a manager (MCC) account
- Daily budgets above your spend cap are refused
- Meta Ads, TikTok Ads, LinkedIn Ads and Reddit Ads audits, competitor ad research, GA4 and the other Google sources in the same plugin, with campaign changes applied only after your approval

## Example prompts

- "Which Google Ads search terms wasted money in the last 30 days, and which negative keywords should I add?"
- "Is my Google Ads conversion tracking set up right? Check for duplicate, idle or misconfigured conversion actions."
- "Which of my Google Ads campaigns are losing search impression share to budget or rank?"

## Install

You need a [LoomaScale](https://loomascale.com) account with Google Ads connected.

Claude Code:

```text
/plugin marketplace add loomascale/agent-plugin
/plugin install loomascale-tiktokpixel@loomascale
```

Codex CLI:

```text
codex plugin marketplace add loomascale/agent-plugin
codex plugin add loomascale-tiktokpixel@loomascale
codex mcp login loomascale-tiktokpixel
```

### How do I connect Cursor to Google Ads?

Create or merge this configuration in your project's `.cursor/mcp.json`, or use
`~/.cursor/mcp.json` for access across projects. Complete LoomaScale sign-in in your
browser when Cursor prompts you. No API key or Google Ads developer token is needed;
connect Google Ads in the LoomaScale dashboard to access your own accounts.

```json
{
  "mcpServers": {
    "loomascale-tiktokpixel": {
      "url": "https://api.loomascale.com/mcp/tiktokpixel"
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

## What can the LoomaScale MCP server change in my accounts?

Depending on the connected platform and granted permissions, these tools can:

- Create, update, activate, pause, and delete advertising campaigns and related resources.
- Change advertising budgets and bidding strategies, which may affect actual advertising spend.
- Send offline conversions and customer lists (Customer Match and custom audiences) to ad platforms.
- Create, modify, and publish tracking configurations.
- Create, update, and delete supported analytics and marketing resources, and add or remove Search Console properties, Merchant Center settings and GA4 configuration.
- Publish business profile updates and replies to customer reviews.

## Questions

### Which Google Ads campaign types does it cover?

Search, Performance Max, Shopping and Demand Gen campaigns can be reported, created and
changed. Other types, such as classic Video and App campaigns, are reported; changes the
tools do not support are recommended for you to make in Google Ads. See Google's
[campaign types overview](https://support.google.com/google-ads/answer/2567043).

### Can it change my campaigns without asking?

No. Reports and audits are read-only. Every change is previewed first and runs only after
you approve it. New campaigns are created paused. Daily budgets above the spend cap you set
in LoomaScale are refused.

### Does it work with manager (MCC) accounts?

Yes. It lists every account you reach through a manager account and works in any of them
by id or name. Manager accounts hold no campaigns themselves.

### Can it install the Google tag or pay my invoices?

No. Tags are installed on your website or through Google Tag Manager, and billing is
handled in Google Ads. The assistant can audit your Tag Manager container and check your
billing setup.

### Why is the plugin named `loomascale-tiktokpixel`?

The name was set when the plugin was listed as TikTok Pixel, and plugin names cannot change
in the directories. It is now the Google Ads plugin; installs and the MCP endpoint keep
working under the same name.

### Do I need this if I already use the `loomascale` plugin?

No. `loomascale-tiktokpixel` carries nearly the same tools as the [all-in-one Google Ads and Meta Ads MCP plugin](../loomascale): Google Ads, Keyword Planner, Meta Ads, TikTok Ads, LinkedIn Ads, Reddit Ads, GA4 and the other Google sources. The difference is setup: Google Ads is the first source it offers to connect. Install one or the other, not both.

## How does authentication work?

The plugin holds no credentials. The server uses OAuth 2.1 with PKCE and dynamic client
registration: the client finds the authorization server from the first `401`, registers
itself, opens the browser for consent, and stores the token.

Network endpoints:

- `https://api.loomascale.com/mcp/tiktokpixel`: MCP server (Streamable HTTP)
- `https://api.loomascale.com/oauth/authorize`, `/oauth/token`, `/oauth/register`: OAuth 2.1 and dynamic client registration
- `https://api.loomascale.com/.well-known/oauth-authorization-server` and `/.well-known/oauth-protected-resource`: discovery metadata
- `https://loomascale.com/oauth-consent`: sign-in and consent screen

Your Google Ads connection lives in the LoomaScale dashboard, not in this plugin.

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
[LoomaScale](https://loomascale.com). LoomaScale is an independent product, not affiliated with or endorsed by Google, Meta, TikTok, LinkedIn or Reddit.
[Privacy](https://loomascale.com/privacy), [terms](https://loomascale.com/terms),
[contact](https://loomascale.com/contact). MIT licensed.
