import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { journeyLanguages } from "./journey/lang/index.js";
import { stopIds } from "./journey/stops.js";
import { characters } from "./journey/art.jsx";
import { strings, supportedLanguages } from "./i18n/strings.js";
import { deleteAllVoice } from "./journey/voice.js";
import { readStored, removeStored, writeStored } from "./lib/storage.js";

const LANGUAGE_KEY = "how-to-america-language";
const SAVE_KEY = "how-to-america-save-progress";
const PROGRESS_KEY = "how-to-america-progress";
const JOURNEY_KEY = "how-to-america-journey";
const LEGACY_PROGRESS_KEY = "how-to-america-pathway-progress";

const AppStateContext = createContext(null);

function initialLanguage() {
  // Older versions stored the code as a plain string, not JSON.
  let saved;
  try {
    saved = window.localStorage.getItem(LANGUAGE_KEY);
  } catch {
    saved = null;
  }
  if (saved && supportedLanguages.some(({ code }) => code === saved)) return saved;
  const browser = (navigator.language || "en").slice(0, 2);
  return supportedLanguages.some(({ code }) => code === browser) ? browser : "en";
}

const emptyJourney = { who: "amina", path: [], done: [], askedSave: false };

// Saved data may be old or damaged, so keep only what this version understands.
function readJourney() {
  const saved = readStored(JOURNEY_KEY, null) || {};
  const ids = (list) => (Array.isArray(list) ? [...new Set(list)].filter((id) => stopIds.includes(id)) : []);
  return {
    who: characters.some(({ id }) => id === saved.who) ? saved.who : emptyJourney.who,
    path: ids(saved.path),
    done: ids(saved.done),
    askedSave: false,
  };
}

export function AppStateProvider({ children }) {
  const [language, setLanguageState] = useState(initialLanguage);
  const [saveEnabled, setSaveEnabled] = useState(() => readStored(SAVE_KEY, false) === true);
  // progress: { [guideId]: string[] of checked step ids }
  const [progress, setProgress] = useState(() =>
    readStored(SAVE_KEY, false) === true ? readStored(PROGRESS_KEY, {}) : {},
  );

  const [journey, setJourneyState] = useState(() =>
    readStored(SAVE_KEY, false) === true ? readJourney() : emptyJourney,
  );
  const [autoRead, setAutoRead] = useState(false);

  useEffect(() => {
    if (saveEnabled) writeStored(JOURNEY_KEY, journey);
  }, [journey, saveEnabled]);

  useEffect(() => {
    removeStored(LEGACY_PROGRESS_KEY);
  }, []);

  const languageMeta = supportedLanguages.find(({ code }) => code === language);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = languageMeta?.dir || "ltr";
  }, [language, languageMeta]);

  useEffect(() => {
    if (saveEnabled) writeStored(PROGRESS_KEY, progress);
  }, [progress, saveEnabled]);

  const value = useMemo(() => {
    const t = strings[language] || strings.en;
    return {
      language,
      t,
      j: journeyLanguages[language] || journeyLanguages.en,
      journey,
      setJourney(changes) {
        setJourneyState((current) => ({ ...current, ...changes }));
      },
      // Erase means erase: the path, checklists, and saving itself.
      eraseJourney() {
        setJourneyState(emptyJourney);
        setProgress({});
        setSaveEnabled(false);
        [SAVE_KEY, PROGRESS_KEY, JOURNEY_KEY].forEach(removeStored);
        deleteAllVoice();
      },
      autoRead,
      setAutoRead,
      setLanguage(code) {
        setLanguageState(code);
        try {
          window.localStorage.setItem(LANGUAGE_KEY, code);
        } catch {
          // Preference lasts for this visit only.
        }
      },
      // Guide content is English-only for now; mark it so screen readers
      // pronounce it correctly when the interface is in another language.
      contentLangProps: language === "en" ? {} : { lang: "en", dir: "ltr" },
      progress,
      saveEnabled,
      setSaveEnabled(enabled) {
        setSaveEnabled(enabled);
        if (enabled) {
          writeStored(SAVE_KEY, true);
          writeStored(PROGRESS_KEY, progress);
        } else {
          removeStored(SAVE_KEY);
          removeStored(PROGRESS_KEY);
          removeStored(JOURNEY_KEY);
        }
      },
      toggleStep(guideId, stepId, checked) {
        setProgress((current) => {
          const steps = new Set(current[guideId] || []);
          if (checked) steps.add(stepId);
          else steps.delete(stepId);
          return { ...current, [guideId]: [...steps] };
        });
      },
      clearGuide(guideId) {
        setProgress((current) => {
          const next = { ...current };
          delete next[guideId];
          return next;
        });
      },
    };
  }, [language, progress, saveEnabled, journey, autoRead]);

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  return useContext(AppStateContext);
}
