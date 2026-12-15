import { useCallback, useEffect, useId, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAppState } from "../AppState.jsx";
import { Icon } from "../components/ui.jsx";
import { supportedLanguages } from "../i18n/strings.js";
import { Art } from "./art.jsx";
import { stopSpeaking, useSpeech } from "./speech.js";
import { useClips } from "./voice.js";

const tabs = [
  ["/", "path", "star"],
  ["/town", "town", "house"],
  ["/talk", "talk", "talk"],
  ["/help", "help", "phone911"],
];

const SpeakerIcon = ({ playing }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
    {playing ? <path d="M6 6h12v12H6Z" /> : (
      <>
        <path d="M3 9v6h4l6 5V4L7 9Z" />
        <path d="M16 8c3 2 3 6 0 8m2-11c5 4 5 10 0 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </>
    )}
  </svg>
);

const noClips = [];

// A large speaker button. Once used, later screens read themselves (`auto`).
// clips: [{ key, text }] of human recordings that, when all exist, replace the phone voice.
export function Listen({ text, lang, auto = false, compact = false, clips = noClips }) {
  const { j, language, autoRead, setAutoRead } = useAppState();
  const code = lang || language;
  const { speak: speakText, speaking, available: hasVoice } = useSpeech(code);
  const recorded = useClips(code, clips);
  const available = hasVoice || Boolean(recorded);
  const urls = recorded?.urls;
  const speak = useCallback((value) => speakText(value, urls), [speakText, urls]);
  useEffect(() => {
    if (!auto) return undefined;
    if (autoRead && available) speak(text);
    return stopSpeaking;
  }, [auto, autoRead, available, speak, text]);

  if (!available) {
    return compact ? null : <p className="no-voice">{j.ui.noVoice}</p>;
  }
  return (
    <>
    <button
      type="button"
      className={`listen${compact ? " listen-compact" : ""}`}
      aria-label={compact ? `${speaking ? j.ui.stop : j.ui.listen}: ${text}` : undefined}
      onClick={() => {
        if (speaking) {
          stopSpeaking();
          if (auto) setAutoRead(false);
        } else {
          // Turning auto-reading on makes the effect above read this screen.
          if (auto && !autoRead) setAutoRead(true);
          else speak(text);
        }
      }}
    >
      <SpeakerIcon playing={speaking} />
      {!compact && <span>{speaking ? j.ui.stop : j.ui.listen}</span>}
    </button>
    {!compact && recorded && (
      <p className="voice-credit">{j.rec.voiceBy}: {recorded.own ? j.rec.yourVoice : recorded.credits.join(", ") || j.rec.community}</p>
    )}
    </>
  );
}

export function LanguageMenu() {
  const { language, setLanguage, j } = useAppState();
  const id = useId();
  return (
    <div className="lang-menu">
      <label htmlFor={id}>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18" />
        </svg>
        <span className="visually-hidden">{j.ui.pickLang}</span>
      </label>
      <select id={id} value={language} onChange={(e) => setLanguage(e.target.value)}>
        {supportedLanguages.map(({ code, native }) => <option key={code} value={code} lang={code}>{native}</option>)}
      </select>
    </div>
  );
}

// Phone call with a confirm step, so a wrong touch does not call 911.
export function CallButton({ number, label }) {
  const { j } = useAppState();
  const ref = useRef(null);
  const titleId = useId();
  return (
    <>
      <button type="button" className="call-button" onClick={() => ref.current.showModal()}>
        <Art name="phone" /> <span><bdi dir="ltr">{number}</bdi>{label && <small>{label}</small>}</span>
      </button>
      <dialog ref={ref} className="call-dialog" aria-labelledby={titleId}>
        <h2 id={titleId}>{j.ui.callQ}</h2>
        <p className="call-number" dir="ltr">{number}</p>
        <div className="row">
          <a className="big-button" href={`tel:${number.replace(/\D/g, "")}`}>{j.ui.call}</a>
          <button type="button" className="big-button is-plain" onClick={() => ref.current.close()}>{j.ui.no}</button>
        </div>
      </dialog>
    </>
  );
}

// Every page mounts its own Shell, so the last screen is tracked here.
let lastScreen = null;

export default function Shell({ title, children, focusKey = "" }) {
  const { j, t } = useAppState();
  const { pathname } = useLocation();
  const main = useRef(null);

  useEffect(() => {
    document.title = `${title} | How to America`;
  }, [title]);

  // Move to the top of new screens so keyboard and screen-reader users follow.
  useEffect(() => {
    const screen = `${pathname} ${focusKey}`;
    const first = lastScreen === null;
    if (screen === lastScreen) return;
    lastScreen = screen;
    if (first) return;
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [pathname, focusKey]);

  return (
    <div className="jr">
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); main.current?.focus(); }}>{t.skipToContent}</a>
      <header className="jr-header">
        <Link className="wordmark" dir="ltr" to="/"><span>HOW TO</span> AMERICA</Link>
        <LanguageMenu />
      </header>
      <main id="main" ref={main} tabIndex={-1} className="jr-main">{children}</main>
      <footer className="jr-footer">
        {j.ui.draft && <p>{j.ui.draft}</p>}
        <p>{j.ui.notGov}</p>
        <p className="jr-footer-links">
          <Link to="/record">{j.rec.title}</Link>
          <Link to="/library">{j.ui.more}</Link>
          <Link to="/about">{j.ui.about}</Link>
          <Link to="/contact">{j.ui.contact}</Link>
          <Link to="/standards">{t.footerLinks.standards}</Link>
        </p>
      </footer>
      <nav className="tabs" aria-label={t.mainNavigation}>
        {tabs.map(([to, key, pic]) => (
          <NavLink key={to} to={to} end={to === "/"}><Art name={pic} /><span>{j.ui[key]}</span></NavLink>
        ))}
      </nav>
    </div>
  );
}

export const Tick = () => <span className="tick"><Icon name="check" size={18} /></span>;
