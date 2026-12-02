---
name: getting-started-reddit
description: Use on a first visit or setup recheck in the LoomaScale Reddit Ads plugin. Show weekly spend and conversions and suggest a subreddit, keyword or tracking question.
---

# Getting started with Reddit Ads in LoomaScale

## Check connection and access

On this plugin’s `loomascale-reddit` connection, call `loomascale_list_data_sources` with `{}`, then `loomascale_get_user` with `{}`, even when the provider is disconnected. Use the Reddit Ads row with `tools_in_current_plugin: true`. A focused plugin normally returns `all_sources: false`. Keep reporting and in-chat tasks scoped to this source. Save the full catalog for the dashboard links below.

Proceed with an active trial, the Free plan, a paid plan or legacy access. The Free plan (`readOnly: true`) never expires and allows reads within a weekly task allowance, so run the snapshot without asking the user to pay first, and give every change as a recommendation: this plugin is read-only. For a pending trial, tell the user before the first metered read that it starts the trial. With no connection, leave it pending. If a plan is required, show the returned plan link. If a check fails, offer sign-in or retry. Only start account discovery after verifying the provider connection and access. For any other state, show setup or a preview. An account cap can still allow previously used accounts.

If the Reddit row is missing or reports the source as unavailable, say so and give the dashboard link below. For `not_connected`, offer **👽 Connect Reddit Ads** to see weekly Reddit ad spend and conversions. Use the [Reddit Ads icon](https://loomascale.com/icons/reddit-ads-icon.svg) inside the button, or the glyph in text chat. Use its returned `connect_url` verbatim, falling back to `connections_url` or the [LoomaScale connections dashboard](https://loomascale.com/dashboard/connections). Use **Reconnect** for `needs_attention` and **Recheck** for an unknown or unavailable status. Let the user open the link, then offer **Recheck setup** to refresh both checks.

## What changed in my Reddit Ads?

Use `reddit_list_ad_accounts` to resolve reachable ad accounts with their currency and time zone. Pass an explicit `ad_account_id` for the intended business.

Use `reddit_get_performance` with `level: ACCOUNT`, explicit `start_date` and `end_date`, and the default metrics. Compare the last seven complete account-local days with the preceding seven, one call per period. Show spend, clicks, key conversions and cost per key conversion. Describe key conversions as the account's key conversion event, counted with its attribution windows.

Use current-week totals first. Show up to three distinct accounts with verified weekly spend and currency. Omit zero and unknown rows when a spender is available. Keep each account and currency separate. Compare one named or clearly in-scope spender immediately. If checking new accounts could exceed the remaining allowance, ask which account to use before those reads. Stop after the first useful comparison. When all checked spend is verified zero, state it once. For cost per outcome divide period spend by the same period's reported outcomes. Show a dash for a missing or zero denominator. A null metric is missing data, not zero.

If there is no reportable activity, one scoped `reddit_list_campaigns` summary can supply current campaign statuses. A paused campaign alone does not establish why spend fell.

## Help the user choose a next step

Keep the reply within one to two desktop chat screens. Open with one sentence about Reddit Ads and one quiet line for connection and plan status. Mention a limit only if it affects the next step. Give roughly a quarter of the reply to the snapshot. Use a compact table and one plain-language observation grounded in the figures. Preserve the distinction between a verified zero and missing data. If discovery finds no reachable target or no usable data, give the specific limitation and a recovery action in place of the table.

Place one recommended button directly beneath the finding. If cost per conversion rose, offer **Find which ad groups drove up costs**. If conversions fell, offer **Investigate the conversion decline**. With spend and no stronger signal, offer **Find spend without conversions**. For a rejected ad, offer **Review rejected ads**. For an active campaign with no usable metrics, offer **Check campaign activity**. When setup or access blocks the report, make the remedy primary.

Under **What else can I help you with?**, select three to five distinct suggestions, fewer when fewer are eligible. Use the snapshot, target type, available tools and permissions. Match targeting, ad and tracking suggestions to verified activity. Count the recommendation once. Include a mix of performance, targeting and tracking where relevant. This plugin has no write tools, so offer reviews and recommendations only. Use short button labels and one-line benefits. Bind each to a scoped request such as these:

- **Find spend without conversions** — Which ad groups spent the most without a key conversion, and which should I review first?
- **Compare subreddits** — Which targeted subreddits bring conversions at the lowest cost, and which only spend?
- **Compare keywords** — Which targeted keywords bring conversions at the lowest cost, and which only spend?
- **Find the best hours** — On which days and hours do my Reddit ads convert best?
- **Review rejected ads** — Which ads did Reddit reject, and what reason did it give?
- **Check Pixel events** — Which events is my Reddit Pixel receiving, and does my campaign optimize for one it never received?

Use [Reddit Ads reporting](../loomascale-reddit/SKILL.md) for selected tasks. Investigate only on selection. Keep the snapshot lightly tinted blue and the task rows unboxed.

## How do I schedule a weekly review?

When the assistant’s task scheduler can run this plugin for the verified Reddit ad account, reserve one suggestion for **Schedule a weekly Reddit Ads performance review**. Bind the button to this suggested reply, filling in the verified name and ad account ID before display:

> Schedule a recurring weekly task for [Reddit ad account name and ID]. Each week, use $loomascale-reddit to compare the last seven complete account-local days with the preceding seven for spend, clicks, conversions and cost per conversion, and flag one ad group or subreddit worth reviewing, then send me a short summary.

Onboarding only displays this action. A click sends the scheduling request to the assistant. In plain chat, map a numbered reply to the same request. In a copy-only host, label the control **Copy scheduling request** and tell the user to paste it into the chat. On receipt, use the host’s native scheduler to create the recurring task. Reuse known preferences and ask once for any missing weekday, time, time zone or delivery details the scheduler needs. Save the read-only review instructions with the scoped ID and periods relative to each run. If an identical weekly task already exists, return its schedule. Confirm creation only after the scheduler succeeds and give its cadence and next run when returned. If recurring plugin access is unavailable, offer the review on demand.

## Go beyond Reddit Ads

After the local actions, show one small lavender card titled **Go beyond Reddit Ads**. Feature up to three relevant pairings from the catalog, with the two provider names, an icon and one question that needs both sources. Prefer a pairing that explains the snapshot or makes the next connection worthwhile. Use the examples below when the same business and scope can be compared.

- **Reddit Ads + Google Analytics 4** — When Reddit clicks increase, do tagged Reddit sessions and key events also increase?
- **Reddit Ads + Meta Ads** — Which channel’s cost per reported outcome rose more against its own previous week?
- **Reddit Ads + Tag Manager** — Does the published container fire the Reddit Pixel events my campaigns optimize for?

For two connected sources, make the question copyable for use in the full plugin. Label it **Ask in full plugin**. Use one **Explore the full LoomaScale plugin** link in the card footer for the current host when its listing is available. For a missing partner, use an icon link labeled **Connect [provider]** with its returned `connect_url` verbatim. Use **Finish setup** for `needs_attention` and **Check status** for `unknown`. Keep these comparisons as previews in this focused plugin. If its own source needs setup, keep its existing recovery or connect action primary and show at most one pairing as an example.

Keep **All integrations** as a collapsed control, or a follow-up reply in plain chat. On expansion, list every available source once with its individual dashboard link. If no relevant pair is available, show just this control. With a verified ad account, end with a separate **Run Reddit Ads performance audit** action bound to “Use $loomascale-reddit to audit this account for wasted spend, weak subreddits and keywords, rejected ads and tracking gaps, and rank what I should review first.” Keep it secondary to the finding and unavailable while reporting is blocked.

### What does All integrations open?

Use the returned `data_sources` for availability and status. Label a new source by the benefit in its catalog description. Use the returned `connect_url` for setup. For a connected or unknown source, open its provider card with **Connected · View** or **Check status**. The links below are the dashboard destinations when a source-specific URL is missing or the current source needs a view-only link. Fall back to `connections_url` for a new source. If inventory fails, offer a retry and show the known links under **Check availability** on expansion.

| Business question and dashboard destination | Provider |
| --- | --- |
| [Which search terms cost money but bring no recorded conversions?](https://loomascale.com/dashboard/connections?source=google_ads) | 📣 Google Ads |
| [Which Facebook or Instagram ads cost the most per result?](https://loomascale.com/dashboard/connections?source=meta_ads) | ♾️ Meta Ads |
| [Which videos lose viewers in the first seconds?](https://loomascale.com/dashboard/connections?source=tiktok_ads) | 🎵 TikTok Ads |
| [Which subreddits and keywords bring conversions?](https://loomascale.com/dashboard/connections?source=reddit_ads) | 👽 Reddit Ads |
| [Which campaigns drive up my cost per lead?](https://loomascale.com/dashboard/connections?source=linkedin_ads) | 💼 LinkedIn Ads |
| [Which landing pages get visits that rarely convert?](https://loomascale.com/dashboard/connections?source=ga4) | 📊 Google Analytics 4 |
| [Could my tracking miss or double-count conversions?](https://loomascale.com/dashboard/connections?source=tag_manager) | 🏷️ Google Tag Manager |
| [Which searches show my site but earn few clicks?](https://loomascale.com/dashboard/connections?source=search_console) | 🔎 Google Search Console |
| [What keeps my products from appearing in Shopping?](https://loomascale.com/dashboard/connections?source=merchant_center) | 🛍️ Google Merchant Center |
| [How do local customers find and contact my business?](https://loomascale.com/dashboard/connections?source=business_profile) | 📍 Google Business Profile |
