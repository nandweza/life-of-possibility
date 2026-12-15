import { Fragment, useId, useState } from "react";
import { Link } from "react-router-dom";
import { useAppState } from "../AppState.jsx";
import { getTerm } from "../content/glossary.js";

const iconPaths = {
  briefcase: "M9 6V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1m-11 0h16a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a1 1 0 0 1 1-1Zm-1 6h18",
  wallet: "M4 7h15a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Zm0 0 12-3v3m0 7h.01",
  book: "M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2V5Zm0 15a2 2 0 0 0 2 2h13v-4",
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z",
  home: "M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1v-8Z",
  shield: "M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6l-7-3Zm-3 9 2 2 4-4",
  people: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-6 9a6 6 0 0 1 12 0m1-9a3 3 0 1 0 0-6m2 15h3a5 5 0 0 0-4-5",
  store: "M4 9h16l-1-5H5L4 9Zm0 0v11h16V9M9 20v-6h6v6M4 9a3 3 0 0 0 5 1 3 3 0 0 0 6 0 3 3 0 0 0 5-1",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4",
  check: "m5 12 5 5 9-10",
  print: "M7 9V3h10v6M7 17H4v-6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6h-3m-10-3h10v7H7v-7Z",
  arrow: "M5 12h14m-5-5 5 5-5 5",
  external: "M14 4h6v6m0-6-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
};

export function Icon({ name, size = 20, className = "" }) {
  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

export function ExternalLink({ href, children, className }) {
  const { t } = useAppState();
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
      <Icon name="external" size={14} className="icon-inline" />
      <span className="visually-hidden"> {t.opensNewTab}</span>
    </a>
  );
}

// Inline glossary term: a button that reveals the definition in place.
export function Term({ id }) {
  const { t } = useAppState();
  const entry = getTerm(id);
  const [open, setOpen] = useState(false);
  const definitionId = useId();
  if (!entry) return id;

  return (
    <span className="term">
      <button
        type="button"
        className="term-button"
        aria-expanded={open}
        aria-controls={definitionId}
        title={t.showDefinition(entry.term)}
        onClick={() => setOpen((value) => !value)}
      >
        {entry.term}
      </button>
      <span id={definitionId} className="term-definition" hidden={!open}>
        <strong>{entry.term}:</strong> {entry.definition}{" "}
        <Link to={`/glossary#${entry.id}`}>Glossary</Link>
      </span>
    </span>
  );
}

// Renders text with [[term-id]] markers as glossary terms.
export function RichText({ text }) {
  const parts = text.split(/\[\[([a-z-]+)\]\]/);
  return parts.map((part, index) =>
    index % 2 === 1 ? <Term id={part} key={index} /> : <Fragment key={index}>{part}</Fragment>,
  );
}

export function plainText(text) {
  return text.replace(/\[\[([a-z-]+)\]\]/g, (_, id) => getTerm(id)?.term || id);
}
