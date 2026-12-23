/**
 * Plan B: upload only what changed, by hand in FileZilla.
 * Normally use npm run deploy, which uploads by itself and uses this file's functions.
 *
 *   npm run build
 *   npm run deploy:package     -> deploy-upload/ holds only new or changed files
 *   (upload with FileZilla, see deploy-upload/HOW-TO-UPLOAD.txt)
 *   npm run deploy:done        -> records what is now live
 *
 * deploy-upload/1-upload-first/   scripts, styles, images, PDFs (new file names)
 * deploy-upload/2-upload-second/  HTML pages, sitemap, robots, llms.txt, web.config
 * Upload folder 1 before folder 2, so no page ever points to a script that is
 * not on the server yet.
 *
 * What counts as "live" comes from .deploy/last-deployed.json, written by
 * deploy:done. With no record yet (first run), or with --compare-live, each
 * file is compared with https://qllmsoft.com itself.
 * Source maps (*.map) are never packaged.
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const https = require("https");

const root = path.resolve(__dirname, "..");
const build = path.join(root, "build");
const outDir = path.join(root, "deploy-upload");
const stateDir = process.env.DEPLOY_STATE_DIR || path.join(root, ".deploy");
const recordFile = path.join(stateDir, "last-deployed.json");
const SITE = "https://qllmsoft.com";
const args = new Set(process.argv.slice(2));

const sha1 = (buf) => crypto.createHash("sha1").update(buf).digest("hex");
const toPosix = (p) => p.split(path.sep).join("/");

function listBuild() {
  const files = {};
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      // react-snap also "renders" PDF links into folders like pdfs/x.pdf/index.html: junk, skip.
      if (entry.isDirectory()) {
        if (!/\.pdf$/i.test(entry.name)) walk(full);
      } else if (!entry.name.endsWith(".map")) files[toPosix(path.relative(build, full))] = full;
    }
  };
  walk(build);
  return files;
}

// Pages and site config go second; everything else first.
const isSecond = (rel) =>
  rel.endsWith(".html") || ["sitemap.xml", "robots.txt", "llms.txt", "web.config", "manifest.json", "asset-manifest.json"].includes(rel);

// The address the live server answers for a build file.
function liveUrl(rel) {
  if (rel === "index.html") return `${SITE}/`;
  if (rel.endsWith("/index.html")) return `${SITE}/${encodeURI(rel.slice(0, -"/index.html".length))}`;
  return `${SITE}/${encodeURI(rel)}`;
}

function request(method, url) {
  return new Promise((resolve) => {
    const req = https.request(url, { method, headers: { "User-Agent": "qllmsoft-deploy-check" }, timeout: 30000 }, (res) => {
      const chunks = [];
      res.on("data", (c) => method === "GET" && chunks.push(c));
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) }));
    });
    req.on("timeout", () => req.destroy());
    req.on("error", () => resolve({ status: 0, headers: {}, body: Buffer.alloc(0) }));
    req.end();
  });
}

// Is this exact file already on the live site?
async function isLive(rel, full) {
  const local = fs.readFileSync(full);
  const hashedAsset = /^static\//.test(rel); // file names contain a content hash
  const big = local.length > 2 * 1024 * 1024; // PDFs: compare size, do not download
  if (hashedAsset || big) {
    const res = await request("HEAD", liveUrl(rel));
    const type = String(res.headers["content-type"] || "");
    // A missing file falls back to the HTML app shell, so HTML here means "not there".
    if (res.status !== 200 || (type.includes("text/html") && !rel.endsWith(".html"))) return false;
    return Number(res.headers["content-length"]) === local.length;
  }
  const res = await request("GET", liveUrl(rel));
  return res.status === 200 && sha1(res.body) === sha1(local);
}

async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: limit }, async () => {
      while (next < items.length) {
        const i = next++;
        out[i] = await fn(items[i], i);
      }
    })
  );
  return out;
}

// Record the current build as what is live on the server.
function recordDeployed(files = listBuild()) {
  const record = { deployedAt: new Date().toISOString(), files: {} };
  for (const [rel, full] of Object.entries(files)) record.files[rel] = sha1(fs.readFileSync(full));
  fs.mkdirSync(path.dirname(recordFile), { recursive: true });
  fs.writeFileSync(recordFile, JSON.stringify(record, null, 1));
  return Object.keys(record.files).length;
}

// Which build files differ from what is live?
async function findChanges({ compareLive = false, onLiveCheck } = {}) {
  if (!fs.existsSync(build)) throw new Error("No build folder. Run npm run build first.");
  const files = listBuild();
  const useLive = compareLive || !fs.existsSync(recordFile);
  const record = useLive ? null : JSON.parse(fs.readFileSync(recordFile, "utf8"));
  const rels = Object.keys(files).sort();
  let changed;
  if (useLive) {
    if (onLiveCheck) onLiveCheck(rels.length);
    const live = await mapLimit(rels, 8, (rel) => isLive(rel, files[rel]));
    changed = rels.filter((rel, i) => !live[i]);
  } else {
    changed = rels.filter((rel) => record.files[rel] !== sha1(fs.readFileSync(files[rel])));
  }
  const gone = record ? Object.keys(record.files).filter((rel) => !files[rel]) : [];
  const bytes = changed.reduce((n, rel) => n + fs.statSync(files[rel]).size, 0);
  return {
    files,
    total: rels.length,
    changed,
    first: changed.filter((r) => !isSecond(r)),
    second: changed.filter(isSecond),
    gonePages: gone.filter(isSecond),
    goneAssets: gone.filter((rel) => !isSecond(rel)),
    bytes,
    lastDeployedAt: record ? record.deployedAt : null,
  };
}

async function main() {
  if (args.has("--done")) {
    if (!fs.existsSync(build)) throw new Error("No build folder. Run npm run build first.");
    console.log(`Recorded ${recordDeployed()} files as live. Next time only changes are packaged.`);
    return;
  }

  const ch = await findChanges({
    compareLive: args.has("--compare-live"),
    onLiveCheck: (n) => console.log(`Comparing ${n} files with ${SITE} (first run, takes a minute)...`),
  });
  const { files, changed, gonePages, goneAssets, bytes } = ch;

  fs.rmSync(outDir, { recursive: true, force: true });
  for (const rel of changed) {
    const dest = path.join(outDir, isSecond(rel) ? "2-upload-second" : "1-upload-first", ...rel.split("/"));
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(files[rel], dest);
  }

  const lines = [
    `Deploy package made ${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC`,
    `${changed.length} of ${ch.total} files changed (${(bytes / 1024 / 1024).toFixed(1)} MB).`,
    "",
    "Easier: npm run deploy uploads all of this for you. To upload by hand instead:",
    "In FileZilla, open the site root on the server (the folder that holds index.html and web.config).",
    `1. Upload everything INSIDE 1-upload-first (${ch.first.length} files). Choose "Overwrite" if asked.`,
    `2. Then upload everything INSIDE 2-upload-second (${ch.second.length} files). Choose "Overwrite" if asked.`,
    "3. Back in VS Code, run: npm run deploy:done",
    "",
  ];
  if (gonePages.length) {
    lines.push("Delete these from the server now (the pages were removed; old copies would keep serving):");
    gonePages.forEach((r) => lines.push(`   ${r}`));
    lines.push("");
  }
  if (goneAssets.length) {
    lines.push("Old scripts, styles and images no longer used. Delete them in a week or so, not today");
    lines.push("(browsers and Google may still have pages cached that point to them):");
    goneAssets.forEach((r) => lines.push(`   ${r}`));
    lines.push("");
  }
  lines.push("If static/js or static/css on the server has .map files, delete them: they expose the source code.");

  if (changed.length) {
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "HOW-TO-UPLOAD.txt"), lines.join("\r\n") + "\r\n");
  }
  console.log(changed.length ? lines.join("\n") : "Nothing changed since the last deploy. Nothing to upload.");
}

module.exports = { SITE, build, outDir, listBuild, isSecond, liveUrl, request, sha1, findChanges, recordDeployed };

if (require.main === module) {
  main().catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
}
