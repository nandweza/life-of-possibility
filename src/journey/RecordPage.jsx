import { useEffect, useId, useRef, useState } from "react";
import { useAppState } from "../AppState.jsx";
import { Icon } from "../components/ui.jsx";
import { Art } from "./art.jsx";
import Shell, { Listen, Tick } from "./Shell.jsx";
import { cards, stops } from "./stops.js";
import {
  clipId, deleteAllVoice, deleteLocalClip, extensionFor, getFixes, getLocalClips, getProfile,
  pickRecordingType, saveFix, saveLocalClip, saveProfile,
} from "./voice.js";
import { makeZip } from "./zip.js";

const MAX_SECONDS = 30;
const CONSENT_VERSION = 1;

function newContributorId() {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const random = crypto.getRandomValues(new Uint8Array(8));
  const code = [...random].map((n) => letters[n % letters.length]).join("");
  return `HTA-${code.slice(0, 4)}-${code.slice(4)}`;
}

// Every sentence of the lessons and cards, in the order people meet them.
function sentenceGroups(j) {
  return [
    ...stops.map((stop) => ({
      id: stop.id, pic: stop.icon, title: j.stops[stop.id][0],
      items: j.stops[stop.id].map((text, i) => ({ key: `${stop.id}-${i}`, text })),
    })),
    { id: "cards", pic: "talk", title: j.rec.cardsGroup, items: j.cards.map((text, i) => ({ key: `card-${i}`, text })) },
  ];
}

export default function RecordPage() {
  const { j } = useAppState();
  const [profile, setProfile] = useState(undefined);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    getProfile().then((p) => setProfile(p?.consentVersion === CONSENT_VERSION ? p : null)).catch(() => setProfile(null));
  }, []);

  return (
    <Shell title={j.rec.title} focusKey={profile && !editing ? "record" : "consent"}>
      {profile === undefined ? null : !profile || editing ? (
        <Consent profile={profile} onDone={(p) => { setProfile(p); setEditing(false); }} />
      ) : (
        <Recorder profile={profile} onEdit={() => setEditing(true)} />
      )}
    </Shell>
  );
}

function Consent({ profile, onDone }) {
  const { j } = useAppState();
  const [checks, setChecks] = useState([Boolean(profile), Boolean(profile), Boolean(profile)]);
  const [credit, setCredit] = useState(profile?.credit || "");
  const creditId = useId();
  const statements = [j.rec.c1, j.rec.c2, j.rec.c3];

  async function begin() {
    const next = {
      id: profile?.id || newContributorId(),
      credit: credit.trim().slice(0, 60),
      consentVersion: CONSENT_VERSION,
      consentAt: new Date().toISOString(),
    };
    await saveProfile(next);
    onDone(next);
  }

  return (
    <div className="record">
      <div className="page-head">
        <h1>{j.rec.title}</h1>
        <p>{j.rec.intro}</p>
        <Listen auto text={`${j.rec.title}. ${j.rec.intro}`} />
      </div>
      <ol className="how-steps">
        {[["abc", j.rec.how1], ["talk", j.rec.how2], ["mailbox", j.rec.how3]].map(([pic, text]) => (
          <li key={pic}><Art name={pic} /><span>{text}</span></li>
        ))}
      </ol>
      <p className="record-note"><Art name="lock" /> {j.rec.stays}</p>
      <fieldset className="consent">
        <legend>{j.rec.agree}</legend>
        {statements.map((text, i) => (
          <label key={text} className="check">
            <input type="checkbox" checked={checks[i]}
              onChange={(e) => setChecks(checks.map((v, k) => (k === i ? e.target.checked : v)))} />
            <span>{text}</span>
          </label>
        ))}
      </fieldset>
      <div className="field">
        <label htmlFor={creditId}>{j.rec.credit}</label>
        <input id={creditId} value={credit} maxLength={60} autoComplete="nickname"
          onChange={(e) => setCredit(e.target.value)} aria-describedby={`${creditId}-help`} />
        <p id={`${creditId}-help`}>{j.rec.creditHelp}</p>
      </div>
      <button className="big-button" disabled={!checks.every(Boolean)} onClick={begin}>
        {j.rec.begin} <Icon name="arrow" className="flip" />
      </button>
    </div>
  );
}

function Recorder({ profile, onEdit }) {
  const { j, language } = useAppState();
  const [clips, setClips] = useState([]);
  const [fixes, setFixes] = useState([]);
  const [active, setActive] = useState(null); // key being recorded
  const [seconds, setSeconds] = useState(0);
  const [message, setMessage] = useState("");
  const [downloadUrl, setDownloadUrl] = useState(null);
  const stream = useRef(null);
  const recorder = useRef(null);
  const timer = useRef(null);
  const sure = useRef(null);
  const groups = sentenceGroups(j);
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  const mime = pickRecordingType();

  async function reload() {
    setClips(await getLocalClips().catch(() => []));
    setFixes(await getFixes().catch(() => []));
  }
  useEffect(() => {
    reload();
    return () => {
      recorder.current?.state === "recording" && recorder.current.stop();
      stream.current?.getTracks().forEach((track) => track.stop());
      clearInterval(timer.current);
    };
  }, []);
  useEffect(() => () => downloadUrl && URL.revokeObjectURL(downloadUrl), [downloadUrl]);

  const mine = (key) => clips.find((c) => c.id === clipId(language, key));
  const done = groups.flatMap((g) => g.items).filter((item) => mine(item.key)?.text === item.text).length;

  async function start(item) {
    setMessage("");
    try {
      stream.current ||= await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    } catch {
      setMessage(j.rec.micDenied);
      return;
    }
    const chunks = [];
    const rec = new MediaRecorder(stream.current, mime ? { mimeType: mime } : undefined);
    const began = Date.now();
    rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    rec.onstop = async () => {
      clearInterval(timer.current);
      setActive(null);
      const type = rec.mimeType || mime || "audio/webm";
      await saveLocalClip({
        id: clipId(language, item.key), lang: language, key: item.key, text: item.text,
        blob: new Blob(chunks, { type }), mime: type, durationMs: Date.now() - began,
        recordedAt: new Date().toISOString(),
      });
      await reload();
      setMessage(`${j.rec.saved}: ${item.text}`);
    };
    recorder.current = rec;
    rec.start();
    setActive(item.key);
    setSeconds(0);
    timer.current = setInterval(() => {
      const s = Math.floor((Date.now() - began) / 1000);
      setSeconds(s);
      if (s >= MAX_SECONDS && rec.state === "recording") rec.stop();
    }, 250);
  }

  function play(clip) {
    const audio = new Audio(URL.createObjectURL(clip.blob));
    audio.onended = () => URL.revokeObjectURL(audio.src);
    audio.play();
  }

  async function exportAll() {
    const all = await getLocalClips();
    const allFixes = await getFixes();
    const encoder = new TextEncoder();
    const files = [];
    const list = [];
    for (const clip of all) {
      const file = `${clip.lang}/${clip.key}.${extensionFor(clip.mime)}`;
      files.push({ name: file, data: new Uint8Array(await clip.blob.arrayBuffer()) });
      list.push({ lang: clip.lang, key: clip.key, file, text: clip.text, mime: clip.mime, durationMs: clip.durationMs, recordedAt: clip.recordedAt });
    }
    const metadata = {
      format: "how-to-america-voice/1",
      license: "CC-BY-4.0",
      contributor: { id: profile.id, credit: profile.credit || null },
      consent: {
        version: profile.consentVersion, givenAt: profile.consentAt, shownInLanguage: language,
        statements: [j.rec.c1, j.rec.c2, j.rec.c3],
      },
      exportedAt: new Date().toISOString(),
      clips: list,
      fixes: allFixes.map(({ lang, key, text, suggestion }) => ({ lang, key, text, suggestion })),
    };
    files.unshift({ name: "metadata.json", data: encoder.encode(JSON.stringify(metadata, null, 2)) });
    const name = `how-to-america-voice-${profile.id}-${new Date().toISOString().slice(0, 10)}.zip`;
    const blob = new Blob([makeZip(files)], { type: "application/zip" });
    const file = new File([blob], name, { type: "application/zip" });
    try {
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: j.rec.title });
        return;
      }
    } catch (error) {
      if (error.name === "AbortError") return;
    }
    const url = URL.createObjectURL(blob);
    setDownloadUrl(url);
    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    link.click();
  }

  if (!mime && mime !== "") return <p className="record-note">{j.rec.noMic}</p>;

  return (
    <div className="record">
      <div className="page-head">
        <h1>{j.rec.title}</h1>
        <p><strong>{done} / {total}</strong> {j.rec.recorded}</p>
        <div className="bar" aria-hidden="true"><span style={{ width: `${(done / total) * 100}%` }} /></div>
      </div>
      <p role="status" className="road-message">{message}</p>

      {groups.map((group) => {
        const count = group.items.filter((item) => mine(item.key)?.text === item.text).length;
        return (
          <details key={group.id} className="rec-group" open={group.id === groups.find((g) => g.items.some((i) => mine(i.key)?.text !== i.text))?.id}>
            <summary>
              <Art name={group.pic} /><span>{group.title}</span>
              <span className="rec-count">{count === group.items.length ? <Tick /> : `${count} / ${group.items.length}`}</span>
            </summary>
            <ol className="rec-list">
              {group.items.map((item) => (
                <Sentence key={item.key} item={item} clip={mine(item.key)} recording={active === item.key}
                  busy={active !== null} seconds={seconds} onRecord={() => start(item)}
                  onStop={() => recorder.current?.stop()} onPlay={play}
                  onDelete={async (clip) => { await deleteLocalClip(clip.id); reload(); }}
                  fix={fixes.find((f) => f.id === clipId(language, item.key))}
                  onFix={async (suggestion) => {
                    await saveFix({ id: clipId(language, item.key), lang: language, key: item.key, text: item.text, suggestion: suggestion.trim() });
                    reload();
                  }} />
              ))}
            </ol>
          </details>
        );
      })}

      <section className="rec-send">
        <button className="big-button" disabled={!clips.length && !fixes.length} onClick={exportAll}>{j.rec.send}</button>
        <p>{j.rec.sendHelp}</p>
        {downloadUrl && <a className="text-link" href={downloadUrl} download>{j.rec.send} (.zip)</a>}
        <p className="rec-id">{j.rec.number}: <strong dir="ltr">{profile.id}</strong></p>
        <p>{j.rec.withdraw}</p>
        <div className="row">
          <button className="big-button is-plain" onClick={onEdit}>{j.rec.edit}</button>
          <button className="big-button is-plain is-danger" onClick={() => sure.current.showModal()}>{j.rec.deleteAll}</button>
        </div>
      </section>
      <dialog ref={sure} className="call-dialog" aria-labelledby="rec-sure">
        <h2 id="rec-sure">{j.rec.deleteSure}</h2>
        <div className="row">
          <button className="big-button is-danger" onClick={async () => { sure.current.close(); await deleteAllVoice(); window.location.reload(); }}>{j.ui.yes}</button>
          <button className="big-button is-plain" onClick={() => sure.current.close()}>{j.ui.no}</button>
        </div>
      </dialog>
    </div>
  );
}

function Sentence({ item, clip, recording, busy, seconds, onRecord, onStop, onPlay, onDelete, fix, onFix }) {
  const { j } = useAppState();
  const [fixing, setFixing] = useState(false);
  const [draft, setDraft] = useState(fix?.suggestion || "");
  const fixId = useId();
  const current = clip?.text === item.text;
  return (
    <li className={`rec-item${current ? " is-done" : ""}${recording ? " is-recording" : ""}`}>
      <p className="rec-text">{item.text}</p>
      <div className="rec-buttons">
        {recording ? (
          <button className="big-button is-danger" onClick={onStop}>■ {j.rec.stopRec} <span dir="ltr">0:{String(seconds).padStart(2, "0")}</span></button>
        ) : (
          <button className="big-button" disabled={busy} onClick={onRecord}>● {current ? j.rec.redo : j.rec.record}</button>
        )}
        {clip && !recording && (
          <>
            <button className="big-button is-plain" disabled={busy} onClick={() => onPlay(clip)}>▶ {j.rec.play}</button>
            <button className="big-button is-plain is-danger" disabled={busy} aria-label={`${j.rec.drop}: ${item.text}`} onClick={() => onDelete(clip)}>×</button>
          </>
        )}
        <button className="text-link" aria-expanded={fixing} onClick={() => setFixing(!fixing)}>{j.rec.fix}</button>
      </div>
      {recording && <p className="visually-hidden" role="status">{j.rec.recording}</p>}
      {fixing && (
        <div className="field">
          <label htmlFor={fixId}>{j.rec.fixHelp}</label>
          <textarea id={fixId} rows={2} value={draft} onChange={(e) => setDraft(e.target.value)}
            onBlur={() => onFix(draft)} />
        </div>
      )}
      {fix && !fixing && <p className="rec-fix">✎ {fix.suggestion}</p>}
    </li>
  );
}
