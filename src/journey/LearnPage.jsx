import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { useAppState } from "../AppState.jsx";
import { Icon } from "../components/ui.jsx";
import { Art, Person, Scene } from "./art.jsx";
import Shell, { CallButton, Listen, Tick } from "./Shell.jsx";
import { journeyLanguages, showEnglishFor } from "./lang/index.js";
import { getStop } from "./stops.js";
import ruleSources from "./sources.json";

// "2026-12-01" in the reader's language, or as written when the phone has no
// date names for that language.
function showDate(iso, lang) {
  if (!Intl.DateTimeFormat.supportedLocalesOf([lang]).length) return iso;
  return new Intl.DateTimeFormat(lang, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}

// English under draft translations, with its own speaker button.
function EnglishHelp({ text }) {
  const { language } = useAppState();
  if (!showEnglishFor.includes(language)) return null;
  return (
    <div className="english-help" lang="en" dir="ltr">
      <p><strong>English:</strong> {text}</p>
      <Listen compact text={text} lang="en" />
    </div>
  );
}

export default function LearnPage() {
  const { stopId } = useParams();
  const stop = getStop(stopId);
  if (!stop) return <Navigate to="/" replace />;
  return <Lesson key={stopId} stop={stop} />;
}

// Screens 0-3: one picture and one sentence. Screen 4: a picture question.
// Screen 5: one real-life step.
function Lesson({ stop }) {
  const { j, journey, setJourney, language } = useAppState();
  const navigate = useNavigate();
  const [screen, setScreen] = useState(0);
  const [answer, setAnswer] = useState(null);
  const words = j.stops[stop.id];
  const english = journeyLanguages.en.stops[stop.id];
  const title = words[0];
  const question = words[5];
  const answers = words.slice(6, 9);
  const right = answer === stop.answer;
  const clip = (index) => ({ key: `${stop.id}-${index}`, text: words[index] });
  const { who, done } = journey;

  return (
    <Shell title={title} focusKey={`${stop.id}-${screen}`}>
      <article className="lesson">
        <div className="lesson-top">
          <Link to="/" className="round" aria-label={j.ui.close}><Icon name="close" /></Link>
          <div className="dots" aria-hidden="true">{[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className={i <= screen ? "on" : ""} />)}</div>
          <span className="visually-hidden">{screen + 1} / 6</span>
        </div>
        <h1 className="lesson-title">{title}</h1>

        {screen < 4 && (
          <>
            <Scene who={who} pic={stop.pics[screen]} index={screen} mood={["sad", "stranger"].includes(stop.pics[screen]) ? "worried" : "happy"} />
            <p className="sentence">{words[screen + 1]}</p>
            <Listen auto text={words[screen + 1]} clips={[clip(screen + 1)]} />
            <EnglishHelp text={english[screen + 1]} />
            {screen === 3 && <p className="small-note">{j.ui.officialCheck}</p>}
          </>
        )}

        {screen === 4 && (
          <>
            <div className="ask-row"><Person who={who} /><p className="sentence">{question}</p></div>
            <Listen auto text={`${question} ${answers.join(". ")}`} clips={[5, 6, 7, 8].map(clip)} />
            <EnglishHelp text={`${english[5]} (${english.slice(6, 9).join(" / ")})`} />
            <div className="tiles tiles-3">
              {answers.map((text, i) => (
                <button key={text} className={`tile${answer === i ? (right ? " is-right" : " is-wrong") : ""}`} onClick={() => setAnswer(i)}>
                  {answer === i && right && <Tick />}
                  <Art name={stop.quiz[i]} /><span>{text}</span>
                </button>
              ))}
            </div>
            <p role="status" className={`feedback${right ? " is-right" : ""}`}>{answer === null ? "" : right ? j.ui.good : j.ui.again}</p>
          </>
        )}

        {screen === 5 && (
          <>
            <div className="ask-row"><Person who={who} /><p className="sentence"><small>{j.ui.doNow}</small>{words[9]}</p></div>
            <Listen auto text={`${j.ui.doNow}. ${words[9]}`} clips={[clip(9)]} />
            <EnglishHelp text={english[9]} />
            <div className="do-list">
              {stop.call && <CallButton number={stop.call} />}
              <a className="big-button is-plain" href={stop.link} target="_blank" rel="noreferrer">
                <span>{j.ui.open}<small dir="ltr">{new URL(stop.link).hostname.replace("www.", "")}</small></span> <Icon name="external" />
              </a>
              {stop.guide && <Link className="text-link" to={`/guides/${stop.guide}`}>{j.ui.more}</Link>}
            </div>
            {ruleSources[stop.id] && (
              <p className="checked-note">
                <Icon name="check" /> {j.ui.checked} <time dateTime={ruleSources[stop.id].checked}>{showDate(ruleSources[stop.id].checked, language)}</time>
              </p>
            )}
            <div className="wizard-bar">
              <button className="big-button" onClick={() => {
                setJourney({ done: [...new Set([...done, stop.id])] });
                navigate("/");
              }}><Icon name="check" /> {j.ui.done}</button>
              <button className="big-button is-plain" onClick={() => { setJourney({ done: done.filter((id) => id !== stop.id) }); navigate("/"); }}>{j.ui.later}</button>
            </div>
          </>
        )}

        {screen < 5 && (
          <div className="wizard-bar">
            {screen > 0 && <button className="big-button is-plain" onClick={() => setScreen(screen - 1)}>{j.ui.back}</button>}
            <button className="big-button" onClick={() => setScreen(screen + 1)}>{j.ui.next} <Icon name="arrow" className="flip" /></button>
          </div>
        )}
        {screen === 5 && <button className="text-link" onClick={() => { setScreen(0); setAnswer(null); }}>{j.ui.restart}</button>}
      </article>
    </Shell>
  );
}
