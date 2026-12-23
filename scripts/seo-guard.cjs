/**
 * SEO stability guard. Runs automatically after every build (postbuild).
 *
 * Compares the freshly built pages with seo-baseline.json (the last approved
 * state of the site) and reports, BEFORE anything is uploaded:
 *   - removed pages: a URL that existed before is gone (needs a 301 in web.config)
 *   - changed title, H1, canonical or robots tag on any existing page
 *   - protected pages (scripts/seo-protected.json) whose description or main
 *     text changed noticeably
 *   - new pages (fine: new content is welcome)
 *
 * Google treats frequent changes to titles, headings, URLs and main text of
 * ranking pages as instability. New blog posts and small fixes are fine.
 *
 * Usage:
 *   node scripts/seo-guard.cjs            report only, never fails the build
 *   node scripts/seo-guard.cjs --strict   exit 1 if something needs attention
 *   node scripts/seo-guard.cjs --accept   save the current build as the new baseline
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const root = path.resolve(__dirname, "..");
const build = path.join(root, "build");
const baselineFile = path.join(root, "seo-baseline.json");
const protectedCfg = JSON.parse(fs.readFileSync(path.join(__dirname, "seo-protected.json"), "utf8"));
const PROTECTED = new Set(protectedCfg.pages);
const args = new Set(process.argv.slice(2));

const decode = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
const stripTags = (s) => decode(s.replace(/<[^>]+>/g, " "));
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`, "i"));
  return m ? decode(m[1]) : "";
};
const findTag = (html, re) => (html.match(re) || [""])[0];

function readPage(file) {
  const html = fs.readFileSync(file, "utf8");
  const title = stripTags((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || ["", ""])[1]);
  const metaDesc = findTag(html, /<meta[^>]*name="description"[^>]*>/i);
  const metaRobots = findTag(html, /<meta[^>]*name="robots"[^>]*>/i);
  const canonical = findTag(html, /<link[^>]*rel="canonical"[^>]*>/i);
  const h1 = stripTags((html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i) || ["", ""])[1]);

  // Main text: the page body without scripts, styles, header, nav and footer.
  let body = (html.match(/<body[^>]*>([\s\S]*)<\/body>/i) || ["", html])[1];
  body = body.replace(/<(script|style|noscript|svg|header|nav|footer)\b[\s\S]*?<\/\1>/gi, " ");
  const text = stripTags(body);

  return {
    title,
    description: attr(metaDesc, "content"),
    h1,
    canonical: attr(canonical, "href"),
    robots: attr(metaRobots, "content"),
    words: text ? text.split(" ").length : 0,
    textHash: crypto.createHash("sha1").update(text).digest("hex").slice(0, 12),
    text,
  };
}

function collectPages() {
  const pages = {};
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!["static", "pdfs", "blog-images"].includes(entry.name)) walk(full);
      } else if (entry.name === "index.html") {
        const rel = path.relative(build, path.dirname(full)).split(path.sep).join("/");
        pages[rel ? `/${rel}` : "/"] = readPage(full);
      }
    }
  };
  walk(build);
  return pages;
}

// Share of 5-word phrases two texts have in common (1 = identical).
function similarity(a, b) {
  const shingles = (t) => {
    const w = t.toLowerCase().split(" ");
    const set = new Set();
    for (let i = 0; i + 5 <= w.length; i++) set.add(w.slice(i, i + 5).join(" "));
    return set;
  };
  const A = shingles(a);
  const B = shingles(b);
  if (!A.size && !B.size) return 1;
  let common = 0;
  for (const s of A) if (B.has(s)) common++;
  return common / (A.size + B.size - common);
}

// Does web.config (or redirects.json) send this removed URL somewhere?
function redirectFor(route) {
  const rel = route.replace(/^\//, "");
  const config = fs.readFileSync(path.join(root, "public", "web.config"), "utf8");
  for (const rule of config.match(/<rule\b[\s\S]*?<\/rule>/g) || []) {
    // Rules with conditions (https/www, file exists) or {R:1} back-references are
    // generic plumbing, not a redirect for one specific page.
    if (/<conditions\b/.test(rule)) continue;
    const match = rule.match(/<match\s+url="([^"]+)"/);
    const actionTag = (rule.match(/<action\b[^>]*>/) || [""])[0];
    const type = attr(actionTag, "type");
    const url = attr(actionTag, "url");
    if (!match || !["Redirect", "CustomResponse"].includes(type) || url.includes("{R:")) continue;
    try {
      if (new RegExp(match[1], "i").test(rel)) return url || `HTTP ${attr(actionTag, "statusCode")}`;
    } catch (e) {
      /* pattern not valid in JS: skip */
    }
  }
  const merges = JSON.parse(fs.readFileSync(path.join(root, "src/data/redirects.json"), "utf8")).merges || [];
  const merge = merges.find((m) => m.enabled && m.from === route);
  return merge ? merge.to : null;
}

function accept() {
  const current = collectPages();
  const saved = {};
  for (const [route, p] of Object.entries(current)) {
    const { text, ...rest } = p;
    saved[route] = PROTECTED.has(route) ? { ...rest, text } : rest;
  }
  fs.writeFileSync(
    baselineFile,
    JSON.stringify({ acceptedAt: new Date().toISOString().slice(0, 10), pages: saved }, null, 1) + "\n"
  );
  return Object.keys(saved).length;
}

// Compare the build with the baseline. Returns plain data; printing is up to the caller.
function compare() {
  const current = collectPages();
  if (!fs.existsSync(baselineFile)) return { noBaseline: true, pageCount: Object.keys(current).length };
  const baseline = JSON.parse(fs.readFileSync(baselineFile, "utf8"));
  const before = baseline.pages;
  const attention = [];
  const info = [];
  const textChanged = [];

  const added = Object.keys(current).filter((r) => !before[r]);
  const removed = Object.keys(before)
    .filter((r) => !current[r])
    .map((route) => ({ route, target: redirectFor(route) }));

  for (const { route, target } of removed) {
    if (target) info.push(`removed, redirected to ${target}: ${route}`);
    else attention.push(`REMOVED with no redirect: ${route} (add a 301 in public/web.config or restore the page)`);
  }

  for (const [route, now] of Object.entries(current)) {
    const was = before[route];
    if (!was) continue;
    const isProtected = PROTECTED.has(route);
    const tag = isProtected ? " [protected]" : "";
    for (const field of ["title", "h1", "canonical", "robots"]) {
      if ((was[field] || "") !== (now[field] || "")) {
        attention.push(`${field} changed on ${route}${tag}\n      was: ${was[field] || "(none)"}\n      now: ${now[field] || "(none)"}`);
      }
    }
    if ((was.description || "") !== (now.description || "")) {
      (isProtected ? attention : info).push(`description changed on ${route}${tag}`);
    }
    if (was.textHash !== now.textHash) {
      textChanged.push(route);
      if (isProtected && was.text) {
        const sim = similarity(was.text, now.text);
        const msg = `main text changed on ${route}${tag}: ${Math.round((1 - sim) * 100)}% different, ${was.words} -> ${now.words} words`;
        (sim < 0.8 ? attention : info).push(msg);
      }
    }
  }
  return {
    baselineDate: baseline.acceptedAt,
    pageCount: Object.keys(current).length,
    added,
    removed,
    textChanged,
    attention,
    info,
    freezeUntil: protectedCfg.freezeUntil,
  };
}

module.exports = { compare, accept, PROTECTED };

if (require.main === module) {
  if (process.env.SKIP_SEO_GUARD) process.exit(0);
  if (!fs.existsSync(build)) {
    console.log("SEO guard: no build folder, skipped.");
    process.exit(0);
  }
  if (args.has("--accept") || !fs.existsSync(baselineFile)) {
    const n = accept();
    console.log(`SEO guard: baseline saved with ${n} pages (seo-baseline.json). Commit it.`);
    process.exit(0);
  }
  const r = compare();
  const quiet = r.textChanged.filter((route) => !PROTECTED.has(route)).length;
  console.log(`\nSEO guard: ${r.pageCount} pages compared with the baseline of ${r.baselineDate}.`);
  if (r.added.length) console.log(`  New pages (${r.added.length}): ${r.added.join(", ")}`);
  for (const line of r.info) console.log(`  info: ${line}`);
  if (quiet) console.log(`  info: text changed on ${quiet} page(s) (normal after adding content)`);
  if (r.attention.length) {
    console.log(`\n  ${r.attention.length} change(s) need a decision before you upload:`);
    for (const line of r.attention) console.log(`  ! ${line}`);
    console.log(`\n  Protected pages are frozen until ${r.freezeUntil} (scripts/seo-protected.json).`);
    console.log("  npm run deploy will ask whether to publish them. Without it: npm run seo:accept\n");
  } else {
    console.log("  No changes to existing titles, headings, URLs or protected pages. Safe to upload.\n");
  }
  process.exit(args.has("--strict") && r.attention.length ? 1 : 0);
}
