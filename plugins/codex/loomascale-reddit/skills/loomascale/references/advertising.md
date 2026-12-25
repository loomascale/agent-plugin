# LoomaScale advertising workflows

Use this guide for Google Ads, Meta Ads (Facebook and Instagram), TikTok Ads,
LinkedIn Ads and Reddit Ads.
For connected-account work, resolve the account with `looma_list_accounts(platform)`
and give it as `account_id`. For public competitor ads, follow
[competitor ad research](../../competitor-ad-research/SKILL.md): it uses public
advertiser/Page IDs and does not require access to the competitor's ad account.
Calls are written `tool(platform, selector)` as defined in the
[LoomaScale skill](../SKILL.md#how-do-the-loomascale-tools-work);
`looma_guide` returns a call's exact parameters and limits.

## How should paid performance be reviewed?

| User task | Smallest useful sequence |
|---|---|
| Find paid-spend waste | Google: `looma_run_diagnostic(google_ads, portfolio_audit)` scoped to requested accounts, then relevant search terms/ads; Meta: `looma_get_insights(meta_ads, performance)` with campaign/ad detail; TikTok: `looma_get_insights(tiktok_ads, performance)` at ADGROUP and AD level, then `looma_get_insights(tiktok_ads, creative)` and `looma_run_diagnostic(tiktok_ads, adgroup_diagnostics)` for the spenders without conversions; LinkedIn: `looma_run_diagnostic(linkedin_ads, wasted_spend)`; Reddit: `looma_get_insights(reddit_ads, performance)` at AD_GROUP and AD level, then a COMMUNITY, KEYWORD or INTEREST breakdown for the spenders without conversions. Check each audit's actual reporting window. |
| Explain a CPA/ROAS change | Relevant platform insights for totals and comparison, then the largest changing campaigns/segments; use the [cross-source skill](../../cross-source-insights/SKILL.md) for GA4 outcomes and attribution. |
| Diagnose no delivery | Google: `looma_run_diagnostic(google_ads, pacing)`, `looma_run_diagnostic(google_ads, billing)`, campaign/ad status; Meta: `looma_run_diagnostic(meta_ads, delivery_issues)`, `looma_run_diagnostic(meta_ads, pacing)`, then affected objects; TikTok: `deliveryStatus` from `looma_list_entities(tiktok_ads, campaign)` / `looma_list_entities(tiktok_ads, adgroup)` / `looma_list_entities(tiktok_ads, ad)`, then `looma_run_diagnostic(tiktok_ads, adgroup_diagnostics)`; for a rejected or in-review ad, `looma_run_diagnostic(tiktok_ads, ad_review)` returns TikTok's reasons; for missing conversions, `looma_get_insights(tiktok_ads, pixel_events)` shows whether the pixel received events; Reddit: status in `looma_list_entities(reddit_ads, campaign)` / `looma_list_entities(reddit_ads, ad_group)`, rejection reasons in `looma_list_entities(reddit_ads, ad)`, pixel arrivals in `looma_get_insights(reddit_ads, pixel_events)`. Check parent status and eligibility. |
| Research Google Ads keywords | Follow the [keyword planning workflow](#how-do-i-research-and-forecast-google-ads-keywords): `looma_research_keywords(google_ads, ideas)` to discover, `looma_research_keywords(google_ads, historical_metrics)` for a known list, `looma_research_keywords(google_ads, forecast)` to estimate a campaign, `looma_research_keywords(google_ads, ad_group_themes)` to place keywords. |
| Review creative fatigue | Meta ad-level insights and `looma_list_entities(meta_ads, ad)`, then `looma_list_entities(meta_ads, creative)`/`looma_get_entity(meta_ads, ad, view=preview)` for identified objects. Frequency and declining results suggest a test, not proof of fatigue. |
| Compare TikTok Ads video creatives or audiences | Use the [TikTok Ads reporting workflow](#how-do-i-audit-tiktok-ads-performance) to compare video view rates, cost per conversion or audience segments. |
| Review B2B lead quality | `looma_get_insights(linkedin_ads, performance)` with `metric_set: "leads"` in `params_json` for entity-level lead metrics, then `looma_get_insights(linkedin_ads, demographics)` for the requested industry/seniority breakdown. Demographics expose leads/conversions, not qualified leads; do not assign entity-level `qualifiedLeads` to industries. CRM evidence is needed for qualified pipeline by industry. |

For any `looma_run_query(google_ads)`, first follow the [metadata preflight](../../cross-source-insights/SKILL.md#ground-every-custom-google-ads-query).
Do not guess GAQL fields or use the query tool as a write endpoint.

## How do I research and forecast Google Ads keywords?

LoomaScale exposes Google Keyword Planner through four read-only `looma_research_keywords` modes.
None of them creates a keyword plan, a campaign or a keyword.

1. Discover keywords with `looma_research_keywords(google_ads, ideas)`, seeded from keywords, a page URL
   or a whole site. Each idea carries average monthly searches, competition and
   top-of-page bid estimates; follow `nextCursor` for more ideas. Resolve
   locations with `looma_search_reference(google_ads, location)` and never guess geo or language IDs.
2. Check a list you already have with `looma_research_keywords(google_ads, historical_metrics)`: up to
   10,000 keywords per call, with searches per month for up to about four years
   for seasonality. Google merges near-duplicates into one row and lists them as
   `closeVariants`, so count that row once. A null volume means no data, not
   zero. Skip this call for keywords whose metrics the ideas mode already returned.
3. Estimate a Search campaign before launch with `looma_research_keywords(google_ads, forecast)`:
   keywords with match types, locations, languages, one bidding strategy and
   future dates. It returns one campaign-level estimate: cost, plus clicks and
   average CPC (manual CPC, maximize clicks) or conversions and average CPA
   (maximize conversions). It forecasts no impressions, CTR or per-keyword
   figures. Call it once per budget to compare scenarios and present the result
   as an estimate, not a guarantee.
4. Place new keywords into existing ad groups with `looma_research_keywords(google_ads, ad_group_themes)`:
   give the keywords and the candidate ad group IDs, review the suggested ad
   group and match type for each keyword, then add approved ones with
   `looma_create_entity(google_ads, keyword)`. Unusable ad groups are not enabled or sit in a removed
   campaign; unmatched keywords may need a new ad group.

## How do I audit TikTok Ads performance?

1. Find the ad account with `looma_list_accounts(tiktok_ads)` and give it as
   `account_id`. Use `looma_get_insights(tiktok_ads, performance)`
   to compare spend, conversions and cost per conversion by campaign, ad group or
   ad over the requested dates. For purchase ROAS, request `complete_payment_roas`
   when available.
2. Compare ads with `looma_get_insights(tiktok_ads, creative)`, or set `group_by` to `VIDEO`
   in `params_json` to combine results for the same video across ads. Hook rate is 2-second views per
   impression, hold rate is 6-second views per impression and completion rate is
   full views per play. TikTok also counts some early engagements and completions of
   shorter videos as 6-second views. Use `looma_get_entity(tiktok_ads, ad_creative)` for the caption,
   call to action, landing page and temporary preview. For the counting rules, see
   [TikTok's video play metric definitions](https://ads.tiktok.com/resources/help/article/video-play?lang=en).
3. Request one of `dimensions` at a time with `looma_get_insights(tiktok_ads, audience)` (AGE,
   GENDER, COUNTRY, PLACEMENT, PLATFORM, LANGUAGE, NETWORK or INTEREST). Compare
   these directional results with targeting in `looma_list_entities(tiktok_ads, adgroup)` and the
   audiences in `looma_list_entities(tiktok_ads, custom_audience)`.
4. For an Upgraded Smart+ ad, set `group_by` to `MATERIAL` in the `params_json` of
   `looma_get_insights(tiktok_ads, creative)` to compare the creatives inside it; narrow by
   one kind of ID at a time. `looma_run_diagnostic(tiktok_ads, creative_fatigue)` returns TikTok's own
   daily fatigue flag for each creative of one Upgraded Smart+ ad over the past
   14 days (manual-campaign ads have none); TikTok enables it
   per ad account, so a refusal means the account does not have it.
5. Check tracking with `looma_get_insights(tiktok_ads, pixel_events)`: event counts per pixel, split
   into browser and server events, for up to 30 days (UTC). It returns counts
   only. `looma_run_diagnostic(tiktok_ads, ad_review)` explains a rejection in TikTok's words for up to 20
   ads or ad groups.

## How do I audit Reddit Ads performance?

LoomaScale reads Reddit Ads and edits existing objects: pause or resume
(`looma_set_status(reddit_ads, campaign/ad_group/ad)`), budgets and the campaign spend cap
(`looma_update_budget`), bids, targeting, schedule, ad destination and names
(`looma_update_entity`). Call a write with `dry_run: true`, show the user the preview, and
repeat it without `dry_run` only after they approve. It creates and deletes nothing on
Reddit: give those as recommendations the user makes in Reddit Ads Manager. A connection
made before Reddit edit access was requested is refused with a reconnect link; show it to the user.

1. Find the ad account with `looma_list_accounts(reddit_ads)` and give it as
   `account_id`. Call `looma_get_insights(reddit_ads, performance)` with `since` and `until`
   (YYYY-MM-DD, inclusive, in the account's time zone) and `level` CAMPAIGN,
   AD_GROUP or AD. Rows carry ids only: join names from `looma_list_entities(reddit_ads, campaign)`,
   `looma_list_entities(reddit_ads, ad_group)` or `looma_list_entities(reddit_ads, ad)`.
2. Add `dimensions`: COMMUNITY (subreddit), KEYWORD or INTEREST for targeting;
   COUNTRY, REGION or DMA; PLACEMENT, OS_TYPE, GENDER, LANGUAGE; DATE or HOUR.
   Reddit allows at most 3 dimensions including the level, HOUR over at most 7
   days, and one of KEYWORD, COMMUNITY, INTEREST or LANGUAGE per report, never
   with COUNTRY, REGION, DMA or OS_TYPE.
3. Metrics ending `_CLICKS` are click-through and `_VIEWS` view-through
   conversions, counted with the account's attribution windows (`include_details`
   in `params_json` on `looma_list_accounts(reddit_ads)`); do not add them without saying so. Do not sum
   rates, REACH or FREQUENCY across rows.
4. Review copy and Reddit's rejection reasons with `looma_list_entities(reddit_ads, ad)`. Check
   tracking with `looma_list_entities(reddit_ads, pixel)` and `looma_get_insights(reddit_ads, pixel_events)`, which
   reports when each event last arrived, not counts.
## Which reporting details change the interpretation?

- Every platform takes `date_preset` or `since`/`until`. Google Ads reports
  follow the account time zone.
- Meta `time_increment` is a string such as `"1"`, `"7"`, `"monthly"` or
  `"all_days"`. For placement analysis use
  `looma_get_insights(meta_ads, placement)`; `looma_get_insights(meta_ads, geo)` splits by country and
  `looma_get_insights(meta_ads, demographics)` by age and gender. Meta reports return a fixed
  metric set, so leave `metrics` out. Ad sets come with their campaigns from
  `looma_list_entities(meta_ads, adset)`, and Google Ads ad groups the same way from
  `looma_list_entities(google_ads, ad_group)`. A Meta pixel is a dataset:
  `looma_list_entities(meta_ads, dataset)`; `looma_get_entity(meta_ads, creative)` returns one creative
  and the ads that use it. Inspect action types/windows
  before labeling a count as purchases or leads.
- TikTok dates are days in the ad account's time zone (default the last 30
  days). `time_increment` DAY spans at most 30 days, WEEK 180,
  MONTH and TOTAL 365. Metrics arrive under TikTok's own names; `null` means TikTok
  has no value, not zero. `conversion` is the ad group's optimisation event and
  `result` the objective's result, so do not equate either with another platform's
  conversion without checking the event. `hasMore:true` means the page is partial.
  Amounts are in the ad account's currency (`looma_list_accounts(tiktok_ads)`).
- LinkedIn uses UTC; supply `since` and `until` together. `metric_set` in `params_json`
  selects core, conversions, leads, video or engagement metrics; `time_increment` is
  `all`, `daily` or `monthly`. Demographics can be delayed, approximate, suppressed
  and limited to top values; demographic subtotals need not equal campaign totals.
- Budget `amount` inputs are major units in the account currency. Follow
  each response's units: raw Google GAQL costs use micros, typed costs need not.

## How can I check Meta Pixel (Facebook Pixel) and Conversions API health?

These checks read the connected Meta ad account's accessible datasets/pixels;
they do not add pixels to a site, send events or change tracking configuration.

1. Call `looma_list_entities(meta_ads, dataset)` to discover datasets/pixels, last received event
   times and custom conversion rules. Reuse the intended `dataset_id`.
2. Call it again with `dataset_id` in `params_json` for received event counts
   over the last 1-7 days (default 7). Compare `event_source: "WEB_ONLY"` for
   browser Pixel events with `event_source: "SERVER_ONLY"` for Conversions API
   events, also in `params_json`. Omit the filter for both. These counts cannot cover an older reporting period.
3. Call `looma_run_diagnostic(meta_ads, dataset_quality)` with that ID as `entity_id` for Meta's per-event Event Match
   Quality (EMQ), match-key coverage, diagnostics and available browser/server
   coverage, deduplication-key, upload-delay and value/currency feedback.
4. Distinguish permission limits and absent server data from zero events or poor
   quality. Different browser/server counts alone do not prove duplication;
   inspect deduplication feedback. Received events do not establish attributed
   conversions or prove that every page's Pixel fires correctly.

## How should an authorized campaign change be completed?

1. Read the current target and affected parents/siblings. Resolve exact IDs,
   requested values and the account currency. Use an existing authorization when
   it covers the action; ask only for a material unresolved choice.
2. Select the narrowest operation. A copy edit, budget change, targeting edit and status
   change are different actions. Preserve omitted settings and inspect whether an
   array replaces the entire existing list before sending it.
3. Execute the authorized change. Treat edits to running objects as immediate.
   Respect upstream manage permission and server caps; every write takes `dry_run`, but do
   not invent a confirmation argument on an operation that lacks one.
4. Read the target back with the matching `looma_list_entities` or `looma_get_entity` call.
   Report resulting configuration and status. Check policy, parent status and
   delivery issues before saying it is serving. Reconcile an uncertain write before
   retrying; creations are not safely repeatable by default.

### Create or launch campaigns

TikTok: `looma_create_entity(tiktok_ads, campaign)`, then `looma_create_entity(tiktok_ads, adgroup)`, then `looma_create_entity(tiktok_ads, ad)`;
see the TikTok paragraph under budgets and targeting for the limits.

Google: use `looma_create_entity(google_ads, search_campaign)` for Search,
`looma_create_entity(google_ads, shopping_campaign)` for Standard Shopping or
`looma_create_entity(google_ads, pmax_campaign)` for Performance Max.
Check `looma_guide` rather than assuming every campaign type is supported.
Resolve intended locations with `looma_search_reference(google_ads, location)` and include the intended
language settings where supported. Omitting location targeting defaults to
worldwide; Search also defaults to all languages. Removing the final criterion
can expand reach. Resolve this scope before creating or editing targeting.
Geographic targets can include people interested in a location as well as those
present there. Search creation does not expose a location-presence option; if
the user's request requires presence-only reach, use
`looma_update_entity(google_ads, campaign_targeting)` on the paused campaign and verify the setting
before any authorized activation.

Meta: use `looma_create_entity(meta_ads, campaign)` for the supported full campaign flow, or
`looma_create_entity(meta_ads, campaign_only)` → `looma_create_entity(meta_ads, adset)` → `looma_create_entity(meta_ads, ad)` for an
intentional staged build. Resolve identity with `looma_list_entities(meta_ads, page)` and, for
Instagram identity, `looma_list_entities(meta_ads, instagram_account)`. Check `looma_list_entities(meta_ads, dataset)`
for website conversion campaigns and select the intended event; for a low Event
Match Quality or a Conversions API question, read `looma_run_diagnostic(meta_ads, dataset_quality)` and
compare `looma_list_entities(meta_ads, dataset)` counts with `event_source` WEB_ONLY vs SERVER_ONLY
(different counts do not prove duplication — check its dedupe feedback). Inspect existing
creatives before uploading or recreating media.

These campaign/ad creation flows create paused objects. Use
`looma_set_status(google_ads, created_campaign)`/`looma_set_status(meta_ads, created_campaign)` for campaigns created through
this server. `looma_set_status(meta_ads, created_campaign)` previews first (`dry_run:true`); show the
budget and repeat with `"confirmed": true` in `params_json` only after the user approves. Activation must be covered by the user's instruction; a request for
a draft ends at a verified paused configuration. For existing objects use
`looma_set_status(google_ads, campaign/ad_group/ad)` (`ENABLED`/`PAUSED`) or `looma_set_status(meta_ads, campaign/adset/ad)` (`ACTIVE`/`PAUSED`).

An enabled child under a paused parent will not serve. A saved active status also
does not prove impressions have begun. New ads can await platform review.

### Change budgets or targeting

Before any budget write, state the amount, the currency and whether the budget is
daily or lifetime, next to the current value, and get the user's approval of that
exact figure.

Google campaign daily budget: `looma_update_budget(google_ads, campaign)`; first establish whether it is
shared or a total budget. Shared budgets use `looma_update_budget(google_ads, shared_budget)`: read all
affected campaigns before editing the shared amount or membership. The invoiced
account-level total cap uses `looma_update_budget(google_ads, account)`, with its own cap; it
is not a campaign daily budget.

Meta: determine whether the campaign or ad set owns the daily budget, then use
`looma_update_budget(meta_ads, campaign/adset)`. Do not convert a lifetime budget into a daily budget by
guessing. Daily caps are validation limits on supported daily amounts; they are
not a guarantee of actual daily spend, a portfolio ceiling or a universal guard
for lifetime-budget objects. Reallocation needs a current read of both sides and
verification of both writes; a multi-call change is not atomic.

For Meta targeting, inspect `looma_get_entity(meta_ads, adset)` or `looma_list_entities(meta_ads, campaign)` with
targeting included; resolve region/city keys through `looma_search_reference(meta_ads, location)`.
Exact lists and add/remove operations have different replacement semantics.
Preserve unrelated targeting and note that a change can restart learning.

### Boost a post, run an experiment or remove an object

- `looma_create_entity(meta_ads, instagram_boost)`: preview with `dry_run:true`, inspect the
  resolved post/identity/ad set, then repeat with `"confirmed": true` in
  `settings` within the authorized scope. Creation returns a paused ad; activation remains separate.
- `looma_create_entity(meta_ads, ab_test)` and `looma_create_entity(meta_ads, lift_study)` can alter live audience
  allocation immediately. Do not apply the paused-campaign assumption to
  experiments. `looma_update_entity(meta_ads, ab_test_end)` retains results; `looma_delete_entity(meta_ads, ab_test)` deletes
  the study and its results, after a `dry_run:true` preview and the user's approval (`"confirmed": true` in `params_json`). Use the action the user requested.
- Prefer a reversible pause when the task is to stop serving. If deletion was
  requested, inspect current objects and the operation's prerequisites. Removals
  can require paused status and exact-name confirmation in `params_json`:
  `confirm_campaign_name` on `looma_delete_entity(google_ads, campaign)` or
  `confirm_name` on `looma_delete_entity(meta_ads, campaign/adset/ad/creative)`.
  A campaign deletion can cascade to children. Respect the existing authorized
  scope and explain any refusal.

TikTok Ads changes are limited to existing objects: `looma_set_status(tiktok_ads, campaign/adgroup/ad)` (ENABLED or
DISABLED), `looma_update_budget(tiktok_ads, campaign/adgroup)` (the amount only; the budget
stays daily or lifetime, and an object with no budget of its own is refused),
`looma_update_entity(tiktok_ads, bidding)` (only the bid the ad group's strategy already uses),
`looma_update_entity(tiktok_ads, campaign/adgroup/ad)`, `looma_update_entity(tiktok_ads, adgroup_targeting)` (each list given replaces
the ad group's list for that criterion, so read it with `looma_list_entities(tiktok_ads, adgroup)` first
and give the full list; omitted criteria stay as they are),
`looma_update_entity(tiktok_ads, adgroup_schedule)` (start, end, open-ended or not, and dayparting;
times are UTC) and `looma_set_status(tiktok_ads, creative)` (enable or pause single creatives
inside an Upgraded Smart+ ad, by the `adMaterialIds` from the `MATERIAL` report, given as `entity_ids`).
Call each with `dry_run:true`, show the proposed change, and
repeat without it after approval. They work on manual, Smart+ and Upgraded Smart+
campaigns; an Upgraded Smart+ ad is addressed by its `smartPlusAdId`.

`looma_delete_entity(tiktok_ads, campaign)` permanently deletes one campaign with its ad groups and
ads. The campaign must already be paused, and `params_json` must repeat its exact current name as
`confirm_name`. Call it with `dry_run:true` first, say that it cannot be undone, and offer to leave
the campaign paused instead. Single ad groups and ads cannot be deleted; pause them.

TikTok creation covers Upgraded Smart+ campaigns that send people to a website:
`looma_create_entity(tiktok_ads, campaign)` (objective `SALES` or `LEAD_GENERATION`; a budget here
makes the campaign hold it), `looma_create_entity(tiktok_ads, adgroup)` (`CONVERT` with a `pixel_id`
and `optimization_event` from `looma_get_insights(tiktok_ads, pixel_events)`, or `CLICK`; locations are
required; a budget only when the campaign holds none) and `looma_create_entity(tiktok_ads, ad)`
(videos from `looma_list_entities(tiktok_ads, creative_asset)`, each with its cover image; a linked
TikTok account identity from `looma_list_entities(tiktok_ads, identity)`, as custom identities are
refused; 1-5 ad texts; one call to action, or a dynamic `call_to_action_id` for
Sales ads; one https landing page). Everything is created paused and no argument changes that; enable with
`looma_set_status(tiktok_ads, campaign/adgroup/ad)` only after approval. Nothing is uploaded, so a missing video
goes into the TikTok creative library first. TikTok refuses creation on ad accounts
it has not enabled for Upgraded Smart+. For app, catalog, TikTok Shop, search or
instant-form campaigns, recommend TikTok Ads Manager.

LinkedIn Ads and Reddit Ads have no campaign-management operations in LoomaScale. Return a concrete
recommended change with the affected account/campaign; do not claim execution.
