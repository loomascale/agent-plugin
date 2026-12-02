# Reddit Ads MCP plugin by LoomaScale

`loomascale-reddit` is a Reddit Ads MCP plugin for Cursor, Claude Code, Codex and Grok
Build. It connects to your Reddit ad accounts through LoomaScale to find wasted spend,
see which subreddits and keywords bring conversions, review ad copy and rejections, and
check that your Reddit Pixel receives events. It is read-only.

The plugin connects your AI assistant to the LoomaScale MCP server at `https://api.loomascale.com/mcp/reddit` and
ships skills that tell the model how to use its tools safely.

Choose the plugin’s first suggested prompt or use `$getting-started-reddit` to compare two weeks of Reddit ad spend and conversions. See the [Reddit Ads getting-started skill](skills/getting-started-reddit/SKILL.md).

## What can the Reddit Ads MCP plugin do?

- Reddit Ads performance: spend, impressions, clicks, conversions and cost per conversion by campaign, ad group or ad
- Breakdowns by day or hour, subreddit, keyword, interest, country, region, placement, device OS, gender or language
- Click-through and view-through conversions, purchase value and ROAS, counted with your account's attribution windows
- Ad review: headlines, body copy, calls to action, destination URLs and Reddit's rejection reasons
- Reddit Pixel checks: when each standard and custom event last arrived, and the events never received
- Read-only: it changes nothing in your Reddit ad accounts

## Example prompts

- "Audit my Reddit Ads for the last 30 days: which ad groups and ads spent money without conversions?"
- "Which subreddits and keywords in my Reddit campaigns cost the most per conversion?"
- "Is my Reddit Pixel receiving Purchase and Lead events?"

## How do I install the Reddit Ads MCP plugin?

You need a [LoomaScale](https://loomascale.com) account with Reddit Ads connected.

Claude Code:

```text
/plugin marketplace add loomascale/agent-plugin
/plugin install loomascale-reddit@loomascale
```

Codex CLI:

```text
codex plugin marketplace add loomascale/agent-plugin
codex plugin add loomascale-reddit@loomascale
codex mcp login loomascale-reddit
```

### How do I connect Cursor to Reddit Ads?

Create or merge this configuration in your project's `.cursor/mcp.json`, or use
`~/.cursor/mcp.json` for access across projects. Complete LoomaScale sign-in in your
browser when Cursor prompts you. No API key is needed; connect Reddit Ads in the
LoomaScale dashboard to access your own ad accounts.

```json
{
  "mcpServers": {
    "loomascale-reddit": {
      "url": "https://api.loomascale.com/mcp/reddit"
    }
  }
}
```

Manual MCP setup connects the hosted tools; a plugin installation also includes the
bundled workflow skills. See the [official Cursor MCP setup guide](https://cursor.com/docs/mcp).

For Claude Code and Codex, complete browser sign-in when the client prompts you.

## Skills

| Skill | What it covers |
|---|---|
| `loomascale-reddit` | Review the user's connected Reddit Ads accounts with LoomaScale. |
| `getting-started-reddit` | Check the connection and compare two weeks of spend and conversions. |

## Questions

### Can it change my Reddit campaigns?

No. Every tool reads. It recommends changes; you make them in Reddit Ads Manager.

### Does it show which subreddits my ads appeared in?

It shows results by the subreddits, keywords and interests your ad groups target, as
Reddit attributes delivery to them. It does not list every community an ad was shown in.

### Do I need this if I already use the `loomascale` plugin?

No. The [all-in-one Google Ads and Meta Ads MCP plugin](../loomascale) includes the Reddit Ads tools plus Google Ads, Meta Ads and the other integrations. Use `loomascale-reddit` when Reddit Ads is the only platform you work with.

## How does authentication work?

The plugin holds no credentials. The server uses OAuth 2.1 with PKCE and dynamic client
registration: the client finds the authorization server from the first `401`, registers
itself, opens the browser for consent, and stores the token.

Network endpoints:

- `https://api.loomascale.com/mcp/reddit`: MCP server (Streamable HTTP)
- `https://api.loomascale.com/oauth/authorize`, `/oauth/token`, `/oauth/register`: OAuth 2.1 and dynamic client registration
- `https://api.loomascale.com/.well-known/oauth-authorization-server` and `/.well-known/oauth-protected-resource`: discovery metadata
- `https://loomascale.com/oauth-consent`: sign-in and consent screen

Your Reddit, Google, Meta and other connections live in the LoomaScale dashboard, not in
this plugin.

## Files

```text
.claude-plugin/plugin.json   Claude Code manifest
.grok-plugin/plugin.json     Grok Build manifest
.codex-plugin/plugin.json    Codex manifest
.cursor-plugin/plugin.json   Cursor manifest
.mcp.json                    MCP server (Claude Code, Grok Build)
mcp.json                     MCP server (Codex, Cursor)
skills/                      Agent Skills
assets/                      logo
```

Part of [LoomaScale MCP plugins for Cursor and other AI assistants](https://github.com/loomascale/agent-plugin), built by
[LoomaScale](https://loomascale.com). LoomaScale is an independent product, not affiliated with or endorsed by Reddit, Google
or Meta. [Privacy](https://loomascale.com/privacy), [terms](https://loomascale.com/terms),
[contact](https://loomascale.com/contact). MIT licensed.
