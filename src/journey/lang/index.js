import ar from "./ar.js";
import en from "./en.js";
import es from "./es.js";
import fr from "./fr.js";
import rn from "./rn.js";
import rw from "./rw.js";
import sw from "./sw.js";

export const journeyLanguages = { en, es, fr, sw, ar, rw, rn };

// Least certain drafts: lessons also show the English, so a helper can compare.
// Remove a language here once a fluent speaker has reviewed it.
export const showEnglishFor = ["rw", "rn"];
