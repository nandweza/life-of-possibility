import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useAppState } from "../AppState.jsx";
import { supportedLanguages } from "../i18n/strings.js";
import { Icon } from "../components/ui.jsx";
import { Art, characters, Person } from "./art.jsx";
import Shell, { Listen, Tick } from "./Shell.jsx";
import { stages, stopIds, stops, getStop } from "./stops.js";

export default function PathPage() {
  const { journey, language, setLanguage } = useAppState();
  const [params, setParams] = useSearchParams();
  const [making, setMaking] = useState(false);

  // Links made by a helper: #/?path=ssn,home&lang=sw
  const shared = [...new Set((params.get("path") || "").split(","))].filter((id) => stopIds.includes(id));
  const sharedLang = params.get("lang");
  const appliedLang = useRef(false);
  useEffect(() => {
    if (appliedLang.current || !shared.length) return;
    appliedLang.current = true;
    if (sharedLang !== language && supportedLanguages.some((l) => l.code === sharedLang)) setLanguage(sharedLang);
  });

  if (shared.length) return <SharedPath ids={shared} close={() => setParams({}, { replace: true })} />;
  if (!journey.path.length || making) return <MakePath firstStep={making ? 1 : 0} onDone={() => setMaking(false)} />;
  return <Road onMake={() => setMaking(true)} />;
}

function SharedPath({ ids, close }) {
  const { j, setJourney } = useAppState();
  return (
    <Shell title={j.ui.shared}>
      <div className="wizard">
        <Person who="amina" className="wizard-person" />
        <h1>{j.ui.shared}</h1>
        <ol className="mini-stops">
          {ids.map((id) => <li key={id}><Art name={getStop(id).icon} />{j.stops[id][0]}</li>)}
        </ol>
        <button className="big-button" onClick={() => { setJourney({ path: ids }); close(); }}>{j.ui.useIt}</button>
        <button className="big-button is-plain" onClick={close}>{j.ui.noThanks}</button>
      </div>
    </Shell>
  );
}

function MakePath({ firstStep, onDone }) {
  const { j, language, setLanguage, journey, setJourney } = useAppState();
  const [step, setStep] = useState(firstStep);
  const [picked, setPicked] = useState(journey.path);
  const [error, setError] = useState(false);
  const titles = [j.ui.pickLang, j.ui.pickFriend, j.ui.pickStage, j.ui.pickNeeds];
  const title = titles[step];

  function finish() {
    if (!picked.length) return setError(true);
    // Keep an order the person already made; new stops go last.
    const kept = journey.path.filter((id) => picked.includes(id));
    const added = stopIds.filter((id) => picked.includes(id) && !kept.includes(id));
    setJourney({ path: [...kept, ...added] });
    window.scrollTo(0, 0);
    return onDone();
  }

  return (
    <Shell title={title} focusKey={`make-${step}`}>
      <div className="wizard">
        <div className="dots" aria-hidden="true">{titles.map((text, i) => <span key={text} className={i <= step ? "on" : ""} />)}</div>
        <div className="wizard-guide">
          <Person who={journey.who} className="wizard-person" />
          <div className="bubble">
            {step === 0 && <p>{j.ui.hello}</p>}
            <h1>{title}</h1>
            <Listen auto text={step === 0 ? `${j.ui.hello} ${title}` : title} />
          </div>
        </div>

        {step === 0 && (
          <div className="lang-tiles">
            {supportedLanguages.map(({ code, native, dir }) => (
              <button key={code} lang={code} dir={dir} aria-pressed={language === code} className="lang-tile"
                onClick={() => { setLanguage(code); setStep(1); }}>{native}</button>
            ))}
          </div>
        )}

        {step === 1 && (
          <div className="tiles">
            {characters.map((c) => (
              <button key={c.id} className="tile" aria-pressed={journey.who === c.id}
                onClick={() => { setJourney({ who: c.id }); setStep(2); }}>
                <Person who={c.id} /><span>{c.name}</span>
              </button>
            ))}
          </div>
        )}

        {step === 2 && (
          <div className="tiles tiles-3">
            {stages.map((stage) => (
              <button key={stage.id} className="tile"
                onClick={() => { if (!journey.path.length) setPicked(stage.suggest); setStep(3); }}>
                <Art name={stage.pic} /><span>{j.stages[stage.id]}</span>
              </button>
            ))}
          </div>
        )}

        {step === 3 && (
          <>
            <div className="tiles">
              {stops.map((stop) => (
                <button key={stop.id} className="tile" aria-pressed={picked.includes(stop.id)}
                  onClick={() => { setError(false); setPicked((p) => (p.includes(stop.id) ? p.filter((x) => x !== stop.id) : [...p, stop.id])); }}>
                  {picked.includes(stop.id) && <Tick />}
                  <Art name={stop.icon} /><span>{j.stops[stop.id][0]}</span>
                </button>
              ))}
            </div>
            <p role="alert" className="error-text">{error ? j.ui.empty : ""}</p>
          </>
        )}

        <div className="wizard-bar">
          {step > 0 && <button className="big-button is-plain" onClick={() => setStep(step - 1)}>{j.ui.back}</button>}
          {step === 0 && <button className="big-button" onClick={() => setStep(1)}>{j.ui.start} <Icon name="arrow" className="flip" /></button>}
          {step === 1 && <button className="big-button" onClick={() => setStep(2)}>{j.ui.next} <Icon name="arrow" className="flip" /></button>}
          {step === 3 && <button className="big-button" onClick={finish}>{j.ui.makePath} <Icon name="check" /></button>}
        </div>
      </div>
    </Shell>
  );
}

function Road({ onMake }) {
  const { j, language, journey, setJourney, eraseJourney, saveEnabled, setSaveEnabled } = useAppState();
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [asking, setAsking] = useState(!saveEnabled && !journey.askedSave);
  const eraseDialog = useRef(null);
  const { path, done, who } = journey;
  const current = path.find((id) => !done.includes(id));
  const doneCount = path.filter((id) => done.includes(id)).length;

  function move(index, by) {
    const next = [...path];
    [next[index], next[index + by]] = [next[index + by], next[index]];
    setJourney({ path: next });
    setMessage(`${j.stops[path[index]][0]}: ${index + by + 1}`);
  }

  async function share() {
    const url = `${window.location.href.split("#")[0]}#/?path=${path.join(",")}&lang=${language}`;
    try {
      if (navigator.share) await navigator.share({ title: j.ui.yourPath, url });
      else {
        await navigator.clipboard.writeText(url);
        setMessage(j.ui.copied);
      }
    } catch (error) {
      if (error.name !== "AbortError") setMessage(url);
    }
  }

  return (
    <Shell title={j.ui.path}>
      <div className="road-head">
        <h1>{j.ui.path}</h1>
        <p><strong>{doneCount} / {path.length}</strong> {j.ui.stopsDone}</p>
        <div className="bar" aria-hidden="true"><span style={{ width: `${(doneCount / path.length) * 100}%` }} /></div>
      </div>

      {!current && (
        <div className="celebrate">
          <Person who={who} /><Art name="star" />
          <h2>{j.ui.allDone}</h2>
        </div>
      )}

      {asking && (
        <section className="ask">
          <Art name="phone" />
          <div><h2>{j.ui.save}</h2><p>{j.ui.saveNote}</p></div>
          <div className="row">
            <button className="big-button" onClick={() => { setSaveEnabled(true); setAsking(false); }}>{j.ui.yes}</button>
            <button className="big-button is-plain" onClick={() => { setJourney({ askedSave: true }); setAsking(false); }}>{j.ui.no}</button>
          </div>
        </section>
      )}

      <ol className={`road${editing ? " is-editing" : ""}`}>
        {path.map((id, index) => {
          const isDone = done.includes(id);
          const isCurrent = id === current;
          const name = j.stops[id][0];
          return (
            <li key={id} className={`road-stop${isDone ? " is-done" : ""}${isCurrent ? " is-current" : ""}`}>
              <Link to={`/learn/${id}`} className="road-link">
                <span className="road-disc"><Art name={getStop(id).icon} />{isDone && <Tick />}</span>
                <span className="road-name">
                  {name}
                  {isCurrent && <small>{j.ui.you}</small>}
                  {isDone && <span className="visually-hidden"> — {j.ui.finish}</span>}
                </span>
                {isCurrent && !editing && <Person who={who} className="road-person" />}
              </Link>
              {editing && (
                <span className="road-edit">
                  <button disabled={index === 0} aria-label={`${j.ui.up}: ${name}`} onClick={() => move(index, -1)}>↑</button>
                  <button disabled={index === path.length - 1} aria-label={`${j.ui.down}: ${name}`} onClick={() => move(index, 1)}>↓</button>
                  <button disabled={path.length === 1} aria-label={`${j.ui.remove}: ${name}`}
                    onClick={() => { setJourney({ path: path.filter((x) => x !== id) }); setMessage(`${j.ui.remove}: ${name}`); }}>×</button>
                </span>
              )}
            </li>
          );
        })}
      </ol>

      {editing && path.length < stopIds.length && (
        <section className="add-list">
          <h2>{j.ui.add}</h2>
          <div className="tiles">
            {stops.filter((s) => !path.includes(s.id)).map((s) => (
              <button key={s.id} className="tile" aria-label={`${j.ui.add}: ${j.stops[s.id][0]}`}
                onClick={() => { setJourney({ path: [...path, s.id] }); setMessage(`${j.ui.add}: ${j.stops[s.id][0]}`); }}>
                <span className="plus" aria-hidden="true">+</span><Art name={s.icon} /><span>{j.stops[s.id][0]}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      <p role="status" className="road-message">{message}</p>
      <div className="road-actions">
        <button className="big-button" aria-pressed={editing} onClick={() => setEditing(!editing)}>{editing ? j.ui.finish : j.ui.change}</button>
        <button className="big-button is-plain" onClick={share}>{j.ui.share}</button>
        <button className="big-button is-plain" onClick={() => window.print()}><Icon name="print" /> {j.ui.print}</button>
        <button className="big-button is-plain" onClick={onMake}>{j.ui.pickFriend}</button>
        <button className="big-button is-plain is-danger" onClick={() => eraseDialog.current.showModal()}>{j.ui.erase}</button>
      </div>
      <dialog ref={eraseDialog} className="call-dialog" aria-labelledby="erase-title">
        <h2 id="erase-title">{j.ui.eraseSure}</h2>
        <div className="row">
          <button className="big-button is-danger" onClick={() => { eraseDialog.current.close(); eraseJourney(); }}>{j.ui.yes}</button>
          <button className="big-button is-plain" onClick={() => eraseDialog.current.close()}>{j.ui.no}</button>
        </div>
      </dialog>
    </Shell>
  );
}
