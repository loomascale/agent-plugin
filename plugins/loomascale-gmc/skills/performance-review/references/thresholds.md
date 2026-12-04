# Performance review defaults

Starting points. The user's targets and tolerance replace them.

## Week-over-week

| Setting | Default |
| --- | --- |
| Review level | A move beyond ±10% in spend, CTR, CPC, conversions or CPA |
| Minimum conversions per window to judge CPA or conversion rate | About 10 |
| Minimum impressions to judge CTR | 1,000 |

## Morning check, yesterday against the trailing 7-day average

| Metric | Amber | Red |
| --- | --- | --- |
| Spend | ±10% to 25% | Beyond ±25% |
| CPA | ±10% to 30% | Beyond ±30% |
| ROAS | Down 10% to 20% | Down more than 20% |
| Conversions | Down 10% to 25% | Zero on a channel that normally converts |

Compare a weekday with the same weekday when the account has a strong weekly
pattern. Yesterday's conversions are often incomplete: say so before calling a
drop.

## Platform numbers against GA4

| Setting | Default |
| --- | --- |
| Attribution divergence worth explaining | Beyond ±25% for the same outcome and dates |
| Likely tracking fault rather than attribution | One source at or near zero while the other reports normal volume |

## Likely causes to test, by pattern

| Pattern | Check first |
| --- | --- |
| CPC up, conversion rate flat | Auction pressure, bid strategy or budget change, new broad match traffic |
| CPC flat, conversion rate down | Landing page, tracking, offer, audience or placement mix |
| Impressions down, CTR flat | Budget limits, disapprovals, schedule, lost impression share |
| CTR down, frequency up | Creative fatigue: use creative-performance |
| Spend up, conversions flat | New campaign, raised budget, learning phase |
