# Reddit Ads MCP plugin by LoomaScale

`loomascale-reddit` is a Reddit Ads MCP plugin for Cursor, Claude Code, Codex and Grok
Build. It connects to your Reddit ad accounts through LoomaScale to find wasted spend,
see which subreddits and keywords bring conversions, review ad copy and rejections, and
check that your Reddit Pixel receives events. With your approval it also pauses or resumes
campaigns, ad groups and ads and changes budgets, bids, targeting and schedules.
It also includes the Google Ads, Meta Ads, TikTok Ads and LinkedIn Ads tools and the
Google sources, with Reddit Ads offered first when you connect.

The plugin connects your AI assistant to the LoomaScale MCP server at `https://api.loomascale.com/mcp/reddit` and
ships skills that tell the model how to use its tools safely.

Choose the plugin’s first suggested prompt or ask “Help me get started with LoomaScale” to check your connections and see a snapshot of your last 30 days. See the [getting-started skill](skills/getting-started/SKILL.md).

## What can the Reddit Ads MCP plugin do?

- Reddit Ads performance: spend, impressions, clicks, conversions and cost per conversion by campaign, ad group or ad
- Breakdowns by day or hour, subreddit, keyword, interest, country, region, placement, device OS, gender or language
- Click-through and view-through conversions, purchase value and ROAS, counted with your account's attribution windows
- Ad review: headlines, body copy, calls to action, destination URLs and Reddit's rejection reasons
- Reddit Pixel checks: when each standard and custom event last arrived, and the events never received
- Approved Reddit edits: pause, resume, budgets, bids, targeting, schedules, ad landing pages; creates or deletes nothing
- Google Ads, Meta Ads, TikTok Ads and LinkedIn Ads audits, GA4 and the other Google sources in the same plugin, with campaign changes applied only after your approval

## Example prompts

- "Audit my Reddit Ads for the last 30 days: which ad groups and ads spent money without conversions?"
- "Which subreddits and keywords in my Reddit campaigns cost the most per conversion?"
- "Is my Reddit Pixel receiving Purchase and Lead events?"

## How do I set up the Reddit Ads MCP plugin?

You need a [LoomaScale](https://loomascale.com) account with Reddit Ads connected.

Sign in through your browser when your assistant asks; no API key is needed. Step-by-step
setup is in the
[LoomaScale setup guide for Claude Code, Codex, Cursor and Grok Build](https://github.com/loomascale/agent-plugin).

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

### Can it change my Reddit campaigns?

Yes, after you approve. It can pause or resume campaigns, ad groups and ads and change budgets, bids, targeting, schedules, names and ad landing pages. Each change is previewed first and runs only after you approve it. It cannot create or delete Reddit campaigns, ad groups or ads: do that in Reddit Ads Manager.

### Does it show which subreddits my ads appeared in?

It shows results by the subreddits, keywords and interests your ad groups target, as
Reddit attributes delivery to them. It does not list every community an ad was shown in.

### Do I need this if I already use the `loomascale` plugin?

No. `loomascale-reddit` carries nearly the same tools as the [all-in-one Google Ads and Meta Ads MCP plugin](../loomascale): Reddit Ads plus Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads, GA4 and the other Google sources. The difference is setup: Reddit Ads is the first source it offers to connect. Use one or the other, not both.

## How does authentication work?

The plugin holds no credentials. The server uses OAuth 2.1 with PKCE and dynamic client
registration: the client finds the authorization server from the first `401`, registers
itself, opens the browser for consent, and stores the token.

Network endpoints:

- `https://api.loomascale.com/mcp/reddit`: MCP server (Streamable HTTP)
- `https://api.loomascale.com/oauth/authorize`, `/oauth/token`, `/oauth/register`: OAuth 2.1 and dynamic client registration
- `https://api.loomascale.com/.well-known/oauth-authorization-server` and `/.well-known/oauth-protected-resource`: discovery metadata
- `https://loomascale.com/oauth-consent`: sign-in and consent screen

Your Reddit, Google, Meta and other connections live in the LoomaScale dashboard, not in
this plugin. Changes run only after you approve them.

Part of [LoomaScale MCP plugins for Cursor and other AI assistants](https://github.com/loomascale/agent-plugin), built by
[LoomaScale](https://loomascale.com). LoomaScale is an independent product, not affiliated with or endorsed by Reddit, Google
or Meta. [Privacy](https://loomascale.com/privacy), [terms](https://loomascale.com/terms),
[contact](https://loomascale.com/contact). MIT licensed.
