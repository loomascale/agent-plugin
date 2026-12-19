# Google, Meta and TikTok Ad Library MCP plugin by LoomaScale

`loomascale-adlibrary` is a competitor ad research MCP plugin for Cursor, Claude Code,
Codex and Grok Build. It reads the public Google Ads Transparency Center, Meta Ad
Library (formerly the Facebook Ad Library) and TikTok ad library through LoomaScale, which retrieves them from SearchApi (searchapi.io). Use it to find a competitor's advertiser or Facebook Page and
list the ads they run by country and date. You can read their headlines, text, images, videos and
calls to action, and see the reach Meta discloses for ads delivered in the EU and UK. TikTok's
library covers ads shown in Europe only. You do not need an ad account.
It also includes the Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads and Reddit Ads tools and
the Google sources for when you connect your own accounts; nothing needs to be connected for
public ad research.

The plugin connects your AI assistant to the LoomaScale MCP server at `https://api.loomascale.com/mcp/adlibrary` and
ships skills that tell the model how to use its tools.

Choose the plugin’s first suggested prompt or use `$getting-started` to check your connections and see a snapshot of your last 30 days. See the [getting-started skill](skills/getting-started/SKILL.md).

## What it does

- Finds a competitor's Google Ads advertiser or Facebook Page by brand, company or Page name
- Lists the Google ads associated with a competitor website or advertiser for a country and date range, with format and first and last shown dates
- Lists a competitor's Facebook and Instagram ads in one country, with text, headline, call to action, links, carousel cards, images and videos
- Reads the headlines, descriptions, images and videos of the Google creatives you pick
- Reads the payer, selected audience and accounts reached that Meta publishes for ads delivered in the EU and UK
- Finds a competitor's registered TikTok advertiser, then lists its TikTok ads in a European country with video, text, dates and TikTok's audience estimate
- Reads who paid for a TikTok ad, its landing page and the countries, ages and genders it targeted
- Public library data has no budgets, spend, bids, targeting interests or conversions
- Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads and Reddit Ads audits, GA4 and the other Google sources in the same plugin, with campaign changes applied only after your approval

## Example prompts

- "Show me the Google ads that run for allbirds.com in the United States over the last 30 days."
- "What ads is Gymshark running on Facebook, Instagram and TikTok in the UK right now?"
- "Compare the offers and calls to action in the Meta ads of my two main competitors in Germany."
- "Which TikTok ads did Gymshark show in Germany this year, and which reached the largest audience?"

## Install

You need a [LoomaScale](https://loomascale.com) account on a trial or a paid plan; the
Free plan does not include competitor ad research ([plans](https://loomascale.com/pricing)).
No ad account needs to be connected.

Claude Code:

```text
/plugin marketplace add loomascale/agent-plugin
/plugin install loomascale-adlibrary@loomascale
```

Codex CLI:

```text
codex plugin marketplace add loomascale/agent-plugin
codex plugin add loomascale-adlibrary@loomascale
codex mcp login loomascale-adlibrary
```

### How do I connect Cursor to the Google, Meta and TikTok ad libraries?

Create or merge this configuration in your project's `.cursor/mcp.json`, or use
`~/.cursor/mcp.json` for access across projects. Complete LoomaScale sign-in in your
browser when Cursor prompts you. No API key, Meta app or developer token is needed.

```json
{
  "mcpServers": {
    "loomascale-adlibrary": {
      "url": "https://api.loomascale.com/mcp/adlibrary"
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

### Do I need a Google Ads, Meta Ads or TikTok Ads account?

No. The tools read public ad libraries, not your accounts. You sign in to LoomaScale and
allow access; nothing else is connected. Each lookup counts as one task against your
LoomaScale allowance, and it never counts toward the ad-account allowance.

### Where does the data come from?

From Google's public [Ads Transparency Center](https://adstransparency.google.com/),
Meta's public [Ad Library](https://www.facebook.com/ads/library/) and TikTok's public
[Commercial Content Library](https://library.tiktok.com/), retrieved through
SearchApi (searchapi.io), a third-party search data provider, with LoomaScale's own
SearchApi account. LoomaScale does not call Google, Meta or TikTok APIs for these
lookups, and you connect no account with them. The tools show what those libraries publish for a country and date
range; coverage and retention follow Google's, Meta's and TikTok's own rules.

### Which countries does the TikTok ad library cover?

The European Economic Area, Switzerland, Turkey and the United Kingdom, for ads shown
since October 2022. TikTok does not publish this library for the United States or other
countries, so a US search is refused with that reason and a TikTok result describes Europe
only. Google and Meta research is not limited this way.

### Can it show a competitor's spend or best-performing ads?

No. Public ad libraries do not reveal budgets, spend, bids, targeting interests or
conversions, and how long an ad has run does not prove it is profitable. For ads delivered
in the EU and UK, Meta publishes reach and the selected audience. TikTok publishes an
audience estimate and impressions as ranges, plus the countries, ages and genders targeted. An empty result does not
prove a competitor is not advertising.

### Can it change my campaigns?

Library research only reads public data. Once you connect your own ad accounts in LoomaScale, the same plugin can audit them and change campaigns, but only after you approve each change in chat; new campaigns start paused.

### Do I need this if I already use the `loomascale` plugin?

No. `loomascale-adlibrary` carries nearly the same tools as the [all-in-one Google Ads and Meta Ads MCP plugin](../loomascale): the public ad library tools plus Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads, Reddit Ads, GA4 and the other Google sources. The difference is setup: it needs no connected source, so you can research competitors before connecting anything. Install one or the other, not both.

## How does authentication work?

The plugin holds no credentials. The server uses OAuth 2.1 with PKCE and dynamic client
registration: the client finds the authorization server from the first `401`, registers
itself, opens the browser for consent, and stores the token. The consent screen asks you
to sign in and allow access; it does not ask you to connect an ad account.

Network endpoints:

- `https://api.loomascale.com/mcp/adlibrary`: MCP server (Streamable HTTP)
- `https://api.loomascale.com/oauth/authorize`, `/oauth/token`, `/oauth/register`: OAuth 2.1 and dynamic client registration
- `https://api.loomascale.com/.well-known/oauth-authorization-server` and `/.well-known/oauth-protected-resource`: discovery metadata
- `https://loomascale.com/oauth-consent`: sign-in and consent screen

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
