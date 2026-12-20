---
name: loomascale-msads
description: Analyze the user's connected Microsoft Ads (Microsoft Advertising, formerly Bing Ads) accounts with LoomaScale. Use for campaign, ad group, ad and keyword performance, impression share, quality score, search terms and negative keyword candidates, results by location or publisher website, campaign structure and targeting, editorial rejections, UET tags and conversion goals, and keyword research on the Microsoft search network. Read-only. Do not invoke for changing campaigns, Bing Webmaster Tools, organic search or other ad platforms.
---

# Microsoft Ads with LoomaScale

Answer Microsoft Ads questions with evidence from the user's connected ad accounts.
This package connects to `https://api.loomascale.com/mcp/msads`. Inspect available
tool descriptions and input schemas; a client may add a namespace to the tool names
used here. Live schemas take precedence over this guide.

Microsoft Ads is in early access and read-only: no tool changes anything in Microsoft
Advertising.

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
| Account status, currency and time zone | `msads_get_account` |

Read [Microsoft Ads tools](references/microsoft-ads.md) for report limits, argument
combinations and how to read each result.

## Recommend, never claim a change

Every tool reads. When the evidence supports a change (a negative keyword, a paused
keyword, a site exclusion, a bid or budget change), name the campaign, ad group or
keyword and say the change is made in Microsoft Advertising. Never claim a change ran.

## Handle access and helper tools accurately

- If authorization is missing or Microsoft Ads is not connected, use the link the tool
  returns or the [LoomaScale connections dashboard](https://loomascale.com/dashboard/connections).
- When the Microsoft Ads tools are not in the tool list, the account is not in the early
  access group yet. Say so plainly; `loomascale_request_feature` sends a request to the
  LoomaScale team when the user asks for one.
- For a plan or trial refusal, relay the refusal as given: it names what ran out, the reset date, the dashboard link and, after an ended trial, how to extend it. That allowance is not an ad budget.
- A report that answers "still generating" is not an error: call the tool again with the
  same arguments and it picks the report up. Never retry any other refusal.
- `loomascale_list_data_sources` lists every source LoomaScale supports, which are
  connected, and which this plugin has tools for. It connects nothing: give the link it
  returns, and say plainly when a source needs the full LoomaScale plugin.

## Return a result the user can assess

Name the ad account, date range, time zone and currency. Say when a figure is null
because Microsoft reported nothing, which is not zero. Follow `nextCursor` before
calling a list complete.
