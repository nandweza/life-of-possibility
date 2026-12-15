import { lazy, Suspense } from "react";
import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppStateProvider } from "./AppState.jsx";
import LearnPage from "./journey/LearnPage.jsx";
import { HelpPage, TalkPage, TownPage } from "./journey/OtherPages.jsx";
import PathPage from "./journey/PathPage.jsx";

const RecordPage = lazy(() => import("./journey/RecordPage.jsx"));

// The longer English reference pages load only when someone opens them.
const AboutPage = lazy(() => import("./AboutPage.jsx"));
const ContactPage = lazy(() => import("./ContactPage.jsx"));
const EducationPage = lazy(() => import("./EducationPage.jsx"));
const GlossaryPage = lazy(() => import("./GlossaryPage.jsx"));
const GuidePage = lazy(() => import("./GuidePage.jsx"));
const HomePage = lazy(() => import("./HomePage.jsx"));
const LivingWellPage = lazy(() => import("./LivingWellPage.jsx"));
const ResourcesPage = lazy(() => import("./ResourcesPage.jsx"));
const ScholarshipsPage = lazy(() => import("./ScholarshipsPage.jsx"));
const StandardsPage = lazy(() => import("./StandardsPage.jsx").then((m) => ({ default: m.StandardsPage })));
const LanguagesPage = lazy(() => import("./StandardsPage.jsx").then((m) => ({ default: m.LanguagesPage })));

export default function App() {
  return (
    <AppStateProvider>
      <HashRouter>
        <Suspense fallback={<p className="loading" role="status">…</p>}>
          <Routes>
            <Route path="/" element={<PathPage />} />
            <Route path="/learn/:stopId" element={<LearnPage />} />
            <Route path="/town" element={<TownPage />} />
            <Route path="/talk" element={<TalkPage />} />
            <Route path="/help" element={<HelpPage />} />
            <Route path="/record" element={<RecordPage />} />
            <Route path="/library" element={<HomePage />} />
            <Route path="/start" element={<Navigate to="/" replace />} />
            <Route path="/guides/:guideId" element={<GuidePage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/glossary" element={<GlossaryPage />} />
            <Route path="/standards" element={<StandardsPage />} />
            <Route path="/languages" element={<LanguagesPage />} />
            <Route path="/education" element={<EducationPage title="Education" />} />
            <Route path="/about" element={<AboutPage title="About" />} />
            <Route path="/contact" element={<ContactPage title="Contact" />} />
            <Route path="/living-well" element={<LivingWellPage title="Living well" />} />
            <Route path="/scholarships" element={<ScholarshipsPage title="Scholarships" />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </HashRouter>
    </AppStateProvider>
  );
}
