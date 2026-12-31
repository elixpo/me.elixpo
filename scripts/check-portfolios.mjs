// Validate portfolio folders under content/ and their referenced assets under public/.
//
// Usage:
//   node scripts/check-portfolios.mjs
//   node scripts/check-portfolios.mjs --all
//   node scripts/check-portfolios.mjs --base <git-ref>
//   node scripts/check-portfolios.mjs <slug...>

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const SLUG_PATTERN = /^[a-z]+$/;
const REQUIRED_PROFILE_FIELDS = ["name", "siteName", "siteDescription"];
const IMAGE_EXTENSIONS_RE = /\.(?:webp|png|jpe?g|gif|svg|avif|bmp|ico)$/i;
const LOCAL_PATH_PREFIX_RE = /^(?:\/assets\/|assets\/|public\/|\/images\/|\.\/|\.\.\/)/i;

// Fields that always store local portfolio images under public/ (never external URLs).
const LOCAL_ONLY_IMAGE_KEYS = new Set([
  "portrait",
  "portraitimage",
  "heroimage",
  "contactimage",
  "image",
  "avatar",
  "coverimage",
  "thumbnail",
]);
const LOCAL_ONLY_IMAGE_ARRAY_KEYS = new Set(["images", "gallery"]);
const LOCAL_ONLY_IMAGE_KEY_SUFFIX_RE = /(?:image|portrait|photo|avatar|thumbnail|cover)$/i;

// Non-image navigation/link fields (only checked if they look like /assets/ paths or image files).
const LINK_KEYS = new Set(["href", "url", "link", "home", "allprojectsurl"]);

// Fields that intentionally permit external http(s):// image URLs on existing portfolios.
const EXTERNAL_IMAGE_URL_FIELDS = new Set(["ownerlogo", "src"]);

function toPosix(value) {
  return value.replace(/\\/g, "/");
}

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isHttpUrl(value) {
  return /^https?:\/\//i.test(value);
}

function formatKeyPath(parts) {
  let out = "";
  for (const part of parts) {
    if (typeof part === "number") {
      out += `[${part}]`;
    } else if (out) {
      out += `.${part}`;
    } else {
      out = part;
    }
  }
  return out || "(root)";
}

function collectJsonFiles(dir, prefix = "") {
  const results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    const relPath = prefix ? `${prefix}/${entry.name}` : entry.name;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectJsonFiles(fullPath, relPath));
    } else if (entry.isFile() && entry.name.endsWith(".json")) {
      results.push({ relPath, fullPath });
    }
  }
  return results;
}

/**
 * Resolve a relative segment list under baseDir with case-sensitive segment matching
 * so Windows local checks catch casing mismatches before Linux CI runs.
 */
function checkCaseSensitivePublicFile(publicDir, assetPath) {
  const trimmed = assetPath.replace(/^\/+/, "");
  if (!trimmed) return { exists: false, isFile: false, reason: "path is empty" };

  const segments = trimmed.split("/");
  if (segments.some((seg) => !seg || seg === "." || seg === "..")) {
    return { exists: false, isFile: false, reason: "path contains invalid segments" };
  }

  let current = publicDir;
  for (let i = 0; i < segments.length; i += 1) {
    const segment = segments[i];
    if (!fs.existsSync(current)) {
      return { exists: false, isFile: false };
    }
    const entries = fs.readdirSync(current, { withFileTypes: true });
    const match = entries.find((entry) => entry.name === segment);
    if (!match) {
      return { exists: false, isFile: false };
    }
    current = path.join(current, segment);
    if (i < segments.length - 1 && !match.isDirectory()) {
      return { exists: false, isFile: false };
    }
  }

  const stat = fs.statSync(current);
  return { exists: true, isFile: stat.isFile() };
}

function classifyStringValue(value, pathParts) {
  const lastProp = [...pathParts].reverse().find((part) => typeof part === "string") || "";
  const lastPropLower = lastProp.toLowerCase();
  const inArray = typeof pathParts[pathParts.length - 1] === "number";

  if (EXTERNAL_IMAGE_URL_FIELDS.has(lastPropLower) && isHttpUrl(value)) {
    return null;
  }

  const isLocalOnlyField =
    (!inArray &&
      (LOCAL_ONLY_IMAGE_KEYS.has(lastPropLower) ||
        (LOCAL_ONLY_IMAGE_KEY_SUFFIX_RE.test(lastProp) && lastPropLower !== "banner"))) ||
    (inArray && LOCAL_ONLY_IMAGE_ARRAY_KEYS.has(lastPropLower));

  if (isLocalOnlyField) {
    return { kind: "required-local-image" };
  }

  if (LINK_KEYS.has(lastPropLower)) {
    const clean = value.split(/[?#]/, 1)[0];
    if (LOCAL_PATH_PREFIX_RE.test(clean) || (!isHttpUrl(value) && IMAGE_EXTENSIONS_RE.test(clean))) {
      return { kind: "local-image-candidate" };
    }
    return null;
  }

  if (isHttpUrl(value) || /^mailto:/i.test(value) || value.startsWith("#") || value.startsWith("//")) {
    return null;
  }

  const clean = value.split(/[?#]/, 1)[0];
  if (LOCAL_PATH_PREFIX_RE.test(clean)) {
    return { kind: "local-image-candidate" };
  }

  if (clean.startsWith("/") && /\.[a-z0-9]{2,5}$/i.test(clean)) {
    return { kind: "local-image-candidate" };
  }

  if (!/\s/.test(clean) && IMAGE_EXTENSIONS_RE.test(clean)) {
    return { kind: "local-image-candidate" };
  }

  return null;
}

function collectImageReferences(data, pathParts = [], refs = []) {
  if (typeof data === "string") {
    const classification = classifyStringValue(data, pathParts);
    if (classification) {
      refs.push({
        keyPath: formatKeyPath(pathParts),
        value: data,
        kind: classification.kind,
      });
    }
    return refs;
  }

  if (Array.isArray(data)) {
    for (let i = 0; i < data.length; i += 1) {
      collectImageReferences(data[i], [...pathParts, i], refs);
    }
    return refs;
  }

  if (isPlainObject(data)) {
    for (const [key, val] of Object.entries(data)) {
      collectImageReferences(val, [...pathParts, key], refs);
    }
  }

  return refs;
}

function validateImageReference({ slug, relJsonPath, keyPath, value, publicDir, errors }) {
  const prefix = `content/${slug}/${relJsonPath} (${keyPath})`;
  const trimmed = value.trim();

  if (!trimmed) {
    errors.push(`${prefix}: image path is empty. Set a WebP path under public/, e.g. "/assets/${slug}/about/portrait.webp".`);
    return;
  }

  if (isHttpUrl(trimmed) || trimmed.startsWith("//")) {
    errors.push(
      `${prefix}: image "${trimmed}" must be a local .webp file under public/ (starting with "/assets/${slug}/..."), not an external URL.`,
    );
    return;
  }

  const cleanPath = trimmed.split(/[?#]/, 1)[0];

  if (!cleanPath.startsWith("/")) {
    const suggestion = cleanPath.replace(/^public\//i, "").replace(/^\/+/, "");
    errors.push(
      `${prefix}: image path "${trimmed}" must start with "/" (relative to public/), e.g. "/${suggestion}".`,
    );
    return;
  }

  if (cleanPath.toLowerCase().startsWith("/public/")) {
    errors.push(
      `${prefix}: image path "${trimmed}" should not include "/public/" — use "/${cleanPath.slice("/public/".length)}" instead.`,
    );
    return;
  }

  if (!cleanPath.endsWith(".webp")) {
    errors.push(`${prefix}: image "${trimmed}" must be a .webp file.`);
  }

  const check = checkCaseSensitivePublicFile(publicDir, cleanPath);
  if (check.reason) {
    errors.push(`${prefix}: invalid image path "${trimmed}" (${check.reason}).`);
    return;
  }
  if (!check.exists || !check.isFile) {
    errors.push(`${prefix}: image "${trimmed}" does not exist at public/${cleanPath.replace(/^\/+/, "")}.`);
  }
}

function runGit(rootDir, args) {
  return execFileSync("git", args, {
    cwd: rootDir,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();
}

function getChangedEntriesSinceBase(rootDir, baseRef, includeWorkingTree) {
  const changed = new Map();

  const record = (filePath, status) => {
    const normalized = toPosix(filePath.trim().replace(/^"(.*)"$/, "$1"));
    if (!normalized) return;
    const prev = changed.get(normalized);
    if (!prev || status !== "D") {
      changed.set(normalized, status);
    }
  };

  let diffOutput = "";
  try {
    diffOutput = runGit(rootDir, ["diff", "--name-status", "--no-renames", `${baseRef}...HEAD`]);
  } catch {
    diffOutput = runGit(rootDir, ["diff", "--name-status", "--no-renames", baseRef, "HEAD"]);
  }

  for (const line of diffOutput.split(/\r?\n/)) {
    if (!line) continue;
    const tab = line.indexOf("\t");
    if (tab === -1) continue;
    record(line.slice(tab + 1), line.slice(0, tab).trim().charAt(0));
  }

  if (includeWorkingTree) {
    const statusOutput = runGit(rootDir, ["status", "--porcelain", "--untracked-files=all"]);
    for (const line of statusOutput.split(/\r?\n/)) {
      if (!line) continue;
      const code = line.slice(0, 2);
      const rawEntry = line.slice(3);
      if (rawEntry.includes(" -> ")) {
        const [oldPath, newPath] = rawEntry.split(" -> ").map((p) => p.replace(/^"(.*)"$/, "$1"));
        record(oldPath, "D");
        record(newPath, "M");
        continue;
      }
      const rawPath = rawEntry.replace(/^"(.*)"$/, "$1");
      const status = code.includes("D") ? "D" : "M";
      record(rawPath, status);
    }
  }

  return changed;
}

function resolveTargetSlugs({ rootDir, contentDir, slugs, baseRef, includeWorkingTree }) {
  if (slugs && slugs.length > 0) {
    return { targetSlugs: [...new Set(slugs)], portfolioOrderChanged: false, mode: "explicit" };
  }

  if (baseRef) {
    const changed = getChangedEntriesSinceBase(rootDir, baseRef, includeWorkingTree);
    const targetSlugs = new Set();
    let portfolioOrderChanged = false;

    for (const [filePath, status] of changed.entries()) {
      if (filePath === "content/portfolio-order.json") {
        portfolioOrderChanged = true;
        continue;
      }

      const contentMatch = filePath.match(/^content\/([^/]+)\//);
      if (contentMatch) {
        const slug = contentMatch[1];
        const slugDir = path.join(contentDir, slug);
        if (fs.existsSync(slugDir) && fs.statSync(slugDir).isDirectory()) {
          targetSlugs.add(slug);
        }
        continue;
      }

      const assetMatch = filePath.match(/^public\/assets\/([^/]+)\//);
      if (assetMatch) {
        const slug = assetMatch[1];
        if (slug === "shared") continue;
        const slugContentDir = path.join(contentDir, slug);
        const slugAssetDir = path.join(rootDir, "public", "assets", slug);
        const contentExists = fs.existsSync(slugContentDir) && fs.statSync(slugContentDir).isDirectory();
        const activeAssetEdit = status !== "D" && fs.existsSync(slugAssetDir);
        if (contentExists || activeAssetEdit) {
          targetSlugs.add(slug);
        }
      }
    }

    return {
      targetSlugs: [...targetSlugs].sort(),
      portfolioOrderChanged,
      mode: "diff",
    };
  }

  if (!fs.existsSync(contentDir)) {
    return { targetSlugs: [], portfolioOrderChanged: false, mode: "all" };
  }

  const allDirs = fs
    .readdirSync(contentDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  return { targetSlugs: allDirs, portfolioOrderChanged: true, mode: "all" };
}

export function checkPortfolios({
  rootDir = process.cwd(),
  slugs = null,
  baseRef = null,
  includeWorkingTree = true,
} = {}) {
  const contentDir = path.join(rootDir, "content");
  const publicDir = path.join(rootDir, "public");
  const errors = [];

  const { targetSlugs, portfolioOrderChanged, mode } = resolveTargetSlugs({
    rootDir,
    contentDir,
    slugs,
    baseRef,
    includeWorkingTree,
  });

  if (targetSlugs.length === 0 && !portfolioOrderChanged) {
    return { checkedSlugs: [], errors: [], mode };
  }

  // Parse content/portfolio-order.json once when checking portfolios or order updates.
  const orderFilePath = path.join(contentDir, "portfolio-order.json");
  let portfolioOrder = null;
  if (!fs.existsSync(orderFilePath)) {
    errors.push("content/portfolio-order.json: file is missing.");
  } else {
    try {
      const parsedOrder = JSON.parse(fs.readFileSync(orderFilePath, "utf8"));
      if (!Array.isArray(parsedOrder) || parsedOrder.some((item) => typeof item !== "string" || !item.trim())) {
        errors.push("content/portfolio-order.json: must be a JSON array of non-empty slug strings.");
      } else {
        portfolioOrder = parsedOrder;
      }
    } catch (error) {
      errors.push(`content/portfolio-order.json: invalid JSON — ${error.message}`);
    }
  }

  for (const slug of targetSlugs) {
    // 1. Slug must be lowercase letters only.
    if (!SLUG_PATTERN.test(slug)) {
      errors.push(`content/${slug}: invalid slug "${slug}" — folder name must be lowercase letters only (a-z).`);
    }

    // 2. Slug must be listed in content/portfolio-order.json.
    if (portfolioOrder && !portfolioOrder.includes(slug)) {
      errors.push(
        `content/portfolio-order.json: slug "${slug}" is not listed. Add "${slug}" to content/portfolio-order.json.`,
      );
    }

    // 3. Portfolio landing card image must exist.
    const landingCardPath = `/assets/${slug}/about/landing-card.webp`;
    const landingCardCheck = checkCaseSensitivePublicFile(publicDir, landingCardPath);
    if (!landingCardCheck.exists || !landingCardCheck.isFile) {
      errors.push(
        `public/assets/${slug}/about/landing-card.webp: missing required portfolio card image.`,
      );
    }

    const slugDir = path.join(contentDir, slug);
    if (!fs.existsSync(slugDir) || !fs.statSync(slugDir).isDirectory()) {
      errors.push(`content/${slug}: portfolio folder does not exist.`);
      continue;
    }

    // 4. Every .json file in content/<slug>/ must parse.
    const jsonFiles = collectJsonFiles(slugDir);
    let profileParsed = null;
    let profileExists = false;

    for (const { relPath, fullPath } of jsonFiles) {
      let data;
      try {
        data = JSON.parse(fs.readFileSync(fullPath, "utf8"));
      } catch (error) {
        errors.push(`content/${slug}/${relPath}: invalid JSON — ${error.message}`);
        continue;
      }

      if (relPath === "profile.json") {
        profileExists = true;
        profileParsed = data;
      }

      // 5. Every image path in the JSON files points to an existing .webp file under public/.
      const refs = collectImageReferences(data);
      for (const ref of refs) {
        validateImageReference({
          slug,
          relJsonPath: relPath,
          keyPath: ref.keyPath,
          value: ref.value,
          publicDir,
          errors,
        });
      }
    }

    // 6. profile.json must exist and have name, siteName, and siteDescription.
    const profileFilePath = path.join(slugDir, "profile.json");
    if (!fs.existsSync(profileFilePath) || !fs.statSync(profileFilePath).isFile()) {
      errors.push(`content/${slug}/profile.json: missing required file.`);
    } else if (profileExists) {
      if (!isPlainObject(profileParsed)) {
        errors.push(`content/${slug}/profile.json: must be a JSON object with name, siteName, and siteDescription.`);
      } else {
        for (const field of REQUIRED_PROFILE_FIELDS) {
          if (typeof profileParsed[field] !== "string" || !profileParsed[field].trim()) {
            errors.push(`content/${slug}/profile.json: missing or empty required field "${field}".`);
          }
        }
      }
    }
  }

  return { checkedSlugs: targetSlugs, errors, mode };
}

function parseCliArgs(argv) {
  let baseRef = null;
  let all = false;
  let includeWorkingTree = true;
  const slugs = [];

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      return { help: true };
    }
    if (arg === "--all") {
      all = true;
      continue;
    }
    if (arg === "--no-working-tree") {
      includeWorkingTree = false;
      continue;
    }
    if (arg === "--base") {
      const value = argv[i + 1];
      if (!value) {
        throw new Error("--base requires a git ref or SHA argument");
      }
      baseRef = value;
      i += 1;
      continue;
    }
    if (arg.startsWith("--base=")) {
      baseRef = arg.slice("--base=".length);
      if (!baseRef) {
        throw new Error("--base requires a git ref or SHA argument");
      }
      continue;
    }
    if (arg.startsWith("-")) {
      throw new Error(`Unknown flag: ${arg}`);
    }
    slugs.push(arg);
  }

  if (all && baseRef) {
    throw new Error("--all and --base cannot be used together");
  }

  return { help: false, baseRef, slugs, includeWorkingTree };
}

function printUsage() {
  console.log(`Usage:
  node scripts/check-portfolios.mjs [--all]
  node scripts/check-portfolios.mjs --base <git-ref> [--no-working-tree]
  node scripts/check-portfolios.mjs <slug...>`);
}

function main() {
  let options;
  try {
    options = parseCliArgs(process.argv.slice(2));
  } catch (error) {
    console.error(`Error: ${error.message}`);
    printUsage();
    process.exit(2);
  }

  if (options.help) {
    printUsage();
    return;
  }

  const result = checkPortfolios({
    rootDir: process.cwd(),
    slugs: options.slugs,
    baseRef: options.baseRef,
    includeWorkingTree: options.includeWorkingTree,
  });

  if (result.errors.length > 0) {
    console.error(`Portfolio check failed (${result.errors.length} problem${result.errors.length === 1 ? "" : "s"}):`);
    for (const err of result.errors) {
      console.error(`- ${err}`);
    }
    process.exit(1);
  }

  if (result.checkedSlugs.length === 0) {
    console.log("Portfolio check passed: no portfolio folders changed.");
    return;
  }

  console.log(
    `Portfolio check passed (${result.checkedSlugs.length} portfolio${result.checkedSlugs.length === 1 ? "" : "s"}: ${result.checkedSlugs.join(", ")}).`,
  );
}

const isEntrypoint =
  process.argv[1] &&
  pathToFileURL(fs.realpathSync(process.argv[1])).href === import.meta.url;

if (isEntrypoint) {
  main();
}
