import { Link, useSearchParams } from "react-router-dom";
import GuideLayout from "./GuideLayout.jsx";
import { getGuide } from "./content/guides.js";

const email = "contact@alifeofpossibility.org";

const topics = [
  {
    title: "Education",
    description: "Explore schools, adult learning, and education resources.",
    to: "/education",
    label: "Explore education",
  },
  {
    title: "Scholarships",
    description: "Find starting points for education funding.",
    to: "/scholarships",
    label: "View scholarships",
  },
  {
    title: "Living well",
    description: "Review practical information for everyday life.",
    to: "/living-well",
    label: "Explore living well",
  },
];

export default function ContactPage(props) {
  const [params] = useSearchParams();
  const guide = getGuide(params.get("guide") || "");
  const subject = guide ? `Problem report: ${guide.title}` : "Question for How to America";

  return (
    <GuideLayout {...props}>
      <div className="content-main">
        <section className="guide-intro" aria-labelledby="contact-title">
          <p className="eyebrow">WE’RE HERE TO HELP</p>
          <h1 id="contact-title">Get in touch</h1>
          <p>
            Have a question or want to connect? Email us and tell us how we can
            help you find the right information.
          </p>
        </section>

        <section className="contact-panel" aria-label="Contact information">
          <div>
            <h2>Email</h2>
            <p className="contact-email">{email}</p>
            <a href={`mailto:${email}?subject=${encodeURIComponent(subject)}`}>
              Open in your email app
            </a>
          </div>
          <div>
            <h2>Response time</h2>
            <p>We usually respond within 24–48 hours.</p>
          </div>
          <p className="contact-note">
            Email opens in your email application. This website does not store
            or submit contact messages.
          </p>
        </section>

        <section className="content-section report-section" aria-labelledby="report-title">
          <p className="eyebrow">CORRECTIONS</p>
          <h2 id="report-title">
            {guide ? `Report a problem with “${guide.title}”` : "Report a problem"}
          </h2>
          <p className="content-copy">
            Found a broken link, something out of date, or something hard to
            understand or use? Email us and include:
          </p>
          <ul className="content-copy">
            <li>The page{guide ? ` (“${guide.title}”)` : ""} and the step or link</li>
            <li>What is wrong, and what you expected</li>
            <li>Your state, only if the problem is about a local rule</li>
          </ul>
          <p className="content-caution">
            Please do not include immigration status, Social Security numbers,
            medical details, or copies of documents.
          </p>
        </section>

        <section className="content-section" aria-labelledby="contact-topics-title">
          <p className="eyebrow">FIND INFORMATION</p>
          <h2 id="contact-topics-title">Looking for something specific?</h2>
          <div className="content-card-grid">
            {topics.map(({ title, description, to, label }) => (
              <article className="content-card" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
                <Link className="step-resource-link" to={to}>
                  {label} <span aria-hidden="true">&#8594;</span>
                </Link>
              </article>
            ))}
          </div>
        </section>
      </div>
    </GuideLayout>
  );
}
