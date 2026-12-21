---
name: loomascale-msads
description: Analyze the user's connected Microsoft Ads (Microsoft Advertising, formerly Bing Ads) accounts with LoomaScale. Use for campaign, ad group, ad and keyword performance, impression share, quality score, search terms and negative keyword candidates, results by location or publisher website, campaign structure and targeting, editorial rejections, UET tags and conversion goals, and keyword research on the Microsoft search network, and approved changes: pausing or resuming campaigns, ad groups, ads and keywords, campaign and shared budgets, keyword bids, and negative keywords. Do not invoke for Bing Webmaster Tools, organic search or other ad platforms.
---

# Microsoft Ads with LoomaScale

Answer Microsoft Ads questions with evidence from the user's connected ad accounts.
This package connects to `https://api.loomascale.com/mcp/msads`. Inspect available
tool descriptions and input schemas; a client may add a namespace to the tool names
used here. Live schemas take precedence over this guide.

Reads change nothing. Five tools change the account, each only after the user approves:
`msads_set_status`, `msads_update_budget`, `msads_update_keyword_bid`,
`msads_add_negative_keywords` and `msads_remove_negative_keywords`.

## Resolve the ad account

Reuse an ad account already verified in the conversation. Otherwise call
`msads_list_ad_accounts` and pass `ad_account_id` (id or name) on every call. When the
user reaches more than one and none is named, ask which one. `msads_select_account`
stores a default in LoomaScale; it changes nothing in Microsoft Advertising.

## Choose the tool that answers the question

| Question | Tool |
| --- | --- |
| How are campaigns, ad groups, ads or keywords doing? | `msads_get_insights` with `level`, optional `time_increment` and `breakdowns` |
| Which searches triggered my ads, and which wasted money? | `msads_list_search_terms` |
| Which locations spend without converting? | `msads_get_geo_insights` |
| Which partner websites did my ads run on? | `msads_get_placement_insights` |
| Which goals make up my conversions? | `msads_get_conversion_insights` |
| Is tracking working? | `msads_list_uet_tags`, then `msads_list_conversion_goals` |
| What exists in the account? | `msads_list_campaigns`, `msads_list_ad_groups`, `msads_list_ads`, `msads_list_keywords`, `msads_list_negative_keywords` |
| Who and where does a campaign target? | `msads_get_targeting` |
| Why was an ad or keyword rejected? | `msads_get_editorial_issues` |
| Which keywords should I add, and what would they cost? | `msads_find_locations`, then `msads_keyword_ideas`, `msads_keyword_historical_metrics`, `msads_keyword_forecast_metrics` |
| What changed recently, and what does Microsoft recommend? | `msads_list_change_history`, `msads_list_recommendations`, `msads_get_budget_opportunities` |
| Who competes in my auctions? | `msads_get_auction_insights` |
| Account status, currency and time zone | `msads_get_account` |

Read [Microsoft Ads tools](references/microsoft-ads.md) for report limits, argument
combinations and how to read each result.

## Preview every change, then apply it on approval

Keep audits read-only. Never change anything as a side effect of an analysis. Every
change tool takes `dry_run:true`: call it first, show the proposed change, and repeat
without it only after the user approves. Daily budgets above the user's spend cap are
refused, and so is resuming a campaign whose budget is above it. No tool creates or
deletes campaigns, ad groups, ads or keywords, and site exclusions are made in
Microsoft Advertising.

## Handle access and helper tools accurately

- If authorization is missing or Microsoft Ads is not connected, use the link the tool
  returns or the [LoomaScale connections dashboard](https://loomascale.com/dashboard/connections).
- On the Free plan (`readOnly: true` in `loomascale_get_user`) only reads work. Offer a
  change as a recommendation and give the dashboard link from the refusal.
- `loomascale_request_feature` sends a message to the LoomaScale team. Call it only when
  the user asks to send a feature request.
- For a plan or trial refusal, relay the refusal as given: it names what ran out, the reset date, the dashboard link and, after an ended trial, how to extend it. That allowance is not an ad budget.
- A report that answers "still generating" is not an error: call the tool again with the
  same arguments and it picks the report up. Never retry any other refusal.
- `loomascale_list_data_sources` lists every source LoomaScale supports, which are
  connected, and which this plugin has tools for. It connects nothing: give the link it
  returns, and say plainly when a source needs the full LoomaScale plugin.

## Return a result the user can assess

Name the ad account, date range, time zone and currency. Say when a figure is null
because Microsoft reported nothing, which is not zero. Follow `nextCursor` before
calling a list complete. Claim a change only after the tool reports success.
