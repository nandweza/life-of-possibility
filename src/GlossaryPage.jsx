import { useEffect, useId, useState } from "react";
import { useLocation } from "react-router-dom";
import GuideLayout from "./GuideLayout.jsx";
import { glossary } from "./content/glossary.js";

export default function GlossaryPage() {
  const { hash } = useLocation();
  const [query, setQuery] = useState("");
  const searchId = useId();
  const highlighted = hash.slice(1);

  useEffect(() => {
    if (!highlighted) return;
    const el = document.getElementById(highlighted);
    if (el) {
      el.scrollIntoView({ block: "center" });
      el.focus({ preventScroll: true });
    }
  }, [highlighted]);

  const q = query.trim().toLocaleLowerCase();
  const entries = [...glossary]
    .sort((a, b) => a.term.localeCompare(b.term))
    .filter((e) => !q || `${e.term} ${e.definition}`.toLocaleLowerCase().includes(q));

  return (
    <GuideLayout title="Glossary">
      <div className="content-main">
        <section className="guide-intro" aria-labelledby="glossary-title">
          <p className="eyebrow">PLAIN-LANGUAGE GLOSSARY</p>
          <h1 id="glossary-title">Words you may come across</h1>
          <p>
            Short explanations of common terms. These are general definitions;
            official rules may use more detailed meanings.
          </p>
        </section>

        <div className="field glossary-search">
          <label htmlFor={searchId}>Search the glossary</label>
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <p className="result-count" aria-live="polite">
          {entries.length} {entries.length === 1 ? "term" : "terms"}
        </p>

        <dl className="glossary-list">
          {entries.map((entry) => (
            <div
              key={entry.id}
              id={entry.id}
              tabIndex={-1}
              className={`glossary-entry${entry.id === highlighted ? " is-highlighted" : ""}`}
            >
              <dt>{entry.term}</dt>
              <dd>{entry.definition}</dd>
            </div>
          ))}
        </dl>
      </div>
    </GuideLayout>
  );
}
