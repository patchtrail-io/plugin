# PatchTrail plugin

Connects AI coding agents to [PatchTrail](https://patchtrail.io/). Your agent can check a project's packages, add a check to CI, see which vulnerable software is actually running, investigate an attack and, if you allow it, respond.

The plugin holds seven skills and the address of the hosted PatchTrail MCP server. It has no hooks and runs no code of its own.

## Skills

| Skill | What it does | Needs |
| --- | --- | --- |
| `scan-project` | Checks the open project's lockfiles, front end included, and finds the smallest safe upgrade | PatchTrail CLI, no account |
| `add-ci-check` | Adds a GitHub Actions or GitLab CI job that fails on vulnerable packages | No account |
| `fix-dependencies` | Takes PatchTrail's findings for this repository, shows which were seen running, and orders the upgrades | PatchTrail team |
| `security-briefing` | Sums up what needs attention across code, builds, servers, clusters and domains | PatchTrail team |
| `investigate-host` | Looks into one server or cluster: exposure, running software, activity | PatchTrail team |
| `investigate-attack` | Works out what an address did, what it touched and whether it worked | PatchTrail team |
| `respond-to-threat` | Simulates a block, runs it in shadow mode, enforces it after your yes, and shows how to undo it | PatchTrail team on Growth |

Ask in your own words, for example:

- "Are any of this project's packages vulnerable?"
- "Make CI fail on high severity vulnerabilities."
- "What should I fix first today?"
- "What did 203.0.113.7 do on our servers?"

## Install

### Claude Code

```
/plugin install patchtrail --marketplace patchtrail-io/plugin
```

On versions before 2.1.275, run `/plugin marketplace add patchtrail-io/plugin` and then `/plugin install patchtrail@patchtrail`. Sign in with `/mcp`.

### Codex

```sh
codex plugin marketplace add patchtrail-io/plugin
codex plugin add patchtrail@patchtrail
codex mcp login patchtrail
```

### Cursor / Grok Build

Copy the repository into the local plugins folder, then run **Developer: Reload Window**:

```sh
git clone https://github.com/patchtrail-io/plugin ~/.cursor/plugins/local/patchtrail
```

### Other clients

Clients that read the [Agent Plugins](https://agent-plugins.org/) format can use this repository as it is. In any other MCP client, add the server by its address, with no key or header:

```
https://api.patchtrail.io/mcp
```

## Sign-in and permissions

`scan-project` and `add-ci-check` work without an account. The others need a PatchTrail team, and a [new account](https://app.patchtrail.io) starts with a 7-day trial that needs no card.

The first connection opens PatchTrail in your browser. There you choose the teams and permissions the agent gets. Some clients request write permissions, and those come preselected, so untick what you do not want. A Viewer stays read-only whatever is ticked. The plugin never asks for a password or an API key.

| To let the agent | Grant | Plan |
| --- | --- | --- |
| Read findings and inventory | `inventory:read`, `signals:read` | Any |
| Read domains and address intelligence | `surface:read`, `intelligence:read` | Any, with limits |
| Search events | `inventory:read` | Team |
| Watch an address | `mcp:write`, `intelligence:manage` | Respond, or the trial |
| Block an address, shadow mode included | `mcp:write`, `signals:triage` | Growth |

See [plans and limits](https://docs.patchtrail.io/billing/plans-and-limits/) for the details.

An enforced block can take effect at once. The `respond-to-threat` skill tells the agent to get your yes before each change, but the permissions you grant are the real limit. Leave out the write permissions if the agent should only read.

## Privacy

- `scan-project` runs on your machine. It downloads public advisory data and does not send your lockfiles to PatchTrail.
- The other skills send your agent's queries to PatchTrail. The answers go to your agent and its model provider.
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
