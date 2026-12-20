# LoomaScale read-only tool map

Verified against the LoomaScale MCP operation catalog on 2026-12-12. Treat these as *capability examples*, not dependencies: skip a platform that `looma_get_workspace` does not show as connected, without inventing results. Calls are written `tool(platform, selector)` as defined in the [LoomaScale skill](../../loomascale/SKILL.md#how-do-the-loomascale-tools-work); `looma_guide` returns a call's exact parameters.

## Discovery / reporting scope

| Question | Available tools |
| --- | --- |
| Which integrations are connected? | `looma_get_workspace` |
| Which ad accounts can be read? | `looma_list_accounts(google_ads)`, `looma_list_accounts(meta_ads)`, `looma_list_accounts(tiktok_ads)`, `looma_list_accounts(linkedin_ads)`, `looma_list_accounts(reddit_ads)` |
| Which GA4, GTM, GSC, GMC resources exist? | `looma_list_accounts(ga4)`, `looma_list_accounts(tag_manager)`, `looma_list_accounts(search_console)`, `looma_list_accounts(merchant_center)` |
| Which Meta datasets exist? | `looma_list_entities(meta_ads, dataset)` |

Pass the explicit account or property ID as `account_id` on data reads. Filter out manager-only accounts and disabled/test accounts unless relevant.

## Baseline / comparisons

| Platform | Main reports | Details |
| --- | --- | --- |
| Google Ads | `looma_get_insights(google_ads, performance)`, `looma_get_insights(google_ads, account_comparison)`, `looma_list_entities(google_ads, campaign)` | Account/campaign/ad group/ad/keyword; device/hour/network; optional impression share |
| Meta Ads | `looma_get_insights(meta_ads, performance)`, `looma_get_insights(meta_ads, account_comparison)`, `looma_list_entities(meta_ads, campaign)` | Account/campaign/ad set/ad; placement/device/age/gender/country; daily time increment |
| TikTok Ads | `looma_get_insights(tiktok_ads, performance)`, `looma_list_entities(tiktok_ads, campaign)` | Account/campaign/ad group/ad; daily/weekly/monthly trends, pagination |
| LinkedIn Ads | `looma_get_insights(linkedin_ads, performance)`, `looma_list_entities(linkedin_ads, campaign)` | Account/group/campaign/creative; previous-period comparison and daily trend |
| Reddit Ads | `looma_get_insights(reddit_ads, performance)`, `looma_list_entities(reddit_ads, campaign)`, `looma_list_entities(reddit_ads, ad_group)` | Campaign/ad group/ad; community, keyword, interest, geography, placement and day/hour breakdowns; cursor pages |
| GA4 | `looma_get_insights(ga4, standard)`, `looma_get_insights(ga4, conversions)`, `looma_get_insights(ga4, funnel)` | Date-range comparisons, traffic/event/funnel breakdowns |

For Google Ads custom reporting, use `looma_run_query(google_ads)` (GAQL); inspect fields with `looma_search_reference(google_ads, query_fields)`, passing the `FROM` resource as `parent` (for example `campaign`), when uncertain. Prefer typed tools. `looma_get_insights(google_ads, account_comparison)` and `looma_get_insights(meta_ads, account_comparison)` cover **up to 25 accounts per call** and flag truncation/skips; they do not prove that all reachable accounts were read.

## Investigation / evidence

| Investigation | Relevant tools |
| --- | --- |
| Google portfolio waste | `looma_run_diagnostic(google_ads, portfolio_audit)` (up to 15 accounts), `looma_get_insights(google_ads, search_terms)`, `looma_get_insights(google_ads, performance)`, `looma_list_entities(google_ads, ad)`, `looma_list_entities(google_ads, keyword)`, `looma_get_insights(google_ads, geo)`, `looma_get_insights(google_ads, audience)`, `looma_run_diagnostic(google_ads, pacing)` |
| Meta weak delivery / ads | `looma_get_insights(meta_ads, performance)`, `looma_list_entities(meta_ads, ad)`, `looma_list_entities(meta_ads, creative)`, `looma_run_diagnostic(meta_ads, delivery_issues)`, `looma_run_diagnostic(meta_ads, pacing)`, `looma_list_entities(meta_ads, audience)` |
| TikTok diagnostics | `looma_run_diagnostic(tiktok_ads, adgroup_diagnostics)`, `looma_run_diagnostic(tiktok_ads, creative_fatigue)`, `looma_get_insights(tiktok_ads, creative)`, `looma_run_diagnostic(tiktok_ads, ad_review)`, `looma_get_insights(tiktok_ads, performance)` |
| LinkedIn waste / audience | `looma_run_diagnostic(linkedin_ads, wasted_spend)` (up to 5 accounts), `looma_get_insights(linkedin_ads, performance)`, `looma_get_insights(linkedin_ads, demographics)`, `looma_list_entities(linkedin_ads, creative)` |
| Google conversion setup | `looma_list_entities(google_ads, conversion_action)` |
| GA4 tracking setup | `looma_get_entity(ga4, tracking_configuration)`, `looma_get_insights(ga4, standard)`, `looma_get_insights(ga4, realtime)` |
| GTM tags / audit | `looma_run_diagnostic(tag_manager, tracking_audit)`, `looma_list_entities(tag_manager, tag)`, `looma_list_entities(tag_manager, trigger)` (also `variable`), `looma_list_entities(tag_manager, version)` |
| Meta Pixel / CAPI | `looma_list_entities(meta_ads, dataset)`, `looma_run_diagnostic(meta_ads, dataset_quality)` |
| TikTok Pixel | `looma_get_insights(tiktok_ads, pixel_events)` |
| Reddit Pixel | `looma_list_entities(reddit_ads, pixel)`, `looma_get_insights(reddit_ads, pixel_events)` (last arrival per event, not counts) |
| Organic landing-page context, if relevant | `looma_get_insights(search_console, period_comparison)`, `looma_get_insights(search_console, search_analytics)`, `looma_run_diagnostic(search_console, page_opportunities)` |
| Merchant feed issues, if relevant | `looma_run_diagnostic(merchant_center, account_health)`, `looma_run_query(merchant_center)` |

The existing `looma_run_diagnostic(google_ads, portfolio_audit)`, `looma_run_diagnostic(linkedin_ads, wasted_spend)`, and `looma_run_diagnostic(tag_manager, tracking_audit)` return useful scoped findings; treat them as leads to verify, not a replacement for stages 2–5. LinkedIn's audit defaults to its own last-30-days window; disclose a different window if it cannot be aligned with the requested period.

## Output and API traps

- **Pagination/truncation:** `looma_get_insights(google_ads, performance)` and `looma_get_insights(google_ads, search_terms)` cap rows; `looma_run_query(google_ads)` defaults to `LIMIT 100` and caps at 1,000; `looma_get_insights(ga4, standard)` pages by `cursor`; TikTok reports `hasMore` and `page`; portfolio tools may report `truncated` / `skipped`. Check all flags before declaring rankings exhaustive.
- **Money:** typed Google Ads/Meta/TikTok/LinkedIn/Reddit metrics generally return account-currency major units. `looma_run_query(google_ads)` returns `metrics.cost_micros` (divide by 1,000,000). Google/Meta portfolio comparators return `*MinorUnits` and `*UsdCents`: preserve their units and convert by the currency's ISO exponent; do not casually divide every minor-unit field by 100.
- **Percentages:** Google Ads typed CTR is a 0–1 ratio; Meta CTR and TikTok CTR are typically percentages. Normalize before charting or comparing.
- **Conversion semantics:** Meta breakdowns can omit conversion metrics (see `conversionMetricsUnavailable`); LinkedIn can flag unavailable conversion metrics; TikTok can return null metrics. Omitted does not mean zero. Conversion attribution across ad platforms and GA4 differs.
- **Time and freshness:** TikTok day-level data is limited to 30 days; Meta event counts in `looma_list_entities(meta_ads, dataset)` cover up to 7 days; TikTok pixel event window is up to 30 days. Ad account, GA4, GSC and LinkedIn reporting time zones may differ.
- **Optional business context:** Use Search Console or Merchant Center for relevant landing-page/Shopping diagnostics, not as substitute ad-conversion evidence. Public ad-library tools may be used for creative comparisons if explicitly relevant, never as proof of competitor performance.
