/**
 * Builds public/sitemap.xml AND the react-snap prerender list from one route
 * list, so the two can never drift apart again (SEO plan, Priority 4).
 *
 * Routes come from:
 *   - static <Route path="..."> entries in src/App.js (redirect routes skipped)
 *   - src/data/guidePages.jsx (landing pages and guides)
 *   - the real keys of the blogPostsData object (parsed, not regex-matched:
 *     a regex once picked up `"sdk": {` from a code sample and published a
 *     phantom /blog/sdk URL)
 *   - project slugs in src/data/mock.js
 *
 * Excluded from the sitemap: merged URLs (src/data/redirects.json, 301 in
 * web.config), legacy redirects, and noindex pages. Noindex pages are still
 * prerendered so their robots tag is in the raw HTML.
 *
 * lastmod: the date a page's content last changed. Kept from the existing
 * sitemap unless the page's own source file changed later (last git commit,
 * or today if it has uncommitted edits). Blog posts use dateModified/date.
 * It is never bumped for every URL on every build.
 */
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");
const parser = require("@babel/parser");
const traverse = require("@babel/traverse").default;

const projectRoot = path.resolve(__dirname, "..");
const siteUrl = "https://qllmsoft.com";
const read = (rel) => fs.readFileSync(path.join(projectRoot, rel), "utf8");
const parse = (rel) =>
  parser.parse(read(rel), { sourceType: "module", plugins: ["jsx"], errorRecovery: true });

const today = new Date().toISOString().slice(0, 10);
const redirects = JSON.parse(read("src/data/redirects.json"));
const mergedFrom = new Set(redirects.merges.filter((m) => m.enabled).map((m) => m.from));
const noindex = new Set(redirects.noindex);

// Legacy URLs that web.config redirects. Never list them.
const legacyRedirects = new Set([
  "/document-control-software",
  "/blog/outsource-software-development-to-pakistan",
  "/blog/ai-powered-software-solutions",
  "/blog/education-software-development-pakistan",
  "/blog/hire-angular-developers-pakistan",
  "/best-software-house-in-pakistan",
  "/website-development-cost-in-pakistan",
  "/top-software-house-in-pakistan",
  "/best-software-house-in-lalamusa",
  "/asp-net-core-development",
  "/csharp-desktop-application-development",
  "/scalable-ecommerce-development-for-smbs",
  "/resources",
]);

/* ── git helpers ─────────────────────────────────────────────── */
let dirty = new Set();
try {
  dirty = new Set(
    execSync("git status --porcelain", { cwd: projectRoot, encoding: "utf8" })
      .split(/\r?\n/)
      .filter(Boolean)
      .map((line) => line.slice(3).trim().replace(/^"|"$/g, ""))
  );
} catch {
  /* not a git checkout: fall back to existing dates only */
}
const fileDate = (rel) => {
  if (!rel) return null;
  if (dirty.has(rel)) return today;
  try {
    const d = execSync(`git log -1 --format=%cs -- "${rel}"`, { cwd: projectRoot, encoding: "utf8" }).trim();
    return d || null;
  } catch {
    return null;
  }
};
const maxDate = (...dates) => dates.filter(Boolean).sort().pop() || null;
const toIso = (value) => {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10);
};

/* ── existing sitemap entries (to keep their dates) ──────────── */
const sitemapPath = path.join(projectRoot, "public", "sitemap.xml");
const existing = new Map();
if (fs.existsSync(sitemapPath)) {
  for (const entry of fs.readFileSync(sitemapPath, "utf8").matchAll(/<url\b[^>]*>[\s\S]*?<\/url>/g)) {
    const loc = entry[0].match(/<loc>\s*([^<]+)\s*<\/loc>/);
    const mod = entry[0].match(/<lastmod>\s*([^<]+)\s*<\/lastmod>/);
    if (loc) existing.set(loc[1].trim(), mod ? mod[1].trim().slice(0, 10) : null);
  }
}

/* ── routes from App.js ──────────────────────────────────────── */
const appSource = read("src/App.js");
const componentFile = new Map();
for (const m of appSource.matchAll(/(?:const|import)\s+(\w+)\s*(?:=\s*lazy\(\s*\(\)\s*=>\s*import\(\s*|from\s*)["']\.\/([^"']+)["']/g)) {
  const base = m[2];
  const candidates = [`${base}.jsx`, `${base}.js`, base];
  const found = candidates.find((c) => fs.existsSync(path.join(projectRoot, "src", c)));
  if (found) componentFile.set(m[1], `src/${found}`);
}

const routes = new Map(); // route -> { source, date }
const add = (route, date) => {
  if (mergedFrom.has(route) || legacyRedirects.has(route)) return;
  routes.set(route, { date });
};

for (const m of appSource.matchAll(/<Route\b[\s\S]*?\/>/g)) {
  const tag = m[0];
  const p = tag.match(/\bpath="([^"]+)"/);
  if (!p) continue;
  const route = p[1];
  if (route.includes(":") || route.includes("*")) continue;
  if (/<Navigate\b/.test(tag)) {
    legacyRedirects.add(route);
    continue;
  }
  const comp = tag.match(/element=\{\s*(?:<>\s*)?<(\w+)/);
  add(route, fileDate(comp && componentFile.get(comp[1])));
}

/* ── guide and landing pages ─────────────────────────────────── */
const guideSource = read("src/data/guidePages.jsx");
const guideDate = fileDate("src/data/guidePages.jsx");
for (const m of guideSource.matchAll(/^\s{2}path: "(\/[^"]+)",$/gm)) add(m[1], guideDate);

/* ── blog posts (real object keys) ───────────────────────────── */
traverse(parse("src/data/blogPostsData.js"), {
  VariableDeclarator(p) {
    if (p.node.id.name !== "blogPostsData" || p.node.init?.type !== "ObjectExpression") return;
    for (const prop of p.node.init.properties) {
      const slug = prop.key?.value ?? prop.key?.name;
      if (!slug || prop.value.type !== "ObjectExpression") continue;
      const field = (name) => {
        const f = prop.value.properties.find((x) => (x.key?.name ?? x.key?.value) === name);
        return f && f.value.type === "StringLiteral" ? f.value.value : null;
      };
      add(`/blog/${slug}`, toIso(field("dateModified")) || toIso(field("date")));
    }
  },
});

/* ── project case studies ────────────────────────────────────── */
traverse(parse("src/data/mock.js"), {
  VariableDeclarator({ node }) {
    if (node.id.name !== "projectsData") return;
    for (const project of node.init.elements) {
      const slug = project.properties.find((pr) => pr.key.name === "slug")?.value.value;
      if (slug) add(`/projects/${slug}`, null);
    }
  },
});

/* ── write sitemap ───────────────────────────────────────────── */
const sitemapRoutes = [...routes.keys()].filter((r) => !noindex.has(r));
const entries = sitemapRoutes.map((route) => {
  const loc = `${siteUrl}${route}`;
  const lastmod = maxDate(existing.get(loc), routes.get(route).date) || fileDate("src/App.js") || today;
  const priority = route === "/" ? "1.0" : route.startsWith("/blog/") ? "0.6" : "0.8";
  return [
    "  <url>",
    `    <loc>${loc}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <priority>${priority}</priority>`,
    "  </url>",
  ].join("\n");
});

fs.writeFileSync(
  sitemapPath,
  ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, "</urlset>", ""].join("\n")
);

/* ── sync react-snap prerender list ──────────────────────────── */
const pkgPath = path.join(projectRoot, "package.json");
const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
const include = ["/", ...[...routes.keys()].filter((r) => r !== "/")];
if (JSON.stringify(pkg.reactSnap.include) !== JSON.stringify(include)) {
  pkg.reactSnap.include = include;
  fs.writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`);
}

console.log(`Generated sitemap with ${entries.length} URLs; prerendering ${include.length} routes.`);
