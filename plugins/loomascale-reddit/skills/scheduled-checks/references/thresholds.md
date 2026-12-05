# Scheduled check defaults

Starting points. Agree the levels with the user once and reuse them on every run.

| Check | Baseline | Alert level |
| --- | --- | --- |
| Spend | Average of the previous 7 days | Beyond ±25% |
| CPA | Trailing 7 days against the 7 before | Beyond ±30% |
| ROAS | Trailing 7 days against the 7 before | Down more than 20% |
| Conversions stopped | The channel's usual daily count | Zero for a full day on a channel that averages at least 3 a day, with clicks continuing |
| Delivery stopped | Enabled, funded, in schedule | No impressions for a full day |
| Monthly pacing | Budget x days elapsed / days in month | Forecast beyond ±15% of budget, from day 5 of the month |
| Creative fatigue | Last 14 days against the 14 before | Frequency above about 3.5 with CTR down more than 20% |

## Sample minimums

- Judge CPA or conversion rate only with about 10 conversions in the window.
- Judge CTR only with 1,000 impressions.
- Ignore campaigns spending under 5% of the account's daily total, unless they
  stopped entirely.

## Do not alert on

- Today's partial data.
- The most recent days' conversions on accounts where conversions arrive late.
- A campaign launched or edited in the last 3 days: note it instead.
- A known promotion, holiday or planned pause the user mentioned.
- LinkedIn Ads figures for the last day, which can lag.
