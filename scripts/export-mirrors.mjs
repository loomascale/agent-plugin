#!/usr/bin/env node
// Exports each focused Grok plugin, plugins/grok/<name>/, as a repository of its own.
//
// grok-build.directory allows one listing per GitHub repository and ignores subfolder URLs, so
// every focused plugin needs its own public repo, github.com/loomascale/<name>. Those repos are
// generated copies: never edit them, edit src/ here and export again.
//
// The directory's scanner reads .plugin/plugin.json for the listing's name, description, logo
// and keywords (it does not know .grok-plugin), so the export adds one: the Grok manifest plus
// the Cursor manifest's displayName.
//
// `node scripts/export-mirrors.mjs` writes dist/mirrors/<name>/ (git-ignored).
// `--push` then commits each export to its GitHub repo, which must already exist.
// Plugin names as further arguments limit either to those plugins.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { outRoot, repoRoot, SOURCE_PLUGIN } from "./generate.mjs";

const ORG_URL = "https://github.com/loomascale";
const SOURCE_REPO = `${ORG_URL}/agent-plugin`;
const grokRoot = path.join(outRoot, "grok");
const mirrorRoot = path.join(repoRoot, "dist", "mirrors");

// Optional last paragraph of the commit message, such as a Co-Authored-By line.
const trailer = process.env.COMMIT_TRAILER ? ["-m", process.env.COMMIT_TRAILER] : [];

const allNames = fs
  .readdirSync(grokRoot, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && entry.name !== SOURCE_PLUGIN)
  .map((entry) => entry.name);

const readJson = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const writeJson = (file, value) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`);
};

/** Links to sibling plugin folders point nowhere in a standalone repo. */
export function mirrorReadme(readme, name) {
  const linked = readme.replace(
    /\]\(\.\.\/([a-z0-9-]+)\/?\)/g,
    (_, sibling) => `](${SOURCE_REPO}/tree/main/plugins/grok/${sibling})`,
  );
  if (linked.includes("](../")) throw new Error(`${name}: README still links outside the plugin`);
  return `${linked.trimEnd()}

This repository is generated from
[loomascale/agent-plugin](${SOURCE_REPO}). Please open issues and pull requests there.
`;
}

/** The first sentence of a skill's frontmatter description. */
function skillSummary(file) {
  const frontmatter = fs.readFileSync(file, "utf8").split(/^---$/m)[1] ?? "";
  const field = frontmatter.match(/^description:[ \t]*([>|][-+]?[ \t]*\n(?:[ \t]+.*\n?)+|.*)/m)?.[1];
  const text = field
    ?.replace(/^[>|][-+]?[ \t]*\n/, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^(["'])(.*)\1$/, "$2");
  if (!text) throw new Error(`${file}: no description`);
  return text.match(/^.*?[.?!](?=\s|$)/)?.[0] ?? text;
}

/** Add the skills the README's table leaves out: this repo is all a reader sees. */
function completeSkillTable(readme, dir) {
  const rows = [...readme.matchAll(/^\| \[?`([a-z0-9-]+)`.*\|$/gm)];
  if (!rows.length) throw new Error(`${dir}: README has no skill table`);
  const listed = new Set(rows.map((row) => row[1]));
  const missing = fs
    .readdirSync(path.join(dir, "skills"))
    .filter((skill) => !listed.has(skill) && fs.existsSync(path.join(dir, "skills", skill, "SKILL.md")))
    .map((skill) => {
      const file = `skills/${skill}/SKILL.md`;
      return `\n| [\`${skill}\`](${file}) | ${skillSummary(path.join(dir, file)).replaceAll("|", "\\|")} |`;
    });
  const last = rows.at(-1);
  const end = last.index + last[0].length;
  return readme.slice(0, end) + missing.join("") + readme.slice(end);
}

function exportMirror(name) {
  const source = path.join(grokRoot, name);
  const target = path.join(mirrorRoot, name);
  fs.rmSync(target, { recursive: true, force: true });
  fs.cpSync(source, target, {
    recursive: true,
    filter: (file) => path.basename(file) !== ".DS_Store",
  });

  const cursor = readJson(path.join(outRoot, "cursor", name, ".cursor-plugin", "plugin.json"));
  if (!cursor.displayName) throw new Error(`${name}: the Cursor manifest has no displayName`);
  const manifest = {
    ...readJson(path.join(source, ".grok-plugin", "plugin.json")),
    repository: `${ORG_URL}/${name}`,
  };
  writeJson(path.join(target, ".grok-plugin", "plugin.json"), manifest);
  const { name: id, ...rest } = manifest;
  writeJson(path.join(target, ".plugin", "plugin.json"), {
    name: id,
    displayName: cursor.displayName,
    ...rest,
  });

  const readme = path.join(target, "README.md");
  fs.writeFileSync(readme, mirrorReadme(completeSkillTable(fs.readFileSync(readme, "utf8"), target), name));
  fs.copyFileSync(path.join(repoRoot, "LICENSE"), path.join(target, "LICENSE"));
  return { target, version: manifest.version };
}

function pushMirror(name, { target, version }) {
  const work = fs.mkdtempSync(path.join(os.tmpdir(), `${name}-`));
  const git = (...args) => execFileSync("git", args, { cwd: work, encoding: "utf8" });
  try {
    git("clone", "--quiet", `git@github.com:loomascale/${name}.git`, ".");
    git("symbolic-ref", "HEAD", "refs/heads/main");
    for (const entry of fs.readdirSync(work)) {
      if (entry !== ".git") fs.rmSync(path.join(work, entry), { recursive: true, force: true });
    }
    fs.cpSync(target, work, { recursive: true });
    git("add", "--all");
    if (!git("status", "--porcelain").trim()) return "unchanged";
    git("commit", "--quiet", "-m", `Release ${name} ${version}`, ...trailer);
    git("push", "--quiet", "origin", "HEAD:main");
    return "pushed";
  } finally {
    fs.rmSync(work, { recursive: true, force: true });
  }
}

const args = process.argv.slice(2);
const push = args.includes("--push");
const names = args.filter((arg) => arg !== "--push");
const unknown = names.filter((name) => !allNames.includes(name));
if (unknown.length) throw new Error(`Unknown plugin: ${unknown.join(", ")}`);

for (const name of names.length ? names : allNames) {
  const mirror = exportMirror(name);
  console.log(`${name} ${mirror.version}: ${push ? pushMirror(name, mirror) : "exported"}`);
}
