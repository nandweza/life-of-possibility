import { useId } from "react";
import { useSearchParams } from "react-router-dom";
import GuideLayout from "./GuideLayout.jsx";
import { ExternalLink } from "./components/ui.jsx";
import { resources, resourceStates, resourceTopics } from "./content/resources.js";

export default function ResourcesPage() {
  // Filters live in the URL so a filtered list can be bookmarked or shared.
  const [params, setParams] = useSearchParams();
  const query = params.get("q") || "";
  const topic = params.get("topic") || "";
  const coverage = params.get("coverage") || "";
  const ids = { q: useId(), topic: useId(), coverage: useId() };

  function update(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }

  const q = query.trim().toLocaleLowerCase();
  const filtered = resources.filter(
    (r) =>
      (!topic || r.topic === topic) &&
      (!coverage || r.coverage === coverage) &&
      (!q || `${r.title} ${r.provider} ${r.description}`.toLocaleLowerCase().includes(q)),
  );

  return (
    <GuideLayout title="Resource library">
      <div className="content-main">
        <section className="guide-intro" aria-labelledby="resources-page-title">
          <p className="eyebrow">RESOURCE LIBRARY</p>
          <h1 id="resources-page-title">Find a trusted resource</h1>
          <p>
            Official agencies and established organizations, filtered by topic or
            location. Rules and eligibility can change, so confirm details with
            each organization.
          </p>
        </section>

        <section className="resource-directory" aria-label="Resource search">
          <div className="directory-filters">
            <div className="field resource-search">
              <label htmlFor={ids.q}>Search</label>
              <input
                id={ids.q}
                type="search"
                value={query}
                onChange={(event) => update("q", event.target.value)}
                placeholder="Try “tax”, “clinic”, or “rent”"
              />
            </div>
            <div className="field">
              <label htmlFor={ids.topic}>Topic</label>
              <select id={ids.topic} value={topic} onChange={(event) => update("topic", event.target.value)}>
                <option value="">All topics</option>
                {Object.entries(resourceTopics).map(([key, label]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor={ids.coverage}>Location</label>
              <select id={ids.coverage} value={coverage} onChange={(event) => update("coverage", event.target.value)}>
                <option value="">All locations</option>
                <option value="National">National</option>
                {resourceStates.map((state) => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>
          </div>

          <p className="result-count" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "resource" : "resources"}
          </p>

          {filtered.length > 0 ? (
            <ul className="resource-results">
              {filtered.map((resource) => (
                <li className="resource-result" key={`${resource.coverage}-${resource.href}`}>
                  <div className="resource-result-meta">
                    <span>{resourceTopics[resource.topic]}</span>
                    <span>{resource.coverage}</span>
                  </div>
                  <h2 className="resource-title">
                    <ExternalLink href={resource.href}>{resource.title}</ExternalLink>
                  </h2>
                  <p className="resource-provider">{resource.provider}</p>
                  <p>{resource.description}</p>
                  {resource.eligibility && <p className="resource-caveat">{resource.eligibility}</p>}
                  <p className="resource-checked">
                    {resource.checked ? `Link checked ${resource.checked}` : "Link not yet checked by an editor"}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty-results" role="status">
              <h2>No matching resources</h2>
              <p>
                {coverage && coverage !== "National"
                  ? `We have only a few listings for ${coverage} so far. Try “National” or another topic.`
                  : "Try another word or clear the filters."}
              </p>
              <button type="button" onClick={() => setParams({}, { replace: true })}>
                Clear search and filters
              </button>
            </div>
          )}

          <p className="directory-note">
            State listings currently cover {resourceStates.join(" and ")} education only.
            Know a trusted resource we should add? Let us know through the contact page.
          </p>
        </section>
      </div>
    </GuideLayout>
  );
}
