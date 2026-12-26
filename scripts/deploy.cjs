/**
 * Publish the website with one command:   npm run deploy
 *
 *   1. GitHub: gets teammates' latest changes, offers to save yours
 *   2. Build: skipped when the build is already up to date
 *   3. SEO check: asks before publishing changed titles, headings, URLs or protected pages
 *   4. Works out which files changed since the last upload
 *   5. Uploads them by FTP (scripts and images first, pages second), then removes
 *      source maps and deleted pages from the server
 *   6. Checks the live site, writes RELEASE-LOG.md, commits and pushes it
 *
 * FTP details are asked once (or picked from FileZilla) and saved in .deploy/ftp.json,
 * which is not in git. The password is encrypted for your Windows user.
 *
 *   npm run deploy -- --setup     enter the FTP details again
 *   npm run deploy -- --dry-run   show what would be uploaded, upload nothing
 *   npm run deploy -- --rebuild   build even if the build looks up to date
 *   npm run deploy -- --compare-live   compare with the live site instead of the last-upload record
 */
const fs = require("fs");
const path = require("path");
const readline = require("readline");
const { Writable } = require("stream");
const { execFileSync, spawn } = require("child_process");
const ftp = require("basic-ftp");
const guard = require("./seo-guard.cjs");
const pkg = require("./deploy-package.cjs");

const root = path.resolve(__dirname, "..");
const stateDir = process.env.DEPLOY_STATE_DIR || path.join(root, ".deploy");
const configFile = path.join(stateDir, "ftp.json");
const args = new Set(process.argv.slice(2));
const YES = args.has("--yes");
const DRY = args.has("--dry-run");
const USE_GIT = !args.has("--no-git");
const PARALLEL = 3;
const posix = path.posix;

// ---------------------------------------------------------------- console
const tty = Boolean(process.stdout.isTTY);
const paint = (code) => (s) => (tty ? `\x1b[${code}m${s}\x1b[0m` : String(s));
const bold = paint("1");
const green = paint("32");
const yellow = paint("33");
const red = paint("31");
const dim = paint("2");
let stepNo = 0;
const step = (title) => console.log(`\n${bold(`[${++stepNo}/6] ${title}`)}`);
const ok = (s) => console.log(`  ${green("+")} ${s}`);
const warn = (s) => console.log(`  ${yellow("!")} ${s}`);
const note = (s) => console.log(`    ${dim(s)}`);
const status = (s) => tty && process.stdout.write(`\r  ${s}`.slice(0, 79).padEnd(79));
const clearStatus = () => tty && process.stdout.write(`\r${" ".repeat(79)}\r`);
const mb = (bytes) => (bytes / 1024 / 1024).toFixed(1);

class Stop extends Error {}
const stop = (msg) => {
  throw new Stop(msg);
};

// In a terminal: one readline per question, closed straight after, so Ctrl+C keeps
// working during the build and upload. With piped input: one shared reader.
let pipedReader = null;
let pipedLines = null;
function ask(question, { hidden = false } = {}) {
  if (!process.stdin.isTTY) {
    if (!pipedReader) {
      pipedLines = [];
      let waiting = null;
      pipedReader = readline.createInterface({ input: process.stdin, terminal: false });
      pipedReader.on("line", (l) => (waiting ? (waiting(l), (waiting = null)) : pipedLines.push(l)));
      pipedReader.on("close", () => {
        pipedLines.closed = true;
        if (waiting) waiting("");
      });
      pipedLines.next = () =>
        new Promise((res) => (pipedLines.length ? res(pipedLines.shift()) : pipedLines.closed ? res("") : (waiting = res)));
    }
    process.stdout.write(question);
    return pipedLines.next().then((a) => {
      process.stdout.write(hidden ? "\n" : `${a}\n`);
      return a;
    });
  }
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    let muted = false;
    if (hidden) {
      rl._writeToOutput = (s) => {
        if (!muted) rl.output.write(s);
        else if (/[\r\n]/.test(s)) rl.output.write("\n");
        else rl.output.write("*");
      };
    }
    rl.on("SIGINT", () => {
      rl.close();
      console.log("");
      process.exit(130);
    });
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer);
    });
    muted = hidden;
  });
}

async function confirm(question, defaultYes) {
  if (YES) return true;
  const a = (await ask(`  ${question} ${defaultYes ? "[Y/n]" : "[y/N]"} `)).trim().toLowerCase();
  return a ? a.startsWith("y") : defaultYes;
}

// ---------------------------------------------------------------- FTP details
function protect(secret) {
  if (process.platform !== "win32") return { plain: secret };
  const out = execFileSync(
    "powershell",
    ["-NoProfile", "-NonInteractive", "-Command", "ConvertFrom-SecureString (ConvertTo-SecureString -String $env:QS_SECRET -AsPlainText -Force)"],
    { env: { ...process.env, QS_SECRET: secret }, encoding: "utf8" }
  );
  return { dpapi: out.trim() };
}

function unprotect(saved) {
  if (saved.plain != null) return saved.plain;
  const script =
    "[Console]::OutputEncoding = [Text.Encoding]::UTF8; $s = ConvertTo-SecureString -String $env:QS_SECRET; " +
    "[Runtime.InteropServices.Marshal]::PtrToStringBSTR([Runtime.InteropServices.Marshal]::SecureStringToBSTR($s))";
  try {
    return execFileSync("powershell", ["-NoProfile", "-NonInteractive", "-Command", script], {
      env: { ...process.env, QS_SECRET: saved.dpapi },
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    }).replace(/\r?\n$/, "");
  } catch (e) {
    return stop("The saved FTP password could not be read on this Windows account. Run: npm run deploy -- --setup");
  }
}

const xmlDecode = (s) =>
  s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");

// Servers saved in FileZilla on this computer, so nobody has to retype them.
function readFileZilla() {
  const dir = path.join(process.env.APPDATA || "", "FileZilla");
  const found = new Map();
  for (const file of ["sitemanager.xml", "recentservers.xml"]) {
    let xml;
    try {
      xml = fs.readFileSync(path.join(dir, file), "utf8");
    } catch (e) {
      continue;
    }
    for (const block of xml.match(/<Server>[\s\S]*?<\/Server>/g) || []) {
      const get = (tag) => {
        const m = block.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([^<]*)</${tag}>`));
        return m ? xmlDecode(m[1].trim()) : "";
      };
      const host = get("Host");
      if (!host) continue;
      const pass = block.match(/<Pass(?:\s+encoding="([^"]*)")?>([^<]*)<\/Pass>/);
      let password = null; // "crypt" = protected by a FileZilla master password: ask instead
      if (pass && pass[1] === "base64") password = Buffer.from(pass[2], "base64").toString("utf8");
      else if (pass && !pass[1]) password = xmlDecode(pass[2]);
      const user = get("User");
      const key = `${user}@${host}`;
      if (!found.has(key) || (password && !found.get(key).password)) {
        found.set(key, {
          host,
          port: Number(get("Port")) || 21,
          user,
          password,
          protocol: Number(get("Protocol")) || 0,
          label: `${get("Name") ? `${get("Name")}: ` : ""}${key}`,
        });
      }
    }
  }
  return [...found.values()];
}

const MODES = {
  tls: { secure: true },
  "tls-unverified": { secure: true, secureOptions: { rejectUnauthorized: false } },
  implicit: { secure: "implicit" },
  "implicit-unverified": { secure: "implicit", secureOptions: { rejectUnauthorized: false } },
  plain: { secure: false },
};
const NETWORK_ERRORS = ["ENOTFOUND", "ECONNREFUSED", "ETIMEDOUT", "EHOSTUNREACH", "EAI_AGAIN"];

async function connect(cfg, password, mode = cfg.mode) {
  const client = new ftp.Client(60000);
  try {
    await client.access({ host: cfg.host, port: cfg.port || 21, user: cfg.user, password, ...MODES[mode] });
  } catch (e) {
    client.close(); // an open socket would keep the script from exiting
    throw e;
  }
  return client;
}

async function readRemoteFile(client, remotePath) {
  const chunks = [];
  const sink = new Writable({
    write(chunk, enc, done) {
      chunks.push(chunk);
      done();
    },
  });
  await client.downloadTo(sink, remotePath);
  return Buffer.concat(chunks);
}

// The server folder that holds the website, confirmed by comparing robots.txt with the live site.
async function findSiteFolder(client) {
  const start = (await client.pwd()).replace(/\\/g, "/") || "/";
  const candidates = [...new Set([posix.join(start, "httpdocs"), start, "/httpdocs", "/", posix.join(start, "public_html"), posix.join(start, "wwwroot")])];
  const live = await pkg.request("GET", `${pkg.SITE}/robots.txt`);
  for (const dir of candidates) {
    try {
      const names = (await client.list(dir)).map((f) => f.name);
      if (!names.includes("index.html") || !names.includes("static")) continue;
      const remote = await readRemoteFile(client, posix.join(dir, "robots.txt"));
      return { dir, verified: live.status === 200 && pkg.sha1(remote) === pkg.sha1(live.body) };
    } catch (e) {
      /* not this one */
    }
  }
  return null;
}

async function setup(old) {
  console.log(`\n${bold("FTP setup")} (asked once, saved on this computer only, never in git)`);
  let chosen = null;
  const saved = readFileZilla();
  if (saved.length && !YES) {
    console.log("  Servers saved in FileZilla on this computer:");
    saved.forEach((s, i) => console.log(`    ${i + 1}) ${s.label}`));
    const pick = (await ask("  Type the number of the website's server, or press Enter to type the details: ")).trim();
    chosen = saved[Number(pick) - 1] || null;
  }
  if (chosen && chosen.protocol === 1) stop("That FileZilla entry uses SFTP, which npm run deploy does not support. Pick an FTP entry.");

  const host = chosen ? chosen.host : (await ask(`  FTP host, as in FileZilla${old ? ` [${old.host}]` : ""}: `)).trim() || (old && old.host);
  if (!host) stop("No FTP host given.");
  const port = chosen ? chosen.port : Number((await ask(`  Port [${(old && old.port) || 21}]: `)).trim()) || (old && old.port) || 21;
  const user = chosen ? chosen.user : (await ask(`  Username${old ? ` [${old.user}]` : ""}: `)).trim() || (old && old.user);
  let password = chosen && chosen.password;
  if (!password) {
    password = await ask("  Password (hidden): ", { hidden: true });
    if (!password && old) password = unprotect(old.password);
  }

  const order =
    chosen && chosen.protocol === 3 ? ["implicit", "implicit-unverified"] : chosen && chosen.protocol === 6 ? ["plain"] : ["tls", "tls-unverified", "plain"];
  let client = null;
  let mode = null;
  for (const m of order) {
    if (m === "plain" && order.length > 1) {
      if (!(await confirm("The server does not offer encrypted FTP. Connect without encryption, as FileZilla would?", false))) stop("Setup cancelled.");
    }
    try {
      status(`Connecting to ${host}...`);
      client = await connect({ host, port, user }, password, m);
      mode = m;
      break;
    } catch (e) {
      clearStatus();
      if (e.code === 530) stop("The server rejected the username or password. Run npm run deploy -- --setup to try again.");
      if (NETWORK_ERRORS.includes(e.code)) stop(`Could not reach ${host}:${port} (${e.code}). Check the host name.`);
      if (m === order[order.length - 1]) stop(`Could not connect: ${e.message}`);
    }
  }
  clearStatus();
  ok(`Logged in to ${host}${mode === "plain" ? " (unencrypted)" : " (encrypted)"}`);

  let folder;
  try {
    folder = await findSiteFolder(client);
  } finally {
    client.close();
  }
  if (folder && folder.verified) ok(`Found the website folder: ${folder.dir} (its robots.txt matches the live site)`);
  else {
    if (folder) warn(`Found a website folder at ${folder.dir}, but its robots.txt differs from the live site.`);
    const typed = (await ask(`  Server folder that holds the site's index.html${folder ? ` [${folder.dir}]` : ""}: `)).trim();
    folder = { dir: typed || (folder && folder.dir) };
    if (!folder.dir) stop("No website folder given.");
  }

  const cfg = { host, port, user, mode, root: folder.dir, password: protect(password), savedAt: new Date().toISOString() };
  fs.mkdirSync(stateDir, { recursive: true });
  fs.writeFileSync(configFile, JSON.stringify(cfg, null, 1));
  ok("FTP details saved");
  return cfg;
}

// ---------------------------------------------------------------- git
const git = (...a) => execFileSync("git", a, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], timeout: 90000 }).trimEnd();
const describeStatus = (line) => {
  const code = line.slice(0, 2);
  const file = line.slice(3);
  const what = code.includes("?") ? "new" : code.includes("D") ? "deleted" : code.includes("R") ? "renamed" : "changed";
  return `${what.padEnd(8)} ${file}`;
};

async function gitPrepare() {
  try {
    git("rev-parse", "--is-inside-work-tree");
  } catch (e) {
    warn("Not a git folder, skipping GitHub.");
    return false;
  }
  const branch = git("rev-parse", "--abbrev-ref", "HEAD");
  if (branch !== "main" && !(await confirm(`You are on branch "${branch}", not main. Publish this branch anyway?`, false))) {
    stop("Nothing uploaded. Switch to main (git checkout main), then run npm run deploy again.");
  }
  try {
    status("Checking GitHub for teammates' changes...");
    git("fetch", "--quiet");
    clearStatus();
  } catch (e) {
    clearStatus();
    warn("Could not reach GitHub. Publishing the code on this computer.");
  }
  let behind = 0;
  try {
    behind = Number(git("rev-list", "--count", "HEAD..@{u}"));
  } catch (e) {
    /* branch has no GitHub copy */
  }
  if (behind) {
    try {
      git("pull", "--ff-only", "--quiet");
      ok(`Got ${behind} new change(s) from GitHub`);
    } catch (e) {
      stop(
        "GitHub has teammates' changes that could not be merged automatically. " +
          "Run git pull, sort out any conflict, then run npm run deploy again."
      );
    }
  } else ok("Up to date with GitHub");

  const dirty = git("status", "--porcelain").split("\n").filter(Boolean);
  if (dirty.length) {
    warn(`${dirty.length} file(s) changed on this computer but not saved to git:`);
    dirty.slice(0, 12).forEach((l) => note(describeStatus(l)));
    if (dirty.length > 12) note(`...and ${dirty.length - 12} more`);
    const msg = YES ? "" : (await ask("  Describe the change in a few words to save it to git (or press Enter to skip): ")).trim();
    if (msg) {
      git("add", "-A");
      git("commit", "--quiet", "-m", msg);
      ok("Saved to git");
    } else warn("Not saved to git: it will go live, but teammates won't have it.");
  }
  return true;
}

// ---------------------------------------------------------------- build
function newestSourceTime() {
  let newest = 0;
  const visit = (p) => {
    let st;
    try {
      st = fs.statSync(p);
    } catch (e) {
      return;
    }
    if (st.isDirectory()) fs.readdirSync(p).forEach((n) => visit(path.join(p, n)));
    else newest = Math.max(newest, st.mtimeMs);
  };
  ["src", "public", "package.json", ".env", ".env.production"].forEach((n) => visit(path.join(root, n)));
  fs.readdirSync(root)
    .filter((n) => /\.config\.(c?js|mjs)$/.test(n))
    .forEach((n) => visit(path.join(root, n)));
  return newest;
}

function buildIsFresh() {
  const marker = path.join(pkg.build, "index.html");
  return fs.existsSync(marker) && fs.statSync(marker).mtimeMs > newestSourceTime();
}

function runBuild() {
  const timeFile = path.join(stateDir, "build-seconds.txt");
  const last = Number(fs.existsSync(timeFile) ? fs.readFileSync(timeFile, "utf8") : 0);
  if (last) note(`The last build took about ${Math.round(last / 60)} minute(s).`);
  fs.mkdirSync(stateDir, { recursive: true });
  const logFile = path.join(stateDir, "build.log");
  const log = fs.createWriteStream(logFile);
  const started = Date.now();
  let phase = "Compiling the site";
  const clock = () => {
    const s = Math.round((Date.now() - started) / 1000);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  };
  const timer = setInterval(() => status(`${phase}  ${dim(clock())}`), 1000);
  let tail = "";
  return new Promise((resolve, reject) => {
    const child = spawn("npm", ["run", "build"], { cwd: root, shell: true, env: { ...process.env, SKIP_SEO_GUARD: "1" } });
    const onData = (d) => {
      log.write(d);
      const s = d.toString();
      tail = (tail + s).slice(-6000);
      const crawled = [...s.matchAll(/crawled (\d+) out of (\d+)/g)].pop();
      if (crawled) phase = `Prerendering pages ${crawled[1]}/${crawled[2]}`;
      else if (/Compiled|File sizes after gzip/.test(s)) phase = "Prerendering pages";
      if (!tty && crawled && Number(crawled[1]) % 25 === 0) console.log(`  ${phase}`);
    };
    child.stdout.on("data", onData);
    child.stderr.on("data", onData);
    child.on("close", (code) => {
      clearInterval(timer);
      clearStatus();
      log.end();
      if (code === 0) {
        fs.writeFileSync(timeFile, String(Math.round((Date.now() - started) / 1000)));
        ok(`Built in ${clock()}`);
        resolve();
      } else {
        console.log(tail.split("\n").slice(-25).join("\n"));
        reject(new Stop(`The build failed (above). Full log: ${path.relative(root, logFile)}`));
      }
    });
  });
}

// ---------------------------------------------------------------- SEO
async function seoCheck() {
  try {
    execFileSync(process.execPath, [path.join(__dirname, "validate-build-seo.cjs")], { cwd: root, encoding: "utf8", stdio: "pipe" });
    ok("Every page has its own title, canonical and H1");
  } catch (e) {
    console.log(String(e.stdout || e.message).split("\n").slice(-15).join("\n"));
    stop("The build failed the check above. Fix it, or run npm run deploy -- --rebuild if the build was interrupted.");
  }
  const r = guard.compare();
  if (r.noBaseline) {
    warn("No SEO baseline yet. One is created after this upload.");
    return { added: [], textChanged: [], removed: [], approved: [] };
  }
  if (r.added.length) ok(`New page(s): ${r.added.join(", ")}`);
  if (r.textChanged.length) ok(`Text updated on ${r.textChanged.length} existing page(s)`);
  r.removed.filter((x) => x.target).forEach((x) => ok(`Removed ${x.route}, redirects to ${x.target}`));
  if (!r.attention.length) {
    ok("No changes to titles, headings, URLs or protected pages");
    return { ...r, approved: [] };
  }
  warn(`${r.attention.length} change(s) that can move Google rankings:`);
  r.attention.forEach((l) => console.log(`    ${l}`));
  note(`Protected pages should stay unchanged until ${r.freezeUntil} (DEPLOY.md).`);
  if (!(await confirm("Publish these changes anyway?", false))) stop("Nothing uploaded. Undo those changes, then run npm run deploy again.");
  return { ...r, approved: r.attention };
}

// ---------------------------------------------------------------- upload
// Create the server folders these files need (e.g. a new blog post's folder) before
// uploading: one listing per parent folder, then MKD only for what is missing.
async function ensureFolders(client, root, rels) {
  const needed = new Set();
  for (const rel of rels) {
    const parts = posix.dirname(rel).split("/").filter((p) => p && p !== ".");
    for (let i = 1; i <= parts.length; i++) needed.add(parts.slice(0, i).join("/"));
  }
  const existing = new Set();
  for (const parent of new Set([...needed].map((d) => posix.dirname(d)))) {
    try {
      for (const f of await client.list(parent === "." ? root : posix.join(root, parent))) {
        if (f.isDirectory) existing.add(parent === "." ? f.name : `${parent}/${f.name}`);
      }
    } catch (e) {
      /* the parent is missing too: it gets created below */
    }
  }
  const missing = [...needed].filter((d) => !existing.has(d)).sort();
  for (const d of missing) await client.ensureDir(posix.join(root, d));
  return missing.length;
}

async function uploadFiles(cfg, password, rels, files, label) {
  if (!rels.length) return;
  const setupClient = await connect(cfg, password);
  try {
    const made = await ensureFolders(setupClient, cfg.root, rels);
    if (made) note(`Created ${made} new folder(s) on the server`);
  } finally {
    setupClient.close();
  }
  const queue = rels.slice();
  let done = 0;
  let failed = null;
  const worker = async () => {
    let client = null;
    try {
      client = await connect(cfg, password);
      while (queue.length && !failed) {
        const rel = queue.shift();
        for (let attempt = 1; ; attempt++) {
          try {
            await client.uploadFrom(files[rel], posix.join(cfg.root, rel));
            break;
          } catch (e) {
            if (attempt >= 3) throw new Error(`Uploading ${rel} failed: ${e.message}`);
            client.close();
            client = await connect(cfg, password);
          }
        }
        done++;
        status(`${label} ${done}/${rels.length}  ${rel}`);
      }
    } catch (e) {
      failed = failed || e; // the other workers stop taking new files
    } finally {
      if (client) client.close();
    }
  };
  await Promise.all(Array.from({ length: Math.min(PARALLEL, rels.length) }, worker));
  clearStatus();
  if (failed) throw failed;
  ok(`${label}: ${rels.length} file(s)`);
}

async function cleanServer(cfg, password, gonePages) {
  const client = await connect(cfg, password);
  const result = { maps: 0, pages: 0 };
  try {
    for (const dir of ["static/js", "static/css"]) {
      let list = [];
      try {
        list = await client.list(posix.join(cfg.root, dir));
      } catch (e) {
        continue;
      }
      for (const f of list.filter((x) => x.name.endsWith(".map"))) {
        status(`Removing source maps from the server: ${++result.maps}`);
        await client.remove(posix.join(cfg.root, dir, f.name));
      }
    }
    for (const rel of gonePages) {
      try {
        await client.remove(posix.join(cfg.root, rel));
        result.pages++;
      } catch (e) {
        /* already gone */
      }
    }
  } finally {
    client.close();
    clearStatus();
  }
  if (result.maps) ok(`Removed ${result.maps} source map file(s) from the server`);
  if (result.pages) ok(`Removed ${result.pages} deleted page(s) from the server`);
  return result;
}

async function verifyLive(files, added) {
  const bust = `?deploy-check=${Date.now()}`;
  const pages = ["index.html", ...added.map((r) => `${r.slice(1)}/index.html`)].filter((rel) => files[rel]);
  const problems = [];
  for (const rel of pages) {
    const res = await pkg.request("GET", pkg.liveUrl(rel) + bust);
    if (res.status !== 200) problems.push(`${pkg.liveUrl(rel)} answered ${res.status}`);
    else if (pkg.sha1(res.body) !== pkg.sha1(fs.readFileSync(files[rel]))) problems.push(`${pkg.liveUrl(rel)} differs from the upload`);
  }
  const mainJs = (fs.readFileSync(files["index.html"], "utf8").match(/\/static\/js\/main\.[a-f0-9]+\.js/) || [])[0];
  if (mainJs) {
    const res = await pkg.request("HEAD", pkg.SITE + mainJs);
    if (res.status !== 200 || String(res.headers["content-type"] || "").includes("text/html")) problems.push(`${mainJs} is not on the server`);
  }
  if (problems.length) {
    problems.forEach((p) => warn(p));
    return false;
  }
  ok(`Live site checked: ${pages.length > 1 ? `the homepage and ${pages.length - 1} new page(s) match` : "the homepage matches"} the upload`);
  return true;
}

// ---------------------------------------------------------------- release log
function writeReleaseLog({ when, who, ch, seo, cleaned }) {
  const file = path.join(root, "RELEASE-LOG.md");
  let text = fs.existsSync(file) ? fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n") : "# Release log\n";
  const short = (list, max = 8) => (list.length > max ? `${list.slice(0, max).join(", ")} and ${list.length - max} more` : list.join(", "));
  const auto = [`- Published by ${who} with npm run deploy: ${ch.changed.length} file(s), ${mb(ch.bytes)} MB.`];
  if (seo.added.length) auto.push(`- New page(s): ${seo.added.join(", ")}`);
  if (seo.textChanged.length) auto.push(`- Text updated on ${seo.textChanged.length} existing page(s): ${short(seo.textChanged)}`);
  seo.approved.forEach((a) => auto.push(`- Approved SEO change: ${a.split("\n")[0].replace(/ \(add a 301.*$/, "")}`));
  seo.removed.forEach((r) => auto.push(`- Removed ${r.route}${r.target ? `, redirects to ${r.target}` : ""}`));
  if (cleaned.maps) auto.push(`- Removed ${cleaned.maps} source map file(s) from the server.`);

  const hint = "<!-- Notes for the next upload go here. npm run deploy dates them automatically. -->";
  let notes = "";
  const next = text.match(/^## Next release.*\n/m);
  if (next) {
    const bodyStart = next.index + next[0].length;
    const rel = text.slice(bodyStart).search(/^## /m);
    const end = rel < 0 ? text.length : bodyStart + rel;
    notes = text
      .slice(bodyStart, end)
      .split("\n")
      .filter((l) => l.trim() && !l.includes("<!--"))
      .join("\n");
    text = text.slice(0, next.index) + text.slice(end);
  }
  const entry = `## Next release (not uploaded yet)\n\n${hint}\n\n## ${when}\n\n${notes ? `${notes}\n` : ""}${auto.join("\n")}\n\n`;
  const first = text.search(/^## /m);
  text = first < 0 ? `${text.trimEnd()}\n\n${entry}` : text.slice(0, first) + entry + text.slice(first);
  fs.writeFileSync(file, text.replace(/\n{3,}/g, "\n\n"));
}

// Commit the release log, baseline and sitemap, then push every unpushed commit.
function pushToGitHub(message) {
  const logFiles = ["RELEASE-LOG.md", "seo-baseline.json", "public/sitemap.xml"];
  try {
    if (message && git("status", "--porcelain", "--", ...logFiles)) {
      git("add", "--", ...logFiles);
      git("commit", "--quiet", "-m", message, "--", ...logFiles);
    }
    let ahead = 0;
    try {
      ahead = Number(git("rev-list", "--count", "@{u}..HEAD"));
    } catch (e) {
      /* no GitHub copy of this branch */
    }
    if (ahead) {
      status("Pushing to GitHub...");
      git("push", "--quiet");
      clearStatus();
      ok(`Pushed ${ahead} commit(s) to GitHub`);
    }
  } catch (e) {
    clearStatus();
    warn("Could not push to GitHub. Run git pull, then git push.");
  }
}

// ---------------------------------------------------------------- main
async function main() {
  const started = Date.now();
  console.log(bold(`Publishing ${pkg.SITE}`));

  let cfg = null;
  try {
    cfg = JSON.parse(fs.readFileSync(configFile, "utf8"));
  } catch (e) {
    /* first run */
  }
  if (!cfg || args.has("--setup")) cfg = await setup(cfg);
  const password = unprotect(cfg.password);
  try {
    (await connect(cfg, password)).close();
  } catch (e) {
    stop(`Could not log in to the FTP server (${e.message}). Run npm run deploy -- --setup to re-enter the details.`);
  }

  step("GitHub");
  const usingGit = USE_GIT ? await gitPrepare() : (note("Skipped (--no-git)"), false);

  step("Build");
  if (!args.has("--rebuild") && buildIsFresh()) ok("The build is already up to date");
  else await runBuild();

  step("SEO check");
  const seo = await seoCheck();

  step("Changes since the last upload");
  const ch = await pkg.findChanges({
    compareLive: args.has("--compare-live"),
    onLiveCheck: (n) => status(`Comparing ${n} files with the live site (first upload from this computer)...`),
  });
  clearStatus();
  if (!ch.changed.length && !ch.gonePages.length) {
    ok("The live site already matches this build. Nothing to upload.");
    if (usingGit && !DRY) pushToGitHub();
    return;
  }
  ok(`${ch.changed.length} file(s) to upload, ${mb(ch.bytes)} MB (${ch.first.length} scripts, styles and images, ${ch.second.length} pages and site files)`);
  if (ch.gonePages.length) warn(`Pages to delete from the server: ${ch.gonePages.join(", ")}`);
  if (DRY) {
    ch.changed.slice(0, 15).forEach((r) => note(r));
    if (ch.changed.length > 15) note(`...and ${ch.changed.length - 15} more`);
    ok("Dry run: nothing uploaded.");
    return;
  }
  if (!(await confirm(`Upload to ${pkg.SITE.replace("https://", "")} now?`, true))) stop("Nothing uploaded.");

  step("Upload");
  await uploadFiles(cfg, password, ch.first, ch.files, "Scripts, styles and images");
  await uploadFiles(cfg, password, ch.second, ch.files, "Pages and site files");
  const cleaned = await cleanServer(cfg, password, ch.gonePages);
  pkg.recordDeployed(ch.files);
  fs.rmSync(pkg.outDir, { recursive: true, force: true }); // an old manual package would now be stale

  step("Check and log");
  const liveOk = await verifyLive(ch.files, seo.added);
  guard.accept();
  const when = new Date().toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  let who = "";
  try {
    who = git("config", "user.name");
  } catch (e) {
    /* no git */
  }
  writeReleaseLog({ when, who: who || "someone", ch, seo, cleaned });
  ok("Release written to RELEASE-LOG.md");
  if (usingGit) pushToGitHub(`Release ${when}`);
  const secs = Math.round((Date.now() - started) / 1000);
  const took = `${Math.floor(secs / 60)}m ${secs % 60}s`;
  if (liveOk) console.log(`\n${green(bold("Done."))} ${pkg.SITE} is updated (${took}).`);
  else {
    console.log(`\n${yellow(bold("Uploaded, but the live check above found a problem."))} (${took})`);
    console.log("Open the site and press Ctrl+F5. If it still looks wrong, run: npm run deploy -- --compare-live");
  }
}

// A crash inside the FTP library arrives here instead of as a rejected promise.
process.on("uncaughtException", (e) => {
  clearStatus();
  console.log(`\n${red("Error:")} ${e.message}\nNothing is marked as uploaded, so running npm run deploy again uploads anything that is missing.`);
  process.exit(1);
});

main()
  .catch((e) => {
    clearStatus();
    if (e instanceof Stop) console.log(`\n${red("Stopped:")} ${e.message}`);
    else console.log(`\n${red("Error:")} ${e.message}\nNothing is marked as uploaded, so running npm run deploy again uploads anything that is missing.`);
    process.exitCode = 1;
  })
  .finally(() => pipedReader && pipedReader.close());
