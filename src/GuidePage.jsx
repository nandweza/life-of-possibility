import { useEffect, useId, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useAppState } from "./AppState.jsx";
import GuideLayout from "./GuideLayout.jsx";
import { ExternalLink, Icon, RichText } from "./components/ui.jsx";
import { getGuide } from "./content/guides.js";
import { resources, resourceStates } from "./content/resources.js";

export default function GuidePage() {
  const { guideId } = useParams();
  const guide = getGuide(guideId);
  if (!guide) return <Navigate to="/" replace />;
  // key resets local state (state filter, messages) when switching guides.
  return <Guide guide={guide} key={guide.id} />;
}

function Guide({ guide }) {
  const { t, progress, toggleStep, clearGuide, saveEnabled, setSaveEnabled, contentLangProps } =
    useAppState();
  const [stateFilter, setStateFilter] = useState("");
  const [announcement, setAnnouncement] = useState("");
  const completeRef = useRef(null);
  const saveId = useId();
  const stateId = useId();

  const done = progress[guide.id] || [];
  const doneCount = guide.steps.filter((step) => done.includes(step.id)).length;
  const total = guide.steps.length;
  const nextStep = guide.steps.find((step) => !done.includes(step.id));
  const firstStep = guide.steps[0];
  const isComplete = doneCount === total;
  const wasComplete = useRef(isComplete);

  useEffect(() => {
    if (isComplete && !wasComplete.current) completeRef.current?.focus();
    wasComplete.current = isComplete;
  }, [isComplete]);

  function handleToggle(step, checked) {
    toggleStep(guide.id, step.id, checked);
    const newCount = doneCount + (checked ? 1 : -1);
    setAnnouncement(t.progressText(newCount, total));
  }

  function handleClear() {
    clearGuide(guide.id);
    setAnnouncement(t.clearedMessage);
  }

  const topicResources = resources.filter((r) => r.topic === guide.resourceTopic);
  const stateMatches = stateFilter
    ? topicResources.filter((r) => r.coverage === stateFilter)
    : [];
  const shownResources = [
    ...stateMatches,
    ...topicResources.filter((r) => r.coverage === "National"),
  ];

  const reviewText =
    guide.status === "reviewed" && guide.lastReviewed
      ? t.statusReviewed(guide.lastReviewed)
      : t.statusDraft;

  return (
    <GuideLayout title={guide.title}>
      <div className="guide-detail">
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <Link to="/library">
            <span aria-hidden="true">← </span>
            {t.backToTopics}
          </Link>
        </nav>

        <header className="guide-hero">
          <span className={`guide-hero-icon topic-${guide.id}`}>
            <Icon name={guide.icon} size={32} />
          </span>
          <div>
            <h1 {...contentLangProps}>{guide.title}</h1>
            <p className="guide-summary" {...contentLangProps}>{guide.summary}</p>
            <p className={`review-badge${guide.status === "reviewed" ? " is-reviewed" : ""}`}>
              <span className="visually-hidden">{t.reviewStatus}: </span>
              {reviewText}
            </p>
          </div>
        </header>

        <div className="guide-columns">
          <div className="guide-primary">
            {!isComplete && nextStep && (
              <section className="first-step" aria-labelledby="first-step-title">
                <p className="eyebrow" id="first-step-title">
                  {nextStep === firstStep ? t.yourFirstStep : t.yourNextStep}
                </p>
                <p className="first-step-text" {...contentLangProps}>{nextStep.title}</p>
                <a className="first-step-jump" href={`#step-${nextStep.id}`} onClick={(event) => {
                  event.preventDefault();
                  document.getElementById(`step-check-${nextStep.id}`)?.focus();
                }}>
                  {t.markDone} <Icon name="arrow" size={16} />
                </a>
              </section>
            )}

            {isComplete && (
              <section
                className="complete-panel"
                ref={completeRef}
                tabIndex={-1}
                aria-labelledby="complete-title"
              >
                <span className="complete-icon"><Icon name="check" size={28} /></span>
                <div>
                  <h2 id="complete-title">{t.completeTitle}</h2>
                  <p>{t.completeText}</p>
                  <ul className="related-links">
                    {guide.related.map((id) => {
                      const related = getGuide(id);
                      return related ? (
                        <li key={id}>
                          <Link to={`/guides/${id}`} {...contentLangProps}>{related.shortTitle}</Link>
                        </li>
                      ) : null;
                    })}
                  </ul>
                </div>
              </section>
            )}

            <section className="checklist" aria-labelledby="checklist-title">
              <div className="checklist-header">
                <h2 id="checklist-title">{t.checklistTitle}</h2>
                <div className="checklist-progress">
                  <label htmlFor="guide-progress">{t.progressText(doneCount, total)}</label>
                  <progress id="guide-progress" max={total} value={doneCount} />
                </div>
              </div>
              <p className="visually-hidden" aria-live="polite">{announcement}</p>

              <ol className="checklist-steps" {...contentLangProps}>
                {guide.steps.map((step, index) => {
                  const checked = done.includes(step.id);
                  const isNext = step === nextStep;
                  return (
                    <li
                      key={step.id}
                      id={`step-${step.id}`}
                      className={`checklist-step${checked ? " is-done" : ""}${isNext ? " is-next" : ""}`}
                    >
                      <div className="checklist-step-head">
                        <input
                          type="checkbox"
                          id={`step-check-${step.id}`}
                          checked={checked}
                          onChange={(event) => handleToggle(step, event.target.checked)}
                          aria-describedby={`step-body-${step.id}`}
                        />
                        <label htmlFor={`step-check-${step.id}`}>
                          <span className="step-number" aria-hidden="true">
                            {checked ? <Icon name="check" size={16} /> : index + 1}
                          </span>
                          <span className="step-title">{step.title}</span>
                        </label>
                        <span className={`step-kind step-kind-${step.kind}`}>
                          {step.kind === "optional" ? t.optional : t.suggested}
                        </span>
                      </div>
                      <p className="step-body" id={`step-body-${step.id}`}>
                        <RichText text={step.body} />
                      </p>
                      {step.resource && (
                        <ExternalLink href={step.resource.href} className="step-link">
                          {step.resource.label}
                        </ExternalLink>
                      )}
                      {step.route && (
                        <Link to={step.route.to} className="step-link">
                          {step.route.label} <Icon name="arrow" size={14} />
                        </Link>
                      )}
                      {step.guideLink && getGuide(step.guideLink) && (
                        <Link to={`/guides/${step.guideLink}`} className="step-link">
                          {getGuide(step.guideLink).title} <Icon name="arrow" size={14} />
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ol>

              <div className="checklist-actions">
                <div className="save-toggle">
                  <input
                    type="checkbox"
                    role="switch"
                    id={saveId}
                    checked={saveEnabled}
                    onChange={(event) => setSaveEnabled(event.target.checked)}
                    aria-describedby={`${saveId}-help`}
                  />
                  <label htmlFor={saveId}>{t.saveOnDevice}</label>
                  <p id={`${saveId}-help`}>{t.saveOnDeviceHelp}</p>
                </div>
                <div className="checklist-buttons">
                  <button type="button" className="button-secondary" onClick={() => window.print()}>
                    <Icon name="print" size={18} /> {t.print}
                  </button>
                  <button
                    type="button"
                    className="button-text"
                    onClick={handleClear}
                    disabled={doneCount === 0}
                  >
                    {t.clearSaved}
                  </button>
                </div>
              </div>
            </section>

            <section className="guide-resources" aria-labelledby="guide-resources-title">
              <h2 id="guide-resources-title">{t.resourcesForGuide}</h2>
              {guide.resourceTopic === "education" && (
                <div className="state-filter">
                  <label htmlFor={stateId}>{t.stateFilter}</label>
                  <select
                    id={stateId}
                    value={stateFilter}
                    onChange={(event) => setStateFilter(event.target.value)}
                  >
                    <option value="">{t.stateAny}</option>
                    {resourceStates.map((state) => (
                      <option key={state}>{state}</option>
                    ))}
                  </select>
                </div>
              )}
              {stateFilter && stateMatches.length === 0 && (
                <p className="empty-note" role="status">{t.stateNone(stateFilter)}</p>
              )}
              <ul className="guide-resource-list" {...contentLangProps}>
                {shownResources.map((resource) => (
                  <li key={resource.href}>
                    <ExternalLink href={resource.href}>{resource.title}</ExternalLink>
                    <span className="resource-provider">
                      {resource.provider} · {resource.coverage}
                    </span>
                    <p>{resource.description}</p>
                    {resource.eligibility && (
                      <p className="resource-caveat">{resource.eligibility}</p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="guide-aside" aria-label={t.beforeYouBegin}>
            <section className="before-panel" aria-labelledby="before-title">
              <h2 id="before-title">{t.beforeYouBegin}</h2>
              <dl {...contentLangProps}>
                <dt>{t.effort}</dt>
                <dd>{guide.before.effort}</dd>
                <dt>{t.cost}</dt>
                <dd>{guide.before.cost}</dd>
                {guide.before.prepare.length > 0 && (
                  <>
                    <dt>{t.prepare}</dt>
                    <dd>
                      <ul>
                        {guide.before.prepare.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </dd>
                  </>
                )}
                <dt>{t.appliesTo}</dt>
                <dd>{guide.scope}</dd>
              </dl>
            </section>

            <details className="verify-panel">
              <summary>{t.whatWeCanVerify}</summary>
              <div {...contentLangProps}>
                <h3>This guide can help with</h3>
                <ul>{guide.canVerify.map((item) => <li key={item}>{item}</li>)}</ul>
                <h3>This guide cannot tell you</h3>
                <ul>{guide.cannotVerify.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </details>

            <section className="sources-panel" aria-labelledby="sources-title">
              <h2 id="sources-title">{t.sources}</h2>
              <ul>
                {guide.sources.map((source) => (
                  <li key={source.href}>
                    <ExternalLink href={source.href}>{source.name}</ExternalLink>
                    <span>{source.checked ? `Checked ${source.checked}` : t.notChecked}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="report-panel">
              <p>{t.reportProblem}</p>
              <Link to={`/contact?guide=${guide.id}`}>{t.reportProblemLink}</Link>
            </section>
          </aside>
        </div>
      </div>
    </GuideLayout>
  );
}
