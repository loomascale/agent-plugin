---
name: performance-review
description: Review paid campaign performance in connected Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads and Reddit Ads accounts with LoomaScale. Covers week-over-week changes in spend, CTR, CPC, conversions and CPA with likely causes and specific actions, a morning check of yesterday against the trailing seven-day average with anomaly flags, and a comparison of what each ad platform and Google Analytics 4 report for the same conversions. Use when asked "how did my campaigns do last week", "what changed in performance", "give me this morning's headlines" or "why does Meta report more conversions than GA4". Read-only. Don't use for finding spend to cut (use waste-audit), ad fatigue and creative tests (use creative-performance), broken tracking (use conversion-tracking-audit) or a full account audit (use ads-performance-audit).
---

# Campaign performance review

Say what changed, why it probably changed and what to do about it. Read-only.
Calls are written `tool(platform, selector)` as defined in the [LoomaScale skill](../loomascale/SKILL.md#how-do-the-loomascale-tools-work); `looma_guide` returns a call's exact parameters.
Skip a platform that `looma_get_workspace` does not show as connected.

Flag levels and sample minimums are in [thresholds.md](references/thresholds.md).
The user's targets replace the defaults.

Pick the workflow from the request. Reuse accounts, dates and the business goal
from the conversation; set `account_id` to the account ID in every call.

## Reports to read

| Platform | Tools |
| --- | --- |
| Google Ads | `looma_get_insights(google_ads, performance)` (campaign, ad group, ad, keyword; device, network, hour), `looma_get_insights(google_ads, account_comparison)`, `looma_get_insights(google_ads, geo)`, `looma_list_entities(google_ads, change_event)` (last 30 days) |
| Meta Ads | `looma_get_insights(meta_ads, performance)` (campaign, ad set, ad; daily increment; placement, age, country), `looma_get_insights(meta_ads, account_comparison)`, `looma_list_entities(meta_ads, change_event)` |
| TikTok Ads | `looma_get_insights(tiktok_ads, performance)` (day-level data covers 30 days) |
| LinkedIn Ads | `looma_get_insights(linkedin_ads, performance)` (previous-period comparison, daily trend) |
| Reddit Ads | `looma_get_insights(reddit_ads, performance)` |
| Google Analytics 4 | `looma_get_entity(ga4, property)`, `looma_get_insights(ga4, standard)`, `looma_get_insights(ga4, conversions)` |

## A. Week-over-week review

1. Compare two equal windows of complete days. Default: the last 7 complete days
   against the 7 before. Use 14 or 30 days for low-volume accounts, and leave out
   recent days when conversions arrive late.
2. Read spend, impressions, clicks, CTR, CPC, conversions, CPA and, where value is
   tracked, ROAS for both windows at account and campaign level.
3. Flag moves beyond the review level. For each flagged campaign drill one level
   down (ad group or ad set, then ad, keyword, placement or device) until the
   entity that carries the change is named.
4. Split every CPA change into its parts: did clicks get more expensive (CPC), or
   did fewer clicks convert (conversion rate)? Check the change history
   (`looma_list_entities(google_ads, change_event)`, `looma_list_entities(meta_ads, change_event)`,
   or ask the user) before blaming the market. Google Ads history names who made each change
   and whether Google auto-applied it as a recommendation.
5. Report: a table of metric, previous, current and change per platform; then up
   to five actions, each naming the entity, the number behind it, the change to
   make and the metric that would show it worked.

## B. Morning check

1. Read the last 8 complete days by day for every connected ad platform.
2. Compare yesterday with the average of the 7 days before it, per platform and
   for the largest campaigns.
3. Classify each metric green, amber or red by the levels in the thresholds file.
   Zero conversions on a channel that normally converts is a suspected tracking
   or delivery problem, not a performance result.
4. Report three short sections: **What happened**, **Act today**, **Watch**. When
   nothing crosses a level, say so in one line.

## C. Platform numbers against Google Analytics 4

1. For one outcome and one date range, read conversions from each ad platform and
   from GA4 by session source, medium and campaign. Confirm the GA4 property and
   its Google Ads link first (`looma_get_entity(ga4, property)`,
   `looma_list_entities(ga4, google_ads_link)`).
2. State each source's attribution setting as returned. Ad platforms credit
   themselves, some include view-through conversions, and they date a conversion
   to the click; GA4 dates it to the session.
3. Flag gaps beyond the attribution divergence level, show the two numbers side
   by side and rank the channels under each lens.
4. Do not rank channels on each platform's own numbers. Compare them on one
   source, and say that only an experiment shows incremental results.

## Rules for every workflow

- Never add conversions from different platforms together as unique customers.
- Keep currencies separate. Do not average CTR, CPC, CPA or ROAS across rows;
  recompute them from totals.
- Missing is not zero. Say when a metric was not returned.
- Changes under the sample minimums are noise; say so instead of explaining them.
- A campaign in a learning phase is not failing.
- End with "How I got this", one line per report read.

Analysis only recommends. Any change needs the user's approval and the write
rules in [loomascale](../loomascale/SKILL.md).
