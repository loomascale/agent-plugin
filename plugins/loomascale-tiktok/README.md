# TikTok Ads MCP plugin by LoomaScale

`loomascale-tiktok` is a TikTok Ads MCP plugin for Cursor, Claude Code, Codex and Grok
Build. It connects to your TikTok ad accounts through LoomaScale to find wasted spend,
compare video creatives and audiences, diagnose delivery and ad review, and make
campaign changes you preview and approve.
It also includes the Google Ads, Meta Ads, LinkedIn Ads and Reddit Ads tools
and the Google sources, with TikTok Ads offered first when you connect.

The plugin connects your AI assistant to the LoomaScale MCP server at `https://api.loomascale.com/mcp/tiktok` and
ships skills that tell the model how to use its tools safely.

Choose the plugin’s first suggested prompt or use `$getting-started` to check your connections and see a snapshot of your last 30 days. See the [getting-started skill](skills/getting-started/SKILL.md).

## What it does

- TikTok Ads performance: spend, conversions and cost per conversion by campaign, ad group or ad
- Video creative analysis: hook rate, hold rate and completion rate by ad, video or Smart+ creative
- Audience breakdowns by age, gender, country, placement, platform, language, network or interest
- Delivery diagnosis: TikTok's ad group diagnostics, ad review reasons and creative fatigue (where TikTok enables it)
- TikTok Pixel event counts, browser and server, for up to 30 days (read-only; the [TikTok Pixel plugin](../loomascale-tiktokpixel) offers the same tools with pixel health as its starting point)
- Competitor research in TikTok's public ad library: find an advertiser and list the ads it showed in a European country (no TikTok connection needed for these lookups)
- Preview, then apply, status, budget, bid, targeting, schedule and name changes you approve
- Create paused Upgraded Smart+ website campaigns, ad groups and ads from your creative library
- Daily budgets above your spend cap are refused; nothing is deleted
- Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads and Reddit Ads audits, GA4 and the other Google sources in the same plugin, with campaign changes applied only after your approval

## Example prompts

- "Audit my TikTok Ads for the last 30 days: which ad groups and ads spent money without conversions?"
- "Which of my TikTok videos hook and hold viewers best? Compare view rates and cost per conversion by video."
- "Why is my TikTok ad group not delivering? Check TikTok's diagnostics and ad review."

## Install

You need a [LoomaScale](https://loomascale.com) account with TikTok Ads connected.

Claude Code:

```text
/plugin marketplace add loomascale/agent-plugin
/plugin install loomascale-tiktok@loomascale
```

Codex CLI:

```text
codex plugin marketplace add loomascale/agent-plugin
codex plugin add loomascale-tiktok@loomascale
codex mcp login loomascale-tiktok
```

### How do I connect Cursor to TikTok Ads?

Create or merge this configuration in your project's `.cursor/mcp.json`, or use
`~/.cursor/mcp.json` for access across projects. Complete LoomaScale sign-in in your
browser when Cursor prompts you. No API key is needed; connect TikTok Ads in the
LoomaScale dashboard to access your own ad accounts.

```json
{
  "mcpServers": {
    "loomascale-tiktok": {
      "url": "https://api.loomascale.com/mcp/tiktok"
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

### Can it change my campaigns without asking?

No. Reports and diagnostics are read-only. Every change is previewed first and runs
only after you approve it. Daily budgets above the spend cap you set in LoomaScale are
refused, and new Smart+ campaigns are always created paused.

### Can it delete campaigns or upload videos?

No. It pauses instead of deleting, and it builds ads only from videos already in your
TikTok creative library. Deletion and uploads happen in TikTok Ads Manager.

### Can it show a competitor's TikTok ads?

Yes, for Europe. Three tools read TikTok's public
[Commercial Content Library](https://library.tiktok.com/): they find a registered
advertiser, list the ads it showed in a country, and read who paid for an ad, its landing
page and the countries, ages and genders it targeted. TikTok publishes this library for
the European Economic Area, Switzerland, Turkey and the United Kingdom only, so ads shown
in the United States are not available. Spend, clicks and conversions are never public.
These lookups need a trial or a paid LoomaScale plan.

### Do I need this if I already use the `loomascale` plugin?

No. `loomascale-tiktok` carries nearly the same tools as the [all-in-one Google Ads and Meta Ads MCP plugin](../loomascale): TikTok Ads plus Google Ads, Meta Ads, LinkedIn Ads, Reddit Ads, GA4 and the other Google sources. The difference is setup: TikTok Ads is the first source it offers to connect. Install one or the other, not both.

## How does authentication work?

The plugin holds no credentials. The server uses OAuth 2.1 with PKCE and dynamic client
registration: the client finds the authorization server from the first `401`, registers
itself, opens the browser for consent, and stores the token.

Network endpoints:

- `https://api.loomascale.com/mcp/tiktok`: MCP server (Streamable HTTP)
- `https://api.loomascale.com/oauth/authorize`, `/oauth/token`, `/oauth/register`: OAuth 2.1 and dynamic client registration
- `https://api.loomascale.com/.well-known/oauth-authorization-server` and `/.well-known/oauth-protected-resource`: discovery metadata
- `https://loomascale.com/oauth-consent`: sign-in and consent screen

Your TikTok, Google, Meta and LinkedIn connections live in the LoomaScale dashboard, not in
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
[LoomaScale](https://loomascale.com). LoomaScale is an independent product, not affiliated with or endorsed by Google, Meta, TikTok, LinkedIn or Reddit. [Privacy](https://loomascale.com/privacy), [terms](https://loomascale.com/terms),
[contact](https://loomascale.com/contact). MIT licensed.
