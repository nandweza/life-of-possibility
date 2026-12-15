import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const root = process.cwd();
const legacyRoutes = {
  "home.html": ["/", "Start here"],
  "about.html": ["/about", "About"],
  "contact.html": ["/contact", "Contact"],
  "education.html": ["/education", "Education"],
  "livingwell.html": ["/living-well", "Living well"],
  "scholarships.html": ["/scholarships", "Scholarships"],
  "jp/about.html": ["/about", "About"],
};

await Promise.all(
  Object.entries(legacyRoutes).map(async ([filename, [route, label]]) => {
    const target = `${filename.includes("/") ? "../" : "./"}#${route}`;
    const page = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="refresh" content="0;url=${target}">
    <title>${label} | How to America</title>
  </head>
  <body>
    <p>This page has moved. <a href="${target}">Continue to ${label}</a>.</p>
    <script>window.location.replace(${JSON.stringify(target)});</script>
  </body>
</html>
`;

    const outputPath = resolve(root, "dist", filename);
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, page);
  }),
);

// Offline list: every script and stylesheet, so lessons open without internet.
const assets = (await readdir(resolve(root, "dist", "assets"))).filter((name) => /\.(js|css)$/.test(name)).sort();
const { createHash } = await import("node:crypto");
// Published voice recordings, so lessons are heard without internet too.
const voiceIndex = JSON.parse(await readFile(resolve(root, "dist", "voice", "index.json"), "utf8").catch(() => "{}"));
const voiceFiles = Object.values(voiceIndex).flatMap((clips) => Object.values(clips).map((clip) => `voice/${clip.file}`)).sort();
const version = createHash("sha1").update([...assets, ...voiceFiles, JSON.stringify(voiceIndex)].join()).digest("hex").slice(0, 10);
await writeFile(resolve(root, "dist", "sw.js"), `const CACHE = "how-to-america-${version}";
const FILES = ${JSON.stringify(["./", "manifest.webmanifest", "icon.svg", "voice/index.json", ...voiceFiles, ...assets.map((name) => `assets/${name}`)])};
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys()
  .then((keys) => Promise.all(keys.filter((k) => k.startsWith("how-to-america-") && k !== CACHE).map((k) => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || !e.request.url.startsWith(self.registration.scope)) return;
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).catch(async () => (await caches.match(e.request, { ignoreVary: true })) || caches.match(self.registration.scope, { ignoreVary: true })));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreVary: true }).then((hit) => hit || fetch(e.request)));
});
`);
