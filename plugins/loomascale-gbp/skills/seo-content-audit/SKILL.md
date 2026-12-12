---
name: seo-content-audit
description: Audit organic search and content performance with LoomaScale using Google Search Console (GSC) and Google Analytics 4 (GA4). Classifies pages as growing, decaying, stuck on page two or underperforming after the click, finds queries within reach of the top three and pages with a low click-through rate for their position, detects queries split across several pages, links organic landing pages to conversions, and picks the content worth promoting with paid ads. Use when asked "which blog posts are losing organic traffic", "what should I update first", "which pages are stuck on page two" or "which content drives conversions". Read-only. Don't use for paid landing page problems (use conversion-tracking-audit), Google Business Profile visibility (use gbp-local-seo-report) or Google Ads keyword research (use loomascale).
---

# SEO and content audit

Sort the site's pages into what to update now, refresh, expand or leave, with the
evidence. Read-only. Calls are written `tool(platform, selector)` as defined in the [LoomaScale skill](../loomascale/SKILL.md#how-do-the-loomascale-tools-work); `looma_describe_operation` returns an operation's exact parameters. If Search Console is
not connected in `looma_get_workspace`, say so and stop; GA4 is optional.

Defaults are in [thresholds.md](references/thresholds.md).

## 1. Scope

Resolve the property with `looma_list_accounts(search_console)` and the GA4 property with
`looma_list_accounts(ga4)`; ask when several unrelated sites are reachable. Ask
for the brand name and pass it in `exclude_queries_containing` (in `params_json`): brand queries
rank first anyway and are not opportunities. Search Console's last two or three
days are partial; the tools default to a 28-day window ending three days ago.

## 2. What changed

`looma_get_insights(search_console, period_comparison)` for the current window against the previous one, first for
totals, then with `dimensions` `page` and `query`. Use the same window a year earlier for a
seasonal business. Follow `nextCursor` when the largest movers do not explain the
total.

## 3. Opportunities

- `looma_run_diagnostic(search_console, page_opportunities)` returns four lists: low-CTR pages, pages within
  striking distance (average position 4 to 20), decaying pages and cannibalised
  queries.
- `looma_run_diagnostic(search_console, keyword_opportunities)` returns striking-distance and low-CTR
  queries; use `split_by_page` in `params_json` to see the page each query lands on.
- `looma_get_insights(search_console, search_analytics)` answers anything the two do not, such as one
  page's queries or a device or country split.
- `looma_run_diagnostic(search_console, url_inspection)` for a page that lost all its clicks: check whether it is
  still indexed before blaming content.

Potential clicks in these lists are estimates from typical click-through rates
by position. Present them as an upper bound, not a forecast.

## 4. After the click

When GA4 is connected, read organic landing pages with sessions, engagement rate
and key events (`looma_get_insights(ga4, standard)`, filtered to organic search). Search Console
returns full URLs and GA4 returns paths: strip the protocol, host, query string
and trailing slash before joining, and say how many pages did not match. Search
Console clicks and GA4 sessions will not be equal.

## 5. Classify

Give each page with enough impressions one label, using the levels in the
thresholds file:

| Label | Evidence | Action |
| --- | --- | --- |
| Update now | Decaying, and it still carries meaningful clicks or conversions | Refresh the content, check intent against the queries it lost, fix internal links |
| Push to page one | Striking distance with real impressions | Deepen the section the query asks about, add internal links, improve the title |
| Fix the snippet | Page-one position with a low CTR | Rewrite the title and meta description to match the query |
| Consolidate | Two or more pages split one query | Merge or differentiate, and redirect when merging |
| Fix the page | Good traffic, weak engagement or no key events | Match the content to the query, add a clear next step |
| Expand | Growing | Add related sections or supporting pages, link to it |
| Leave or retire | Low impressions, no trend, no conversions | Nothing, or retire after checking it has no links or conversions |

## 6. Content worth paid promotion

List pages that convert well from organic search but get little traffic. For a
candidate, `looma_research_keywords(google_ads, historical_metrics)` gives the search volume and bid range
of its main queries. This is a suggestion to test, not a forecast of paid results.

## 7. Report

Lead with one sentence on the trend and the biggest cause. Then a table of pages
by label with clicks, change, position and, when available, key events; then the
five pages to work on first and why. State the property, dates, country filter
and brand terms left out. End with "How I got this", one line per report read.

No change to a page guarantees a higher position. Search Console cannot request
indexing through LoomaScale; use URL Inspection in Search Console for that.
Sitemap and property changes are made only when the user asks, under the rules in
[loomascale](../loomascale/SKILL.md).
