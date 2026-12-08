/**
 * Post-build check for the "every page claims to be the homepage" bug.
 * Usage: node scripts/validate-build-seo.cjs   (after `npm run build`)
 *
 * For every URL in build/sitemap.xml:
 *   - a prerendered build/<route>/index.html exists (otherwise IIS would
 *     fall back to the empty shell and crawlers see no content)
 *   - exactly one <title>, and it is not the homepage title (except "/")
 *   - exactly one canonical, pointing at the URL itself
 *   - exactly one <h1>
 *   - no noindex
 * For each noindex route in src/data/redirects.json: robots noindex present.
 * build/200.html (the SPA fallback) must carry no title and no canonical.
 * Exits 1 on any failure.
 */
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const build = path.join(root, "build");
const site = "https://qllmsoft.com";
const redirects = require(path.join(root, "src/data/redirects.json"));

const fileFor = (route) =>
  route === "/" ? path.join(build, "index.html") : path.join(build, route.slice(1), "index.html");
const all = (html, re) => [...html.matchAll(re)].map((m) => m[1]);
const titleRe = /<title[^>]*>([\s\S]*?)<\/title>/gi;
const canonRe = /<link[^>]*rel="canonical"[^>]*href="([^"]*)"|<link[^>]*href="([^"]*)"[^>]*rel="canonical"/gi;
const canon = (html) => [...html.matchAll(canonRe)].map((m) => m[1] || m[2]);
const h1Re = /<h1\b[^>]*>/gi;
const robotsRe = /<meta[^>]*name="robots"[^>]*content="([^"]*)"|<meta[^>]*content="([^"]*)"[^>]*name="robots"/gi;
const robots = (html) => [...html.matchAll(robotsRe)].map((m) => m[1] || m[2]).join(" ");

const failures = [];
const fail = (route, msg) => failures.push(`${route}: ${msg}`);

const sitemap = fs.readFileSync(path.join(build, "sitemap.xml"), "utf8");
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(site, "") || "/");
const homeTitle = (all(fs.readFileSync(fileFor("/"), "utf8"), titleRe)[0] || "").trim();

for (const route of routes) {
  const file = fileFor(route);
  if (!fs.existsSync(file)) {
    fail(route, "not prerendered");
    continue;
  }
  const html = fs.readFileSync(file, "utf8");
  const titles = all(html, titleRe);
  const canonicals = canon(html);
  const h1s = html.match(h1Re) || [];
  const expected = `${site}${route === "/" ? "/" : route}`;

  if (titles.length !== 1) fail(route, `${titles.length} <title> tags`);
  else if (route !== "/" && titles[0].trim() === homeTitle) fail(route, "uses the homepage title");
  if (canonicals.length !== 1) fail(route, `${canonicals.length} canonical tags`);
  else if (canonicals[0].replace(/\/$/, "") !== expected.replace(/\/$/, "")) fail(route, `canonical is ${canonicals[0]}`);
  if (h1s.length !== 1) fail(route, `${h1s.length} <h1> tags`);
  if (/noindex/i.test(robots(html))) fail(route, "noindex on a sitemap URL");
}

for (const route of redirects.noindex) {
  const file = fileFor(route);
  if (!fs.existsSync(file)) fail(route, "noindex page not prerendered");
  else if (!/noindex/i.test(robots(fs.readFileSync(file, "utf8")))) fail(route, "missing noindex");
}

const shell = fs.readFileSync(path.join(build, "200.html"), "utf8");
if (all(shell, titleRe).length) fail("/200.html", "SPA shell has a <title>");
if (canon(shell).length) fail("/200.html", "SPA shell has a canonical");

console.log(`Checked ${routes.length} sitemap URLs and ${redirects.noindex.length} noindex pages.`);
if (failures.length) {
  console.log(`\n${failures.length} problem(s):\n  ${failures.join("\n  ")}`);
  process.exit(1);
}
console.log("All pages serve their own title, canonical and H1 in raw HTML.");
