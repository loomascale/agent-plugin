# Waste audit defaults

Starting points, not rules. Replace them with the user's targets whenever they
give any, and state which values were used.

| Setting | Default | Notes |
| --- | --- | --- |
| Window | Last 30 complete days | Longer for low-volume accounts |
| Spend floor for a zero-conversion flag | The account's target CPA; with no target, its average CPA in the window; with no conversions at all, 50 in the account currency | Below the floor a zero is not evidence |
| High CPC flag | CPC above 2x the campaign average | Compare inside one campaign only |
| Minimum impressions | 1,000 | Ignore entities below it |
| Minimum conversions for a CPA comparison | About 10 | Fewer is noise |
| Tracking tolerance | Platform conversions and GA4 key events differ by more than 20% for the same outcome and dates | Different attribution models explain part of any gap |
| Conversion delay | Leave out the most recent 3 to 7 days when conversions arrive late | Ask the user about their usual delay |

## Things that look like waste and are not

- A campaign in its learning phase, or one changed in the last week.
- A brand, awareness or video view campaign judged on conversions.
- A search term with one or two clicks.
- A campaign sharing a budget with a converting one: check the shared budget first.
- Spend with zero conversions while tracking is broken.

## Match types for negatives

| Situation | Match type |
| --- | --- |
| One specific bad query | Exact |
| A bad word or phrase that appears in many queries | Phrase |
| Every query with these words, in any order, is unwanted | Broad |

Negative keywords do not match close variants: add plurals and misspellings
separately when they appear in the report.
