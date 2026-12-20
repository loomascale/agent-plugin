# TikTok Ads competitor research

Research public TikTok ad library (Commercial Content Library) ads using the
advertiser's registered identity. A public library record is separate from an ad in a
managed TikTok Ads account, and none of these calls needs a TikTok connection. The
records are retrieved through SearchApi (searchapi.io), a third-party search data
provider.

## Which markets does the library cover?

TikTok publishes this library only for ads shown in the European Economic Area,
Switzerland, Turkey and the United Kingdom, from October 2022. Ads shown only in the
United States or anywhere else are not in it. A country outside the library is refused
with that reason; do not retry it under another spelling. Say "Europe only" with every
TikTok finding, and never read a European sample as the advertiser's worldwide activity.
TikTok describes the scope in its
[Commercial Content Library](https://library.tiktok.com/).

## How is the advertiser found?

Call `looma_search_ad_library(tiktok_ads, advertisers)` with `query` (brand or company name) and a
small `limit` (default 10, maximum 25). An advertiser here is a registered legal entity,
such as "GYMSHARK LTD", not a brand, a website or a TikTok handle. One brand often
advertises through several entities: regional companies, agencies and resellers. The
result has only `advertiserId`, `name` and `advertiserReference`, with no verification
or follower evidence, so confirm the entity with the user when several are plausible.

No match does not show the brand is not on TikTok: it may advertise only outside
Europe or under a legal name that differs from the brand. Try the registered company
name before concluding anything.

## How are ads and creatives read?

Call `looma_search_ad_library(tiktok_ads, ads)` with `advertiser_id` (the returned
`advertiserReference`, unchanged) and `country`: a two-letter code such as `DE`, `FR`
or `GB`, or `ALL` for every covered country. An advertiser name or id is not a
selector, and the reference must not be decoded or rebuilt.

`query` instead of a reference searches across advertisers. The library matches
the phrase mostly against advertiser names, so results are often from unrelated
advertisers and rows carry a name but no id. It cannot search inside one advertiser's
ads, and the two arguments cannot be combined.

Optional arguments are `since`, `until` and `limit` (default 12, maximum 48), plus `sort`
in `params_json`; `looma_guide` lists its values. The window selects on the last day an ad
was shown and defaults to the past year. A recent last-shown day does not prove an ad
runs now. `AUDIENCE_LARGEST` orders by TikTok's estimate of unique users who saw the
ad, which is a size, not a result.

Each record has `adId`, `libraryUrl`, `format` (VIDEO or IMAGE), first and last shown
days, `estimatedAudience` as a range and the media links. `title` is the ad's text
when the library shows any; it is often null because the message is in the video. A
video link does not reveal what is said or shown: describe a creative only after
viewing it. Media links are signed and expire within hours, so cite `libraryUrl`.
Review `effectiveQuery`, `scope`, `coverage` and `warnings` before comparing results.
Pass the returned `nextCursor` as `cursor` unchanged; other arguments can be omitted
when continuing.

## When are ad details useful?

Call `looma_search_ad_library(tiktok_ads, ad)` with `ad_id` (a returned `adId` or its library link)
when the destination, the payer or the targeting matters. It adds the declared sponsor,
the advertiser's registered country, the TikTok account the ad ran from, the landing
page, and per country the impressions and the ages and genders targeted, plus the size
of the targeted audience and whether an audience list was used. Call to action and
objective are present only when the library shows them.

Impressions and audience figures are ranges or rounded figures for the ad's whole run.
They are not spend, clicks or conversions and cannot be turned into them. Targeting is
country, age and gender only; interests, behaviours and lookalikes are not disclosed.
`found: false` means the library holds nothing for that id.
