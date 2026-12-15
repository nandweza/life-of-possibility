import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAppState } from "./AppState.jsx";
import { Icon } from "./components/ui.jsx";
import { supportedLanguages } from "./i18n/strings.js";

const navigation = [
  { to: "/", key: "start", end: true },
  { to: "/library", key: "library" },
  { to: "/resources", key: "resources" },
  { to: "/education", key: "education" },
  { to: "/living-well", key: "livingWell" },
  { to: "/scholarships", key: "scholarships" },
  { to: "/glossary", key: "glossary" },
  { to: "/about", key: "about" },
  { to: "/contact", key: "contact" },
];

// Each page renders its own layout, so the last path is tracked at module level.
let lastPathname = null;

// Shared page frame: skip link, header, navigation, language control, footer.
// `title` sets the browser tab title. `translated` marks pages whose content
// exists in the selected language (otherwise content is labelled as English).
export default function GuideLayout({ children, title, translated = false }) {
  const { t, language, setLanguage, contentLangProps } = useAppState();
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const navId = useId();
  const languageId = useId();

  useEffect(() => {
    document.title = title ? `${title} | How to America` : "How to America";
  }, [title]);

  // After navigating, move focus to the new page so keyboard and screen-reader
  // users start at the top of the new content.
  useEffect(() => {
    const isFirstLoad = lastPathname === null;
    const changed = lastPathname !== pathname;
    lastPathname = pathname;
    if (isFirstLoad || !changed) return;
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  function skipToMain(event) {
    // A plain #main link would change the route under HashRouter.
    event.preventDefault();
    mainRef.current?.focus();
  }

  return (
    <div className="guide-page">
      <a className="skip-link" href="#main" onClick={skipToMain}>
        {t.skipToContent}
      </a>
      <header className="guide-header">
        <Link className="wordmark" dir="ltr" to="/">
          <span>HOW TO</span> AMERICA
          <span className="visually-hidden"> — {t.brandTagline}</span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls={navId}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? "close" : "menu"} />
          {menuOpen ? t.closeMenu : t.menu}
        </button>

        <nav
          id={navId}
          className={`guide-nav${menuOpen ? " is-open" : ""}`}
          aria-label={t.mainNavigation}
        >
          {navigation.map(({ to, key, end }) => (
            <NavLink key={to} to={to} end={end}>
              {t.nav[key]}
            </NavLink>
          ))}
        </nav>

        <div className="guide-language-control">
          <label htmlFor={languageId}>{t.language}</label>
          <select
            id={languageId}
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
          >
            {supportedLanguages.map(({ code, native, label }) => (
              <option value={code} key={code} lang={code}>
                {native === label ? native : `${native} (${label})`}
              </option>
            ))}
          </select>
          <Link to="/languages" className="language-more">
            {t.footerLinks.languages}
          </Link>
        </div>
      </header>

      {language !== "en" && (
        <div className="language-notice">
          {!translated && <p>{t.contentInEnglish}</p>}
          <p>{t.interfaceUnreviewed}</p>
        </div>
      )}

      <main id="main" ref={mainRef} tabIndex={-1} {...(translated ? {} : contentLangProps)}>
        {children}
      </main>

      <footer className="guide-footer">
        <section className="urgent-help" aria-labelledby="urgent-help-title">
          <h2 id="urgent-help-title">{t.urgentTitle}</h2>
          <p>{t.urgentText}</p>
        </section>
        <div className="footer-row">
          <p className="footer-brand">
            <strong>HOW TO AMERICA</strong>
            <span>{t.footerMission}</span>
            <span>{t.footerMotto}</span>
          </p>
          <ul className="footer-links">
            <li><Link to="/standards">{t.footerLinks.standards}</Link></li>
            <li><Link to="/languages">{t.footerLinks.languages}</Link></li>
            <li><Link to="/contact">{t.footerLinks.contact}</Link></li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
