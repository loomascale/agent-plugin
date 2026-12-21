#!/usr/bin/env node
// Generates one folder per store and plugin, plugins/<store>/<plugin>/, from src/<plugin>/.
//
// src/<plugin>/ holds every store's manifest side by side, plus README.md, assets/ and, for
// the all-in plugin and the plugins with their own skills, skills/. Each store reviews the
// whole plugin folder it installs, so a generated folder carries only that store's manifest,
// its MCP config, the README, the skills and the images its manifest names. Nothing has to be
// stripped or added back before a submission.
//
// Shared skills: the full-toolset plugins in SHARED_SKILL_PLUGINS serve every LoomaScale tool,
// so they ship the all-in plugin's skills (src/loomascale/skills, the one source of truth)
// instead of their own. The copies are real files, because marketplaces copy the plugin folder
// on install and a link out of it would not survive. The one change from the source is each
// skill's agents/openai.yaml MCP dependency, which names the plugin's own server and URL.
//
// Also generated: .agents/plugins/marketplace.json (Codex), from .claude-plugin/marketplace.json.
//
// Run `node scripts/generate.mjs` (or `make generate`) after any change under src/ or to the
// marketplaces. `--check` fails when the generated files are out of date.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptPath = fileURLToPath(import.meta.url);
export const repoRoot = path.resolve(path.dirname(scriptPath), "..");
export const srcRoot = path.join(repoRoot, "src");
export const outRoot = path.join(repoRoot, "plugins");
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

// Per store: the manifest that decides whether a plugin ships there, and the files copied
// from src/<plugin>/. skills/ always goes along; images only as described in imagesFor().
export const STORES = {
  claude: { manifest: ".claude-plugin/plugin.json", files: [".mcp.json", "README.md"] },
  codex: { manifest: ".codex-plugin/plugin.json", files: ["mcp.json", "README.md"] },
  cursor: { manifest: ".cursor-plugin/plugin.json", files: ["mcp.json", "README.md"] },
  grok: { manifest: ".grok-plugin/plugin.json", files: [".mcp.json", "README.md"] },
  antigravity: { manifest: ".antigravity-plugin/plugin.json", files: ["mcp_config.json", "README.md"] },
  "agent-plugins": { manifest: "plugin.json", files: ["mcp.json", "README.md"] },
};

const IGNORED = new Set([".DS_Store"]);
const IMAGE = /\.(png|jpe?g|gif|webp|svg|ico)$/i;

function walk(dir, base = dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORED.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, base));
    else if (entry.isFile()) out.push(path.relative(base, full));
  }
  return out.sort();
}

export function sourcePlugins() {
  return fs.readdirSync(srcRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

export function sourceSkillsDir() {
  return path.join(srcRoot, SOURCE_PLUGIN, "skills");
}

// The plugin's MCP server, from its mcp.json: { name, url }.
function mcpServer(plugin) {
  const config = JSON.parse(fs.readFileSync(path.join(srcRoot, plugin, "mcp.json"), "utf8"));
  const entries = Object.entries(config.mcpServers ?? {});
  if (entries.length !== 1) throw new Error(`src/${plugin}/mcp.json must declare exactly one MCP server`);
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

// The plugin's skills: relative path (under skills/) -> Buffer.
function skillsFor(plugin) {
  const files = new Map();
  if (SHARED_SKILL_PLUGINS.includes(plugin)) {
    const server = mcpServer(plugin);
    for (const rel of walk(sourceSkillsDir())) {
      let content = fs.readFileSync(path.join(sourceSkillsDir(), rel));
      if (path.basename(rel) === "openai.yaml" && path.basename(path.dirname(rel)) === "agents") {
        content = Buffer.from(retarget(content.toString("utf8"), server), "utf8");
      }
      files.set(rel, content);
    }
  } else {
    const dir = path.join(srcRoot, plugin, "skills");
    for (const rel of walk(dir)) files.set(rel, fs.readFileSync(path.join(dir, rel)));
  }
  return files;
}

// Images for one store: path in the generated folder -> source file.
// src/<plugin>/assets/ holds one image, icon.png. Claude's directory review refuses any image
// besides the listing icon, so the Claude folder gets it only at the path its "icon" field names
// (./.claude-plugin/icon.png, where the directory finds listing icons); every other store gets
// the assets/ files its manifest names.
function imagesFor(plugin, store, manifestText, manifest) {
  const sourceImages = walk(path.join(srcRoot, plugin, "assets")).filter((rel) => IMAGE.test(rel));
  if (sourceImages.length > 1) {
    throw new Error(`src/${plugin}/assets must hold one image (Claude refuses any other), found ${sourceImages.join(", ")}`);
  }
  const images = new Map();
  if (store === "claude") {
    if (typeof manifest.icon !== "string") return images;
    if (sourceImages.length !== 1) throw new Error(`src/${plugin}/assets/icon.png is missing (needed by the Claude icon)`);
    images.set(path.posix.normalize(manifest.icon), path.join(srcRoot, plugin, "assets", sourceImages[0]));
    return images;
  }
  for (const rel of sourceImages) {
    const target = `assets/${rel}`;
    if (manifestText.includes(`"./${target}"`) || manifestText.includes(`"${target}"`)) {
      images.set(target, path.join(srcRoot, plugin, "assets", rel));
    }
  }
  return images;
}

// Every generated file: path relative to the repo root -> Buffer.
// Copies kept at paths a live directory submission reads from. A submission's plugin path can't
// change, so "Ads & Marketing Insights by LoomaScale" (published from plugins/loomascale before the
// per-client layout) keeps reading the Claude folder there.
export const LEGACY_PATHS = { "plugins/claude/loomascale": "plugins/loomascale" };

export function expectedFiles() {
  const files = new Map();
  for (const plugin of sourcePlugins()) {
    const src = path.join(srcRoot, plugin);
    const skills = skillsFor(plugin);
    for (const [store, spec] of Object.entries(STORES)) {
      const manifestPath = path.join(src, spec.manifest);
      if (!fs.existsSync(manifestPath)) continue;
      const out = `plugins/${store}/${plugin}`;
      const manifestText = fs.readFileSync(manifestPath, "utf8");
      files.set(`${out}/${spec.manifest}`, Buffer.from(manifestText, "utf8"));
      for (const rel of spec.files) {
        const file = path.join(src, rel);
        if (!fs.existsSync(file)) throw new Error(`src/${plugin}/${rel} is missing (needed by ${store})`);
        let content = fs.readFileSync(file);
        if (store === "agent-plugins" && rel === "mcp.json") content = withAgentPluginsSchema(content);
        files.set(`${out}/${rel}`, content);
      }
      for (const [rel, content] of skills) files.set(`${out}/skills/${rel}`, content);
      for (const [rel, file] of imagesFor(plugin, store, manifestText, JSON.parse(manifestText))) {
        files.set(`${out}/${rel}`, fs.readFileSync(file));
      }
    }
  }
  for (const [rel, content] of claudeSubPluginFiles()) files.set(rel, content);
  relinkReadmes(files);
  for (const [from, to] of Object.entries(LEGACY_PATHS)) {
    for (const [rel, content] of [...files]) {
      if (!rel.startsWith(`${from}/`)) continue;
      const inner = rel.slice(from.length + 1);
      // The copy sits one folder higher, so a link to a sibling of the source folder points at it.
      const copy = inner === "README.md"
        ? Buffer.from(content.toString("utf8").replace(README_LINK, (whole, target, anchor = "") => {
            if (!target.startsWith("../")) return whole;
            const sibling = path.posix.normalize(path.posix.join(from, target));
            return files.has(sibling) || [...files.keys()].some((k) => k.startsWith(`${sibling}/`))
              ? `](${REPO_URL}/tree/main/${sibling}${anchor})`
              : whole;
          }), "utf8")
        : content;
      files.set(`${to}/${inner}`, copy);
    }
  }
  files.set(".agents/plugins/marketplace.json", Buffer.from(codexMarketplace(), "utf8"));
  return files;
}

// Hermes Agent reads mcp.json as an Agent Plugins v1 file only when it names that schema; without
// it, validation fails with "server declaration 'loomascale' has no matching mcp.json server".
// src/<plugin>/mcp.json has no $schema because the OpenAI portal rejects one, so it is added
// here for the agent-plugins folder alone.
const AGENT_PLUGINS_MCP_SCHEMA = "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json";

function withAgentPluginsSchema(content) {
  const config = JSON.parse(content.toString("utf8"));
  const { $schema, ...rest } = config;
  return Buffer.from(JSON.stringify({ $schema: AGENT_PLUGINS_MCP_SCHEMA, ...rest }, null, 2) + "\n", "utf8");
}

// A README is written for src/<plugin>/, one folder above its generated copy and next to every
// other source plugin. A relative link that no longer resolves from plugins/<store>/<plugin>/
// (the repository's THIRD_PARTY_NOTICES.md, or a sibling plugin this store does not ship) becomes
// a GitHub link to the same file in the repository, so no copy carries a dead link.
const REPO_URL = "https://github.com/loomascale/agent-plugin";
const README_LINK = /\]\((?!https?:|mailto:|#)([^)\s#]+)(#[^)\s]*)?\)/g;

function relinkReadmes(files) {
  const dirs = new Set();
  for (const rel of files.keys()) {
    for (let dir = path.posix.dirname(rel); dir !== "."; dir = path.posix.dirname(dir)) dirs.add(dir);
  }
  const existsGenerated = (rel) => files.has(rel) || dirs.has(rel);
  for (const [rel, content] of files) {
    const match = /^plugins\/[^/]+\/([^/]+)\/README\.md$/.exec(rel);
    if (!match) continue;
    const plugin = match[1];
    const here = path.posix.dirname(rel);
    const relinked = content.toString("utf8").replace(README_LINK, (whole, target, anchor = "") => {
      if (existsGenerated(path.posix.normalize(path.posix.join(here, target)))) return whole;
      const sourceTarget = path.posix.normalize(path.posix.join("src", plugin, target));
      // A sibling plugin: its Cursor folder is complete (the src/ README links shared skills
      // that only the generated folders hold).
      const sibling = /^src\/([^/]+)$/.exec(sourceTarget);
      if (sibling && dirs.has(`plugins/cursor/${sibling[1]}`)) {
        return `](${REPO_URL}/tree/main/plugins/cursor/${sibling[1]}${anchor})`;
      }
      const sourceFile = path.join(repoRoot, sourceTarget);
      if (!fs.existsSync(sourceFile)) return whole;
      const kind = fs.statSync(sourceFile).isDirectory() ? "tree" : "blob";
      return `](${REPO_URL}/${kind}/main/${sourceTarget}${anchor})`;
    });
    files.set(rel, Buffer.from(relinked, "utf8"));
  }
}

// Claude sub-plugins: one Claude-only plugin per integration, all on the all-in server, built
// from src/claude-plugins.json. Each folder holds its manifest, icon, .mcp.json, the all-in
// skills and a README rendered from the entry and the all-in README's shared sections.
export const CLAUDE_PLUGINS_FILE = path.join(srcRoot, "claude-plugins.json");

function readmeSection(readme, heading) {
  const start = readme.indexOf(`\n${heading}\n`);
  if (start === -1) throw new Error(`src/${SOURCE_PLUGIN}/README.md has no "${heading}" section`);
  const next = readme.indexOf("\n## ", start + heading.length + 2);
  return readme.slice(start + 1, next === -1 ? readme.length : next + 1).trimEnd();
}

function claudeSubPluginReadme(entry, config, allInReadme) {
  const name = `${entry.integration} plugin`;
  const lines = [
    `# ${entry.integration} MCP plugin for Claude by LoomaScale`,
    "",
    entry.intro,
    "",
    `\`${entry.id}\` connects Claude to the LoomaScale MCP server at \`${config.server.url}\`, the same`,
    "server and skills as the all-in LoomaScale plugin, listed under " + entry.integration + ".",
    "",
    "Choose the plugin’s first suggested prompt or ask “Help me get started with LoomaScale” to check your",
    "connections and see a snapshot of your last 30 days. See the [getting-started skill](skills/getting-started/SKILL.md).",
    "",
    `## What can the ${name} do?`,
    "",
    ...entry.bullets.map((bullet) => `- ${bullet}`),
    `- ${config.toolset}`,
    "",
    "## Example prompts",
    "",
    ...entry.prompts.map((prompt) => `- "${prompt}"`),
    "",
    `## How do I set up the ${name}?`,
    "",
    entry.need,
    "",
    "Sign in through your browser when Claude asks. Step-by-step setup is in the",
    "[LoomaScale setup guide for Claude Code](https://github.com/loomascale/agent-plugin).",
    "",
    readmeSection(allInReadme, "## Skills"),
    "",
    readmeSection(allInReadme, "## What can the LoomaScale MCP server change in my accounts?"),
    "",
    `## Which LoomaScale plugin should I use in Claude?`,
    "",
    "Every LoomaScale plugin for Claude connects to the same server with the same skills; each is",
    `listed under the integration it leads with. Use this one if ${entry.integration} is what you came for,`,
    "or the all-in LoomaScale plugin. One is enough: both reach every connected integration.",
    ...relatedLine(entry, config),
    "",
    readmeSection(allInReadme, "## How does authentication work?")
      .replace("not affiliated with or endorsed by Google, Meta, TikTok or\nLinkedIn.", "not affiliated with or endorsed by Google, Meta, TikTok,\nLinkedIn, Reddit or Microsoft.")
      .replace(/\[third-party notices\]\([^)]*\)/, "[third-party notices](https://github.com/loomascale/agent-plugin/blob/main/THIRD_PARTY_NOTICES.md)"),
    "",
  ];
  return lines.join("\n");
}

// The sub-plugin's own lead, the full toolset it shares with the all-in plugin (the directory
// refuses a listing that "says less than the product does"), then the write disclosure.
export function claudeSubPluginDescription(entry, config) {
  return [entry.description, config.scope, config.disclosure].filter(Boolean).join(" ");
}

// Plugins listed under overlapping search terms link to each other, so their listings point
// readers to the closest one instead of competing silently.
function relatedLine(entry, config) {
  if (!entry.related?.length) return [];
  const links = entry.related.map((id) => {
    const other = config.plugins.find((plugin) => plugin.id === id);
    if (!other) throw new Error(`src/claude-plugins.json: ${entry.id} names unknown related plugin ${id}`);
    return `[${other.integration}](../${id})`;
  });
  return ["", `Related LoomaScale plugins for Claude: ${links.join(", ")}.`];
}

function claudeSubPluginFiles() {
  const files = new Map();
  if (!fs.existsSync(CLAUDE_PLUGINS_FILE)) return files;
  const config = JSON.parse(fs.readFileSync(CLAUDE_PLUGINS_FILE, "utf8"));
  const allIn = JSON.parse(fs.readFileSync(path.join(srcRoot, SOURCE_PLUGIN, STORES.claude.manifest), "utf8"));
  const allInReadme = fs.readFileSync(path.join(srcRoot, SOURCE_PLUGIN, "README.md"), "utf8");
  const icon = fs.readFileSync(path.join(srcRoot, SOURCE_PLUGIN, "assets", "icon.png"));
  const skills = skillsFor(SOURCE_PLUGIN);
  for (const entry of config.plugins) {
    const out = `plugins/claude/${entry.id}`;
    const manifest = {
      name: entry.id,
      icon: "./.claude-plugin/icon.png",
      displayName: entry.displayName ?? `${entry.integration} by LoomaScale`,
      version: entry.version,
      description: claudeSubPluginDescription(entry, config),
      author: allIn.author,
      homepage: allIn.homepage,
      privacyPolicyUrl: allIn.privacyPolicyUrl,
      repository: allIn.repository,
      license: allIn.license,
      keywords: entry.keywords,
    };
    const mcp = { mcpServers: { [config.server.name]: { type: "http", url: config.server.url } } };
    files.set(`${out}/.claude-plugin/plugin.json`, Buffer.from(JSON.stringify(manifest, null, 2) + "\n", "utf8"));
    files.set(`${out}/.claude-plugin/icon.png`, icon);
    files.set(`${out}/.mcp.json`, Buffer.from(JSON.stringify(mcp, null, 2) + "\n", "utf8"));
    files.set(`${out}/README.md`, Buffer.from(claudeSubPluginReadme(entry, config, allInReadme), "utf8"));
    for (const [rel, content] of skills) files.set(`${out}/skills/${rel}`, content);
  }
  return files;
}

// Codex reads .agents/plugins/marketplace.json; it lists the plugins with a Codex manifest, in
// the Cursor marketplace's order, pointing at the Codex folders.
function codexMarketplace() {
  const cursor = JSON.parse(fs.readFileSync(path.join(repoRoot, ".cursor-plugin", "marketplace.json"), "utf8"));
  const marketplace = {
    name: cursor.name,
    interface: { displayName: "LoomaScale" },
    plugins: cursor.plugins
      .filter((entry) => fs.existsSync(path.join(srcRoot, entry.name, STORES.codex.manifest)))
      .map((entry) => ({
        name: entry.name,
        source: { source: "local", path: `./plugins/codex/${entry.name}` },
        policy: { installation: "AVAILABLE", authentication: "ON_INSTALL" },
        category: "Productivity",
      })),
  };
  return JSON.stringify(marketplace, null, 2) + "\n";
}

function actualFiles() {
  const files = new Map();
  for (const rel of walk(outRoot)) files.set(`plugins/${rel}`, fs.readFileSync(path.join(outRoot, rel)));
  const codex = path.join(repoRoot, ".agents", "plugins", "marketplace.json");
  if (fs.existsSync(codex)) files.set(".agents/plugins/marketplace.json", fs.readFileSync(codex));
  return files;
}

// Differences between the generated files on disk and what they should be; empty when in sync.
export function drift() {
  const expected = expectedFiles();
  const actual = actualFiles();
  const problems = [];
  for (const rel of actual.keys()) if (!expected.has(rel)) problems.push(`${rel} is not generated from src/`);
  for (const [rel, content] of expected) {
    if (!actual.has(rel)) problems.push(`${rel} is missing`);
    else if (!actual.get(rel).equals(content)) problems.push(`${rel} differs from src/`);
  }
  return problems;
}

export function generate() {
  const expected = expectedFiles();
  fs.rmSync(outRoot, { recursive: true, force: true });
  for (const [rel, content] of expected) {
    const file = path.join(repoRoot, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
  }
  return expected.size;
}

if (process.argv[1] && path.resolve(process.argv[1]) === scriptPath) {
  if (process.argv.includes("--check")) {
    const problems = drift();
    if (problems.length) {
      console.error("Generated files are out of date; run `node scripts/generate.mjs`:");
      for (const problem of problems.slice(0, 50)) console.error(`- ${problem}`);
      if (problems.length > 50) console.error(`- ... and ${problems.length - 50} more`);
      process.exit(1);
    }
    console.log("Generated files are up to date.");
  } else {
    console.log(`Wrote ${generate()} files under plugins/ and .agents/.`);
  }
}
