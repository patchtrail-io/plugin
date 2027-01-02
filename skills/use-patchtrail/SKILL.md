---
name: use-patchtrail
description: Get PatchTrail's instructions from its MCP server before working with PatchTrail. Use when the user asks about vulnerable packages in a project, a CI check for them, what to fix first, the state of a server or cluster, an attack or an IP address, or blocking one. Not for general code review.
---

# Use PatchTrail

The `patchtrail` MCP server holds the instructions for each kind of request. Take them from there before you do anything else.

1. If your client already shows skills from the PatchTrail server, use the one that fits the request and stop here.
2. Otherwise list the resources of the `patchtrail` MCP server. Pick the `skill://…/SKILL.md` whose description fits the request, read it and follow it.
3. If the server is not connected or asks for sign-in, tell the user to sign in to PatchTrail in their client. Never ask for a password or a key.
4. If no instructions fit the request or you cannot read them, only read data. Change nothing on live systems.
