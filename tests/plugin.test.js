// The plugin is a set of files that several clients read, each from its own manifest.
// These checks keep the copies in step and valid against the Agent Plugins schemas.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import Ajv from 'ajv/dist/2020.js';

const root = new URL('../', import.meta.url);

/** Reads a text file by its path from the repository root. */
function readText(path) {
  return readFileSync(new URL(path, root), 'utf8');
}

/** Reads a JSON file by its path from the repository root. */
function readJson(path) {
  return JSON.parse(readText(path));
}

/** Returns the schema errors of a document, or null when it is valid. */
function schemaErrors(schemaPath, documentPath) {
  const validate = new Ajv({ allErrors: true }).compile(readJson(schemaPath));
  validate(readJson(documentPath));
  return validate.errors;
}

test('should match the Agent Plugins manifest schema when plugin.json is read', () => {
  assert.equal(schemaErrors('tests/schemas/plugin.schema.json', 'plugin.json'), null);
});

test('should match the Agent Plugins MCP schema when mcp.json is read', () => {
  assert.equal(schemaErrors('tests/schemas/mcp.schema.json', 'mcp.json'), null);
});

test('should agree on name, version and description when each client reads its own manifest', () => {
  const identity = ({ name, version, description }) => ({ name, version, description });
  const expected = identity(readJson('plugin.json'));
  const [listing] = readJson('.claude-plugin/marketplace.json').plugins;

  assert.deepEqual(identity(readJson('.cursor-plugin/plugin.json')), expected);
  assert.deepEqual(identity(readJson('.claude-plugin/plugin.json')), expected);
  assert.deepEqual(identity(listing), expected);
});

test('should point at one server when either MCP file is read', () => {
  const url = 'https://api.patchtrail.io/mcp';

  assert.equal(readJson('mcp.json').mcpServers.patchtrail.url, url);
  assert.equal(readJson('.mcp.json').mcpServers.patchtrail.url, url);
});

test('should declare the http transport when Claude Code reads its MCP file', () => {
  assert.equal(readJson('.mcp.json').mcpServers.patchtrail.type, 'http');
});

test('should name each skill after its folder when the skills are listed', () => {
  const folders = readdirSync(new URL('skills/', root), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
  const names = folders.map((folder) => /^name: (.+)$/m.exec(readText(`skills/${folder}/SKILL.md`))?.[1]);

  assert.notEqual(folders.length, 0);
  assert.deepEqual(names, folders);
});
