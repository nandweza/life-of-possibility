// Adds recordings from a Record-page export to the website.
//
//   node scripts/import-voice.mjs path/to/how-to-america-voice-….zip [--dry-run]
//
// Listen to the recordings first. Only clips whose text still matches the
// current lesson text are imported; corrections ("fixes") are printed for a
// reviewer, never applied automatically.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { journeyLanguages } from "../src/journey/lang/index.js";
import { readZip } from "../src/journey/zip.js";

const [zipPath, flag] = process.argv.slice(2);
if (!zipPath) {
  console.error("Usage: node scripts/import-voice.mjs <export.zip> [--dry-run]");
  process.exit(1);
}
const dryRun = flag === "--dry-run";
const root = resolve(import.meta.dirname, "..");
const voiceDir = resolve(root, "public", "voice");
const indexPath = resolve(voiceDir, "index.json");

const files = readZip(new Uint8Array(await readFile(zipPath)));
const metaFile = files.find((f) => f.name === "metadata.json");
if (!metaFile) throw new Error("metadata.json is missing: this is not a How to America voice export");
const meta = JSON.parse(new TextDecoder().decode(metaFile.data));
if (meta.format !== "how-to-america-voice/1") throw new Error(`Unknown format ${meta.format}`);
if (meta.license !== "CC-BY-4.0" || !meta.consent?.givenAt) throw new Error("Export has no CC BY 4.0 consent; not importing");

const index = JSON.parse(await readFile(indexPath, "utf8").catch(() => "{}"));
const credit = meta.contributor.credit || "How to America community";
let added = 0;
const skipped = [];

function currentText(lang, key) {
  const words = journeyLanguages[lang];
  if (!words) return undefined;
  const card = key.match(/^card-(\d+)$/);
  if (card) return words.cards[Number(card[1])];
  const [, stop, i] = key.match(/^([a-z]+)-(\d+)$/) || [];
  return words.stops[stop]?.[Number(i)];
}

for (const clip of meta.clips) {
  const data = files.find((f) => f.name === clip.file)?.data;
  const expected = currentText(clip.lang, clip.key);
  if (!data) skipped.push(`${clip.file}: audio missing`);
  else if (!/^[a-z]{2}\/[a-z0-9-]+\.(webm|m4a|ogg)$/.test(clip.file)) skipped.push(`${clip.file}: unexpected file name`);
  else if (expected === undefined) skipped.push(`${clip.file}: unknown sentence`);
  else if (expected !== clip.text) skipped.push(`${clip.file}: recorded text differs from today's text`);
  else {
    if (!dryRun) {
      await mkdir(dirname(resolve(voiceDir, clip.file)), { recursive: true });
      await writeFile(resolve(voiceDir, clip.file), data);
    }
    index[clip.lang] ||= {};
    index[clip.lang][clip.key] = {
      file: clip.file, text: clip.text, credit, contributor: meta.contributor.id,
      recordedAt: clip.recordedAt, license: "CC-BY-4.0",
    };
    added += 1;
  }
}

if (!dryRun) await writeFile(indexPath, `${JSON.stringify(index, null, 2)}\n`);
console.log(`${dryRun ? "Would add" : "Added"} ${added} recording(s) by ${credit} (${meta.contributor.id}).`);
skipped.forEach((line) => console.log(`skipped ${line}`));
if (meta.fixes?.length) {
  console.log("\nSuggested text corrections (review, then edit src/journey/lang/<lang>.js):");
  for (const fix of meta.fixes) console.log(`  ${fix.lang} ${fix.key}\n    now:  ${fix.text}\n    fix:  ${fix.suggestion}`);
}
