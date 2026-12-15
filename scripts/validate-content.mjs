// Checks guide, glossary, and resource data for required fields and broken
// internal references. Runs before every build. Exits non-zero on errors.
import { glossary } from "../src/content/glossary.js";
import { guides } from "../src/content/guides.js";
import { resources, resourceTopics } from "../src/content/resources.js";

import { supportedLanguages } from "../src/i18n/strings.js";
import { journeyLanguages } from "../src/journey/lang/index.js";
import { cards, dialogues, stages, stopIds, stops, town } from "../src/journey/stops.js";
import { readFileSync } from "node:fs";

const errors = [];
const warnings = [];
const termIds = new Set(glossary.map((entry) => entry.id));
const guideIds = new Set(guides.map((guide) => guide.id));
const isUrl = (value) => /^https:\/\/\S+$/.test(value || "");
const isDate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value || "");

const requiredGuideFields = [
  "id", "icon", "title", "shortTitle", "summary", "audience", "riskTier",
  "status", "scope", "canVerify", "cannotVerify", "before", "steps", "sources",
];

for (const guide of guides) {
  const where = `guide "${guide.id}"`;
  for (const field of requiredGuideFields) {
    if (guide[field] === undefined || guide[field] === "") errors.push(`${where}: missing ${field}`);
  }
  if (!["low", "medium", "high"].includes(guide.riskTier)) errors.push(`${where}: riskTier must be low, medium, or high`);
  if (!["draft", "reviewed", "needs-review", "archived"].includes(guide.status)) errors.push(`${where}: unknown status "${guide.status}"`);
  if (guide.status === "reviewed" && !(isDate(guide.lastReviewed) && isDate(guide.nextReviewDue))) {
    errors.push(`${where}: reviewed guides need lastReviewed and nextReviewDue (YYYY-MM-DD)`);
  }
  if (guide.status === "draft") warnings.push(`${where}: still a draft`);
  if (guide.status === "reviewed" && guide.nextReviewDue && guide.nextReviewDue < new Date().toISOString().slice(0, 10)) {
    warnings.push(`${where}: review overdue since ${guide.nextReviewDue}`);
  }
  if (!guide.steps?.length) errors.push(`${where}: needs at least one step`);
  if (!guide.sources?.length) errors.push(`${where}: needs at least one source`);
  if (!guide.before?.effort || !guide.before?.cost || !Array.isArray(guide.before?.prepare)) {
    errors.push(`${where}: "before" needs effort, cost, and prepare[]`);
  }
  if (guide.resourceTopic && !resourceTopics[guide.resourceTopic]) errors.push(`${where}: unknown resourceTopic`);
  for (const id of guide.related || []) {
    if (!guideIds.has(id)) errors.push(`${where}: related guide "${id}" does not exist`);
  }

  const stepIds = new Set();
  for (const step of guide.steps || []) {
    const stepWhere = `${where} step "${step.id}"`;
    if (!step.id || !step.title || !step.body) errors.push(`${stepWhere}: needs id, title, and body`);
    if (stepIds.has(step.id)) errors.push(`${stepWhere}: duplicate step id`);
    stepIds.add(step.id);
    if (!["suggested", "optional"].includes(step.kind)) errors.push(`${stepWhere}: kind must be suggested or optional`);
    for (const [, term] of step.body.matchAll(/\[\[([a-z-]+)\]\]/g)) {
      if (!termIds.has(term)) errors.push(`${stepWhere}: glossary term "${term}" does not exist`);
    }
    if (step.resource && !isUrl(step.resource.href)) errors.push(`${stepWhere}: resource link must be https`);
    if (step.guideLink && !guideIds.has(step.guideLink)) errors.push(`${stepWhere}: guideLink "${step.guideLink}" does not exist`);
  }

  for (const source of guide.sources || []) {
    if (!source.name || !isUrl(source.href)) errors.push(`${where}: each source needs a name and https link`);
    if (source.checked !== null && !isDate(source.checked)) errors.push(`${where}: source "checked" must be null or YYYY-MM-DD`);
  }
}

for (const entry of glossary) {
  if (!entry.id || !entry.term || !entry.definition) errors.push(`glossary "${entry.id}": needs id, term, and definition`);
}

for (const resource of resources) {
  const where = `resource "${resource.title}"`;
  if (!resource.title || !resource.provider || !resource.description || !resource.coverage) errors.push(`${where}: missing fields`);
  if (!resourceTopics[resource.topic]) errors.push(`${where}: unknown topic "${resource.topic}"`);
  if (!/^https?:\/\//.test(resource.href)) errors.push(`${where}: invalid link`);
}

// Picture lessons: every language must have every word, every picture must exist.
const artSource = readFileSync(new URL("../src/journey/art.jsx", import.meta.url), "utf8");
const pictures = new Set([...artSource.matchAll(/^  ([a-z0-9]+): (?:<|building)/gm)].map((m) => m[1]));
const needPicture = (name, where) => { if (!pictures.has(name)) errors.push(`${where}: no picture "${name}"`); };
for (const stop of stops) {
  [stop.icon, ...stop.pics, ...stop.quiz].forEach((name) => needPicture(name, `stop "${stop.id}"`));
  if (stop.pics.length !== 4 || stop.quiz.length !== 3 || !(stop.answer in stop.quiz)) errors.push(`stop "${stop.id}": needs 4 pics, 3 quiz pics, and an answer`);
  if (!isUrl(stop.link)) errors.push(`stop "${stop.id}": bad link`);
  if (stop.guide && !guideIds.has(stop.guide)) errors.push(`stop "${stop.id}": guide "${stop.guide}" does not exist`);
}
[...cards, ...dialogues, ...stages].forEach((item) => needPicture(item.pic, `"${item.en || item.id}"`));
town.forEach(([pic, id]) => { needPicture(pic, "town"); if (!stopIds.includes(id)) errors.push(`town: unknown stop "${id}"`); });
for (const { code } of supportedLanguages) if (!journeyLanguages[code]) errors.push(`${code}: no picture lessons`);
const otherPages = readFileSync(new URL("../src/journey/OtherPages.jsx", import.meta.url), "utf8");
for (const [code, words] of Object.entries(journeyLanguages)) {
  if (!supportedLanguages.some((l) => l.code === code)) errors.push(`${code}: missing from supportedLanguages`);
  if (code !== "en" && !new RegExp(`languageNames = .*\\b${code}: "`).test(otherPages)) errors.push(`${code}: missing from languageNames`);
  // Phone numbers and deadlines must survive translation.
  for (const id of stopIds) words.stops[id]?.forEach((text, i) => {
    const digits = (value) => (value.match(/\d+/g) || []).sort().join();
    if (digits(text) !== digits(journeyLanguages.en.stops[id][i])) warnings.push(`${code}: numbers differ in stop "${id}" text ${i}: "${text}"`);
  });
  for (const key of Object.keys(journeyLanguages.en.ui)) {
    if (!(key in words.ui) || (!words.ui[key] && key !== "draft")) errors.push(`${code}: missing ui.${key}`);
  }
  if (code !== "en" && !words.ui.draft) warnings.push(`${code}: no draft label; was this translation reviewed?`);
  for (const id of stopIds) if (words.stops[id]?.filter(Boolean).length !== 10) errors.push(`${code}: stop "${id}" needs 10 texts`);
  for (const { id } of stages) if (!words.stages[id]) errors.push(`${code}: missing stage "${id}"`);
  for (const d of dialogues) {
    const own = words.dialogues[d.id];
    if (own?.length !== d.lines.length + 1 || d.lines.some((line, i) => own[i + 1]?.length !== line[1].length + 1)) errors.push(`${code}: dialogue "${d.id}" does not match`);
  }
  for (const key of Object.keys(journeyLanguages.en.rec)) if (!words.rec?.[key]) errors.push(`${code}: missing rec.${key}`);
  if (words.cards.length !== cards.length) errors.push(`${code}: needs ${cards.length} cards`);
}

// Published voice recordings: the file must exist; stale text is skipped by the app.
const voiceIndex = JSON.parse(readFileSync(new URL("../public/voice/index.json", import.meta.url), "utf8"));
const { existsSync } = await import("node:fs");
for (const [lang, clips] of Object.entries(voiceIndex)) {
  for (const [key, clip] of Object.entries(clips)) {
    if (!existsSync(new URL(`../public/voice/${clip.file}`, import.meta.url))) errors.push(`voice ${lang}/${key}: file missing`);
    const [, stop, i] = key.match(/^([a-z]+)-(\d+)$/) || [];
    const card = key.match(/^card-(\d+)$/);
    const now = card ? journeyLanguages[lang]?.cards[card[1]] : journeyLanguages[lang]?.stops[stop]?.[i];
    if (now !== clip.text) warnings.push(`voice ${lang}/${key}: text changed since recording; it will not play until re-recorded`);
  }
}

const unchecked = resources.filter((r) => !r.checked).length;
if (unchecked) warnings.push(`${unchecked} of ${resources.length} resource links not yet checked by an editor`);

// Rule watch: every lesson says which official pages its facts come from and
// when a person last checked them (see scripts/rule-watch.mjs).
const ruleSources = JSON.parse(readFileSync(new URL("../src/journey/sources.json", import.meta.url), "utf8"));
for (const id of stopIds) {
  const entry = ruleSources[id];
  if (!entry) { errors.push(`sources.json: no entry for lesson "${id}"`); continue; }
  const checked = Date.parse(entry.checked);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.checked ?? "") || Number.isNaN(checked)) errors.push(`sources.json ${id}: "checked" must be a date like 2026-12-01`);
  else if (Date.now() - checked > 180 * 86400000) warnings.push(`lesson "${id}" facts last checked ${entry.checked}; recheck them`);
  for (const source of entry.sources ?? []) {
    if (!/^https:\/\//.test(source.url ?? "")) errors.push(`sources.json ${id}: source URL must start with https://`);
    if (!source.facts) errors.push(`sources.json ${id}: say which facts ${source.url} supports`);
  }
}
for (const id of Object.keys(ruleSources)) if (!stopIds.includes(id)) errors.push(`sources.json: unknown lesson "${id}"`);

for (const warning of warnings) console.warn(`warning: ${warning}`);
if (errors.length) {
  for (const error of errors) console.error(`error: ${error}`);
  console.error(`\nContent validation failed with ${errors.length} error(s).`);
  process.exit(1);
}
console.log(`Content OK: ${guides.length} guides, ${glossary.length} glossary terms, ${resources.length} resources.`);
