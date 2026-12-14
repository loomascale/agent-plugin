---
name: loomascale
description: Work with connected LoomaScale integrations for Google Ads, Meta Ads (Facebook Ads and Instagram Ads), TikTok Ads, LinkedIn Ads, Reddit Ads, Google Analytics 4 (GA4), Google Tag Manager (GTM), Google Search Console (GSC), Google Merchant Center (GMC) and Google Business Profile (GBP). Use for TikTok Ads audits, Smart+ campaign reporting, video creative analysis and audience breakdowns. Preview changes to campaign or ad group budgets, eligible ad group bids, names and delivery status for the user's approval. Discover accounts, audit performance or tracking, research Google Ads keywords, diagnose organic search or shopping issues, carry out requested Google Ads or Meta Ads campaign changes and manage GA4 key events, event rules, enhanced measurement, data redaction and web streams after a dry run and approval. Use cross-source-insights for detailed performance and attribution analysis. Also use for Meta Pixel (Facebook Pixel) event activity, Event Match Quality and Conversions API diagnostics.
---

# LoomaScale integration workflows

LoomaScale connects advertising, analytics, organic search, shopping and tracking
data through its MCP tools. Use the smallest relevant set of integrations to
answer the question or complete the requested action. Google Ads and Meta Ads
support campaign changes; TikTok Ads supports reporting plus pausing or enabling,
budget, bid, targeting, schedule and rename changes on existing objects, and creating paused
Smart+ website campaigns (it deletes nothing); Reddit Ads supports reporting plus pausing or
resuming, budget, bid, targeting, schedule, ad destination and rename changes on existing objects
(it creates and deletes nothing); LinkedIn Ads provides read-only reporting and diagnosis.
Search Console reports and, when the user asks, submits or removes a sitemap
(`looma_create_entity(search_console, sitemap)`, `looma_delete_entity(search_console, sitemap)`) and adds or removes a property
(`looma_create_entity(search_console, property)`, `looma_delete_entity(search_console, property)` with `"confirm": true` in `params_json` after the user
confirms); it cannot request indexing. GA4 reports and, after a dry run and the user's approval,
changes key events, event rules, enhanced measurement, data redaction and web streams.
Merchant Center reports and, when the user asks, changes
account settings, business information, the website, feed settings and product
attributes (`looma_update_entity(merchant_center, ...)`, `looma_create_entity(merchant_center, data_source)`, `looma_create_entity(merchant_center, product_input)`,
`looma_create_entity(merchant_center, data_source_fetch)`, `looma_update_entity(merchant_center, homepage_claim)`); it never deletes products, feeds or
policies. Tag Manager accepts draft changes to
tags, triggers, variables and built-in variables in a workspace the user names,
saves a workspace as a container version, and publishes only the version the user
names after they confirm it in chat (`looma_update_entity(tag_manager, live_version)` with `confirm: true`).
Google Business Profile reports local visibility, search keywords and reviews. After a dry run and
the user's approval of the exact change it replies to a review or updates the
description, website, phones, hours, categories and attributes (`looma_create_entity(business_profile, review_reply)`,
`looma_update_entity(business_profile, location_details)`, `looma_update_entity(business_profile, business_hours)`, `looma_update_entity(business_profile, categories)`,
`looma_update_entity(business_profile, location_attributes)` with `confirm: true`); it never replies automatically
and never deletes a review or a location.

## Start with the user's task

For first-use orientation or “what can LoomaScale do for my business?”, use
[getting-started](../getting-started/SKILL.md) to check access, show one 30-day
snapshot and offer daily marketing tasks for the user's sources.
Keep already defined reports and changes in their task-specific workflow.

For one defined job, use its task skill:
[waste-audit](../waste-audit/SKILL.md) for spend to cut and negative keywords,
[performance-review](../performance-review/SKILL.md) for what changed and why,
[budget-pacing](../budget-pacing/SKILL.md) for pacing and budget shifts,
[creative-performance](../creative-performance/SKILL.md) for ad fatigue and creative tests,
[conversion-tracking-audit](../conversion-tracking-audit/SKILL.md) for tracking and landing pages,
[seo-content-audit](../seo-content-audit/SKILL.md) for organic pages,
[scheduled-checks](../scheduled-checks/SKILL.md) for recurring monitoring and
[ads-performance-audit](../ads-performance-audit/SKILL.md) for a full staged audit.

Identify the intended result: a report, diagnosis, recommendation, campaign draft
or authorized change. Reuse the conversation's accounts, dates and business goal.
Discover only the resources needed; do not run an account-wide audit for a narrow
question. Ask only for a missing choice that materially affects the result, such
as which of several client accounts to change.

For public competitor ads, use
[competitor-ad-research](../competitor-ad-research/SKILL.md). Its advertiser lookup,
ad-library tools and date defaults differ from connected-account reporting; it
does not require the user's Google Ads, Meta Ads or TikTok Ads connection.

## How do the LoomaScale tools work?

LoomaScale serves a small set of tools named `looma_*`. The platform and the object are
arguments, so one tool covers every integration. A client may add a namespace
prefix to the names.

Calls in these skills are written `tool(platform, selector)`:
`looma_get_insights(google_ads, search_terms)` means call `looma_get_insights` with
`platform: "google_ads"` and `report: "search_terms"`. `a/b` lists the selector
values the call accepts, one per call (`looma_set_status(meta_ads, campaign/adset/ad)`), and
`view=` names the tool's `view` argument.

| Tool | The selector argument |
|---|---|
| `looma_list_entities`, `looma_get_entity`, `looma_create_entity`, `looma_update_entity`, `looma_delete_entity`, `looma_set_status`, `looma_update_budget` | `entity_type` |
| `looma_get_insights` | `report` (default `performance`) |
| `looma_run_diagnostic` | `check` |
| `looma_research_keywords`, `looma_search_ad_library` | `mode` |
| `looma_search_reference` (reference values, and the fields a report or query accepts), `looma_upload_data` | `kind` |
| `looma_list_accounts`, `looma_run_query` | none: `platform` only |
| `looma_guide` | `topic`, written in full; none to list a platform |

1. `looma_get_workspace` shows the plan and which platforms are connected;
   `looma_list_accounts(platform)` lists the accounts of one platform.
2. Every call names its account with `account_id`. It may be left out only when
   the platform reaches exactly one account.
3. Before the first use of a call, `looma_guide` with `platform` (optionally
   `tool` or `query`) lists what a platform supports, and `looma_guide` with a
   `topic` from that list returns its parameters, limits and an example. A topic
   is `platform.selector.verb`, such as `google_ads.search_terms.report`.
4. Dates are `date_preset` or `since` and `until` on every platform. Paging is
   `limit` and `cursor`; a response's `nextCursor` asks for the next page.
5. Arguments that belong to one call only go in `params_json`, a JSON object
   sent as a string. `looma_create_entity` and `looma_update_entity` take them in
   `settings`, a JSON object, and take common fields (`name`, `description`,
   bids, URLs, dates, `confirm`) as arguments of their own. A write that applies
   only after confirmation takes `confirm: true` on those two tools; elsewhere the
   flag (`"confirm": true` or `"confirmed": true`, as `looma_guide` names it) goes
   in `params_json`.
6. Every write takes `dry_run: true`. Preview first, show the user the preview,
   then repeat the call without it once they approve. A preview marked
   `preview_level: "validated"` checked the parameters only; `"simulated"` also
   shows the changes.
7. A response wraps the platform's data in `result`, beside `platform`,
   `account`, `operation_id`, `nextCursor` and `warnings`. A refusal states what
   was wrong and the valid values.

Live tool schemas and permissions take precedence over examples in this skill.
Do not invent tools, selectors, arguments or access to an integration that the
client does not expose.

## Which integration answers the question?

| Integration and purpose | Discover the target | Begin with |
|---|---|---|
| Google Ads: paid search, Shopping, Performance Max, keywords, budgets and delivery | `looma_list_accounts(google_ads)` | `looma_get_insights(google_ads, performance)`, `looma_list_entities(google_ads, campaign)`, `looma_get_insights(google_ads, search_terms)`; `looma_run_diagnostic(google_ads, pacing)` for today's delivery; `looma_list_entities(google_ads, change_event)` for who changed what; `looma_list_entities(google_ads, recommendation)` for Google's suggestions, applied with `looma_update_entity(google_ads, recommendation_apply)` (`recommendation_ids` in `settings`) or dismissed with `looma_delete_entity(google_ads, recommendation)` (`entity_ids`), `dry_run:true` first; `looma_update_entity(google_ads, account_exclusions)` for account-wide exclusions; `looma_create_entity(google_ads, call_asset/structured_snippet)` |
| Meta Ads: Facebook/Instagram campaigns, creatives, audiences and delivery | `looma_list_accounts(meta_ads)` | `looma_get_insights(meta_ads, performance)`, `looma_list_entities(meta_ads, campaign)`, `looma_list_entities(meta_ads, ad)`, `looma_run_diagnostic(meta_ads, delivery_issues)` |
| Public competitor ads: Google Ads, Facebook, Instagram and TikTok creatives, offers and destinations | Public advertiser or Meta Page lookup; no own-account discovery | [Competitor ad research](../competitor-ad-research/SKILL.md) |
| Meta Pixel (Facebook Pixel): received events, Event Match Quality and Conversions API health (read-only) | `looma_list_accounts(meta_ads)`, then `looma_list_entities(meta_ads, dataset)` | `looma_list_entities(meta_ads, dataset)` for 1-7 days of event counts; `looma_run_diagnostic(meta_ads, dataset_quality)` for match quality and diagnostics |
| TikTok Ads: campaigns, ad groups, ads, video creative performance, audiences, delivery diagnosis, ad review and pixel activity | `looma_list_accounts(tiktok_ads)` | `looma_get_insights(tiktok_ads, performance)`, `looma_list_entities(tiktok_ads, campaign)`, `looma_get_insights(tiktok_ads, creative)`, `looma_run_diagnostic(tiktok_ads, adgroup_diagnostics)`, `looma_run_diagnostic(tiktok_ads, ad_review)`, `looma_run_diagnostic(tiktok_ads, creative_fatigue)`, `looma_get_insights(tiktok_ads, pixel_events)`; changes with `looma_set_status(tiktok_ads, campaign/adgroup/ad)`, `looma_update_budget(tiktok_ads, campaign/adgroup)`, `looma_update_entity(tiktok_ads, bidding)`, `looma_update_entity(tiktok_ads, adgroup_targeting)`, `looma_update_entity(tiktok_ads, adgroup_schedule)`, `looma_set_status(tiktok_ads, creative)`, `looma_update_entity(tiktok_ads, campaign/adgroup/ad)`; creation with `looma_create_entity(tiktok_ads, campaign)`, `looma_create_entity(tiktok_ads, adgroup)`, `looma_create_entity(tiktok_ads, ad)` (`dry_run:true` first) |
| LinkedIn Ads: B2B campaign results, leads and professional demographics | `looma_list_accounts(linkedin_ads)` | `looma_get_insights(linkedin_ads, performance)`, `looma_list_entities(linkedin_ads, campaign)`, `looma_get_insights(linkedin_ads, demographics)` |
| Reddit Ads: campaign, ad group and ad results, subreddit, keyword and interest breakdowns, ad copy and rejections, pixel activity; pause or resume, budget, bid, targeting, schedule and ad destination changes on approval | `looma_list_accounts(reddit_ads)` | `looma_get_insights(reddit_ads, performance)`, `looma_list_entities(reddit_ads, campaign)`, `looma_list_entities(reddit_ads, ad_group)`, `looma_list_entities(reddit_ads, ad)`, `looma_list_entities(reddit_ads, pixel)`, `looma_get_insights(reddit_ads, pixel_events)`, `looma_set_status(reddit_ads, campaign/ad_group/ad)`, `looma_update_budget(reddit_ads, campaign/ad_group/campaign_spend_cap)`, `looma_update_entity(reddit_ads, ad_group_targeting/ad_group_bidding/ad_group_schedule/ad_destination)` |
| Google Analytics 4 (GA4): traffic, business events, revenue, funnels and tracking settings | `looma_list_accounts(ga4)` | `looma_get_entity(ga4, property)`, then the appropriate report; `looma_get_entity(ga4, tracking_configuration)` before requested changes, then the relevant configuration tool with `dry_run:true` |
| Google Search Console (GSC): organic queries, pages, search visibility and indexing | `looma_list_accounts(search_console)` | `looma_get_insights(search_console, period_comparison)`, `looma_get_insights(search_console, search_analytics)`, opportunity tools or `looma_run_diagnostic(search_console, url_inspection)`; changes with `looma_create_entity(search_console, sitemap)`, `looma_delete_entity(search_console, sitemap)`, `looma_create_entity(search_console, property)`, `looma_delete_entity(search_console, property)` (dry run, then `"confirm": true` in `params_json`) |
| Google Merchant Center (GMC): product eligibility, account issues, shopping performance, account and feed settings | `looma_list_accounts(merchant_center)` | `looma_run_diagnostic(merchant_center, account_health)`, then `looma_run_query(merchant_center)`; settings with `looma_get_entity(merchant_center, account_settings)`, feeds with `looma_list_entities(merchant_center, data_source)` / `looma_get_entity(merchant_center, data_source)`, one product with `looma_get_entity(merchant_center, product)`, commercial settings with `looma_get_entity(merchant_center, shipping_settings)` / `looma_list_entities(merchant_center, return_policy)`; changes with `looma_update_entity(merchant_center, account)`, `looma_update_entity(merchant_center, business_info)`, `looma_update_entity(merchant_center, homepage)` (dry run, then `confirm: true`), `looma_update_entity(merchant_center, homepage_claim)`, `looma_update_entity(merchant_center, data_source)`, `looma_create_entity(merchant_center, data_source_fetch)`, `looma_create_entity(merchant_center, data_source)`, `looma_update_entity(merchant_center, autofeed_settings)`, `looma_update_entity(merchant_center, product_input)`, `looma_create_entity(merchant_center, product_input)` |
| Google Tag Manager (GTM): published tracking configuration, pending changes, draft fixes, versions and publishing | `looma_list_accounts(tag_manager)` | `looma_get_entity(tag_manager, container)`, `looma_run_diagnostic(tag_manager, tracking_audit)`, `looma_list_entities(tag_manager, workspace)`, `looma_run_diagnostic(tag_manager, workspace_status)`; draft fixes with `looma_create_entity(tag_manager, tag)`, `looma_update_entity(tag_manager, tag)`, `looma_create_entity(tag_manager, trigger)`, `looma_update_entity(tag_manager, trigger)`, `looma_create_entity(tag_manager, variable)`, `looma_update_entity(tag_manager, variable)`, `looma_create_entity(tag_manager, built_in_variable)`, `looma_delete_entity(tag_manager, tag/trigger/variable)` (an unreferenced tag, trigger or variable), `looma_create_entity(tag_manager, workspace)`; release with `looma_update_entity(tag_manager, workspace_sync)` (when behind live), `looma_create_entity(tag_manager, version)`, then `looma_update_entity(tag_manager, live_version)` after the user confirms |
| Google Business Profile (GBP): local visibility on Search and Maps, customer actions, search keywords, reviews and business listing details | `looma_list_entities(business_profile, location)` (`looma_list_accounts(business_profile)` first for several accounts) | `looma_get_insights(business_profile, performance)`, `looma_get_entity(business_profile, location)`, `looma_list_entities(business_profile, review)`, `looma_get_insights(business_profile, search_keywords)`; listing options with `looma_search_reference(business_profile, category)`, `looma_search_reference(business_profile, attribute)`, `looma_get_entity(business_profile, location_attributes)`; changes with `looma_create_entity(business_profile, review_reply)`, `looma_update_entity(business_profile, location_details)`, `looma_update_entity(business_profile, business_hours)`, `looma_update_entity(business_profile, categories)`, `looma_update_entity(business_profile, location_attributes)` (dry run, then `confirm: true` after the user approves the exact change) |

Read only the guide needed for the task:

- [Advertising workflows](references/advertising.md): paid performance, keyword
  research, creative review, Meta Pixel (Facebook Pixel) diagnostics, campaign
  creation and authorized changes.
- [Measurement, search and commerce](references/measurement-and-commerce.md): GA4
  report selection and approved configuration changes, Search Console diagnostics,
  Merchant Center MCQL and GTM audits.
- [Business Profile tools](references/business-profile.md): local performance
  metrics, search keyword thresholds, reviews, and the dry run and approval rule
  for replies and profile changes. For a defined task use
  [gbp-profile-audit](../gbp-profile-audit/SKILL.md),
  [gbp-review-management](../gbp-review-management/SKILL.md) or
  [gbp-local-seo-report](../gbp-local-seo-report/SKILL.md).
- [Cross-source insights](../cross-source-insights/SKILL.md): explain changing
  results, compare channels, diagnose attribution and ground every custom Google
  Ads GAQL query in live metadata. This can also answer a single-source question.

## Resolve accounts once and carry their IDs forward

Pass the discovered target as `account_id` on every subsequent call. Preserve IDs
as strings.

| Integration | What `account_id` holds |
|---|---|
| Google Ads | Serving client customer ID, digits without dashes; a manager/MCC holds no campaigns |
| Meta Ads | Discovered `act_...` account ID; check returned manage access before changes |
| TikTok Ads | Discovered advertiser ID (digits); `looma_get_insights(tiktok_ads, performance)` reads up to 20 at once through `account_ids` |
| LinkedIn Ads | Discovered numeric account ID |
| Reddit Ads | Discovered ad account ID or name from `looma_list_accounts(reddit_ads)` |
| GA4 | Property number or `properties/<number>` |
| Search Console | Exact `sc-domain:example.com` or URL-prefix property, preserving its slash |
| Merchant Center | Numeric standalone/sub-account ID; an advanced account itself has no reports |
| Tag Manager | Discovered `GTM-...` ID or API resource path; a workspace goes in `parent_id` |
| Business Profile | Numeric Business Profile location ID; omit only when the login reaches exactly one location |

No call changes a stored default account: the account is named on each call.
Respect resources switched off in the dashboard; do not bypass a disabled target
with an alternate ID. A partial discovery result is not proof that no accounts exist.

For "what is connected?", start with `looma_get_workspace`. It returns
the plan, the supported sources, their connection states and links. A recorded login does not establish resource access; use
`looma_list_accounts(platform)` when account details are needed. An empty
resource list or absent tool does not establish that a dashboard connection is
missing. Distinguish disconnected, disabled, inaccessible, still-discovering and
unavailable states using the evidence returned.

## Keep reads efficient and results comparable

For historical analysis without a supplied period, use the last 30 complete days
and a preceding equal-length comparison, stating the dates. For Search Console,
use its finalized window (normally ending three Pacific days ago); for a direct
cross-source comparison use that same end date for the other reports. Honor
explicit dates, today's pacing requests and realtime questions. Dates are `date_preset` or `since` and `until` on every platform; a comparison
period is `compare_since` and `compare_until` where the report supports one.

Start with totals, then investigate material changes. Parallelize independent
reads only after resolving their targets. Fetch required pages or disclose partial
coverage; never present a row-limited ranking as an exhaustive account total.
Keep currencies and attribution definitions distinct. Platform conversions, GA4
outcomes and organic search clicks are different measures. The cross-source guide
provides the matching and aggregation rules when combining them.

## Complete changes within the user's authorization

Analysis and recommendations do not authorize campaign changes. For a requested
change, read current state, resolve the precise target and budget/currency, use
the narrowest supported write, and read back the resulting state. Honor existing
explicit authorization; do not ask again for the same scope. Prepare any required
reviewable proposal before asking for a missing decision.

Campaign and ad creation tools create paused objects; activation is a separate
step within the user's authorized scope. Existing-object edits and Meta experiment
creation can affect live delivery immediately. Follow the advertising guide for
targeting defaults, budget ownership, preview flags and safe recovery. Do not
assume a daily budget cap guarantees total spend across campaigns.

## Recover from blocked or incomplete work

- Missing or expired connection: use the tool's connect/reconnect link, or the
  [LoomaScale connections dashboard](https://loomascale.com/dashboard/connections).
  A team member needs their own upstream login. Continue useful authorized reads.
- Missing tool or access: state the unavailable capability and provide supported
  partial findings. Do not repeatedly call an unavailable tool.
- Which sources exist or are connected: `looma_get_workspace` lists
  every supported source and its connection state. It is free and connects
  nothing; give the user the link it returns.
- Plan/trial limit: call `looma_get_workspace` once and explain the reported
  plan, trial, task or account allowance. It is not an ad budget or account balance.
- Free plan (`user.readOnly: true` in `looma_get_workspace`): only reads work.
  Use read tools and offer a change as a recommendation, not as an action you
  can run. Never retry a Free plan refusal:
  - A change refused because the plan is read-only: give the finding and the
    recommended change, say that applying it needs a paid plan, and give the
    dashboard link from the refusal.
  - Weekly tasks used up: give the reset date from the message.
  - Account or property allowance reached: say which account was refused
    and when the allowance resets, as the message states. Listing or selecting accounts and reusing a
    counted account spend nothing.
- Permission or budget-cap refusal: explain the exact blocker; do not switch
  accounts, raise caps or shrink the requested action to evade it.
- Invalid read: use the error, its valid values and `looma_guide` to make one evidenced correction, then
  report the remaining limitation. For GAQL follow the stricter metadata preflight.
- Timed-out or partially failed write: reconcile current objects and returned IDs
  before retrying. Repeating a create can duplicate campaigns, ads or experiments.

## Return an actionable result

Lead with the answer or completed action. Give the account/property, exact dates,
evidence and material limitations needed to assess it. For changes, include object
IDs, verified resulting status/budget and anything still blocked. Distinguish a
saved configuration from actual ad delivery or a tag firing in a browser. For
read-only integrations, give specific fixes and where the user must apply them;
do not claim to have edited feeds, requested indexing or published GTM changes.
