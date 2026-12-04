---
name: scheduled-checks
description: Run a recurring check of connected Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads and Reddit Ads accounts with LoomaScale and report only when something is wrong. Checks spend spikes and drops, campaigns that stopped delivering, conversions that stopped tracking, CPA or ROAS moving past a set level, budgets running out early, disapproved ads and billing problems, each against the account's own recent baseline. Use when asked to "check my ads every morning", "alert me if spend spikes", "set up a daily check that conversions are still tracking" or "monitor my campaigns". Never changes anything. Don't use for a one-off review of last week (use performance-review) or a full account audit (use ads-performance-audit).
---

# Scheduled ad account checks

Run the same checks on a schedule and stay quiet unless something needs a person.
The check never changes an account. Tool names are the server's; inspect the live
schemas, and skip a platform whose tools are absent.

Alert levels are in [thresholds.md](references/thresholds.md). The user's levels
replace them.

## Scheduling

LoomaScale does not run the schedule. The assistant or client does: a scheduled
task or routine where the host has one, an automation, or a cron job that starts
the agent with this skill. If the host cannot schedule, say so, and run the check
once now. Agree with the user: which accounts, how often (daily is the default),
which checks, the alert levels, and where the result should go.

Each run starts with no memory of the last one unless the host keeps notes.
Compare against data, not against a remembered previous run.

## Every run

1. Confirm the connections still work (`loomascale_list_data_sources`). A
   disconnected source is itself an alert.
2. Run the checks below for the agreed accounts, with explicit account IDs.
3. Compare each entity with its own trailing baseline, matching the weekday when
   the account has a weekly pattern. Leave out today, which is partial.
4. Apply the sample minimums. A campaign in a learning phase or changed in the
   last few days gets a note, not an alert.
5. Report in the format below.

## Checks

| Check | Tools | Alert when |
| --- | --- | --- |
| Spend spike or drop | `gads_get_insights`, `meta_get_insights`, `tiktok_get_performance`, `linkedin_get_insights`, `reddit_get_performance`, by day | Yesterday's spend is beyond the spend level against the baseline |
| Delivery stopped | `gads_check_pacing`, `meta_check_pacing`, `meta_get_delivery_issues`, `tiktok_get_adgroup_diagnostics` | An enabled campaign with budget has no impressions |
| Conversions stopped | The same daily reports; `gads_list_conversion_actions`, `meta_list_datasets`, `tiktok_get_pixel_events`, `reddit_get_pixel_activity` | A channel or campaign that normally converts shows none while clicks continue |
| CPA or ROAS moved | The same daily reports over the trailing week | Beyond the efficiency level, with enough conversions to judge |
| Budget running out or unspent | `gads_check_pacing`, `meta_check_pacing`; month-to-date daily spend | Forecast misses the monthly budget by more than the pacing tolerance |
| Disapproved or limited ads | `gads_list_ads`, `meta_get_delivery_issues`, `tiktok_get_ad_review` | A serving ad became disapproved or limited |
| Billing | `gads_check_billing` | A payment problem or an account budget near its end |
| Creative fatigue (weekly) | `meta_get_insights` at ad level, `tiktok_get_creative_fatigue` | Last 2 weeks against the 2 before pass the fatigue levels |
| Tracking configuration (weekly) | `gtm_audit_tracking`, `ga4_run_conversions_report` | A new high-severity finding, or a key event that stopped |

Run only the checks the user asked for. A daily run should stay short: the first
five rows. The weekly rows belong in a weekly run.

## Output

When nothing crosses a level, reply with one line and nothing else:

`Checked <accounts> for <dates>: nothing unusual.`

Otherwise one block per alert, most costly first:

- **What**: the entity with its ID, the platform and account.
- **Numbers**: yesterday or the current value, the baseline, the change, the
  currency and dates.
- **Likely cause**: one line, marked as a hypothesis unless a tool confirmed it.
- **Suggested action**: one specific step for a person to approve.

Close with the checks that could not run and why. Do not pad a quiet report with
metrics, and do not repeat an alert as several.

## Limits

- Never pause, enable or edit anything from a scheduled run, even to stop
  overspend. Report it, marked urgent.
- Zero conversions yesterday on a low-volume account is normal. Use the sample
  minimums.
- Each run uses the user's LoomaScale plan allowance; `loomascale_get_user` shows
  what is left. Suggest a lower frequency when the allowance is tight.
