---
name: loomascale-reddit
description: Review the user's connected Reddit Ads accounts with LoomaScale. Use for wasted spend, cost per conversion or ROAS, results by subreddit, keyword, interest, geography, placement or hour, ad copy and rejection reasons, and Reddit Pixel or Conversions API event checks. Read-only. Do not invoke for organic Reddit posts, campaign changes, payments or other ad platforms.
---

# Reddit Ads with LoomaScale

Answer Reddit Ads questions with evidence from the user's connected ad accounts.
This package connects to `https://api.loomascale.com/mcp/reddit`. Inspect available
tool descriptions and input schemas; a client may add a namespace to the tool
names used here. Live schemas take precedence over this guide.

## Resolve the ad account

Reuse an ad account already verified in the conversation. Otherwise call
`reddit_list_ad_accounts` and pass its id or name as `ad_account_id`. When the
user reaches more than one, ask which one. `include_details` adds the click and
view attribution windows conversions are counted with. `reddit_select_account`
only stores a LoomaScale default; it changes nothing in Reddit.

## Choose the tool that answers the question

| Question | Tool |
| --- | --- |
| How are campaigns doing? Where is spend wasted? | `reddit_get_performance` at CAMPAIGN, AD_GROUP or AD level |
| Which subreddits, keywords or interests work? | `reddit_get_performance` with one of COMMUNITY, KEYWORD or INTEREST |
| Where, when and on which devices? | `reddit_get_performance` with COUNTRY, REGION, DMA, PLACEMENT, OS_TYPE, DATE or HOUR |
| What do the campaigns and ad groups target and spend? | `reddit_list_campaigns`, `reddit_list_ad_groups` |
| What do the ads say? Why was an ad rejected? | `reddit_list_ads` |
| Is the pixel receiving events? | `reddit_list_pixels`, then `reddit_get_pixel_activity` |

Read [Reddit Ads tools](references/reddit-ads.md) for metric definitions and
Reddit's reporting limits.

## Stay read-only

Every tool reads. Nothing changes campaigns, budgets, bids, targeting or ads.
When a finding calls for a change, give it as a recommendation the user makes in
Reddit Ads Manager.

## Handle access and helper tools accurately

- If authorization is missing or no ad account is reachable, use the link the
  tool returns or the [LoomaScale connections dashboard](https://loomascale.com/dashboard/connections).
- If the Reddit tools are missing or refused as unavailable, say so and point
  the user to the dashboard link above.
- For a plan or trial refusal, call `loomascale_get_user` once and explain the
  plan, trial, task or account allowance it reports. That allowance is not an
  ad budget. Never retry a refusal; give the reset date the message states.
- `loomascale_request_feature` sends a message to the LoomaScale team. Call it
  only when the user asks to send a feature request.
- `loomascale_list_data_sources` lists every source LoomaScale supports, which
  are connected, and which this plugin has tools for. It is free and connects
  nothing: give the user the link it returns, and say plainly when a source
  needs the full LoomaScale plugin.

## Return a result the user can assess

Name the ad account, date range, time zone and currency. Say which conversion
event the numbers count and, for `_CLICKS` and `_VIEWS` metrics, whether they are
click-through or view-through.
