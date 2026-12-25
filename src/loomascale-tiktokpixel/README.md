# TikTok Pixel MCP plugin by LoomaScale

`loomascale-tiktokpixel` is a TikTok Pixel and Events API MCP plugin for Cursor, Claude
Code, Codex and Grok Build. It reads the pixels of your connected TikTok ad accounts
through LoomaScale. Use it to check whether your pixel receives events, compare browser
and server (Events API) events, read TikTok's tracking diagnostics, and see which ad
groups depend on each event.
It also includes the TikTok Ads campaign tools, the Google Ads, Meta Ads, LinkedIn Ads and
Reddit Ads tools and the Google sources, with TikTok Ads offered first when you connect.

The plugin connects your AI assistant to the LoomaScale MCP server at `https://api.loomascale.com/mcp/tiktokpixel` and
ships skills that tell the model how to use its tools safely.

Choose the plugin’s first suggested prompt or ask “Help me get started with LoomaScale” to check your connections and see a snapshot of your last 30 days. See the [getting-started skill](skills/getting-started/SKILL.md).

## What can the TikTok Pixel MCP plugin do?

- Lists the pixels of your TikTok ad account and the events each defines
- Counts each event received over up to 30 days, split into browser (pixel) and server (Events API) events, with how many TikTok attributed to ads
- Reports TikTok's own EVENT_TRACK diagnostics for your ad groups, such as a pixel with no activity in 7 days
- Shows which ad groups track with each pixel and which event they optimize for, and which pixel an ad tracks with
- Compares reported conversions and cost per conversion with the events the pixel received
- Pixel checks are read-only: they put no code on your site and send no events
- Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads and Reddit Ads audits, GA4 and the other Google sources in the same plugin, with campaign changes applied only after your approval
- Competitor ad research in the Google, Meta and TikTok ad libraries; those records are sourced from SearchApi (searchapi.io), and you connect no Google, Meta or TikTok account for them

## Example prompts

- "Is my TikTok pixel still receiving events, and which ones did it get this week?"
- "Is my TikTok pixel getting events from the Events API, or only from the browser?"
- "My TikTok conversions dropped yesterday. Is it tracking or the ads?"

## How do I set up the TikTok Pixel MCP plugin?

You need a [LoomaScale](https://loomascale.com) account with TikTok Ads connected.

Sign in through your browser when your assistant asks; no API key, access token or TikTok developer app is needed.
Step-by-step setup is in the
[LoomaScale setup guide for Claude Code, Codex, Cursor and Grok Build](https://github.com/loomascale/agent-plugin).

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

### What is the difference between the TikTok Pixel and the Events API?

The TikTok Pixel sends events from the visitor's browser; the Events API sends them from
your server. TikTok records both under one pixel and deduplicates events that share an
event ID. The plugin counts each source separately. See TikTok's
[Events API help article](https://ads.tiktok.com/resources/help/article/events-api).

### Why do pixel events and reported conversions differ?

Pixel events count everything the site sent. Conversions in TikTok reports are only the
events TikTok attributed to an ad under your attribution settings. The plugin shows both,
so you can tell a tracking drop from a delivery drop.

### How far back can it count TikTok Pixel events?

Up to 30 days per request, and the last 7 days when you name no dates. Days are counted
in UTC. The plugin returns event counts only: it never reads event contents or visitor
data. A pixel shown with no activity received nothing in the period you asked about.

### Can it fix or set up my pixel?

No. Pixel code, Events API integrations and tags are changed on your
website, e-commerce platform or tag manager, and pixel settings in TikTok Events Manager.
The assistant tells you what to change and where.

### Do I need this if I already use the `loomascale-tiktok` or `loomascale` plugin?

No. `loomascale-tiktokpixel` carries nearly the same tools as the [all-in-one Google Ads and Meta Ads MCP plugin](../loomascale): the pixel checks, TikTok campaign management, Google Ads, Meta Ads, LinkedIn Ads, Reddit Ads, GA4 and the other Google sources. So does the [TikTok Ads plugin](../loomascale-tiktok). The difference is the listing and the first-run prompts, which start from pixel health. Choose one of them, not several.

## How does authentication work?

The plugin holds no credentials. The server uses OAuth 2.1 with PKCE and dynamic client
registration: the client finds the authorization server from the first `401`, registers
itself, opens the browser for consent, and stores the token.

Network endpoints:

- `https://api.loomascale.com/mcp/tiktokpixel`: MCP server (Streamable HTTP)
- `https://api.loomascale.com/oauth/authorize`, `/oauth/token`, `/oauth/register`: OAuth 2.1 and dynamic client registration
- `https://api.loomascale.com/.well-known/oauth-authorization-server` and `/.well-known/oauth-protected-resource`: discovery metadata
- `https://loomascale.com/oauth-consent`: sign-in and consent screen

Your TikTok Ads connection lives in the LoomaScale dashboard, not in this plugin.

Part of [LoomaScale MCP plugins for Cursor and other AI assistants](https://github.com/loomascale/agent-plugin), built by
[LoomaScale](https://loomascale.com). LoomaScale is an independent product, not affiliated with or endorsed by Google, Meta, TikTok, LinkedIn or Reddit.
[Privacy](https://loomascale.com/privacy), [terms](https://loomascale.com/terms),
[contact](https://loomascale.com/contact). MIT licensed.
