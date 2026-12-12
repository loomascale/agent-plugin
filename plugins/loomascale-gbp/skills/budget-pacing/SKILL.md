---
name: budget-pacing
description: Check ad budget pacing and plan reallocation across connected Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads and Reddit Ads accounts with LoomaScale. Covers today's spend against daily budgets, month-to-date spend against a monthly budget with a month-end forecast and off-pace flags per channel, campaigns limited by budget, and a modelled budget shift between channels or campaigns that allows for diminishing returns. Use when asked "are we on track to hit our monthly budget", "what will we spend by month end", "why is this campaign not spending" or "where should the next dollar go". Read-only until the user approves a budget change. Don't use for finding spend to cut (use waste-audit) or explaining last week's results (use performance-review).
---

# Budget pacing and allocation

Say whether spend is on track, what month end will look like and where budget
would work harder. Read-only until the user approves a specific budget change.
Calls are written `tool(platform, selector)` as defined in the [LoomaScale skill](../loomascale/SKILL.md#how-do-the-loomascale-tools-work); `looma_describe_operation` returns an operation's exact parameters.
Skip a platform that `looma_get_workspace` does not show as connected.

Defaults are in [thresholds.md](references/thresholds.md). The user's budget and
targets replace them.

## 1. Get the plan

A pacing check needs a target. Reuse the monthly budget stated in the
conversation; otherwise ask for it per channel or in total, with the currency.
Do not derive a monthly budget from daily budgets without saying so: daily
budgets times days in the month is a ceiling the platforms may overshoot on a
single day, not a plan.

## 2. Today

`looma_run_diagnostic(google_ads, pacing)` and `looma_run_diagnostic(meta_ads, pacing)` return today's spend against daily
budgets, enabled campaigns with no delivery and delivery problems. Use
`looma_run_diagnostic(google_ads, billing)` when nothing in a Google Ads account is serving, and
`looma_run_diagnostic(meta_ads, delivery_issues)` or `looma_run_diagnostic(tiktok_ads, adgroup_diagnostics)` for a stalled ad
set or ad group. Today's figures are partial: do not project a month from them.

## 3. Month to date

1. Read daily spend from the first of the month to yesterday per platform
   (`looma_get_insights(google_ads, performance)`, `looma_get_insights(meta_ads, performance)` with a daily increment,
   `looma_get_insights(tiktok_ads, performance)`, `looma_get_insights(linkedin_ads, performance)`, `looma_get_insights(reddit_ads, performance)`),
   in each account's own time zone and currency.
2. For each channel compute: spend to date, expected spend to date (budget x
   days elapsed / days in month), average daily spend, forecast month-end spend
   (spend to date + average daily spend x days left) and the daily spend needed
   to land on budget.
3. Use the last 7 days' average instead of the whole month's when spend changed
   level during the month, and say which one was used.
4. Flag a channel whose forecast misses its budget by more than the pacing
   tolerance. Project conversions the same way only above the sample minimum.
5. Report one table per currency: channel, budget, spend to date, expected to
   date, forecast, gap, daily spend needed. Then the reason for each flag.

## 4. Limited by budget or by something else

Before recommending more budget, find out what limits delivery. For Google Ads
read impression share lost to budget and lost to rank (`looma_get_insights(google_ads, performance)` with
impression share). Lost to budget on a campaign that meets its target is a case
for more budget. Lost to rank is a bid, quality or targeting problem that more
budget does not fix. Check whether a campaign shares its budget
(`looma_list_entities(google_ads, campaign)`) before advising on it.

## 5. Model a shift

1. Rank channels or campaigns by ROAS or CPA over 30 to 60 days, on one
   conversion definition. Platform-reported conversions favour each platform:
   say so, and prefer one outside source such as GA4 when it is connected.
2. Estimate diminishing returns from the account's own history: compare the
   metric on its lowest-spend days with its highest-spend days. If efficiency
   falls as spend rises, assume the next dollar returns less than the average.
3. Propose a shift within the cap in the thresholds file, keeping the total
   unchanged unless the user asked to change it. Leave out campaigns the user
   locks, campaigns in a learning phase and those under the sample minimum.
4. State the shift in money per day and per month, what it is expected to do and
   why that is an estimate, and a date to review it.

This is a model, not a prediction. Say that only an experiment shows what a
budget change really returns.

## 6. Report and changes

Lead with the verdict: on pace, under or over, by how much. Then the tables, the
flags and up to three actions. End with "How I got this", one line per report.

A budget change needs the user's approval of the exact amount, the currency and
whether the budget is daily or lifetime. Follow the write rules in
[loomascale](../loomascale/SKILL.md) (`looma_update_budget(google_ads, campaign)`,
`looma_update_budget(google_ads, shared_budget)`, `looma_update_budget(meta_ads, campaign/adset)`, `looma_update_budget(tiktok_ads, campaign/adgroup)`). Raise
a Meta Ads or TikTok Ads budget in steps no larger than the step in the
thresholds file. A spend-cap refusal from LoomaScale is final: report it, and do
not retry with a smaller amount to get under the cap.
