#!/usr/bin/env node

import { promises as fs } from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import Ajv from "ajv";
import addFormats from "ajv-formats";
import { SHARED_SKILL_PLUGINS, SOURCE_PLUGIN, skillDrift, sourceSkillsDir } from "./shared-skills.mjs";

const scriptPath = fileURLToPath(import.meta.url);
const repoRoot = path.resolve(path.dirname(scriptPath), "..");
const errors = [];
const warnings = [];

// Unmodified official Cursor schemas from cursor/plugins, retrieved 2026-11-19:
// https://github.com/cursor/plugins/tree/e58dd043600587dbaf58ba315e7f2b38373eeb43/schemas
// SHA-256 marketplace: 50c85058bf329588401fd2fc93180a574fa64abbb6c2606400febfb6f4d094e8
// SHA-256 plugin: 31db124b1c7e43c22abb13ebf7e7c74556482e480fd492b80638d815c85b96b1
// Use Ajv and ajv-formats, as Cursor's scripts/validate-plugins.mjs does.
const ajv = new Ajv({ allErrors: true });
addFormats(ajv);
const schemaValidators = {};
for (const kind of ["marketplace", "plugin"]) {
  const schemaPath = path.join(repoRoot, "scripts", "schemas", `${kind}.schema.json`);
  const schema = JSON.parse(await fs.readFile(schemaPath, "utf8"));
  schemaValidators[kind] = ajv.compile(schema);
}

export function validateCursorManifest(kind, manifest) {
  const validate = schemaValidators[kind];
  if (!validate) throw new Error(`Unknown Cursor manifest kind: ${kind}`);
  if (validate(manifest)) return [];
  return validate.errors.map((error) => {
    const detail = error.keyword === "additionalProperties"
      ? `${error.message}: "${error.params.additionalProperty}"`
      : error.message;
    return `${error.instancePath || "/"}: ${detail}`;
  });
}

const pluginNamePattern = /^[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$/;
const marketplaceNamePattern = /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;

function addError(message) {
  errors.push(message);
}

function addWarning(message) {
  warnings.push(message);
}

async function pathExists(targetPath) {
  try {
    await fs.access(targetPath);
    return true;
  } catch {
    return false;
  }
}

async function ensureDirectory(targetPath, context) {
  try {
    const stat = await fs.stat(targetPath);
    if (!stat.isDirectory()) {
      addError(`${context} exists but is not a directory: ${targetPath}`);
      return false;
    }
    return true;
  } catch {
    addError(`${context} directory is missing: ${targetPath}`);
    return false;
  }
}

async function readJsonFile(filePath, context) {
  let raw;
  try {
    raw = await fs.readFile(filePath, "utf8");
  } catch {
    addError(`${context} is missing: ${filePath}`);
    return undefined;
  }

  try {
    return JSON.parse(raw);
  } catch (error) {
    addError(`${context} contains invalid JSON (${filePath}): ${error.message}`);
    return undefined;
  }
}

function normalizeNewlines(content) {
  return content.replace(/\r\n/g, "\n");
}

function parseFrontmatter(content) {
  const normalized = normalizeNewlines(content);
  if (!normalized.startsWith("---\n")) {
    return null;
  }

  const closingIndex = normalized.indexOf("\n---\n", 4);
  if (closingIndex === -1) {
    return null;
  }

  const frontmatterBlock = normalized.slice(4, closingIndex);
  const fields = {};

  for (const line of frontmatterBlock.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }
    const separator = line.indexOf(":");
    if (separator === -1) {
      continue;
    }
    const key = line.slice(0, separator).trim();
    const value = line.slice(separator + 1).trim();
    fields[key] = value;
  }

  return fields;
}

async function walkFiles(dirPath) {
  const files = [];
  const stack = [dirPath];

  while (stack.length > 0) {
    const current = stack.pop();
    const entries = await fs.readdir(current, { withFileTypes: true });
    for (const entry of entries) {
      const entryPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        stack.push(entryPath);
      } else if (entry.isFile()) {
        files.push(entryPath);
      }
    }
  }

  return files;
}

function isSafeRelativePath(value) {
  if (typeof value !== "string" || value.length === 0) {
    return false;
  }
  if (value.startsWith("http://") || value.startsWith("https://")) {
    return true;
  }
  if (path.isAbsolute(value)) {
    return false;
  }
  const normalized = path.posix.normalize(value.replace(/\\/g, "/"));
  return !normalized.startsWith("../") && normalized !== "..";
}

function extractPathValues(value) {
  if (typeof value === "string") {
    return [value];
  }

  if (Array.isArray(value)) {
    return value.flatMap((entry) => extractPathValues(entry));
  }

  if (value && typeof value === "object") {
    const candidates = [];
    if (typeof value.path === "string") {
      candidates.push(value.path);
    }
    if (typeof value.file === "string") {
      candidates.push(value.file);
    }
    return candidates;
  }

  return [];
}

async function validateReferencedPath(pluginDir, fieldName, pathValue, pluginName) {
  if (pathValue.startsWith("http://") || pathValue.startsWith("https://")) {
    return;
  }

  if (!isSafeRelativePath(pathValue)) {
    addError(
      `${pluginName}: field "${fieldName}" has invalid path "${pathValue}". Use a relative path without ".." or absolute prefixes.`
    );
    return;
  }

  const resolved = path.resolve(pluginDir, pathValue);
  const exists = await pathExists(resolved);
  if (!exists) {
    addError(`${pluginName}: field "${fieldName}" references missing path "${pathValue}".`);
  }
}

async function validateFrontmatterFile(filePath, componentName, requiredKeys, pluginName) {
  const content = await fs.readFile(filePath, "utf8");
  const parsed = parseFrontmatter(content);
  const relativeFile = path.relative(repoRoot, filePath);

  if (!parsed) {
    addError(`${pluginName}: ${componentName} file missing YAML frontmatter: ${relativeFile}`);
    return;
  }

  for (const key of requiredKeys) {
    if (!parsed[key] || parsed[key].length === 0) {
      addError(`${pluginName}: ${componentName} file missing "${key}" in frontmatter: ${relativeFile}`);
    }
  }
}

async function validateComponentFrontmatter(pluginDir, pluginName) {
  const rulesDir = path.join(pluginDir, "rules");
  if (await pathExists(rulesDir)) {
    const files = await walkFiles(rulesDir);
    for (const file of files) {
      const ext = path.extname(file).toLowerCase();
      if (ext === ".md" || ext === ".mdc" || ext === ".markdown") {
        await validateFrontmatterFile(file, "rule", ["description"], pluginName);
      }
    }
  }

  const skillsDir = path.join(pluginDir, "skills");
  if (await pathExists(skillsDir)) {
    const files = await walkFiles(skillsDir);
    for (const file of files) {
      if (path.basename(file) === "SKILL.md") {
        await validateFrontmatterFile(file, "skill", ["name", "description"], pluginName);
      }
    }
  }

  const agentsDir = path.join(pluginDir, "agents");
  if (await pathExists(agentsDir)) {
    const files = await walkFiles(agentsDir);
    for (const file of files) {
      const ext = path.extname(file).toLowerCase();
      if (ext === ".md" || ext === ".mdc" || ext === ".markdown") {
        await validateFrontmatterFile(file, "agent", ["name", "description"], pluginName);
      }
    }
  }

  const commandsDir = path.join(pluginDir, "commands");
  if (await pathExists(commandsDir)) {
    const files = await walkFiles(commandsDir);
    for (const file of files) {
      const ext = path.extname(file).toLowerCase();
      if (ext === ".md" || ext === ".mdc" || ext === ".markdown" || ext === ".txt") {
        await validateFrontmatterFile(file, "command", ["name", "description"], pluginName);
      }
    }
  }
}

function resolveMarketplaceSource(source, pluginRoot) {
  if (typeof source !== "string" || source.length === 0) {
    return null;
  }
  if (!pluginRoot) {
    return source;
  }
  const normalizedRoot = pluginRoot.replace(/\\/g, "/").replace(/\/+$/, "");
  const normalizedSource = source.replace(/\\/g, "/");
  if (normalizedSource === normalizedRoot || normalizedSource.startsWith(`${normalizedRoot}/`)) {
    return normalizedSource;
  }
  return `${normalizedRoot}/${normalizedSource}`;
}

// The all-in plugin's skills stay a real directory at plugins/loomascale/skills, where every
// host reads them: Codex through its manifest's skills path, Grok Build and Antigravity from
// the plugin's own skills/ dir, Gemini CLI through the root skills symlink. The slice plugins
// listed in shared-skills.mjs carry generated copies, which must match.
// Claude's directory review refuses a plugin that ships any image or font besides its
// listing icon, or whose text names an image or font file, the icon included. Only the
// .claude-plugin "icon" field may point to it.
const MEDIA_FILE = /\.(png|jpe?g|gif|webp|svg|ico|bmp|avif|woff2?|ttf|otf|eot)$/i;
const MEDIA_REFERENCE = /[\w./-]+\.(png|jpe?g|gif|webp|svg|ico|bmp|avif|woff2?|ttf|otf|eot)\b/gi;

export async function claudeIconProblems(pluginDir) {
  const manifestPath = path.join(pluginDir, ".claude-plugin", "plugin.json");
  if (!(await pathExists(manifestPath))) return [];
  const manifest = JSON.parse(await fs.readFile(manifestPath, "utf8"));
  if (typeof manifest.icon !== "string") return [];
  const iconPath = path.resolve(pluginDir, manifest.icon);
  const problems = [];
  for (const file of await walkFiles(pluginDir)) {
    const rel = path.relative(pluginDir, file);
    if (path.basename(file) === ".DS_Store") continue;
    if (MEDIA_FILE.test(file)) {
      if (file !== iconPath) problems.push(`${rel} is an image or font other than the Claude icon`);
      continue;
    }
    const text = await fs.readFile(file, "utf8");
    for (const match of text.match(MEDIA_REFERENCE) || []) {
      if (file === manifestPath && match === manifest.icon) continue;
      problems.push(`${rel} names image or font "${match}"`);
    }
  }
  return problems;
}

// Claude's directory review also refuses text that reads like setup commands: install
// steps, package managers, $VARIABLES, settings-file names, --options and window.* code.
// It matches words, so this mirrors it loosely and only warns.
const COMMAND_TEXT = /\binstall\w*|\b(npm|npx|pip|pipx|brew|yarn|pnpm|curl|wget|uvx)\b|\$(?!schema\b)[A-Za-z_{][\w.{}]*|\.?mcp\.json|settings\.json|config\.yaml|CLAUDE\.md|AGENTS\.md|SessionStart|(?<![\w-])--[a-z][a-z-]+|window\.\w+/gi;

export async function claudeCommandTextProblems(pluginDir) {
  const manifestPath = path.join(pluginDir, ".claude-plugin", "plugin.json");
  if (!(await pathExists(manifestPath))) return [];
  const manifest = JSON.parse(await fs.readFile(manifestPath, "utf8"));
  if (typeof manifest.icon !== "string") return [];
  const problems = [];
  for (const file of await walkFiles(pluginDir)) {
    if (MEDIA_FILE.test(file) || path.basename(file) === ".DS_Store") continue;
    const rel = path.relative(pluginDir, file);
    const lines = (await fs.readFile(file, "utf8")).split("\n");
    lines.forEach((line, index) => {
      // Manifests must point to their MCP config; that field is required, not prose.
      if (/^\s*"mcpServers":\s*"\.\/\.?mcp\.json"/.test(line)) return;
      for (const match of line.match(COMMAND_TEXT) || []) {
        problems.push(`${rel}:${index + 1} "${match}"`);
      }
    });
  }
  return problems;
}

async function validateSharedSkills() {
  const source = sourceSkillsDir();
  const stat = await fs.lstat(source).catch(() => null);
  if (!stat || !stat.isDirectory() || stat.isSymbolicLink()) {
    addError(`plugins/${SOURCE_PLUGIN}/skills must be a real directory (the shared skills source).`);
    return;
  }
  if (!(await pathExists(path.join(source, "getting-started", "SKILL.md")))) {
    addError(`plugins/${SOURCE_PLUGIN}/skills/getting-started/SKILL.md is missing.`);
  }
  const rootLink = path.join(repoRoot, "skills");
  const linkTarget = await fs.realpath(rootLink).catch(() => null);
  if (linkTarget !== (await fs.realpath(source))) {
    addError(`Root skills (Gemini CLI) must resolve to plugins/${SOURCE_PLUGIN}/skills.`);
  }
  for (const dir of [".codex-plugin", ".claude-plugin", ".cursor-plugin", ".grok-plugin", ".antigravity-plugin"]) {
    const manifestPath = path.join(repoRoot, "plugins", SOURCE_PLUGIN, dir, "plugin.json");
    if (!(await pathExists(manifestPath))) continue;
    const manifest = JSON.parse(await fs.readFile(manifestPath, "utf8"));
    const declared = typeof manifest.skills === "string" ? manifest.skills : "./skills/";
    const resolved = path.resolve(path.join(repoRoot, "plugins", SOURCE_PLUGIN), declared);
    if ((await fs.realpath(resolved).catch(() => null)) !== (await fs.realpath(source))) {
      addError(`plugins/${SOURCE_PLUGIN}/${dir}/plugin.json skills path "${declared}" does not resolve to its skills directory.`);
    }
  }
  for (const plugin of SHARED_SKILL_PLUGINS) {
    for (const problem of skillDrift(plugin)) {
      addError(`${problem}; run \`node scripts/shared-skills.mjs\`.`);
    }
  }
}

async function main() {
  const marketplacePath = path.join(repoRoot, ".cursor-plugin", "marketplace.json");
  const marketplace = await readJsonFile(marketplacePath, "Marketplace manifest");
  if (marketplace === undefined) {
    summarizeAndExit();
    return;
  }

  const marketplaceSchemaErrors = validateCursorManifest("marketplace", marketplace);
  if (marketplaceSchemaErrors.length > 0) {
    for (const error of marketplaceSchemaErrors) addError(`Marketplace schema ${error}`);
    summarizeAndExit();
    return;
  }

  if (typeof marketplace.name !== "string" || !marketplaceNamePattern.test(marketplace.name)) {
    addError(
      'Marketplace "name" must be lowercase kebab-case and start/end with an alphanumeric character.'
    );
  }

  if (!marketplace.owner || typeof marketplace.owner.name !== "string" || marketplace.owner.name.length === 0) {
    addError('Marketplace "owner.name" is required.');
  }

  if (!Array.isArray(marketplace.plugins) || marketplace.plugins.length === 0) {
    addError('Marketplace "plugins" must be a non-empty array.');
    summarizeAndExit();
    return;
  }

  const pluginRoot = marketplace.metadata?.pluginRoot;
  if (pluginRoot !== undefined) {
    if (typeof pluginRoot !== "string" || !isSafeRelativePath(pluginRoot)) {
      addError('Marketplace "metadata.pluginRoot" must be a safe relative path.');
    } else {
      const pluginRootAbs = path.join(repoRoot, pluginRoot);
      await ensureDirectory(pluginRootAbs, 'Marketplace "metadata.pluginRoot"');
    }
  }

  const seenNames = new Set();
  for (const [index, entry] of marketplace.plugins.entries()) {
    const label = `plugins[${index}]`;

    if (!entry || typeof entry !== "object") {
      addError(`${label} must be an object.`);
      continue;
    }

    if (typeof entry.name !== "string" || !pluginNamePattern.test(entry.name)) {
      addError(`${label}.name must be lowercase and use only alphanumerics, hyphens, and periods.`);
      continue;
    }

    if (seenNames.has(entry.name)) {
      addError(`Duplicate plugin name in marketplace manifest: "${entry.name}"`);
    }
    seenNames.add(entry.name);

    const sourcePath = resolveMarketplaceSource(entry.source, pluginRoot ?? "");
    if (!sourcePath) {
      addError(`${label}.source must be a string path.`);
      continue;
    }
    if (!isSafeRelativePath(sourcePath)) {
      addError(`${label}.source is not a safe relative path: "${sourcePath}"`);
      continue;
    }

    const pluginDir = path.join(repoRoot, sourcePath);
    const pluginDirExists = await ensureDirectory(pluginDir, `${label}.source`);
    if (!pluginDirExists) {
      continue;
    }

    const manifestPath = path.join(pluginDir, ".cursor-plugin", "plugin.json");
    const pluginManifest = await readJsonFile(manifestPath, `${entry.name} plugin manifest`);
    if (pluginManifest === undefined) {
      continue;
    }

    const pluginSchemaErrors = validateCursorManifest("plugin", pluginManifest);
    if (pluginSchemaErrors.length > 0) {
      for (const error of pluginSchemaErrors) addError(`${entry.name}: plugin schema ${error}`);
      continue;
    }

    if (typeof pluginManifest.name !== "string" || !pluginNamePattern.test(pluginManifest.name)) {
      addError(
        `${entry.name}: "name" in plugin.json must be lowercase and use only alphanumerics, hyphens, and periods.`
      );
    }

    if (pluginManifest.name && pluginManifest.name !== entry.name) {
      addError(
        `${entry.name}: marketplace entry name does not match plugin.json name ("${pluginManifest.name}").`
      );
    }

    const manifestFields = ["logo", "rules", "skills", "agents", "commands", "hooks", "mcpServers"];
    for (const field of manifestFields) {
      const values = extractPathValues(pluginManifest[field]);
      for (const value of values) {
        await validateReferencedPath(pluginDir, field, value, entry.name);
      }
    }

    await validateComponentFrontmatter(pluginDir, entry.name);

    for (const problem of await claudeIconProblems(pluginDir)) {
      addError(`${entry.name}: ${problem} (Claude directory review refuses it).`);
    }
    for (const problem of await claudeCommandTextProblems(pluginDir)) {
      addWarning(`${entry.name}: ${problem} reads like a setup command to Claude's directory review.`);
    }

    const mcpPath = path.join(pluginDir, "mcp.json");
    if (!(await pathExists(mcpPath))) {
      addWarning(`${entry.name}: no mcp.json file found (only needed when using MCP servers).`);
    }
  }

  await validateSharedSkills();
  summarizeAndExit();
}

function summarizeAndExit() {
  if (warnings.length > 0) {
    console.log("Warnings:");
    for (const warning of warnings) {
      console.log(`- ${warning}`);
    }
    console.log("");
  }

  if (errors.length > 0) {
    console.error("Validation failed:");
    for (const error of errors) {
      console.error(`- ${error}`);
    }
    process.exit(1);
  }

  console.log("Validation passed.");
}

if (process.argv[1] && path.resolve(process.argv[1]) === scriptPath) {
  await main();
}
