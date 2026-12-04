---
name: waste-audit
description: Find wasted ad spend in connected Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads or Reddit Ads accounts with LoomaScale and rank it by money at risk. Covers search terms that spend without converting, irrelevant query patterns, clicks priced far above the campaign average, and campaigns, ad sets or ads with spend and no results, and builds a negative keyword list with match types for Google Ads. Use when asked "where am I wasting money", "which search terms should I block", "build a negative keyword list" or "what should I pause". Read-only until the user approves a change. Don't use for a full multi-stage account audit (use ads-performance-audit), month-to-date pacing (use budget-pacing) or week-over-week changes (use performance-review).
---

# Wasted ad spend audit

Find the spend that bought nothing, rank it by money at risk and say exactly what
to block or pause. The audit is read-only. Tool names are the server's; inspect the
live schemas before calling, and skip a platform whose tools are absent.

Defaults and sample minimums are in [thresholds.md](references/thresholds.md). The
user's own target CPA or ROAS replaces any default.

## 1. Scope

Reuse the accounts, dates and goal already agreed in the conversation. Otherwise
list accounts (`gads_list_ad_accounts`, `meta_list_ad_accounts`,
`tiktok_list_ad_accounts`, `linkedin_list_ad_accounts`, `reddit_list_ad_accounts`)
and ask only when several unrelated accounts are reachable. Default window: the
last 30 complete days ending yesterday. Pass explicit account IDs; do not call
`*_select_account` to scope a read.

## 2. Check tracking before calling anything waste

Read the conversion setup first (`gads_list_conversion_actions`,
`meta_list_datasets`). If a whole account or campaign that used to convert shows
zero conversions, or platform conversions and GA4 key events differ by more than
the tracking tolerance, report a likely tracking problem and stop ranking waste
for that scope. Use [conversion-tracking-audit](../conversion-tracking-audit/SKILL.md)
to follow it up.

## 3. Pull the evidence

| Platform | Read | Flag |
| --- | --- | --- |
| Google Ads search | `gads_list_search_terms`, then `gads_get_insights` at campaign, ad group and keyword level; `gads_audit_portfolio` for several accounts | Terms over the spend floor with no conversions; terms with CPC above twice the campaign average; terms matching patterns the user calls irrelevant |
| Google Ads other | `gads_get_insights`, `gads_list_asset_groups` | Campaigns or ad groups over the spend floor with no conversions. Performance Max has no keyword rows |
| Meta Ads | `meta_get_insights` at ad set and ad level, with placement breakdown; `meta_get_delivery_issues` | Ad sets and ads over the spend floor with no results; placements that take spend and return none |
| TikTok Ads | `tiktok_get_performance`, `tiktok_get_adgroup_diagnostics` | Ad groups and ads over the spend floor with no conversions |
| LinkedIn Ads | `linkedin_audit_wasted_spend`, then `linkedin_get_insights` | Campaigns and creatives over the spend floor with no conversions |
| Reddit Ads | `reddit_get_performance` by community, keyword or interest | Segments over the spend floor with no conversions |

Helpers such as `gads_audit_portfolio` and `linkedin_audit_wasted_spend` give leads.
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
(campaign, ad group or shared list), `spend`, `reason`. Use exact match for one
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
the exact change, and apply only what was approved (`gads_update_campaign_negatives`,
`gads_update_shared_list`, `gads_set_status`, `meta_set_status`,
`tiktok_set_status`). LinkedIn Ads and Reddit Ads changes are made in their own
ad managers.
