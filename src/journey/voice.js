// Human voice recordings.
//  - Recordings made on this phone (Record page) live in IndexedDB and never
//    leave the phone unless the person exports them.
//  - Published recordings, reviewed by the project, live in public/voice/.
// A recording is used only while its text still matches the sentence on
// screen, so a corrected translation never plays an old recording.
import { useEffect, useState } from "react";

const DB_NAME = "how-to-america-voice";
let dbPromise;

function openDb() {
  if (!("indexedDB" in window)) return Promise.reject(new Error("no IndexedDB"));
  dbPromise ||= new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      db.createObjectStore("clips", { keyPath: "id" });
      db.createObjectStore("fixes", { keyPath: "id" });
      db.createObjectStore("profile");
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return dbPromise;
}

async function run(store, mode, action) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, mode);
    const request = action(tx.objectStore(store));
    tx.oncomplete = () => resolve(request?.result);
    tx.onerror = tx.onabort = () => reject(tx.error);
  });
}

export const clipId = (lang, key) => `${lang}/${key}`;
export const getLocalClips = (lang) =>
  run("clips", "readonly", (s) => s.getAll()).then((all) => all.filter((c) => !lang || c.lang === lang));
export const saveLocalClip = (clip) => run("clips", "readwrite", (s) => s.put(clip)).then(changed);
export const deleteLocalClip = (id) => run("clips", "readwrite", (s) => s.delete(id)).then(changed);
export const getFixes = () => run("fixes", "readonly", (s) => s.getAll());
export const saveFix = (fix) => run("fixes", "readwrite", (s) => (fix.suggestion ? s.put(fix) : s.delete(fix.id)));
export const getProfile = () => run("profile", "readonly", (s) => s.get("me"));
export const saveProfile = (profile) => run("profile", "readwrite", (s) => s.put(profile, "me"));

export async function deleteAllVoice() {
  if (!("indexedDB" in window)) return;
  const db = await dbPromise?.catch(() => null);
  db?.close();
  dbPromise = undefined;
  await new Promise((resolve) => {
    const request = indexedDB.deleteDatabase(DB_NAME);
    request.onsuccess = request.onerror = request.onblocked = resolve;
  });
  changed();
}

// Tell open Listen buttons that local recordings changed.
let version = 0;
const listeners = new Set();
function changed() {
  version += 1;
  listeners.forEach((listener) => listener(version));
}

let manifest;
function getManifest() {
  manifest ||= fetch(`${import.meta.env.BASE_URL}voice/index.json`)
    .then((response) => (response.ok ? response.json() : {}))
    .catch(() => ({}));
  return manifest;
}

// items: [{ key, text }] -> { urls, credits } when every item has a recording, else null.
export function useClips(lang, items) {
  const [found, setFound] = useState(null);
  const [localVersion, setLocalVersion] = useState(version);
  const signature = JSON.stringify([lang, items]);

  useEffect(() => {
    listeners.add(setLocalVersion);
    return () => listeners.delete(setLocalVersion);
  }, []);

  useEffect(() => {
    const wanted = JSON.parse(signature)[1];
    if (!wanted.length) return undefined;
    let cancelled = false;
    const objectUrls = [];
    (async () => {
      const published = (await getManifest())[lang] || {};
      const local = await getLocalClips(lang).catch(() => []);
      const result = { urls: [], credits: new Set(), own: false };
      for (const { key, text } of wanted) {
        const mine = local.find((c) => c.key === key && c.text === text);
        const shared = published[key];
        if (mine) {
          const url = URL.createObjectURL(mine.blob);
          objectUrls.push(url);
          result.urls.push(url);
          result.own = true;
        } else if (shared && shared.text === text) {
          result.urls.push(`${import.meta.env.BASE_URL}voice/${shared.file}`);
          if (shared.credit) result.credits.add(shared.credit);
        } else {
          if (!cancelled) setFound(null);
          return;
        }
      }
      if (!cancelled) setFound({ ...result, credits: [...result.credits], signature });
    })();
    return () => {
      cancelled = true;
      objectUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [lang, signature, localVersion]);

  // Never return recordings that belonged to the previous sentence.
  return found?.signature === signature ? found : null;
}

export function pickRecordingType() {
  if (typeof MediaRecorder === "undefined") return null;
  const types = ["audio/webm;codecs=opus", "audio/mp4", "audio/ogg;codecs=opus", "audio/webm"];
  return types.find((type) => MediaRecorder.isTypeSupported?.(type)) || "";
}

export function extensionFor(mime) {
  if (mime.includes("mp4")) return "m4a";
  if (mime.includes("ogg")) return "ogg";
  return "webm";
}
