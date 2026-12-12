# LoomaScale measurement and commerce workflows

Use this reference for Google Analytics 4 (GA4), Google Search Console, Google Merchant Center,
and Google Tag Manager. Search Console also submits or removes sitemaps and adds or removes
properties on request; GA4 also changes key events, event rules, enhanced
measurement, data redaction, web streams, custom dimensions and metrics, audiences, Google Ads
links, attribution, channel groups, annotations, calculated metrics, data retention, reporting
identity and Google signals after the user approves a dry run; Merchant Center also
changes settings, feeds and product attributes on request; Tag Manager also edits a draft
workspace the user names, saves versions and publishes a version the user confirms. Use
only integrations that `looma_get_workspace` shows as connected; do not infer access from
another Google connection. Calls are written `tool(platform, selector)` as defined in the
[LoomaScale skill](../SKILL.md#how-do-the-loomascale-tools-work); `looma_describe_operation`
returns an operation's exact parameters.

## Choose the right account and evidence

| Integration | Discover once | `account_id` to reuse |
| --- | --- | --- |
| GA4 | `looma_list_accounts(ga4)` | Listed property number or `properties/<number>` |
| Search Console | `looma_list_accounts(search_console)` | Listed `sc-domain:example.com` or URL-prefix property |
| Merchant Center | `looma_list_accounts(merchant_center)` | Listed numeric Merchant Center account ID |
| Tag Manager | `looma_list_accounts(tag_manager)` | Listed public `GTM-…` container ID, name, or API path |

Search Console, Merchant Center, and Tag Manager can omit `account_id` when exactly
one target is reachable. GA4 requires `account_id`. Reuse a verified target throughout a task;
Google Ads customer IDs, GA4 property IDs, and Merchant Center account IDs are different resources.

## GA4: traffic, attribution, funnels, or now

Call `looma_get_entity(ga4, property)` with `account_id` for the property's time zone and currency;
report dates use that zone. Pass `sections` in `params_json` on the same call for attribution, data retention,
reporting identity, Google signals and user-provided data settings; each section returns its own
status. Read `looma_list_entities(ga4, property_annotation)` before explaining a change, and
`looma_list_entities(ga4, change_event)` to see who changed which setting and when.

| User intent | Tool and scope |
| --- | --- |
| Traffic, engagement, landing pages, key events, revenue | `looma_get_insights(ga4, standard)`: `account_id`, dates, `metrics`; optional `dimensions`, and in `params_json` `dimension_filter`, `metric_filter`, `order_bys`, `comparisons`, `metric_aggregations` (totals, maximums, minimums) and `keep_empty_rows` |
| Retention by acquisition cohort | `looma_get_insights(ga4, standard)` with `cohort_spec` in `params_json` in place of dates |
| Which dimensions and metrics exist, or fit together | `looma_describe_operation(ga4.report_fields.describe)` for the property's field list; `looma_describe_operation(ga4.report_compatibility.describe)` before a report that mixes unusual fields |
| Ad cost, attributed conversions, ROAS | `looma_get_insights(ga4, conversions)`: additionally requires `conversion_spec` in `params_json`; use its restricted dimension/metric vocabulary |
| Ordered steps and drop-off | `looma_get_insights(ga4, funnel)`: `funnel_steps` of `{name,event}` or `{name,filterExpression}` in `params_json`, with an optional `funnel_breakdown`; provide dates |
| Activity in the last 30 minutes | `looma_get_insights(ga4, realtime)`: `account_id`, realtime `metrics`, optional realtime `dimensions`; no date range or custom metrics |

For "Which sources bring engaged visits?", call `looma_get_insights(ga4, standard)`:

```json
{"platform":"ga4","report":"standard","account_id":"<listed-property>","date_preset":"last_30_days","dimensions":["sessionSourceMedium"],"metrics":["sessions","engagedSessions","engagementRate"],"params_json":"{\"order_bys\":[{\"metric\":{\"metricName\":\"sessions\"},\"desc\":true}]}","limit":25}
```

For attribution, use names from `looma_describe_operation(ga4.conversions.report)`, such as `sourceMedium`
with `allConversionsByConversionDate` and `returnOnAdSpendByConversionDate`;
`conversion_spec` can be `{"conversionActions":[],"attributionModel":"DATA_DRIVEN"}`
for all conversion events. `LAST_CLICK` is the other supported model. Keep
conversion-date and interaction-date metrics explicitly labeled. Conversions and
funnel reports use Google's Data API alpha surface; handle an API refusal as a
limitation, not evidence of zero conversions.

For "Where does checkout lose users?", use known event names in an ordered
`funnel_steps` list, such as `add_to_cart` then `purchase`, with
`funnel_breakdown:{"breakdownDimension":"deviceCategory"}`. Separate event totals
from users completing ordered steps. For "Are events arriving now?", request
`dimensions:["eventName"]`, `metrics:["eventCount"]` from the realtime report.

General and conversions reports return one page: `limit` defaults to 100, caps at 1,000,
and `cursor` takes the previous `nextCursor`. Compare `returnedRows` with `rowCount` before claiming complete
coverage. Preserve `metadata` sampling and data-loss warnings. Omit dimensions for a totals
row; avoid summing users or rates across rows.
Use `looma_describe_operation(ga4.custom_fields.describe)` for this property's custom API names, parameter
names, scopes, units and calculated metrics, `looma_list_entities(ga4, audience)` for its audiences and
`looma_list_entities(ga4, channel_group)` for how traffic is classified into channels. Before
matching Google Ads campaigns, inspect `looma_list_entities(ga4, google_ads_link)` and use customer/campaign
IDs, such as `sessionGoogleAdsCustomerId` and `sessionGoogleAdsCampaignId`. GA4 uses different
conversion attribution from Google Ads and Meta; keep each source's results labeled.

## GA4: changing tracking settings

GA4 configuration writes require Google's `analytics.edit` permission and a Google
login allowed to edit the property. Older read-only connections must reconnect
Google Analytics and grant the requested permissions. Use the connection link
returned by a tool or the [LoomaScale connections dashboard](https://loomascale.com/dashboard/connections).
An edit-role refusal requires changing the login's property access in Google Analytics.

Read `looma_get_entity(ga4, tracking_configuration)` with the verified `account_id` to inspect
current settings and discover key event, stream and rule IDs. Pass the stream ID as `parent_id` to
inspect one web stream fully; preserve section errors and incomplete coverage.

| Requested change | Tools |
| --- | --- |
| Mark, update or unmark a key event (conversion) | `looma_create_entity(ga4, key_event)`, `looma_update_entity(ga4, key_event)`, `looma_delete_entity(ga4, key_event)` |
| Create, update or delete an event create rule | `looma_create_entity(ga4, event_rule)`, `looma_update_entity(ga4, event_rule)`, `looma_delete_entity(ga4, event_rule)` |
| Create, update, delete or reorder event edit rules | `looma_create_entity(ga4, event_edit_rule)`, `looma_update_entity(ga4, event_edit_rule)`, `looma_delete_entity(ga4, event_edit_rule)`, `looma_run_action(ga4, reorder_event_edit_rules)` |
| Change enhanced measurement | `looma_update_entity(ga4, enhanced_measurement)` |
| Change email or URL query-parameter redaction | `looma_update_entity(ga4, data_redaction)` |
| Create or update a web data stream | `looma_create_entity(ga4, web_stream)`, `looma_update_entity(ga4, web_stream)` |
| Register, update or archive a custom dimension | `looma_create_entity(ga4, custom_dimension)`, `looma_update_entity(ga4, custom_dimension)`, `looma_delete_entity(ga4, custom_dimension)` |
| Register, update or archive a custom metric | `looma_create_entity(ga4, custom_metric)`, `looma_update_entity(ga4, custom_metric)`, `looma_delete_entity(ga4, custom_metric)` |
| Create, update or archive an audience | `looma_create_entity(ga4, audience)`, `looma_update_entity(ga4, audience)`, `looma_delete_entity(ga4, audience)` |
| Link a Google Ads account, change ads personalization, or remove the link | `looma_create_entity(ga4, google_ads_link)`, `looma_update_entity(ga4, google_ads_link)`, `looma_delete_entity(ga4, google_ads_link)` |
| Change the attribution model or lookback windows | `looma_update_entity(ga4, attribution_settings)` |
| Create, update or delete a custom channel group | `looma_create_entity(ga4, channel_group)`, `looma_update_entity(ga4, channel_group)`, `looma_delete_entity(ga4, channel_group)` |
| Add, change or delete a dated annotation | `looma_create_entity(ga4, property_annotation)`, `looma_update_entity(ga4, property_annotation)`, `looma_delete_entity(ga4, property_annotation)` |
| Create, update or delete a calculated metric | `looma_create_entity(ga4, calculated_metric)`, `looma_update_entity(ga4, calculated_metric)`, `looma_delete_entity(ga4, calculated_metric)` |
| Change data retention | `looma_update_entity(ga4, data_retention)` |
| Change the reporting identity | `looma_update_entity(ga4, reporting_identity)` |
| Turn Google signals on or off | `looma_update_entity(ga4, google_signals)` |

For every write, first make the call with `dry_run:true`, show the exact property,
stream or rule and proposed field changes, and obtain the user's approval. Then
apply only the approved change and report the returned verification result and any
`warnings`. A dry run validates the request; Google can still refuse the real write.
Reporting and investigations never authorize a settings change by themselves.
Event rules affect future incoming events; they do not emit events immediately or
rewrite historical data. A new web stream does not install a tag.

A custom dimension's or metric's parameter name and scope are fixed at creation, and
an audience's membership conditions cannot be edited later: only its name, description
and event trigger can. Never archive and recreate an audience to change its conditions
unless the user asks for exactly that, because the new audience starts empty and
linked ad platforms lose the old one. Archiving a custom definition or an audience
cannot be undone with these tools. Ask the user whether ads personalization should be
on before creating a Google Ads link, and pass `ads_personalization_enabled`
explicitly in `params_json`. Linking does not import key events into Google Ads as conversions; that is
a separate Google Ads change. An attribution change affects reports and the
conversions GA4 exports to linked Google Ads accounts.

For a new channel group, read `looma_list_entities(ga4, channel_group)` first and copy field names
from the default group's rules; `grouping_rules` on an update replaces the whole
list, and making a group primary takes that role from the current primary group.
A shorter data retention period makes Google permanently delete older user-level
and event-level data: say so before the user approves. Reporting identity changes
user counts for past dates too. Turning Google signals on is a privacy decision
that the site's privacy policy and consent notice must cover; confirm the user
wants it rather than proposing it as a fix. Google's Default Channel Group and
system-generated annotations cannot be changed or deleted. These tools cannot
delete properties or streams, install website tracking or publish GTM changes.

## Search Console: finalized organic search evidence

The default reporting window is 28 days ending three days ago in Pacific time
(`America/Los_Angeles`), with finalized data. Use `date_preset` or `since` and `until`
(`YYYY-MM-DD`). The general query's `data_state:"all"` in `params_json` includes
recent partial days; label them explicitly. The backend rejects starts older than
the supported 16-month history. These are organic search results.

- "Why did organic traffic fall?" → `looma_get_insights(search_console, period_comparison)` without dimensions for
  totals, then with `dimensions:["page"]` or `["query"]` to locate losses. The
  previous window defaults to the same length immediately before the current one;
  provide both `compare_since` and `compare_until` for another comparison.
- "What should we improve first?" → `looma_run_diagnostic(search_console, page_opportunities)`, then
  `looma_run_diagnostic(search_console, keyword_opportunities)` with, in `params_json`, `page` set to a selected URL and
  `exclude_queries_containing` for brand terms. Their `potentialClicks` is an
  estimate from a typical CTR curve, not Google's forecast.
- "Why is this page absent?" → `looma_run_diagnostic(search_console, url_inspection)` with the URL as `entity_id`, or `urls` in `params_json`, followed by
  `looma_list_entities(search_console, sitemap)` if sitemap discovery or processing is relevant. Inspection
  reads Google's stored index status, canonical, and last crawl; it neither runs a
  live page test nor requests indexing. Inspect at most 10 URLs per call.

Search Console changes happen only when the user asks for them:

- `looma_run_action(search_console, submit_sitemap)` submits or resubmits an existing sitemap URL (`entity_id`). Success means
  Google accepted it, not that pages were crawled or indexed; check with
  `looma_list_entities(search_console, sitemap)` later.
- `looma_delete_entity(search_console, sitemap)` removes a submission (not the file or any page from Search).
  Name the sitemap and get approval first; an unsubmitted sitemap returns `no_change`.
- `looma_create_entity(search_console, property)` takes the exact form as `account_id`, `sc-domain:example.com` or
  `https://example.com/`; ask the user rather than guess. Report the returned
  `permissionLevel`: the property stays unverified until the user verifies it in
  Search Console.
- `looma_delete_entity(search_console, property)` names the property in `entity_ids` and is a dry run by
  default; add `"confirm": true` in `params_json` only after the user confirms. It removes the property from this login's list only.

Writes need the `webmasters` permission; when a call says it is missing, give the
user its reconnect link. Requesting indexing is not possible (Google has no public
API for normal pages): point to URL Inspection in Search Console.

For "Which mobile queries reach this page?", call `looma_get_insights(search_console, search_analytics)`:

```json
{"platform":"search_console","report":"search_analytics","account_id":"<listed-property>","dimensions":["query"],"filters":[{"field":"page","operator":"equals","value":"https://example.com/pricing"},{"field":"device","operator":"equals","value":"MOBILE"}],"limit":100}
```

Replace the example URL with the user's URL inside the selected property. Filters
are ANDed. `search_type` (in `params_json`) defaults to `web`; Discover and Google News do not support
a query dimension. `limit` defaults to 100 and caps at 5,000; continue with
`cursor` set to the returned `nextCursor`. Query `totals` cover returned rows only.
Comparisons with dimensions and opportunity checks read up to 10,000 rows per
underlying query; describe coverage and do not call their sums whole-site totals.
Use a separate query without dimensions when whole-property totals are needed,
preserving the intended filters and aggregation.

## Merchant Center: health before product performance

For "Why aren't my products showing?", call `looma_run_diagnostic(merchant_center, account_health)` first, then `looma_run_query(merchant_center)`
on `product_view` for affected products. Health accepts, in `params_json`, optional `reporting_context` such as
`SHOPPING_ADS` or `FREE_LISTINGS` and a two-letter `country` such as `US`. Keep destination/country
counts separate: health totals sum those rows and do not establish a unique product count.

Pass disapproval MCQL as `query` with the verified `account_id`:

```sql
SELECT id, offer_id, title, aggregated_reporting_context_status, item_issues FROM product_view WHERE aggregated_reporting_context_status = 'NOT_ELIGIBLE_OR_DISAPPROVED' LIMIT 50
```

For "Which products earn paid clicks?", specify the performance view and surface:
```sql
SELECT offer_id, title, clicks, impressions, click_through_rate FROM product_performance_view WHERE date DURING LAST_30_DAYS AND marketing_method = 'ADS' ORDER BY clicks DESC LIMIT 50
```

`product_view` describes the current catalog and takes no date range; `product_performance_view`
requires a date filter. `marketing_method` distinguishes `ADS` from `ORGANIC`; its conversion
metrics cover free listings only. Do not use them as paid conversion totals. Price benchmarks
and Market Insights reports may require Market Insights to be enabled in Merchant Center.

Read `looma_run_query(merchant_center)`'s embedded view/field catalog before constructing another query:
its markers identify fields required in SELECT/WHERE or allowed only in WHERE.
MCQL uses one SELECT and one view with AND conditions; do not use joins, OR or
semicolons. Select a metric before filtering it; order by a selected field. The
default LIMIT is 100, maximum 1,000. Inspect returned `query` and `truncated`;
there is no paging argument, so narrow filters when coverage is capped. Fields
return in camelCase; money is `{amountMicros,currencyCode}`, divided by 1,000,000.
## Merchant Center: changing settings, feeds and products

Read before writing, and name the account explicitly when the login reaches more than one.

1. `looma_get_entity(merchant_center, account_settings)` first: it shows the current account name, language, time zone,
   business address, customer-service contact, website and claim status, autofeed state and
   the connected login's role. Account, business-info, website and autofeed changes need
   `ADMIN`; product and feed changes need `STANDARD` or `ADMIN`. A refused change names the
   role; reconnecting never helps.
2. Account settings → `looma_update_entity(merchant_center, account)` (`account_name`, `language_code`, `time_zone`,
   `adult_content` in `params_json`, as are the fields of every change below). Business address and customer service → `looma_update_entity(merchant_center, business_info)`
   (address fields merge into the current address; `customer_service_phone` in E.164 form).
   The account's own verified phone is read-only through the API.
3. Website → `looma_update_entity(merchant_center, homepage)` with `uri`: the default call is a dry run that reports the
   current site and claim; call again with `"confirm": true` in `params_json` only after the user confirmed the
   exact URL. Then `looma_run_action(merchant_center, claim_homepage)` (default `overwrite:false`); a verification refusal
   means the site must be verified for that Google login first. Pass `overwrite:true` only
   when the user explicitly asked to move the claim from their other Merchant Center account;
   that call is a dry run, and `overwrite:true` + `"confirm": true` takes the claim only after the
   user approved it. `looma_update_entity(merchant_center, autofeed_settings)` is a dry run too until `"confirm": true`.
4. Feeds → `looma_list_entities(merchant_center, data_source)` shows every source with `input` (API, FILE, UI, AUTOFEED),
   `writable` and `fetchable`; the calls below name the source in `entity_id`. `looma_update_entity(merchant_center, data_source)` changes a fetched file's or Google
   Sheet's schedule and URL (`fetch_*` arguments) and any source's `display_name`; a fetch
   login (username/password) is set in Merchant Center, never passed here;
   `looma_run_action(merchant_center, fetch_data_source)` is "Fetch now" for fetched sources; `looma_get_entity(merchant_center, data_source)` shows the
   latest processed file and its row issues afterwards. Feed rules, labels, countries and
   destinations are not changed by any tool.
5. Product attributes → `looma_get_entity(merchant_center, product)` (by `entity_id` `contentLanguage~feedLabel~offerId`
   or by `offer_id` + `content_language` + `feed_label` in `params_json`) shows `patchable`. Only a product
   whose data source is an API source can be patched: `looma_update_entity(merchant_center, product_input)` with the
   attributes to change (`link`, `title`, `price` + `currency`, `availability`, …). A product
   from a file, sheet, shop connection or the UI is refused with the source-of-truth
   explanation — tell the user to change it where the feed comes from, or offer the
   supplemental path: `looma_create_entity(merchant_center, data_source)` (`kind: supplemental`), the user links it to
   the primary source in Merchant Center, then `looma_create_entity(merchant_center, product_input)` with that source as `parent_id`, the same
   `offer_id`, `content_language` and `feed_label` and only the overriding attributes.
   Both product writes are dry runs unless `"confirm": true` is in `params_json`: the first call returns current →
   proposed values and changes nothing. Show them to the user (price and availability go live
   in Shopping ads once processed) and repeat the call with `"confirm": true` only after the
   user approves those exact values.
   Every product write is processed asynchronously: report it as submitted and verify with
   `looma_get_entity(merchant_center, product)` a few minutes later, never as "live now".
6. Shipping (`looma_get_entity(merchant_center, shipping_settings)`) and return policies (`looma_list_entities(merchant_center, return_policy)`)
   are read-only; changes are made in Merchant Center.

Nothing deletes a product, feed, policy or claim. No tool takes or shows a feed password.

## Tag Manager: published configuration and unpublished work

For "Is conversion tracking configured correctly?" →
`looma_run_diagnostic(tag_manager, tracking_audit)`, then `looma_list_entities(tag_manager, tag)` and `looma_list_entities(tag_manager, trigger/variable)` for
specific findings. The audit can cross-check connected Google Ads website
conversion actions using `google_ads_account_id`; imported GA4, offline, call,
and app conversions are not expected as website tags. `skip_google_ads:true`
limits the audit to the container. `scope:"workspace"` with `workspace` audits a
draft (these audit options go in `params_json`) instead of the published version (use it after draft fixes to show what
the live version will look like). Each finding carries `id` (stable across runs
and renames), `confidence` (confirmed / likely / unverified) and `categories`
(draft / review / external / info); quote the confidence when it is not
confirmed, and never propose deleting an "unused" trigger or variable while
`evidenceComplete` is false. A conversion action is `UNRESOLVED`, not missing,
when a variable-driven tag might send to it.

For "Is the fix live?", read `looma_get_entity(tag_manager, container)` and `looma_run_diagnostic(tag_manager, workspace_status)`.
Container, tag, and trigger reads describe the published version unless `parent_id`
names a draft workspace on `looma_list_entities(tag_manager, tag)` / `looma_list_entities(tag_manager, trigger/variable)`, which then read that
workspace's own entities (answer carries `scope`, `workspaceName`, `complete`); workspace status
describes unpublished changes and merge conflicts. Live versions are cached for
10 minutes: use `fresh:true` in `params_json` on a live-version read after the user publishes.
Check `liveVersionId` and `fromCache`. Workspace status reads three workspaces by
default, at most 10 through `max_workspaces` in `params_json`; the audit reads up to three when
`include_workspaces` is true. State `workspacesRead` versus `workspaceCount`.

Use `looma_list_entities(tag_manager, version)` for names, history and which version is live (`live:true`);
Google supplies no publish timestamps in this list. `looma_list_entities(tag_manager, workspace)` names the
container's workspaces; `looma_list_entities(tag_manager, trigger/variable)` also lists the enabled built-in
variables.
Configuration findings do not prove runtime firing, consent behavior, or page installation.
A missing tag may be installed directly or in another container; variable-derived conversion
IDs/labels may be unevaluable. Recommend page/runtime verification for those gaps.
Read calls cannot edit or publish a container.

### Tag Manager: fixing what the audit found (drafts, versions, publishing)

The Tag Manager connect asks Google for reading, editing, versions and publishing in
one consent. A call that needs a permission the stored grant lacks (the user unticked
it, or connected before it was asked for) says so: tell the user to reconnect Google Tag
Manager on the connections page with every box ticked. A refusal that names the user's
role ("role denied") is Google judging the login's container permission, fixed under
Admin > User management in Tag Manager, not by reconnecting.

Every edit needs the existing workspace the user chose, as `parent_id` (as `entity_id` on
`sync_workspace` and `enable_built_in_variables`); other fields go in `params_json`. Call
`looma_list_entities(tag_manager, workspace)`, ask which one, and never pick one yourself; `looma_create_entity(tag_manager, workspace)`
only when the user asks for a new one by name (a free container holds three). When
`looma_run_diagnostic(tag_manager, workspace_status)` or `looma_create_entity(tag_manager, version)` says the workspace is behind the live
version or has merge conflicts, run `looma_run_action(tag_manager, sync_workspace)` (Tag Manager's Update: merges the
latest version in, keeps the draft's edits). Conflicts it reports — the same entity changed
on both sides, with the differing fields named — are resolved only by the user in Tag
Manager; never suggest keeping the workspace copy blindly, that overwrites what someone
else published. A draft goes live in two separate steps, each on the user's word: `looma_create_entity(tag_manager, version)` saves the
workspace as a named version (nothing live yet; say so, give the `workspaceUrl` or
version link, recommend Preview), then `looma_run_action(tag_manager, publish_version)` with the version id as `entity_id` and `"confirm": false`
in `params_json` shows what would replace the live version, and only after the user explicitly
confirms that version id do you call it with `"confirm": true`. Never publish without that confirmation,
never publish "the latest" without naming the id, and report the `liveVersionIdAfter`
and `verified` fields from the answer, not the call's success. Keep the previous live
id in the conversation: a rollback is publishing it again.

Triggers on clicks, forms, scrolling or video need Google's built-in variables enabled
(`{{Click URL}}`, `{{Form ID}}`, …): check `builtInVariables` in
`looma_list_entities(tag_manager, trigger/variable)` and enable missing ones with
`looma_run_action(tag_manager, enable_built_in_variables)` before creating the trigger.

Typical sequence for a missing Google Ads conversion: `looma_list_entities(google_ads, conversion_action)`
for the conversion id and label, `looma_create_entity(tag_manager, trigger)` for the thank-you page
(`PAGEVIEW` with a `Page URL contains` condition) unless a suitable trigger exists, then
`looma_create_entity(tag_manager, tag)` with `type: GOOGLE_ADS_CONVERSION`. For a tag that never fires, fix its
trigger with `looma_update_entity(tag_manager, trigger)` (`conditions`) or reattach it with `looma_update_entity(tag_manager, tag)`
(`firing_triggers`). For a duplicate GA4 configuration or Google tag, pause the extra
one with `looma_update_entity(tag_manager, tag)` (`paused: true`). To remove a draft tag, trigger or variable
for good (a test entity, a duplicate the user wants gone), confirm it with the user and
call `looma_delete_entity(tag_manager, tag/trigger/variable)` (its ID or exact name in `entity_ids`); it refuses anything still referenced
or built in, and the deletion goes live only with a published version. Tag kinds created
or edited: GA4 event, Google tag, Google Ads conversion; variable kinds: constant, data
layer, URL, cookie, JavaScript variable, lookup table. Custom HTML and custom
JavaScript are not offered: say so and leave those to the user.
