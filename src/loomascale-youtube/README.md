# YouTube Ads MCP plugin by LoomaScale

`loomascale-youtube` is a YouTube Ads MCP plugin for Cursor, Claude Code, Codex and Grok
Build. YouTube ads run in Google Ads, so the plugin connects to your Google Ads accounts
through LoomaScale. Use it to report video ad results by in-stream, in-feed and Shorts,
see which video ads hold viewers, find spend without conversions, launch paused Demand
Gen video campaigns, and make changes you preview and approve.
It also includes the rest of the Google Ads tools (Search, Performance Max, Shopping), the
Meta Ads, TikTok Ads, LinkedIn Ads and Reddit Ads tools and the other Google sources, with
Google Ads offered first when you connect.

The plugin connects your AI assistant to the LoomaScale MCP server at `https://api.loomascale.com/mcp/youtube` and
ships skills that tell the model how to use its tools safely.

Choose the plugin’s first suggested prompt or use `$getting-started` to check your connections and see a snapshot of your last 30 days. See the [getting-started skill](skills/getting-started/SKILL.md).

## What it does

- YouTube ad reports: spend, impressions, views, view rate, cost per view, clicks and conversions by account, campaign, ad group or ad, for any date range
- YouTube surfaces: Demand Gen results split by in-stream, in-feed and Shorts
- Watch-through: the 25%, 50%, 75% and 100% watch rates of each video ad
- Waste and pacing: campaigns, audiences and locations that spend without conversions, and today's spend against daily budgets
- Demand Gen launches: a new video campaign from videos already on YouTube, created paused until you activate it
- Preview, then apply, status, budget, bidding, ad group targeting and YouTube channel changes you approve
- Daily budgets above your spend cap are refused
- Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads and Reddit Ads audits, GA4 and the other Google sources in the same plugin, with campaign changes applied only after your approval

## Example prompts

- "How did my YouTube ads do over the last 30 days, split by in-stream, in-feed and Shorts?"
- "Which of my YouTube video ads keep viewers watching to the end?"
- "Create a paused Demand Gen campaign for my YouTube video with a $10 daily budget in the United States."

## Install

You need a [LoomaScale](https://loomascale.com) account with Google Ads connected. There
is no separate YouTube connection.

Claude Code:

```text
/plugin marketplace add loomascale/agent-plugin
/plugin install loomascale-youtube@loomascale
```

Codex CLI:

```text
codex plugin marketplace add loomascale/agent-plugin
codex plugin add loomascale-youtube@loomascale
codex mcp login loomascale-youtube
```

### How do I connect Cursor to YouTube Ads?

Create or merge this configuration in your project's `.cursor/mcp.json`, or use
`~/.cursor/mcp.json` for access across projects. Complete LoomaScale sign-in in your
browser when Cursor prompts you. No API key or Google Ads developer token is needed;
connect Google Ads in the LoomaScale dashboard to access your own accounts.

```json
{
  "mcpServers": {
    "loomascale-youtube": {
      "url": "https://api.loomascale.com/mcp/youtube"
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
- Create, modify, and publish tracking configurations.
- Create, update, and delete supported analytics and marketing resources.
- Publish business profile updates and replies to customer reviews.

## Questions

### Which YouTube campaigns does it cover?

Demand Gen campaigns, which serve on YouTube in-stream, in-feed and Shorts, and classic
Video campaigns. Both are reported. Classic Video campaigns can only be changed in the
Google Ads interface, so for those the assistant recommends the change to make there. See
Google's [Demand Gen campaigns overview](https://support.google.com/google-ads/answer/13695777).

### Are views the same as YouTube channel views?

No. Views, view rate and cost per view are ad views as Google Ads counts them. Organic
channel views, subscribers and watch time live in YouTube Studio, which this plugin does
not read.

### Can it change my campaigns without asking?

No. Reports and audits are read-only. Every change is previewed first and runs only after
you approve it. New campaigns, ad groups and ads are created paused. Daily budgets above
the spend cap you set in LoomaScale are refused.

### Can it upload videos?

No. Ads use videos already on YouTube. Uploading and editing videos is done in YouTube
Studio.

### Do I need this if I already use the `loomascale` plugin?

No. `loomascale-youtube` carries nearly the same tools as the [all-in-one Google Ads and Meta Ads MCP plugin](../loomascale): YouTube and Demand Gen reporting plus the rest of Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads, Reddit Ads, GA4 and the other Google sources. The difference is setup: Google Ads is the first source it offers to connect. Install one or the other, not both.

## How does authentication work?

The plugin holds no credentials. The server uses OAuth 2.1 with PKCE and dynamic client
registration: the client finds the authorization server from the first `401`, registers
itself, opens the browser for consent, and stores the token.

Network endpoints:

- `https://api.loomascale.com/mcp/youtube`: MCP server (Streamable HTTP)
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
[LoomaScale](https://loomascale.com). LoomaScale is an independent product, not affiliated with or endorsed by Google, Meta, TikTok, LinkedIn or Reddit. [Privacy](https://loomascale.com/privacy), [terms](https://loomascale.com/terms),
[contact](https://loomascale.com/contact). MIT licensed.
