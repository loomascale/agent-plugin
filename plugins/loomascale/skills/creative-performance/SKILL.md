---
name: creative-performance
description: Analyze ad creative performance in connected Meta Ads, TikTok Ads, LinkedIn Ads and Google Ads accounts with LoomaScale. Detects ad fatigue from rising frequency with falling click-through rate, ranks creative test variants and formats by CPA or ROAS, identifies the hooks and angles that win, recommends refreshes ordered by spend, and drafts new copy variations and a brief for the creative team. Use when asked "are my ads getting tired", "which creative won this test", "is video beating static" or "write new ad variations based on the winners". Read-only. Don't use for campaign-level week-over-week reviews (use performance-review), competitors' public ads (use competitor-ad-research) or creating ads in the account (use loomascale).
---

# Ad creative performance

Find the ads that are wearing out, the ones that win and what to make next.
Read-only. Calls are written `tool(platform, selector)` as defined in the [LoomaScale skill](../loomascale/SKILL.md#how-do-the-loomascale-tools-work); `looma_describe_operation` returns an operation's exact parameters.
Skip a platform that `looma_get_workspace` does not show as connected.

Defaults are in [thresholds.md](references/thresholds.md). The user's target CPA
or ROAS replaces them.

## Reports to read

| Platform | Tools | Notes |
| --- | --- | --- |
| Meta Ads | `looma_get_insights(meta_ads, performance)` at ad level, `looma_list_entities(meta_ads, ad)`, `looma_list_entities(meta_ads, creative)`, `looma_get_entity(meta_ads, ad, view=preview)` | Frequency is per ad over a window; read it for the window, never add or average daily values |
| TikTok Ads | `looma_get_insights(tiktok_ads, creative)`, `looma_run_diagnostic(tiktok_ads, creative_fatigue)`, `looma_list_entities(tiktok_ads, ad)`, `looma_get_entity(tiktok_ads, ad_creative)` | `looma_run_diagnostic(tiktok_ads, creative_fatigue)` is TikTok's own reading for one ad, and TikTok enables it per ad account; fall back to the trend when it is refused |
| LinkedIn Ads | `looma_get_insights(linkedin_ads, performance)` at creative level, `looma_list_entities(linkedin_ads, creative)` | Use the frequency or reach figures only when returned |
| Google Ads | `looma_list_entities(google_ads, ad)`, `looma_get_insights(google_ads, performance)` at ad level, `looma_list_entities(google_ads, asset_group)` | Responsive ads mix assets; compare ads, not single headlines, unless asset data is returned |

## A. Fatigue check

1. Read the last 30 days by ad: spend, impressions, CTR, CPC, results, and
   frequency where the platform has it.
2. Compare the last 7 complete days with the 7 before for each ad over the
   sample minimums.
3. Flag an ad as fatigued when frequency is above the fatigue level and CTR fell
   by more than the decline level. Rising CPM or cost per result with stable
   targeting supports the call; a budget, audience or placement change in the
   same weeks weakens it. For TikTok, report TikTok's own flag and index first.
4. Order flagged ads by spend. For each give the two windows side by side and one
   action: refresh, rotate in a tested variant or narrow the frequency.

## B. Creative test and format ranking

1. Read 14 days or the test's own dates by ad, with format (video, image,
   carousel, text) when returned.
2. Compare only ads that ran in the same campaign or ad set, on the same
   audience, over the same dates. Otherwise say the comparison is indicative.
3. Rank by the user's metric: CPA, ROAS, CTR, CPC or conversion rate. Keep out
   ads below the spend and conversion minimums and say how many were left out.
4. Name a winner only when the gap is clear and both sides have enough
   conversions. Otherwise report "no winner yet" and the volume still needed.

## C. Next creatives

1. Read the winning ads' copy and creative (`looma_list_entities(meta_ads, creative)`,
   `looma_get_entity(meta_ads, ad, view=preview)`, `looma_get_entity(tiktok_ads, ad_creative)`, `looma_list_entities(google_ads, ad)`). Describe the
   hook, the angle, the offer and the call to action each winner uses, as
   observed in the returned text or preview. Do not describe a video or image
   that the tools did not return.
2. Draft variations that keep the winning hook or angle and change one thing:
   the offer, the proof, the audience named or the format. Swapping synonyms is
   not a new variation.
3. Give a table: headline, body, call to action, intended audience, the
   hypothesis being tested. Respect each platform's character limits.
4. Offer a short brief for the creative team: what won, with numbers; what is
   tired; what to make, in priority order.

## Rules

- Do not average CTR, CPC, CPA or frequency across ads; recompute from totals.
- Missing is not zero: a breakdown can omit conversions.
- An ad in a learning phase or live for under a week is too new to judge.
- End with "How I got this", one line per report read.

Analysis only recommends. Creating or pausing ads needs the user's approval and
the write rules in [loomascale](../loomascale/SKILL.md).
