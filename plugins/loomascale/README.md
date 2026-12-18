# Google Ads, Meta Ads and TikTok Ads MCP plugin by LoomaScale

LoomaScale is a Google Ads, Meta Ads and TikTok Ads MCP plugin for Cursor, Claude
Code, Codex, Grok Build and Hermes Agent. Audit your campaigns, compare video ad performance and
review budget changes before you approve them. Competitor research covers public
Google, Facebook, Instagram and TikTok ads.

The same connection also covers LinkedIn Ads, Google Analytics 4, Google Tag Manager,
Google Search Console and Google Merchant Center for marketing analysis and supported
account changes. Google Business Profile adds local visibility,
Google reviews and approved listing updates.

The plugin connects your AI assistant to the LoomaScale MCP server at `https://api.loomascale.com/mcp` and
ships skills that tell the model how to use its tools safely.

## What can I do with LoomaScale in Cursor?

- Audit Google Ads campaigns, search terms and conversion tracking; find wasted spend and negative keywords with [waste-audit](skills/waste-audit/SKILL.md)
- Manage Google Ads Search, Shopping and Performance Max campaigns, ads, keywords, bids and budgets after approval
- Research Google Ads keyword ideas, search volume, competition and bid estimates
- Analyze competitors' public Google Ads, Meta Ads and TikTok Ads creatives, messaging, offers and disclosed landing pages with [competitor-ad-research](skills/competitor-ad-research/SKILL.md)
- Meta Ads audits, creative performance and campaign management for Facebook Ads and Instagram Ads
- Meta Pixel (Facebook Pixel) event activity, Event Match Quality and Conversions API diagnostics (read-only)
- Audit TikTok Ads campaigns, compare video creatives and audiences, and preview budget or bid changes
- LinkedIn Ads performance and demographics reporting
- Google Analytics 4 (GA4) traffic, conversion and funnel analysis
- Google Search Console (GSC) search analytics, URL indexing inspection, and sitemap and property management on request
- Google Merchant Center (GMC) product issues and performance reporting
- Google Tag Manager (GTM) tracking audits
- Google Business Profile: local visibility, Google reviews and approved listing updates
- Cross-source performance analysis, attribution diagnostics and budget recommendations
- Weekly [performance reviews](skills/performance-review/SKILL.md), [budget pacing](skills/budget-pacing/SKILL.md) forecasts, [ad fatigue checks](skills/creative-performance/SKILL.md), [conversion tracking audits](skills/conversion-tracking-audit/SKILL.md), [SEO content audits](skills/seo-content-audit/SKILL.md) and [scheduled checks](skills/scheduled-checks/SKILL.md)

## What can I do with the TikTok Ads MCP plugin?

Connect your TikTok Ads account in LoomaScale to compare spend and cost per
conversion by campaign, ad group or ad. Reports cover manual and Smart+ campaigns,
including purchase return on ad spend (ROAS) where available. Compare 2-second
views, 6-second views and completion rates by video, or see how spend varies by
age, country or placement.

You can pause, resume or rename existing campaigns, ad groups and ads, change a
campaign or ad group budget, and adjust bids on eligible ad groups. You preview
and approve each edit. You can also create Smart+ Sales and Lead Generation campaigns
for a website, from videos already in your TikTok creative library; they are created
paused. Create app, catalog and TikTok Shop campaigns in TikTok Ads Manager. For the reports
and metric definitions, see the [TikTok Ads reporting workflow](skills/loomascale/references/advertising.md#how-do-i-audit-tiktok-ads-performance).

## How do I get started with LoomaScale?

Invoke `$getting-started` in Codex or choose the full plugin’s first suggested
prompt. In Claude Code, Cursor or Grok Build, ask “Help me get started with
LoomaScale.” The [getting-started skill](skills/getting-started/SKILL.md) checks
your connections and plan access, then looks for one finding you can act on.
For ads, it compares the last 30 complete days with the 30 days before and
shows up to three accounts with verified 30-day spend in their own currencies.
If ad reports are empty, it tries Google Analytics 4, Search Console, Merchant
Center, Tag Manager and Google Business Profile in order, using the connected sources it can read.

The first button follows the finding. For example, if sessions rose while GA4
key events fell, choose **Investigate the conversion decline** to narrow down
which pages contributed. You can also compare connected sources, explore
competitors’ public ads, or preview supported changes for review. Weekly reviews
and alerts appear when scheduling and delivery are available. With no connections,
the first button takes you to source setup.

## Example prompts

- "Help me get started with LoomaScale: check my connected accounts, show my last 30 days and suggest what to look into next."
- "Find negative keyword opportunities in my Google Ads search terms. Explain each recommendation. Keep it read-only."
- "Compare my last 7 days of ad performance with the 7 days before. What changed, why, and what should I do this week?"
- "Are we on track to spend this month's ad budget? Forecast month-end spend per channel and flag anything off pace."
- "Draft a Google Ads Search campaign with keyword ideas and ad copy. Show the plan for approval before creating anything."
- "Research example.com's Google ads in the US and compare its messaging with the Meta ads from the competitor's official Page. Cite examples and explain any coverage limits."
- "Analyze this competitor's active Facebook and Instagram ads in the UK. Compare offers and calls to action, with source links."

## How can I analyze competitors' ads?

Use [competitor-ad-research](skills/competitor-ad-research/SKILL.md) to find advertisers
in Google Ads Transparency Center, Meta Ad Library (Facebook and Instagram) and
TikTok's ad library, which covers ads shown in Europe only.
Compare public ad creatives, messaging, offers, calls to action and disclosed landing
pages. Results include source links, dates and coverage limits. Sign in to LoomaScale;
you do not need to connect your own ad account.

Public ad records do not reveal private campaign budgets, conversions or ROAS.
Available tools and historical coverage depend on the client's current connection
and the public library. The skill includes separate guides for
[Google Ads competitor research](skills/competitor-ad-research/references/google-ads.md),
[Meta Ads competitor research](skills/competitor-ad-research/references/meta-ads.md)
and [TikTok Ads competitor research](skills/competitor-ad-research/references/tiktok-ads.md).

In Codex, invoke `$competitor-ad-research` with the competitor and market, or ask
the research question directly. The plugin also includes
[integration workflows](skills/loomascale/SKILL.md) for your own accounts and
[cross-source insights](skills/cross-source-insights/SKILL.md) for performance analysis.

## Install

You need a [LoomaScale](https://loomascale.com) account. Public competitor ad research
does not require an ad-account connection. Connect the relevant ad account or data
source when you want to inspect or manage your own resources.

Claude Code:

```text
/plugin marketplace add loomascale/agent-plugin
/plugin install loomascale@loomascale
```

Codex CLI:

```text
codex plugin marketplace add loomascale/agent-plugin
codex plugin add loomascale@loomascale
codex mcp login loomascale
```

Grok Build: open `/plugin`, search for **LoomaScale**, and install.

Hermes Agent: install the plugin from the plugin catalog, then sign in. The package
marks the LoomaScale server `trust: untrusted`, so Hermes asks before every
write-capable call.

```text
hermes plugins install loomascale
hermes plugins enable loomascale
hermes mcp login loomascale
```

### How do I connect Cursor to Google Ads, Meta Ads and TikTok Ads?

Create or merge this configuration in your project's `.cursor/mcp.json`, or use
`~/.cursor/mcp.json` for access across projects. Complete LoomaScale sign-in in your
browser when Cursor prompts you. No API key is needed. Connect your ad accounts in
LoomaScale for account audits and campaign management; public competitor research
needs only LoomaScale sign-in.

```json
{
  "mcpServers": {
    "loomascale": {
      "url": "https://api.loomascale.com/mcp"
    }
  }
}
```

Manual MCP setup connects the hosted tools; a plugin installation also includes the
bundled workflow skills. See the [official Cursor MCP setup guide](https://cursor.com/docs/mcp).

For Claude Code, Codex, Grok Build and Hermes Agent, complete browser sign-in when the client prompts you.

### How do I connect Hermes Agent to Google Ads and Meta Ads without the plugin?

Add the LoomaScale server, then sign in in your browser. No API key is needed.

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

## Questions

### Can the model spend money without asking?

No. You approve budget changes, status changes, activations and campaign creation
before they run. LoomaScale checks daily budgets against the cap you set. New
Google Ads and Meta Ads campaigns start paused. In Hermes Agent the server runs as
`trust: untrusted`, so Hermes also asks before every write-capable tool call.

### Should I install this or a single-integration plugin?

Install `loomascale` if you work across ads and analytics: it covers every integration on one connection. The single-integration plugins ([Meta Ads](../loomascale-meta), [Meta Pixel](../loomascale-metapixel), [TikTok Ads](../loomascale-tiktok), [Google Ads](../loomascale-tiktokpixel), [LinkedIn Ads](../loomascale-linkedin), [Reddit Ads](../loomascale-reddit), [Google Ads Keyword Planner](../loomascale-keywords), [Google and Meta Ad Library](../loomascale-adlibrary), [YouTube Ads](../loomascale-youtube), [Google Analytics 4](../loomascale-ga4), [Google Tag Manager](../loomascale-gtm), [Google Search Console](../loomascale-gsc), [SEO](../loomascale-seo), [Google Merchant Center](../loomascale-gmc), [Google Business Profile](../loomascale-gbp), [Microsoft Ads](../loomascale-msads)) are listed under one product. Meta Ads, Meta Pixel, LinkedIn Ads, SEO and Microsoft Ads expose only that product's tools, which keeps the model focused. Google Ads, TikTok Ads, Google Ads Keyword Planner, Ad Library, YouTube Ads, Google Analytics 4, Google Tag Manager, Google Search Console, Google Merchant Center, Google Business Profile and Reddit Ads carry the full LoomaScale toolset, including the write tools listed above.

## How does authentication work?

The plugin holds no credentials. The server uses OAuth 2.1 with PKCE and dynamic client
registration: the client finds the authorization server from the first `401`, registers
itself, opens the browser for consent, and stores the token.

Network endpoints:

- `https://api.loomascale.com/mcp`: MCP server (Streamable HTTP)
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
plugin.json                  Hermes Agent manifest (Agent Plugins v1)
.mcp.json                    MCP server (Claude Code, Grok Build)
mcp.json                     MCP server (Codex, Cursor, Hermes Agent)
skills/                      Agent Skills
assets/                      logo
```

Part of [LoomaScale MCP plugins for Cursor and other AI assistants](https://github.com/loomascale/agent-plugin), built by
[LoomaScale](https://loomascale.com). LoomaScale is an independent product, not affiliated with or endorsed by Google, Meta, TikTok or
LinkedIn. [Privacy](https://loomascale.com/privacy), [terms](https://loomascale.com/terms),
[contact](https://loomascale.com/contact). MIT licensed; see [third-party notices](../../THIRD_PARTY_NOTICES.md).
