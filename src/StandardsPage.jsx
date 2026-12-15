import { Link } from "react-router-dom";
import { useAppState } from "./AppState.jsx";
import GuideLayout from "./GuideLayout.jsx";
import { plannedLanguages, supportedLanguages } from "./i18n/strings.js";

export function StandardsPage() {
  return (
    <GuideLayout title="Content standards and privacy">
      <div className="content-main prose">
        <section className="guide-intro" aria-labelledby="standards-title">
          <p className="eyebrow">TRUST AND PRIVACY</p>
          <h1 id="standards-title">Content standards and privacy</h1>
          <p>How we write guides, what we can and cannot promise, and what this site stores.</p>
        </section>

        <section className="content-section" aria-labelledby="editorial-title">
          <h2 id="editorial-title">How guides are made</h2>
          <ul>
            <li>Guides give general, educational information. They are not legal, medical, financial, or immigration advice.</li>
            <li>Each guide links to official agencies or qualified organizations so you can confirm details.</li>
            <li>Each guide shows its review status. A guide marked “Draft” has not yet been reviewed by an editor.</li>
            <li>Time and cost estimates are examples, not promises. Eligibility, deadlines, and rules can change and may depend on your state and situation.</li>
            <li>We do not guarantee jobs, approvals, benefits, or immigration outcomes, and we do not endorse listed organizations.</li>
          </ul>
        </section>

        <section className="content-section content-section-muted" aria-labelledby="privacy-title">
          <h2 id="privacy-title">Privacy</h2>
          <ul>
            <li>You do not need an account. We never ask for immigration status, Social Security numbers, or documents.</li>
            <li>
              This site stores in your browser only: your language choice, copies of pages so
              they open without internet and, only if you agree to save, your path and
              checklist progress. Nothing is sent to us.
            </li>
            <li>Turning off “Save my progress” or clearing your browser data removes saved progress.</li>
            <li>Answers you type into the career explorer stay on the page and are not saved.</li>
            <li>The contact page opens your own email app. This website does not collect or store messages.</li>
            <li>“Record your voice” keeps recordings in your browser until you choose to send them. Deleting them, or “Erase everything”, removes them from this device.</li>
            <li>“Send my path” makes a link listing the topics you chose. Anyone with the link can see them. “Listen” uses the voices on your device. Outside links take you to other sites with their own privacy policies.</li>
          </ul>
        </section>

        <section className="content-section" aria-labelledby="corrections-title">
          <h2 id="corrections-title">Corrections</h2>
          <p className="content-copy">
            If something is wrong, unclear, or out of date, please <Link to="/contact">tell us</Link>.
            Include the page and what needs to change. Please do not send personal or
            sensitive information.
          </p>
        </section>

        <section className="content-section content-section-muted" aria-labelledby="a11y-title">
          <h2 id="a11y-title">Accessibility</h2>
          <p className="content-copy">
            We aim to meet WCAG 2.2 AA. The site works with a keyboard and screen readers,
            respects reduced-motion settings, and offers print-friendly checklists. If
            something is hard to use, please <Link to="/contact">let us know</Link>.
          </p>
        </section>
      </div>
    </GuideLayout>
  );
}

export function LanguagesPage() {
  const { setLanguage, language } = useAppState();
  return (
    <GuideLayout title="Language support">
      <div className="content-main prose">
        <section className="guide-intro" aria-labelledby="languages-title">
          <p className="eyebrow">LANGUAGE ACCESS</p>
          <h1 id="languages-title">Language support</h1>
          <p>
            Draft translations help people now, but a person has not checked them yet. Here is
            where each language stands today.
          </p>
        </section>

        <section className="content-section" aria-labelledby="available-title">
          <h2 id="available-title">Available now</h2>
          <ul className="language-status-list">
            {supportedLanguages.map(({ code, native, label, reviewed }) => (
              <li key={code}>
                <span lang={code} className="language-native">{native}</span>
                <span>{label}</span>
                <span className="language-coverage">
                  {code === "en"
                    ? "All pages"
                    : "Picture lessons, town, and talking practice (draft translation, not yet reviewed by a person). Longer guides are in English."}
                </span>
                {language !== code && (
                  <button type="button" className="button-secondary" onClick={() => setLanguage(code)}>
                    Use {label}
                  </button>
                )}
                {!reviewed && <span className="visually-hidden">Not yet reviewed.</span>}
              </li>
            ))}
          </ul>
        </section>

        <section className="content-section content-section-muted" aria-labelledby="planned-title">
          <h2 id="planned-title">Planned</h2>
          <p className="content-copy">
            We will add these languages once the core guides have been translated and
            reviewed by qualified translators.
          </p>
          <ul className="planned-languages">
            {plannedLanguages.map(({ code, native, label, dir }) => (
              <li key={code}>
                <span lang={code} dir={dir || "ltr"}>{native}</span> <span>({label})</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </GuideLayout>
  );
}
