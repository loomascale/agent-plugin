---
name: conversion-tracking-audit
description: Audit the path from ad click to conversion with LoomaScale across Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads, Reddit Ads, Google Analytics 4 (GA4) and Google Tag Manager (GTM). Reviews conversion action setup, reconciles ad platform clicks and conversions with GA4 sessions and key events by channel, flags click-to-session gaps that point to broken UTM tags or tracking, checks Tag Manager tags, Meta Pixel and Conversions API, TikTok Pixel and Reddit Pixel activity, and finds landing pages that get paid traffic but fail to convert, with a fix list for the web team. Use when asked "is my conversion tracking broken", "do my ad clicks match GA4 sessions", "can I trust these numbers" or "which landing pages leak traffic". Read-only until the user approves a fix. Don't use for routine performance reviews (use performance-review) or organic search audits (use seo-content-audit).
---

# Conversion tracking audit

Check that what the ad platforms count is what the business got. Read-only until
the user approves a specific fix. Tool names are the server's; inspect the live
schemas, and skip a source whose tools are absent. A missing source is reported
as not checked; the audit continues with what is connected.

Defaults are in [thresholds.md](references/thresholds.md).

## 1. Define the outcome

Ask once what counts as a conversion (purchase, lead, booked call) unless the
conversation already says. Map each platform's action or event to that outcome by
ID and configuration, not by a matching name.

## 2. Conversion setup per platform

| Source | Read | Look for |
| --- | --- | --- |
| Google Ads | `gads_list_conversion_actions` | Wrong primary action, several primary actions counting one outcome, counting every conversion for a lead, a flat or missing value, an action with no recent conversions, a lookback that does not fit the sales cycle |
| GA4 | `ga4_get_property_details`, `ga4_get_tracking_configuration`, `ga4_list_google_ads_links`, `ga4_run_conversions_report` | Key events missing or duplicated, no Google Ads link, enhanced measurement double counting a custom event |
| Tag Manager | `gtm_audit_tracking`, `gtm_list_tags`, `gtm_list_versions`, `gtm_get_workspace_status` | Conversion actions with no tag, duplicate GA4 or Google tags, paused tags, missing consent settings, unpublished fixes |
| Meta Ads | `meta_list_datasets`, `meta_get_dataset_quality` | No recent events, browser and server events not deduplicated, low Event Match Quality |
| TikTok Ads | `tiktok_get_pixel_events` | Events that stopped arriving |
| Reddit Ads | `reddit_list_pixels`, `reddit_get_pixel_activity` | Last arrival per event; this is not a count |

A tag configured in Tag Manager is not proof that it fires. Conversions imported
from GA4 are edited in GA4, not in Google Ads.

## 3. Reconcile clicks, sessions and conversions

1. For one date range of complete days, read clicks, spend and conversions per
   ad platform and campaign.
2. Read GA4 sessions and key events by session source, medium and campaign
   (`ga4_run_report`), not by default channel group.
3. Build one row per channel: ad clicks, GA4 sessions, gap; platform conversions,
   GA4 key events, gap; platform CPA and CPA on GA4's count.
4. Flag a click-to-session gap beyond the level in the thresholds file. Common
   causes, in order: missing or inconsistent UTM tags, auto-tagging off or the
   click ID stripped by a redirect, the GA4 tag not loading on the landing page,
   consent refusals, and a slow page.
5. Flag a conversion gap beyond its level and classify it: `configuration
   confirmed`, `likely configuration issue`, `likely attribution difference`,
   `inconclusive` or `not checked`. Different attribution windows, view-through
   conversions and click-dated against session-dated counting explain part of any
   gap.
6. Flag implausible figures: spend with no conversions on a campaign that
   converted before, a CPA a fraction of the usual, or more conversions than
   clicks.

## 4. Landing pages

1. Read the top GA4 landing pages for paid sessions: sessions, bounce or
   engagement rate, key events and conversion rate.
2. Flag pages over the session minimum with a bounce rate above, or a conversion
   rate below, the levels in the thresholds file. Estimate the lost conversions
   as sessions x (target rate - actual rate), labelled as an estimate.
3. For each flagged page list what to check: message match with the ad, load
   speed, form length and errors, mobile layout, a visible call to action, trust
   signals, and whether the conversion event fires on that page.

## 5. Report

Lead with the answer to "can I trust these numbers": yes, partly or no, and why.
Then the setup findings, the reconciliation table, the landing pages and a fix
list in priority order, each with an owner (ads, analytics, web team) and how to
verify it. Never say a live test was run unless a tool confirmed it. End with
"How I got this", one line per report read.

## 6. Fixes

Change nothing during the audit. When the user approves a specific fix, follow the
write rules in [loomascale](../loomascale/SKILL.md) and its
measurement reference: Google Ads conversion settings
(`gads_update_conversion_action`, `gads_update_campaign_conversion_goals`), GA4
key events and event rules after a dry run, and Tag Manager changes drafted in a
workspace the user names and published only when the user confirms the version
(`gtm_publish_version` with `confirm:true`). Pixels and site code are fixed
outside LoomaScale: give the web team the exact change.
