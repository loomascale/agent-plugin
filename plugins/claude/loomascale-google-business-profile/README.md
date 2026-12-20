# Google Business Profile MCP plugin for Claude by LoomaScale

Track and improve your Google Business Profile (formerly Google My Business) from Claude: local search performance, Google reviews and replies, and profile details.

`loomascale-google-business-profile` connects Claude to the LoomaScale MCP server at `https://api.loomascale.com/mcp`, the same
server and skills as the all-in LoomaScale plugin, listed under Google Business Profile.

Choose the plugin’s first suggested prompt or ask “Help me get started with LoomaScale” to check your
connections and see a snapshot of your last 30 days. See the [getting-started skill](skills/getting-started/SKILL.md).

## What can the Google Business Profile plugin do?

- Google Business Profile (GBP, formerly Google My Business or GMB): accounts, locations and full profile details
- Local SEO performance: Google Search and Maps impressions, calls, direction requests and website clicks by day
- Google Maps SEO reports: compare two periods of visibility and customer actions across up to 20 locations
- Local search keywords: the monthly search terms that showed your profile, with Google's privacy thresholds
- Google reviews: ratings, comments and owner replies across locations, with average rating and review count
- Review management: draft a personal reply to each review and publish it only after you approve the exact text
- Business listing audit: missing description, hours, categories, attributes, phone or website link
- Update description, website, phones, hours, categories and attributes after a dry run and your approval
- The full LoomaScale toolset on the same connection: Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads, Reddit Ads, Microsoft Ads, Google Analytics 4, Search Console, Tag Manager, Merchant Center and Business Profile, with changes applied only after your approval

## Example prompts

- "Analyze my Google Business Profile and show my biggest opportunities to improve local visibility."
- "Show my recent Google reviews that have no owner reply and draft a reply to each. Don't publish anything until I approve."
- "Compare my Google Business Profile impressions, calls and direction requests for the last 30 days with the 30 days before."

## How do I set up the Google Business Profile plugin?

You need a [LoomaScale](https://loomascale.com) account with Google Business Profile connected. No API key is needed.

Sign in through your browser when Claude asks. Step-by-step setup is in the
[LoomaScale setup guide for Claude Code](https://github.com/loomascale/agent-plugin).

## Skills

| Skill | What it covers |
|---|---|
| [`getting-started`](skills/getting-started/SKILL.md) | Check connections and plan access, see a 30-day snapshot and choose a single-source audit, a cross-source comparison or public competitor research. |
| [`competitor-ad-research`](skills/competitor-ad-research/SKILL.md) | Analyze competitors' public Google Ads, Meta Ads and TikTok Ads creatives, messaging, offers, calls to action and disclosed landing pages, with source links and coverage limits. |
| `cross-source-insights` | Explain marketing performance using relevant connected Google Ads, Meta Ads (Facebook Ads and Instagram Ads), TikTok Ads, LinkedIn Ads, Google Analytics 4 (GA4), Google Tag Manager (GTM), Google Search Console (GSC), Google Merchant Center (GMC) and Google Business Profile (GBP) evidence. |
| `loomascale` | Work with connected LoomaScale integrations for Google Ads, Meta Ads (Facebook Ads and Instagram Ads), TikTok Ads, LinkedIn Ads, Google Analytics 4 (GA4), Google Tag Manager (GTM), Google Search Console (GSC), Google Merchant Center (GMC) and Google Business Profile (GBP). |
| [`ads-performance-audit`](skills/ads-performance-audit/SKILL.md) | Run a six-stage, read-only audit of connected ad accounts and tracking, with ranked findings and a prioritized action plan. Use it for a full review; the skills below each do one job. |
| [`waste-audit`](skills/waste-audit/SKILL.md) | Find wasted ad spend in Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads and Reddit Ads, ranked by money at risk, with a negative keyword list and match types for Google Ads. |
| [`performance-review`](skills/performance-review/SKILL.md) | Compare this week with last week, run a morning check of yesterday against the seven-day average, and compare ad platform conversions with Google Analytics 4. |
| [`budget-pacing`](skills/budget-pacing/SKILL.md) | Check month-to-date spend against your monthly budget, forecast month-end spend and model a budget shift between channels. |
| [`creative-performance`](skills/creative-performance/SKILL.md) | Detect ad fatigue, rank creative tests and formats by cost per acquisition (CPA) or return on ad spend (ROAS), and draft new ad variations from the winners. |
| [`conversion-tracking-audit`](skills/conversion-tracking-audit/SKILL.md) | Reconcile ad clicks and conversions with Google Analytics 4 (GA4) sessions and key events, check Google Tag Manager tags and Meta, TikTok and Reddit pixels, and find landing pages that fail to convert. |
| [`seo-content-audit`](skills/seo-content-audit/SKILL.md) | Classify pages with Google Search Console and GA4 data as growing, decaying or stuck on page two, and rank what to update first. |
| [`scheduled-checks`](skills/scheduled-checks/SKILL.md) | Run a recurring check for spend spikes, stalled delivery and stopped conversions, and report only when something is wrong. |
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

## Which LoomaScale plugin should I use in Claude?

Every LoomaScale plugin for Claude connects to the same server with the same skills; each is
listed under the integration it leads with. Use this one if Google Business Profile is what you came for,
or the all-in LoomaScale plugin. One is enough: both reach every connected integration.

## How does authentication work?

You sign in to LoomaScale in your browser, and nothing secret is stored in the plugin. The
server uses OAuth 2.1 with PKCE and dynamic client registration.

Network endpoints:

- `https://api.loomascale.com/mcp`: MCP server (Streamable HTTP)
- `https://api.loomascale.com/oauth/`: OAuth 2.1 sign-in and dynamic client registration
- `https://api.loomascale.com/.well-known/oauth-authorization-server` and `/.well-known/oauth-protected-resource`: discovery metadata
- `https://loomascale.com/oauth-consent`: sign-in and consent screen

Your Google, Meta, TikTok, LinkedIn and Reddit connections live in the LoomaScale dashboard, not in
this plugin. Changes run only after you approve them.

Part of [LoomaScale MCP plugins for Cursor and other AI assistants](https://github.com/loomascale/agent-plugin), built by
[LoomaScale](https://loomascale.com). LoomaScale is an independent product, not affiliated with or endorsed by Google, Meta, TikTok,
LinkedIn, Reddit or Microsoft. [Privacy](https://loomascale.com/privacy), [terms](https://loomascale.com/terms),
[contact](https://loomascale.com/contact). MIT licensed; see [third-party notices](https://github.com/loomascale/agent-plugin/blob/main/THIRD_PARTY_NOTICES.md).
