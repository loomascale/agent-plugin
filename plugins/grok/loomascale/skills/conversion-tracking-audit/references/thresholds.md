# Conversion tracking audit defaults

Starting points. State which values were used.

| Setting | Default | Notes |
| --- | --- | --- |
| Window | Last 30 complete days, minus the most recent days when conversions arrive late | |
| Click-to-session gap worth a UTM or tag check | Sessions more than 25% below ad clicks | Some gap is normal: clicks are counted before the page loads |
| Conversion gap worth explaining | Platform conversions and GA4 key events differ by more than 20% | |
| Likely fault rather than attribution | One side at or near zero while the other is normal | |
| Landing page session minimum | 500 sessions in the window | |
| High bounce rate | Above 70% | In GA4, bounce rate is 1 minus engagement rate |
| Low conversion rate | Below 1% | Use the user's target; 2% is a common one |
| Meta Event Match Quality worth raising | Below about 6 out of 10 | Report the score the tool returns |

## Why platform and GA4 numbers differ without anything being broken

- Ad platforms date a conversion to the click; GA4 dates it to the session.
- Ad platforms can count view-through conversions; GA4 does not.
- Attribution windows and models differ per platform and per conversion action.
- Each platform credits itself, so the same sale can appear in several.
- Consent refusals remove sessions from GA4 but not clicks from the ad platform.
- Time zones can differ between the ad account and the GA4 property.

## Signs of a real fault

- Conversions stop on one date while clicks continue.
- Purchases double overnight with no change in revenue: duplicate firing.
- A whole channel shows as direct or unassigned in GA4: UTM tags or click IDs lost.
- A Google Ads conversion action has no matching tag in the container.
- Server and browser events for the same purchase are both counted on Meta.
