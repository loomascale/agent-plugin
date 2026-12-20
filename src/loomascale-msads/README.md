# Microsoft Ads (Bing Ads) MCP plugin by LoomaScale

`loomascale-msads` is a Microsoft Ads (Bing Ads) MCP plugin for Cursor, Claude Code, Codex
and Grok Build. It connects to your Microsoft Advertising accounts through LoomaScale to
report campaign and keyword results, find search terms that spend without conversions,
check UET tags and conversion goals, and research keywords on the Microsoft search
network. Microsoft Ads access is read-only.

**Early access.** Microsoft Ads is offered to invited LoomaScale accounts first. If the
Microsoft Ads tools are not listed after you sign in, ask for access through
[LoomaScale contact](https://loomascale.com/contact).

The plugin connects your AI assistant to the LoomaScale MCP server at `https://api.loomascale.com/mcp/msads` and
ships skills that tell the model how to use its tools safely.

Choose the plugin's first suggested prompt or ask “Help me get started with LoomaScale” to compare two weeks of Microsoft Ads spend and conversions. See the [Microsoft Ads getting-started skill](skills/getting-started-msads/SKILL.md).

## What can the Microsoft Ads MCP plugin do?

- Microsoft Ads (Bing Ads) reports: clicks, spend, conversions, CPA and ROAS by campaign, ad group, ad or keyword
- Breakdowns by day, week or month, device, network, match type and position, with impression share and quality score
- Search terms report to find wasted ad spend and negative keywords, plus results by location and publisher website
- Campaign structure: campaigns, ad groups, ads, keywords, negative keywords, targeting and editorial rejections
- Conversion tracking checks: UET tag status, conversion goals and conversions recorded per goal
- Keyword research on the Microsoft search network: keyword ideas, search volume history and click and cost forecasts
- Read-only and in early access: it changes nothing in your Microsoft Advertising accounts

## Example prompts

- "Compare my Microsoft Ads campaigns over the last 30 days by spend, conversions, cost per conversion and impression share."
- "Which search terms in my Microsoft Ads account spent money without conversions in the last 30 days?"
- "Are my UET tag and conversion goals in Microsoft Ads recording conversions?"
- "Find Microsoft Ads keyword ideas for 'running shoes' in the United States with monthly search volume."

## How do I set up the Microsoft Ads MCP plugin?

You need a [LoomaScale](https://loomascale.com) account with Microsoft Ads connected.

Sign in through your browser when your assistant asks; no API key, developer token or Microsoft Entra app is needed.
Step-by-step setup is in the
[LoomaScale setup guide for Claude Code, Codex, Cursor and Grok Build](https://github.com/loomascale/agent-plugin).

## Skills

| Skill | What it covers |
|---|---|
| `loomascale-msads` | Analyze the user's connected Microsoft Ads accounts with LoomaScale: reports, search terms, structure, tracking and keyword research. |
| `getting-started-msads` | Check the Microsoft Ads connection and compare two weeks of spend and conversions. |

## What can the LoomaScale MCP server change in my accounts?

Every account tool is read-only. In plain words, this plugin's MCP server:

- **Sends:** only a feature request you ask for, to the LoomaScale team as a text message.
- **Does not** publish, delete, spend money, pay or change access in any account.

## Questions

### Is Microsoft Ads the same as Bing Ads?

Yes. Bing Ads was renamed Microsoft Advertising in 2019. The plugin works with the same
accounts, through the [Microsoft Advertising API](https://learn.microsoft.com/en-us/advertising/guides/).

### Can it change my Microsoft Ads campaigns?

No. Every Microsoft Ads tool reads. It recommends changes such as negative keywords or
site exclusions; you make them in Microsoft Advertising. Choosing a default ad account
only changes a LoomaScale setting.

### Why are some search terms missing from the report?

Microsoft's search term report leaves out rare queries, so its rows add up to less than
the account total. The assistant says so when it reports search terms.

### Are the keyword volumes the same as Google Keyword Planner's?

No. Search volumes and forecasts come from Microsoft's own search network and are not
comparable with Google's. For Google data use the
[Google Ads Keyword Planner MCP plugin](../loomascale-keywords).

### Do I need this if I already use the `loomascale` plugin?

Use `loomascale-msads` when Microsoft Ads is the only platform you work with. The
[all-in-one Google Ads and Meta Ads MCP plugin](../loomascale) covers Google Ads, Meta Ads
and the other integrations, and carries the Microsoft Ads tools for accounts in early access.

## How does authentication work?

The plugin holds no credentials. The server uses OAuth 2.1 with PKCE and dynamic client
registration: the client finds the authorization server from the first `401`, registers
itself, opens the browser for consent, and stores the token.

Network endpoints:

- `https://api.loomascale.com/mcp/msads`: MCP server (Streamable HTTP)
- `https://api.loomascale.com/oauth/authorize`, `/oauth/token`, `/oauth/register`: OAuth 2.1 and dynamic client registration
- `https://api.loomascale.com/.well-known/oauth-authorization-server` and `/.well-known/oauth-protected-resource`: discovery metadata
- `https://loomascale.com/oauth-consent`: sign-in and consent screen

Your Microsoft, Google and Meta connections live in the LoomaScale dashboard, not in
this plugin. Nothing in Microsoft Advertising is changed.

Part of [LoomaScale MCP plugins for Cursor and other AI assistants](https://github.com/loomascale/agent-plugin), built by
[LoomaScale](https://loomascale.com). LoomaScale is an independent product, not affiliated with or endorsed by Microsoft,
Google or Meta. [Privacy](https://loomascale.com/privacy), [terms](https://loomascale.com/terms),
[contact](https://loomascale.com/contact). MIT licensed.
