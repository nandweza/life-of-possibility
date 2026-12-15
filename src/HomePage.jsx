import { useId, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAppState } from "./AppState.jsx";
import GuideLayout from "./GuideLayout.jsx";
import { Icon, plainText } from "./components/ui.jsx";
import { glossary } from "./content/glossary.js";
import { guides } from "./content/guides.js";
import { resources } from "./content/resources.js";

// Extra topics without a full guide yet: they open the filtered resource library.
const extraTopics = [
  {
    id: "community",
    icon: "people",
    title: "Community and local help",
    summary: "Food, utilities, legal help, and local organizations near you.",
    to: "/resources?topic=community",
  },
  {
    id: "business",
    icon: "store",
    title: "Starting a business",
    summary: "Free mentoring and official information for planning a small business.",
    to: "/resources?topic=business",
  },
];

function normalize(text) {
  return text.toLocaleLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function useSearch(query) {
  return useMemo(() => {
    const q = normalize(query.trim());
    if (q.length < 2) return null;
    const match = (...fields) => fields.some((field) => field && normalize(field).includes(q));
    return [
      ...guides
        .filter((g) =>
          match(g.title, g.summary, ...g.steps.flatMap((s) => [s.title, plainText(s.body)])),
        )
        .map((g) => ({ kind: "guide", key: `g-${g.id}`, title: g.title, text: g.summary, to: `/guides/${g.id}` })),
      ...glossary
        .filter((e) => match(e.term, e.definition))
        .map((e) => ({ kind: "term", key: `t-${e.id}`, title: e.term, text: e.definition, to: `/glossary#${e.id}` })),
      ...resources
        .filter((r) => match(r.title, r.provider, r.description))
        .slice(0, 8)
        .map((r) => ({ kind: "resource", key: `r-${r.href}`, title: r.title, text: `${r.provider} · ${r.coverage}`, href: r.href })),
    ];
  }, [query]);
}

export default function HomePage() {
  const { t, progress, contentLangProps } = useAppState();
  const [query, setQuery] = useState("");
  const results = useSearch(query);
  const searchId = useId();

  const inProgress = guides
    .map((guide) => {
      const done = progress[guide.id] || [];
      const next = guide.steps.find((step) => !done.includes(step.id));
      return { guide, doneCount: guide.steps.filter((s) => done.includes(s.id)).length, next };
    })
    .filter(({ doneCount }) => doneCount > 0);

  const kindLabel = { guide: t.resultGuide, term: t.resultTerm, resource: t.resultResource };

  return (
    <GuideLayout title={t.nav.library} translated>
      <div className="home-main">
        <section className="home-hero" aria-labelledby="home-title">
          <p className="eyebrow">{t.homeEyebrow}</p>
          <h1 id="home-title">{t.homeTitle}</h1>
          <p className="home-intro">{t.homeIntro}</p>

          <div className="home-search" role="search">
            <label htmlFor={searchId}>{t.findTopic}</label>
            <div className="home-search-field">
              <Icon name="search" />
              <input
                id={searchId}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t.findTopicPlaceholder}
                autoComplete="off"
              />
            </div>
            <p className="visually-hidden" aria-live="polite">
              {results ? (results.length ? t.searchResults(results.length) : t.searchNone) : ""}
            </p>
            {results && (
              <div className="search-results">
                {results.length === 0 ? (
                  <p className="search-empty">{t.searchNone}</p>
                ) : (
                  <ul {...contentLangProps}>
                    {results.map((result) => (
                      <li key={result.key}>
                        <span className={`search-kind search-kind-${result.kind}`}>
                          {kindLabel[result.kind]}
                        </span>
                        {result.to ? (
                          <Link to={result.to}>{result.title}</Link>
                        ) : (
                          <a href={result.href} target="_blank" rel="noreferrer">
                            {result.title}
                            <span className="visually-hidden"> {t.opensNewTab}</span>
                          </a>
                        )}
                        <p>{result.text}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </section>

        {inProgress.length > 0 && (
          <section className="continue-section" aria-labelledby="continue-title">
            <h2 id="continue-title">{t.continueTitle}</h2>
            <ul className="continue-list">
              {inProgress.map(({ guide, doneCount, next }) => (
                <li key={guide.id}>
                  <Link to={`/guides/${guide.id}`} className="continue-card">
                    <Icon name={guide.icon} size={22} />
                    <span className="continue-text">
                      <strong {...contentLangProps}>{guide.shortTitle}</strong>
                      <span>
                        {next ? (
                          <>
                            {t.continueStep}: <span {...contentLangProps}>{next.title}</span>
                          </>
                        ) : (
                          t.allDone
                        )}
                      </span>
                    </span>
                    <span className="continue-count">
                      {t.progressShort(doneCount, guide.steps.length)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="topics-title" className="topics-section">
          <h2 id="topics-title" className="section-title">{t.chooseTopic}</h2>
          <ul className="topic-grid">
            {guides.map((guide, index) => {
              const done = (progress[guide.id] || []).length;
              const total = guide.steps.length;
              return (
                <li key={guide.id} style={{ "--delay": `${index * 50}ms` }}>
                  <Link to={`/guides/${guide.id}`} className={`topic-card topic-${guide.id}`}>
                    <span className="topic-icon"><Icon name={guide.icon} size={26} /></span>
                    <span className="topic-title" {...contentLangProps}>{guide.shortTitle}</span>
                    <span className="topic-summary" {...contentLangProps}>{guide.summary}</span>
                    <span className="topic-meta">
                      {done > 0 ? t.progressShort(done, total) : t.stepsCount(total)}
                      <Icon name="arrow" size={18} className="topic-arrow" />
                    </span>
                    {done > 0 && (
                      <span className="topic-progress" aria-hidden="true">
                        <span style={{ width: `${(done / total) * 100}%` }} />
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
            {extraTopics.map((topic, index) => (
              <li key={topic.id} style={{ "--delay": `${(guides.length + index) * 50}ms` }}>
                <Link to={topic.to} className={`topic-card topic-${topic.id}`}>
                  <span className="topic-icon"><Icon name={topic.icon} size={26} /></span>
                  <span className="topic-title" {...contentLangProps}>{topic.title}</span>
                  <span className="topic-summary" {...contentLangProps}>{topic.summary}</span>
                  <span className="topic-meta">
                    {t.browseResources}
                    <Icon name="arrow" size={18} className="topic-arrow" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="how-it-works" aria-labelledby="how-title">
          <h2 id="how-title" className="section-title">{t.howItWorksTitle}</h2>
          <ol>
            {t.howItWorks.map(([title, text]) => (
              <li key={title}>
                <strong>{title}</strong>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </GuideLayout>
  );
}
