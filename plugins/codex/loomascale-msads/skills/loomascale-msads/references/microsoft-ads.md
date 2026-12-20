# Microsoft Ads tools

## How do I report Microsoft Ads performance?

1. Find the ad account with `msads_list_ad_accounts`. Accounts that cannot serve are
   returned with `usable: false`.
2. Call `msads_get_insights` with `start_date` and `end_date` (the account's time zone;
   default the last 30 days) and a `level`: `ACCOUNT`, `CAMPAIGN`, `AD_GROUP`, `AD`,
   `KEYWORD` or `ASSET_GROUP` (Performance Max).
3. Every row has impressions, clicks, spend, conversions and conversion value, with CTR
   in percent, CPC, CPA and ROAS computed from them. A ratio is null when its
   denominator is zero: no conversions means cost per conversion is unknown, not zero.
4. `time_increment` `DAILY`, `WEEKLY` or `MONTHLY` adds one row per period.
5. `breakdowns` split rows by `DEVICE`, `NETWORK`, `AD_DISTRIBUTION`, `TOP_VS_OTHER` or
   `MATCH_TYPE`. `ASSET_GROUP` takes no breakdowns.
6. `include_impression_share` works at `ACCOUNT`, `CAMPAIGN` or `AD_GROUP` level and not
   together with `TOP_VS_OTHER`. `include_quality_score` works at `KEYWORD` level.
7. `ad_group_id` needs `campaign_id` with it. Rows page with `cursor`; `totals` always
   cover every row of the report, not just the page.

Microsoft builds reports asynchronously. A large one can answer "still generating";
calling again with the same arguments resumes it. A report over 50,000 rows is refused:
narrow the dates, the level or the campaign.

## How do I find wasted spend?

- `msads_list_search_terms`: terms with cost and no conversions are negative keyword
  candidates. Microsoft leaves out rare queries, so the rows add up to less than the
  account total. Check `msads_list_negative_keywords` before recommending a negative;
  it does not show negatives from shared lists.
- `msads_get_insights` at `KEYWORD` level with `include_quality_score`: keywords that
  spend without converting, and low quality scores.
- `msads_get_geo_insights` (`geo_level` `COUNTRY`, `STATE`, `METRO_AREA`, `CITY` or
  `POSTAL_CODE`): regions outside the intended market.
- `msads_get_placement_insights`: partner and audience network sites that spend without
  converting. `by_campaign` gives the level a site exclusion is applied at.
- `msads_get_insights` with `breakdowns: ["NETWORK"]`: search partners versus Bing and
  Microsoft's own sites.

## How do I check conversion tracking?

1. `msads_list_uet_tags`: `Active` means events arrived recently, `Unverified` that none
   ever did, `Inactive` none in the last 24 hours.
2. `msads_list_conversion_goals`: each goal's tracking status, the UET tag it uses,
   whether it is excluded from bidding, its count type and windows.
3. `msads_get_conversion_insights`: conversions per goal. `allConversions` can exceed
   the conversions in `msads_get_insights`, which counts only goals included in bidding.

These report what Microsoft received. They do not inspect the website.

## How do I read the account structure?

`msads_list_campaigns`, `msads_list_ad_groups` (needs `campaign_id`), `msads_list_ads`
and `msads_list_keywords` (need `ad_group_id`) return status, budget, bidding and ad
copy. `msads_get_targeting` reads location, radius, device, schedule, age and gender
criterions of one campaign or ad group; a campaign with no location row targets every
location. `msads_get_editorial_issues` lists disapproved and limited ads and keywords
of one ad group with Microsoft's reason, the offending term and the countries affected.

## How do I research keywords?

1. `msads_find_locations` turns a place name into Microsoft location ids. They are not
   Google's ids.
2. `msads_keyword_ideas` takes seed `keywords`, a `url`, or both, with `location_ids`
   and a `language` (English, French or German). Ideas come back by average monthly
   searches, with competition and a suggested bid.
3. `msads_keyword_historical_metrics` gives searches per month, week or day for exact
   keywords, by country code. A keyword with `found: false` has no data, which is not
   zero searches.
4. `msads_keyword_forecast_metrics` estimates a weekly minimum and maximum of
   impressions, clicks and cost at a `max_cpc` in the account currency. Estimates say
   nothing about conversions.

Microsoft's volumes are its own network's and are not comparable with Google's.
