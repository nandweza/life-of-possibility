// Rule watch: notices when the official pages behind our lessons change.
//
// Government rules for newcomers change often, and the pages that explain them
// change quietly. This script fetches every page a lesson relies on (the
// lesson's official link plus the sources in src/journey/sources.json), keeps
// only the readable text, and compares it with the copy saved in rule-watch/.
//
//   npm run rule-watch                      report only, changes nothing
//   npm run rule-watch -- --report out.md   also write a Markdown report
//   npm run rule-watch -- --accept papers   after a person rechecked the
//                                           "papers" lesson: save the new
//                                           copies and set its checked date
//   npm run rule-watch -- --accept all      the same for every lesson
//   npm run rule-watch -- --baseline        save copies without changing any
//                                           checked date (first run only)
//
// It never edits lesson text. A person reads the change and decides.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync, appendFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { stops } from "../src/journey/stops.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sourcesFile = join(root, "src/journey/sources.json");
const watchDir = join(root, "rule-watch");
const pagesDir = join(watchDir, "pages");
const baselineFile = join(watchDir, "baseline.json");

const args = process.argv.slice(2);
const option = (name) => {
  const at = args.indexOf(name);
  return at === -1 ? null : args[at + 1] && !args[at + 1].startsWith("--") ? args[at + 1] : "";
};
const reportPath = option("--report");
const acceptArg = option("--accept");
const baselineOnly = args.includes("--baseline");
const today = new Date().toISOString().slice(0, 10);

const sources = JSON.parse(readFileSync(sourcesFile, "utf8"));
const baseline = existsSync(baselineFile) ? JSON.parse(readFileSync(baselineFile, "utf8")) : {};

// url -> [{ stop, facts }]
const watched = new Map();
const watch = (url, stop, facts) => {
  if (!watched.has(url)) watched.set(url, []);
  watched.get(url).push({ stop, facts });
};
for (const stop of stops) {
  watch(stop.link, stop.id, "This is the official link the lesson sends people to.");
  for (const source of sources[stop.id]?.sources ?? []) watch(source.url, stop.id, source.facts);
}

// ---------- fetching and text extraction ----------

const userAgent = "Mozilla/5.0 (compatible; RuleWatch/1.0; open-source newcomer guide)";

async function fetchPage(url) {
  let lastError;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(url, {
        headers: { "user-agent": userAgent, accept: "text/html,application/pdf;q=0.9,*/*;q=0.8" },
        redirect: "follow",
        signal: AbortSignal.timeout(30000),
      });
      const bytes = Buffer.from(await response.arrayBuffer());
      return { status: response.status, finalUrl: response.url, type: response.headers.get("content-type") || "", bytes };
    } catch (error) {
      lastError = error.cause?.code || error.name || String(error);
    }
  }
  return { status: 0, error: lastError };
}

const named = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", ndash: "–", mdash: "—", hellip: "…", copy: "©", reg: "®", trade: "™" };
const decode = (text) =>
  text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, code) => {
    if (code[0] === "#") {
      const n = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : whole;
    }
    return named[code.toLowerCase()] ?? whole;
  });

// Readable text of the page's main content, one block per line.
function pageText(html) {
  let body = html.replace(/<!--[\s\S]*?-->/g, "");
  const main = body.match(/<main\b[\s\S]*<\/main>/i);
  if (main) body = main[0];
  for (const tag of ["script", "style", "noscript", "svg", "template", "head", "iframe", "form", "nav", "header", "footer"]) {
    body = body.replace(new RegExp(`<${tag}\\b[\\s\\S]*?<\\/${tag}>`, "gi"), " ");
  }
  body = body
    .replace(/<(br|hr)\b[^>]*>/gi, "\n")
    .replace(/<\/(p|div|li|h[1-6]|tr|td|th|section|article|dd|dt|blockquote|figcaption|caption|summary)>/gi, "\n")
    .replace(/<[^>]+>/g, " ");
  return decode(body)
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter((line) => line.length > 1)
    .join("\n");
}

const sha = (data) => createHash("sha256").update(data).digest("hex");
const fileFor = (url) => {
  const { hostname, pathname } = new URL(url);
  const slug = `${hostname.replace(/^www\./, "")}${pathname}`.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").slice(0, 80);
  return `${slug}-${sha(url).slice(0, 8)}.txt`;
};

// ---------- compare ----------

// Saved copies start with two URL lines and a blank line.
const savedText = (file) => readFileSync(file, "utf8").split("\n").slice(3).join("\n").trim();

// Long lines are cut around the first place they differ, so the change shows.
function around(line, other) {
  if (line.length <= 220) return line;
  let i = 0;
  while (i < line.length && i < other.length && line[i] === other[i]) i++;
  const start = Math.max(0, i - 90);
  return `${start ? "…" : ""}${line.slice(start, start + 220)}${start + 220 < line.length ? "…" : ""}`;
}

function lineDiff(before, after, limit = 12) {
  const old = new Set(before.split("\n"));
  const now = new Set(after.split("\n"));
  const removed = [...old].filter((line) => !now.has(line));
  const added = [...now].filter((line) => !old.has(line));
  const pair = (lines, others) => lines.slice(0, limit).map((line, i) => around(line, others[i] ?? ""));
  return { removed: pair(removed, added), added: pair(added, removed), more: Math.max(0, removed.length - limit) + Math.max(0, added.length - limit) };
}

async function check(url) {
  const page = await fetchPage(url);
  const before = baseline[url];
  const result = { url, users: watched.get(url), before };

  if (page.status === 0) return { ...result, state: "blocked", detail: `could not connect (${page.error})` };
  if (page.status === 404 || page.status === 410) return { ...result, state: "broken", detail: `page is gone (HTTP ${page.status})` };
  if (page.status === 401 || page.status === 403 || page.status === 429 || page.status >= 500)
    return { ...result, state: "blocked", detail: `the site refused the check (HTTP ${page.status})` };
  if (page.status >= 400) return { ...result, state: "broken", detail: `HTTP ${page.status}` };

  const isPdf = page.type.includes("pdf") || page.bytes.subarray(0, 5).toString() === "%PDF-";
  let text = isPdf ? `PDF file, ${page.bytes.length} bytes, sha256 ${sha(page.bytes)}` : pageText(page.bytes.toString("utf8"));
  // Pages built by JavaScript have no text to compare; we can only see that they still load.
  if (!isPdf && text.length < 40) text = "(No readable text: this page is built by JavaScript. Only checked that it loads.)";
  const now = { sha256: sha(text), finalUrl: page.finalUrl, kind: isPdf ? "pdf" : "html", file: fileFor(url) };
  Object.assign(result, { now, text });

  if (!before) return { ...result, state: "new", detail: "no saved copy yet" };
  if (before.finalUrl !== now.finalUrl) return { ...result, state: "moved", detail: `now redirects to ${now.finalUrl}` };
  if (before.sha256 !== now.sha256) {
    const savedPath = join(pagesDir, before.file);
    const diff = !isPdf && existsSync(savedPath) ? lineDiff(savedText(savedPath), text) : null;
    return { ...result, state: "changed", detail: isPdf ? "the PDF file changed" : "the text changed", diff };
  }
  return { ...result, state: "same" };
}

async function checkAll(urls, workers = 4) {
  const results = [];
  let next = 0;
  await Promise.all(
    Array.from({ length: workers }, async () => {
      while (next < urls.length) {
        const url = urls[next++];
        results.push(await check(url));
      }
    }),
  );
  const order = new Map(urls.map((url, i) => [url, i]));
  return results.sort((a, b) => order.get(a.url) - order.get(b.url));
}

// ---------- report ----------

const lessonsOf = (result) => [...new Set(result.users.map((u) => u.stop))];
const quote = (line) => line.replace(/[`<>]/g, "");

function markdown(results) {
  const attention = results.filter((r) => ["changed", "moved", "broken"].includes(r.state));
  const blocked = results.filter((r) => r.state === "blocked");
  const fresh = results.filter((r) => r.state === "new");
  const out = [];
  out.push(`Rule watch ran on ${today}. It checked ${results.length} official pages used by the lessons.`);
  out.push("");
  if (attention.length) {
    out.push(`## ${attention.length} page(s) need a person to look`);
    out.push("");
    out.push("A change does not always mean a rule changed. Open the page, compare it with the lesson, and fix the lesson (all languages) if needed.");
    out.push("");
    for (const r of attention) {
      out.push(`### ${r.state === "changed" ? "Changed" : r.state === "moved" ? "Moved" : "Broken"}: ${r.url}`);
      out.push(`- ${r.detail}`);
      out.push(`- Lessons: ${lessonsOf(r).map((id) => `\`${id}\``).join(", ")}`);
      for (const user of r.users) out.push(`- \`${user.stop}\` relies on it for: ${user.facts}`);
      if (r.diff && (r.diff.removed.length || r.diff.added.length)) {
        out.push("");
        out.push("<details><summary>What changed in the text</summary>");
        out.push("");
        out.push("```diff");
        for (const line of r.diff.removed) out.push(`- ${quote(line)}`);
        for (const line of r.diff.added) out.push(`+ ${quote(line)}`);
        if (r.diff.more) out.push(`… and ${r.diff.more} more line(s)`);
        out.push("```");
        out.push("</details>");
      }
      out.push("");
    }
    const ids = [...new Set(attention.flatMap(lessonsOf))];
    out.push("When the lessons are right again, run this and commit the result:");
    out.push("");
    out.push("```");
    out.push(`npm run rule-watch -- --accept ${ids.join(",")}`);
    out.push("```");
    out.push("");
  } else {
    out.push("No checked page changed.");
    out.push("");
  }
  if (fresh.length) {
    out.push(`## ${fresh.length} page(s) have no saved copy yet`);
    out.push("");
    for (const r of fresh) out.push(`- ${r.url} (${lessonsOf(r).join(", ")})`);
    out.push("");
  }
  if (blocked.length) {
    out.push(`## ${blocked.length} page(s) could not be checked automatically`);
    out.push("");
    out.push("Some sites block automated visits. Open these by hand now and then.");
    out.push("");
    for (const r of blocked) out.push(`- ${r.url}: ${r.detail} (${lessonsOf(r).join(", ")})${r.before ? " **This page could be checked before.**" : ""}`);
    out.push("");
  }
  // A page we could check before but not now means the watch has gone blind there.
  const lostSight = blocked.some((r) => r.before);
  return { text: out.join("\n"), attention: attention.length > 0 || lostSight };
}

// ---------- run ----------

const results = await checkAll([...watched.keys()]);
const icon = { same: "  same   ", changed: "! CHANGED", moved: "! MOVED  ", broken: "! BROKEN ", blocked: "? blocked", new: "+ new    " };
for (const r of results) console.log(`${icon[r.state]}  ${r.url}${r.detail ? `  (${r.detail})` : ""}`);

const { text, attention } = markdown(results);
if (reportPath) writeFileSync(reportPath, `${text}\n`);
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `attention=${attention}\n`);

if (acceptArg !== null || baselineOnly) {
  const wanted = baselineOnly || acceptArg === "" || acceptArg === "all" ? null : new Set(acceptArg.split(","));
  if (wanted) {
    const unknown = [...wanted].filter((id) => !sources[id]);
    if (unknown.length) {
      console.error(`Unknown lesson(s): ${unknown.join(", ")}`);
      process.exit(1);
    }
  }
  mkdirSync(pagesDir, { recursive: true });
  const touched = new Set();
  let saved = 0;
  for (const r of results) {
    if (!r.now) continue; // blocked or broken: nothing new to save
    const ids = lessonsOf(r);
    if (wanted && !ids.some((id) => wanted.has(id))) continue;
    if (r.state === "same" && r.before?.file === r.now.file) continue;
    writeFileSync(join(pagesDir, r.now.file), `${r.url}\n${r.now.finalUrl}\n\n${r.text}\n`);
    baseline[r.url] = { ...r.now, savedAt: today };
    saved++;
    if (r.state !== "new") ids.forEach((id) => touched.add(id));
  }
  // Accepting a lesson means a person rechecked it, so it gets today's date.
  if (!baselineOnly) for (const id of wanted ?? Object.keys(sources)) touched.add(id);
  const sorted = Object.fromEntries(Object.entries(baseline).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(baselineFile, `${JSON.stringify(sorted, null, 2)}\n`);
  if (!baselineOnly) {
    for (const id of touched) if (sources[id]) sources[id].checked = today;
    writeFileSync(sourcesFile, `${JSON.stringify(sources, null, 2)}\n`);
  }
  console.log(`\nSaved ${saved} page copies.${baselineOnly ? "" : ` Checked date set to ${today} for: ${[...touched].join(", ") || "none"}.`}`);
} else {
  const counts = results.reduce((all, r) => ({ ...all, [r.state]: (all[r.state] || 0) + 1 }), {});
  console.log(`\n${Object.entries(counts).map(([k, v]) => `${v} ${k}`).join(", ")}`);
}
