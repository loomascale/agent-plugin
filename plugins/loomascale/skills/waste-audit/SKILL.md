---
name: waste-audit
description: Find wasted ad spend in connected Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads or Reddit Ads accounts with LoomaScale and rank it by money at risk. Covers search terms that spend without converting, irrelevant query patterns, clicks priced far above the campaign average, and campaigns, ad sets or ads with spend and no results, and builds a negative keyword list with match types for Google Ads. Use when asked "where am I wasting money", "which search terms should I block", "build a negative keyword list" or "what should I pause". Read-only until the user approves a change. Don't use for a full multi-stage account audit (use ads-performance-audit), month-to-date pacing (use budget-pacing) or week-over-week changes (use performance-review).
---

# Wasted ad spend audit

Find the spend that bought nothing, rank it by money at risk and say exactly what
to block or pause. The audit is read-only. Calls are written `tool(platform, selector)` as defined in the [LoomaScale skill](../loomascale/SKILL.md#how-do-the-loomascale-tools-work); `looma_guide` returns a call's exact parameters.
Skip a platform that `looma_get_workspace` does not show as connected.

Defaults and sample minimums are in [thresholds.md](references/thresholds.md). The
user's own target CPA or ROAS replaces any default.

## 1. Scope

Reuse the accounts, dates and goal already agreed in the conversation. Otherwise
list accounts (`looma_list_accounts(google_ads)`, `looma_list_accounts(meta_ads)`,
`looma_list_accounts(tiktok_ads)`, `looma_list_accounts(linkedin_ads)`, `looma_list_accounts(reddit_ads)`)
and ask only when several unrelated accounts are reachable. Default window: the
last 30 complete days ending yesterday. Give the explicit account ID as
`account_id` on every call.

## 2. Check tracking before calling anything waste

Read the conversion setup first (`looma_list_entities(google_ads, conversion_action)`,
`looma_list_entities(meta_ads, dataset)`). If a whole account or campaign that used to convert shows
zero conversions, or platform conversions and GA4 key events differ by more than
the tracking tolerance, report a likely tracking problem and stop ranking waste
for that scope. Use [conversion-tracking-audit](../conversion-tracking-audit/SKILL.md)
to follow it up.

## 3. Gather the evidence

| Platform | Read | Flag |
| --- | --- | --- |
| Google Ads search | `looma_get_insights(google_ads, search_terms)`, then `looma_get_insights(google_ads, performance)` at campaign, ad group and keyword level; `looma_run_diagnostic(google_ads, portfolio_audit)` for several accounts | Terms over the spend floor with no conversions; terms with CPC above twice the campaign average; terms matching patterns the user calls irrelevant |
| Google Ads other | `looma_get_insights(google_ads, performance)`, `looma_list_entities(google_ads, asset_group)` | Campaigns or ad groups over the spend floor with no conversions. Performance Max has no keyword rows |
| Meta Ads | `looma_get_insights(meta_ads, performance)` at ad set and ad level, with placement breakdown; `looma_run_diagnostic(meta_ads, delivery_issues)` | Ad sets and ads over the spend floor with no results; placements that take spend and return none |
| TikTok Ads | `looma_get_insights(tiktok_ads, performance)`, `looma_run_diagnostic(tiktok_ads, adgroup_diagnostics)` | Ad groups and ads over the spend floor with no conversions |
| LinkedIn Ads | `looma_run_diagnostic(linkedin_ads, wasted_spend)`, then `looma_get_insights(linkedin_ads, performance)` | Campaigns and creatives over the spend floor with no conversions |
| Reddit Ads | `looma_get_insights(reddit_ads, performance)` by community, keyword or interest | Segments over the spend floor with no conversions |

Helpers such as `looma_run_diagnostic(google_ads, portfolio_audit)` and `looma_run_diagnostic(linkedin_ads, wasted_spend)` give leads.
Confirm each lead against the entity-level report before listing it. Check
pagination and truncation flags, and say when a list is a sample.

Do not guess which queries are irrelevant. Ask the user for the patterns (jobs,
free, competitor names, locations they do not serve) or propose candidates and
have them confirmed.

## 4. Rank

Order findings by spend at risk in the account currency. For each finding give the
entity name and ID, dates, spend, clicks, conversions, the reason it was flagged
and a confidence. Give a monthly figure only as observed spend scaled to 30 days,
labelled as spend at risk, never as guaranteed savings. Do not add overlapping
findings together: a flagged search term already sits inside its campaign's spend.

Keep out of the list: anything under the sample minimums, campaigns in a learning
phase, and upper-funnel campaigns whose goal is not a conversion.

## 5. Negative keyword list

For Google Ads, give a table with `negative keyword`, `match type`, `level`
(campaign, ad group, shared list or account), `spend`, `reason`. Use account level for a
term no campaign should ever buy, such as `free` or `jobs`. Use exact match for one
bad query, phrase match for a bad word inside many queries, and broad match only
when every query containing the words is unwanted. Check that a negative does not
block a converting term in the same report. Suggest applying the five to ten
largest first and reviewing after a week.

## 6. Report

Lead with one sentence: how much spend is at risk and where. Then the ranked
findings, the negative keyword table, the single safest change to make first, and
"How I got this" with one line per report read. State what was not checked.

Change nothing during the audit. When the user approves a specific change, follow
the write rules in [loomascale](../loomascale/SKILL.md): read current state, show
the exact change, and apply only what was approved (`looma_update_entity(google_ads, campaign_negatives)`,
`looma_update_entity(google_ads, shared_list)`, `looma_update_entity(google_ads, account_exclusions)` (account negative keywords, and
websites, apps or YouTube channels excluded everywhere; `validate_only:true` first), `looma_set_status(google_ads, campaign/ad_group/ad)`, `looma_set_status(meta_ads, campaign/adset/ad)`,
`looma_set_status(tiktok_ads, campaign/adgroup/ad)`). LinkedIn Ads and Reddit Ads changes are made in their own
ad managers.
