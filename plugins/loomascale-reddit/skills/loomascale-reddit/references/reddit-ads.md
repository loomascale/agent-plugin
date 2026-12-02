# Reddit Ads tools

## How do I audit Reddit Ads performance?

1. Find the ad account with `reddit_list_ad_accounts`. Call `reddit_get_performance`
   with `start_date`, `end_date` (YYYY-MM-DD, inclusive, in the account's time zone)
   and `level` CAMPAIGN, AD_GROUP or AD. Rows carry ids only: join names from
   `reddit_list_campaigns`, `reddit_list_ad_groups` or `reddit_list_ads`.
2. Default metrics are SPEND, IMPRESSIONS, CLICKS, CTR, CPC, ECPM,
   KEY_CONVERSION_TOTAL_COUNT, KEY_CONVERSION_ECPA (cost per key conversion) and
   KEY_CONVERSION_RATE. Ask for others by name, such as REACH, FREQUENCY,
   CONVERSION_PURCHASE_CLICKS, CONVERSION_PURCHASE_VIEWS,
   CONVERSION_PURCHASE_TOTAL_VALUE, CONVERSION_ROAS, CONVERSION_LEAD_CLICKS,
   REDDIT_LEADS or VIDEO_COMPLETION_RATE.
3. Add `breakdowns` to split rows: COMMUNITY (subreddit), KEYWORD or INTEREST for
   targeting; COUNTRY, REGION or DMA for geography; PLACEMENT (feed or comments
   page), OS_TYPE, GENDER, LANGUAGE; DATE or HOUR for trends.
4. Compare the results with the targeting in `reddit_list_ad_groups` (included and
   excluded subreddits, keywords, interests, locations, placements). Review copy
   and Reddit's rejection reasons with `reddit_list_ads`.
5. Check tracking with `reddit_list_pixels` and `reddit_get_pixel_activity`: when
   each standard event (PageVisit, ViewContent, Search, AddToCart, AddToWishlist,
   Purchase, Lead, SignUp) and custom event last arrived, and the standard events
   never received. It reports arrival times, not counts. Match the pixel to the
   `conversionPixelId` on campaigns and ad groups.

## Which reporting details change the interpretation?

- Metrics ending `_CLICKS` are click-through conversions and `_VIEWS` view-through
  conversions. They are separate numbers counted with the account's attribution
  windows (`include_details` on `reddit_list_ad_accounts`). Do not add them up
  without saying so.
- Rows are not totals. Do not sum or average CTR, CPC, ECPM, cost per conversion,
  rates, REACH or FREQUENCY across rows; ask for a coarser level instead.
- `null` means Reddit reported no value, not zero. Money is in the account currency.
- COMMUNITY and KEYWORD rows are the targeting the delivery is attributed to, not
  every subreddit an ad appeared in or what people searched.
- Reddit allows at most 3 dimensions including the level (4 with COUNTRY and
  REGION together), HOUR over at most 7 days, and only one of KEYWORD, COMMUNITY,
  INTEREST or LANGUAGE per report, never with COUNTRY, REGION, DMA or OS_TYPE.
- Recent numbers can change for about 6 hours; `metricsUpdatedAt` says when
  Reddit last refreshed them. When `nextCursor` is set, the page is partial.
- A campaign without campaign budget optimization has no budget of its own; its
  ad groups hold it. A Reddit Max campaign's ad groups are `AUTOMATED`.
