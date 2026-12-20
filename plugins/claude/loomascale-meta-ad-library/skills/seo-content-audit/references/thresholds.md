# SEO and content audit defaults

Starting points. Several are built into the Search Console tools; the rest are
for classification and can be changed.

| Setting | Default | Source |
| --- | --- | --- |
| Window | 28 days ending 3 days ago | Tool default; Search Console's newest days are partial |
| Striking distance | Average position 4 to 20 | `looma_run_diagnostic(search_console, page_opportunities)`, `looma_run_diagnostic(search_console, keyword_opportunities)` |
| Decaying | Clicks down 30% or more against the previous window | `looma_run_diagnostic(search_console, page_opportunities)` |
| Minimum impressions per row | 20 | Tool default (`min_impressions` in `params_json`); raise it on large sites |
| Growing | Clicks up more than 25% with impressions up more than 15% | Classification default |
| Weak after the click | Engagement rate under 30% on more than 500 sessions | Classification default |
| Meaningful page | In the top 20% of the site's organic clicks or with any key event | Classification default |

## Reading average position

Average position is weighted across every query and country a page appears for.
A page at position 12 on average can be third for its main query. Check the
page's own queries before calling it stuck on page two.

## Before blaming content for a drop

1. Is the page still indexed (`looma_run_diagnostic(search_console, url_inspection)`)?
2. Did the URL change without a redirect?
3. Did impressions fall too (demand or ranking), or only CTR (snippet, or a new
   search feature above the result)?
4. Is it seasonal? Compare with the same weeks last year.
5. Did another page on the site take the query?

## Data limits

- Search Console keeps 16 months of data and hides rare queries, so query rows
  add up to less than the page total.
- Search Console counts days in Pacific time; GA4 uses the property's time zone.
- GA4 can apply thresholds or sampling to detailed reports.
