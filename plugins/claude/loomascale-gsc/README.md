# Google Search Console (GSC) MCP plugin by LoomaScale

`loomascale-gsc` is a Google Search Console (GSC) MCP plugin for Cursor, Claude Code,
Codex and Grok Build. It connects to your Search Console properties through LoomaScale
to compare organic traffic, find keyword opportunities and low-CTR pages, inspect
indexing status, and make requested sitemap and property changes.
It also includes the Google Ads, Meta Ads, TikTok Ads and LinkedIn Ads tools and the
other Google sources, with Search Console offered first when you connect.

The plugin connects your AI assistant to the LoomaScale MCP server at `https://api.loomascale.com/mcp/gsc` and
ships skills that tell the model how to use its tools safely.

Choose the plugin’s first suggested prompt or use `$getting-started` to check your connections and see a snapshot of your last 30 days. See the [getting-started skill](skills/getting-started/SKILL.md).

## What it does

- Google Search Console property discovery with access and verification status
- SEO reports: clicks, impressions, CTR and average keyword position by query, page, country, device and date
- Organic traffic comparisons to identify pages and queries gaining or losing clicks
- Keyword opportunities near top search positions, with brand terms excluded
- Low-CTR pages with high impressions and estimated click potential
- URL Inspection: stored indexing status, Google-selected canonical and last crawl
- Sitemap status: last download, processing, errors and warnings
- Sitemap submission, resubmission and removal, on request
- Add a Search Console property, or remove one after you confirm it
- No indexing requests: Google offers no public API for them on normal pages

## Example prompts

- "Compare my Google Search Console traffic over the last 28 days with the previous 28. Which pages lost clicks?"
- "Find non-brand keywords with high impressions and low CTR in my Search Console data."
- "Is my homepage indexed in Google? Check its canonical URL and my sitemap errors in Search Console."
- "Resubmit my sitemap in Search Console now that its errors are fixed."

## Install

You need a [LoomaScale](https://loomascale.com) account with Google Search Console connected.

Claude Code:

```text
/plugin marketplace add loomascale/agent-plugin
/plugin install loomascale-gsc@loomascale
```

Codex CLI:

```text
codex plugin marketplace add loomascale/agent-plugin
codex plugin add loomascale-gsc@loomascale
codex mcp login loomascale-gsc
```

### How do I connect Cursor to Google Search Console?

Create or merge this configuration in your project's `.cursor/mcp.json`, or use
`~/.cursor/mcp.json` for access across projects. Complete LoomaScale sign-in in your
browser when Cursor prompts you. No API key is needed; connect Google Search Console in
the LoomaScale dashboard to access your own properties.

```json
{
  "mcpServers": {
    "loomascale-gsc": {
      "url": "https://api.loomascale.com/mcp/gsc"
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

### Can it change my Search Console settings?

Only when you ask. It can submit, resubmit or remove a sitemap, add a property to your Search Console account, and remove a property after you confirm it (a dry run comes first). An added property stays unverified until you verify it in Search Console. These changes need the full Search Console permission (`webmasters`) on your connection; if it is missing, the tool asks you to reconnect.

### Can it request indexing for a page?

No. Google has no public API to request indexing of a normal page. The plugin can inspect a URL's stored index status; request indexing from URL Inspection in Search Console. It also never changes your website's content.

### Do I need this if I already use the `loomascale` plugin?

No. `loomascale-gsc` carries nearly the same tools as the [all-in-one Google Ads and Meta Ads MCP plugin](../loomascale): Search Console plus Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads, GA4 and the other Google sources. The difference is setup: Search Console is the first source it offers to connect. Install one or the other, not both.

## How does authentication work?

The plugin holds no credentials. The server uses OAuth 2.1 with PKCE and dynamic client
registration: the client finds the authorization server from the first `401`, registers
itself, opens the browser for consent, and stores the token.

Network endpoints:

- `https://api.loomascale.com/mcp/gsc`: MCP server (Streamable HTTP)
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
