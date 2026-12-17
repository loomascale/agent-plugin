#!/usr/bin/env node
// The full-toolset plugins (loomascale-ga4, -gtm, -gsc, -gmc, -gbp, -reddit, -tiktok, -tiktokpixel,
// -keywords, -youtube, -adlibrary)
// serve every LoomaScale tool, so they ship the all-in plugin's skills instead of their own.
//
// plugins/loomascale/skills/ stays the one source of truth, and stays where every host reads
// it for the all-in plugin: Codex (".codex-plugin" skills: ./skills/), Grok Build and
// Antigravity (the plugin's own skills/ dir) and Gemini CLI (the root skills symlink).
// This script only reads it.
//
// The copies are real files, not symlinks: marketplaces copy the plugin dir on install, and a
// link out of it would not survive. The one difference from the source is each skill's
// agents/openai.yaml MCP dependency, which names the slice plugin's own server and URL.
//
// Run `node scripts/shared-skills.mjs` (or `make skills`) after editing the all-in skills;
// validate-template.mjs fails when a copy has drifted.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptPath = fileURLToPath(import.meta.url);
export const repoRoot = path.resolve(path.dirname(scriptPath), "..");
export const SOURCE_PLUGIN = "loomascale";
export const SHARED_SKILL_PLUGINS = [
  "loomascale-ga4",
  "loomascale-gtm",
  "loomascale-gsc",
  "loomascale-gmc",
  "loomascale-gbp",
  "loomascale-reddit",
  "loomascale-tiktok",
  "loomascale-tiktokpixel",
  "loomascale-keywords",
  "loomascale-youtube",
  "loomascale-adlibrary",
];

const IGNORED = new Set([".DS_Store"]);

export function sourceSkillsDir() {
  return path.join(repoRoot, "plugins", SOURCE_PLUGIN, "skills");
}

function walk(dir, base = dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORED.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, base));
    else if (entry.isFile()) out.push(path.relative(base, full));
  }
  return out.sort();
}

// The slice plugin's MCP server, from its mcp.json: { name, url }.
function mcpServer(plugin) {
  const config = JSON.parse(fs.readFileSync(path.join(repoRoot, "plugins", plugin, "mcp.json"), "utf8"));
  const entries = Object.entries(config.mcpServers ?? {});
  if (entries.length !== 1) throw new Error(`${plugin}/mcp.json must declare exactly one MCP server`);
  const [name, server] = entries[0];
  return { name, url: server.url };
}

// Points an agents/openai.yaml MCP dependency at the given server; only `value` and `url`
// lines change, so formatting stays as in the source.
function retarget(yaml, server) {
  return yaml
    .replace(/^(\s*value:\s*)"loomascale"[ \t]*$/m, `$1"${server.name}"`)
    .replace(/^(\s*url:\s*)"https:\/\/api\.loomascale\.com\/mcp"[ \t]*$/m, `$1"${server.url}"`);
}

// What the plugin's skills/ dir must contain: relative path -> Buffer.
export function expectedSkills(plugin) {
  const src = sourceSkillsDir();
  const server = mcpServer(plugin);
  const files = new Map();
  for (const rel of walk(src)) {
    let content = fs.readFileSync(path.join(src, rel));
    if (path.basename(rel) === "openai.yaml" && path.basename(path.dirname(rel)) === "agents") {
      content = Buffer.from(retarget(content.toString("utf8"), server), "utf8");
    }
    files.set(rel, content);
  }
  return files;
}

// Differences between a plugin's skills/ dir and what it should be; empty when in sync.
export function skillDrift(plugin) {
  const dir = path.join(repoRoot, "plugins", plugin, "skills");
  const expected = expectedSkills(plugin);
  const problems = [];
  const actual = fs.existsSync(dir) ? walk(dir) : [];
  for (const rel of actual) {
    if (!expected.has(rel)) problems.push(`${plugin}/skills/${rel} is not in the shared skills`);
  }
  for (const [rel, content] of expected) {
    const file = path.join(dir, rel);
    if (!fs.existsSync(file)) problems.push(`${plugin}/skills/${rel} is missing`);
    else if (!fs.readFileSync(file).equals(content)) problems.push(`${plugin}/skills/${rel} differs from the shared skills`);
  }
  return problems;
}

export function syncSkills(plugin) {
  const dir = path.join(repoRoot, "plugins", plugin, "skills");
  const expected = expectedSkills(plugin);
  fs.rmSync(dir, { recursive: true, force: true });
  for (const [rel, content] of expected) {
    const file = path.join(dir, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
  }
  return expected.size;
}

if (process.argv[1] && path.resolve(process.argv[1]) === scriptPath) {
  for (const plugin of SHARED_SKILL_PLUGINS) {
    console.log(`${plugin}: ${syncSkills(plugin)} files from plugins/${SOURCE_PLUGIN}/skills`);
  }
}
