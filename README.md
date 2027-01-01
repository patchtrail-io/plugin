# PatchTrail plugin

With this plugin your AI coding agent can check a project's packages for known vulnerabilities and add a CI check that fails on them. Neither needs an account. Both read lockfiles, so they work for a front-end project on npm, pnpm, Yarn or Bun as well as for a backend.

If your team uses [PatchTrail](https://patchtrail.io/), connect it to use the other five skills. The agent can then show which vulnerable packages are in running software, look into a server or an attack and, if you allow it, block an address.

The plugin holds the skills and the address of the hosted PatchTrail MCP server. It has no hooks and runs no code of its own.

## Skills

| Skill | What it does | Needs |
| --- | --- | --- |
| `scan-project` | Checks the open project's lockfiles, front end included, and finds the smallest safe upgrade | PatchTrail CLI and `osv-scanner`, no account |
| `add-ci-check` | Adds a GitHub Actions or GitLab CI job that fails at the severity you choose | No account |
| `fix-dependencies` | Takes PatchTrail's findings for this repository, shows which are known to be exploited, and orders the upgrades | PatchTrail team |
| `security-briefing` | Sums up what needs attention across code, builds, servers, clusters and domains | PatchTrail team |
| `investigate-host` | Looks into one server or cluster: exposure, running software, activity | PatchTrail team, with event history on Investigate |
| `investigate-attack` | Works out what an attacker did, what they touched and whether it worked | PatchTrail team, with event history on Investigate |
| `respond-to-threat` | Simulates a block, runs it in shadow mode, enforces it after your yes, and shows how to undo it | PatchTrail team on Growth |

`scan-project` runs the `patchtrail` CLI, which needs `osv-scanner` 2.7.1 or later. The CLI runs on Linux and on Macs with Apple silicon. If either tool is missing, the agent shows you the install command and asks before running it. `add-ci-check` needs neither on your machine.

Ask in your own words, for example:

- "Are any of this project's packages vulnerable?"
- "Which axios version fixes this advisory?"
- "Make CI fail on high severity vulnerabilities."
- "What is urgent in PatchTrail today?"
- "What did 203.0.113.7 do on our servers?"

## Install

Skip the sign-in step if you only want `scan-project` and `add-ci-check`.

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

The five connected skills need a PatchTrail team. A [new account](https://app.patchtrail.io) starts with a 7-day trial that needs no card.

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

An enforced block can take effect at once. The `respond-to-threat` skill tells the agent to get your yes before each change, or to stay within limits you set in advance if it runs unattended. The skill is only an instruction to the agent. The permissions you grant are the real limit. Leave out the write permissions if the agent should only read.

## Privacy

- `scan-project` runs on your machine. It downloads public advisory data and does not send your lockfiles to PatchTrail. Your agent and its model provider see the findings.
- The five connected skills send your agent's queries to PatchTrail. The answers go to your agent and its model provider.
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
