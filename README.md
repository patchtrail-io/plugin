# PatchTrail plugin

This plugin connects your AI coding agent to [PatchTrail](https://patchtrail.io/). The agent can then find which vulnerable packages are in your running software and tell you what to fix first. It can also look into a server, a cluster or an attack and, if you allow it, block an address.

You need a PatchTrail account and a team. To check a project without an account, use the [PatchTrail CLI](https://docs.patchtrail.io/reference/cli-and-ci/) instead.

## How it works

The plugin holds the address of the hosted PatchTrail MCP server and one short skill, `use-patchtrail`. That skill tells the agent to read the instructions for your request from the server and follow them. The server is the only place the instructions are kept, so when they change you do not have to update the plugin.

The plugin has no hooks and runs no code of its own.

Ask in your own words, for example:

- "Which vulnerable packages are in our running software?"
- "What should we fix first?"
- "What is running on web-1, and is it exposed?"
- "What did 203.0.113.7 do on our servers?"
- "Block 203.0.113.7, but try it in shadow mode first."

What the agent can do depends on your plan and the [permissions you grant](#sign-in-and-permissions).

## Install

### Claude Code

```
/plugin install patchtrail --marketplace patchtrail-io/plugin
```

If your version does not know `--marketplace`, run `/plugin marketplace add patchtrail-io/plugin` and then `/plugin install patchtrail@patchtrail`. Sign in with `/mcp`.

### Codex

```sh
codex plugin marketplace add patchtrail-io/plugin
codex plugin add patchtrail@patchtrail
codex mcp login patchtrail
```

### Cursor / Grok Build editor

Clone the repository into the editor's local plugins folder:

```sh
git clone https://github.com/patchtrail-io/plugin ~/.cursor/plugins/local/patchtrail
```

Then run **Developer: Reload Window**.

### Other clients

Clients that read the [Agent Plugins](https://agent-plugins.org/) format can use this repository as it is. In any other MCP client, add the server by its address, with no key or header:

```
https://api.patchtrail.io/mcp
```

## Sign-in and permissions

Everything in the plugin needs sign-in and a PatchTrail team. A [new account](https://app.patchtrail.io) starts with a 7-day trial that needs no card.

The first connection opens PatchTrail in your browser. There you choose the teams and permissions the agent gets. If your client requests write permissions, they come preselected, so untick the ones you do not want. A Viewer stays read-only whatever is ticked. The plugin never asks for a password or an API key.

| To let the agent | Grant | Lowest plan |
| --- | --- | --- |
| Read findings and inventory | `inventory:read`, `signals:read` | Any |
| Read domains and address intelligence | `surface:read`, `intelligence:read` | Any, with limits |
| Search events and open the incident timeline | `inventory:read` | Investigate |
| Watch an address | `mcp:write`, `intelligence:manage` | Respond, or the trial |
| Block an address, shadow mode included | `mcp:write`, `signals:triage` | Growth |

The trial includes reading and watching. It does not include event search or blocking.

See [plans and limits](https://docs.patchtrail.io/billing/plans-and-limits/) for the details.

An enforced block can take effect at once. Skills are only instructions to the agent, and the permissions you grant are the real limit. Leave out the write permissions if the agent should only read.

## Privacy

- Your agent's queries go to PatchTrail. The answers go to your agent and its model provider.
- [Privacy policy](https://patchtrail.io/privacy/) and [terms](https://patchtrail.io/terms/).

## Remove

1. Remove the plugin: `/plugin uninstall patchtrail@patchtrail` in Claude Code, `codex plugin remove patchtrail@patchtrail` in Codex, or delete `~/.cursor/plugins/local/patchtrail` for Cursor.
2. End the agent's access in PatchTrail under **My account → Connected MCP clients**. Removing the plugin does not do this.

## Support

[Documentation](https://docs.patchtrail.io/reference/mcp-and-api/) · [support@patchtrail.io](mailto:support@patchtrail.io) · [Issues](https://github.com/patchtrail-io/plugin/issues)

Report a security problem by email, not in a public issue.

## Development

```sh
npm ci
npm test
claude plugin validate . --strict
```

The name, version and description appear in several manifests, and the tests check that they agree. The schemas in `tests/schemas/` are copies of Agent Plugins 1.0.0.

## Licence

[MIT](LICENSE)
