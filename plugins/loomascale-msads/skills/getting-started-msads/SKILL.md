---
name: getting-started-msads
description: Use on a first visit or setup recheck in the LoomaScale Microsoft Ads plugin. Check the Microsoft Ads (Bing Ads) connection, show weekly spend and conversions and suggest a search terms, tracking or keyword research question.
---

# Getting started with Microsoft Ads in LoomaScale

## Check connection and access

On this plugin's `loomascale-msads` connection, call `loomascale_list_data_sources`
with `{}`, then `loomascale_get_user` with `{}`, even when the provider is disconnected.
Use the Microsoft Ads row with `tools_in_current_plugin: true`. A focused plugin normally
returns `all_sources: false`. Keep in-chat tasks scoped to Microsoft Ads.

Microsoft Ads is in early access. When there is no Microsoft Ads row and no `msads_`
tool is listed, tell the user their LoomaScale account is not in the early access group
yet and offer to send a request with `loomascale_request_feature`. Stop there.

Proceed with an active trial, the Free plan, a paid plan or legacy access. Every
Microsoft Ads tool reads, so the Free plan (`readOnly: true`) can run the snapshot
within its weekly task allowance. For a pending trial, tell the user before the first
metered read that it starts the trial. If a plan is required, show the returned plan
link. If a check fails, offer sign-in or retry.

For `not_connected`, offer **Connect Microsoft Ads** to see weekly spend and
conversions. Use the returned `connect_url` verbatim, falling back to `connections_url`
or the [LoomaScale connections dashboard](https://loomascale.com/dashboard/connections).
Use **Reconnect** for `needs_attention` and **Recheck** for an unknown status.

## What changed in my Microsoft Ads?

Call `msads_list_ad_accounts` and pick the account for the business; ask when several
unrelated ones are reachable. Call `msads_get_insights` twice with `level: ACCOUNT`:
once with the last seven complete days as `start_date` and `end_date`, once with the
seven days before. Show spend, clicks, conversions and cost per conversion with the
change between the two weeks, in the account currency and time zone. Show a dash where
there are no conversions. Add one plain-language observation grounded in the figures.

## Help the user choose a next step

Open with one quiet line for connection and plan status. Include the email returned by
`loomascale_get_user` on that line, stated as the LoomaScale account the user is signed in
under.

Keep the reply within one to two desktop chat screens. Place one recommended button
beneath the snapshot: **Find wasted search terms** when cost per conversion rose or
conversions fell, **Check conversion tracking** when spend has no conversions at all,
otherwise **Compare campaigns**. Then three to five short suggestions under **What else
can I help you with?**:

- **Find wasted search terms** — Rank the searches that cost money without converting.
- **Compare campaigns** — Spend, conversions, CPA and impression share for 30 days.
- **Check conversion tracking** — Are the UET tag and conversion goals recording?
- **See results by location** — Which countries and cities spend without converting?
- **Research keywords** — Ideas and search volume on the Microsoft search network.

Use [Microsoft Ads analysis](../loomascale-msads/SKILL.md) for selected tasks. Every
tool reads: offer changes as recommendations to make in Microsoft Advertising.
