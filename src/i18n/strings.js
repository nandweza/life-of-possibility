// Interface text (buttons, labels, headings) lives here, separate from guide content.
// Guide content is written in English; pages label that fallback clearly.

export const supportedLanguages = [
  { code: "en", label: "English", native: "English", dir: "ltr", reviewed: true },
  { code: "es", label: "Spanish", native: "Español", dir: "ltr", reviewed: false },
  { code: "fr", label: "French", native: "Français", dir: "ltr", reviewed: false },
  { code: "sw", label: "Swahili", native: "Kiswahili", dir: "ltr", reviewed: false },
  { code: "ar", label: "Arabic", native: "العربية", dir: "rtl", reviewed: false },
  { code: "rw", label: "Kinyarwanda", native: "Ikinyarwanda", dir: "ltr", reviewed: false },
  { code: "rn", label: "Kirundi", native: "Ikirundi", dir: "ltr", reviewed: false },
];

// Candidate languages. Draft languages above are labelled as unreviewed.
export const plannedLanguages = [
  { code: "uk", label: "Ukrainian", native: "Українська" },
  { code: "am", label: "Amharic", native: "አማርኛ" },
  { code: "bs", label: "Bosnian", native: "Bosanski" },
  { code: "pt", label: "Portuguese", native: "Português" },
  { code: "so", label: "Somali", native: "Soomaali" },
];

export const strings = {
  en: {
    skipToContent: "Skip to main content",
    brandTagline: "Your practical guide to life in the USA",
    menu: "Menu",
    closeMenu: "Close menu",
    mainNavigation: "Main navigation",
    language: "Language",
    nav: {
      start: "My path",
      library: "All guides",
      resources: "Resources",
      education: "Education",
      livingWell: "Living well",
      scholarships: "Scholarships",
      glossary: "Glossary",
      about: "About",
      contact: "Contact",
    },
    contentInEnglish: "",
    interfaceUnreviewed: "",
    footerMotto: "Learn. Build. Belong.",
    footerMission: "From surviving to building a life.",
    urgentTitle: "Need urgent help?",
    urgentText:
      "This website is not an emergency service. In an emergency, call 911. For a mental health or suicide crisis, call or text 988. To find local services, dial 211.",
    footerLinks: {
      standards: "Content standards and privacy",
      languages: "Language support",
      contact: "Report a problem",
    },

    homeEyebrow: "START HERE",
    homeTitle: "What would you like help with today?",
    homeIntro:
      "Choose a topic to see one achievable first step and a short checklist. No account, no personal questions.",
    findTopic: "Search guides, resources, and terms",
    findTopicPlaceholder: "Try “bank account”, “FAFSA”, or “rent”",
    searchResults: (n) => (n === 1 ? "1 result" : `${n} results`),
    searchNone: "Nothing matched. Try a shorter word, or browse the topics below.",
    resultGuide: "Guide",
    resultResource: "Resource",
    resultTerm: "Term",
    chooseTopic: "Choose a topic",
    stepsCount: (n) => `${n} steps`,
    progressShort: (done, total) => `${done} of ${total} done`,
    browseResources: "Browse resources",
    continueTitle: "Continue where you left off",
    continueStep: "Your next step",
    allDone: "All steps checked",
    howItWorksTitle: "How this guide works",
    howItWorks: [
      ["Pick a goal", "Choose what matters to you right now. You can switch at any time."],
      ["Take one step", "Each guide starts with one achievable first step and a short checklist."],
      ["Check the source", "Every guide links to official or qualified organizations for details."],
    ],

    beforeYouBegin: "Before you begin",
    effort: "Effort",
    cost: "Possible costs",
    prepare: "Helpful to have ready",
    appliesTo: "Where this applies",
    reviewStatus: "Review status",
    statusDraft: "Draft — not yet reviewed by an editor",
    statusReviewed: (date) => `Reviewed ${date}`,
    whatWeCanVerify: "What this guide can and cannot tell you",
    yourFirstStep: "Your first step",
    yourNextStep: "Your next step",
    checklistTitle: "Your checklist",
    progressLabel: "Checklist progress",
    progressText: (done, total) => `${done} of ${total} steps checked`,
    optional: "Optional",
    suggested: "Suggested",
    markDone: "Mark as done",
    saveOnDevice: "Save my progress on this device",
    saveOnDeviceHelp:
      "Off by default. When on, your checklist is stored only in this browser. It is never sent to us, and it may be lost if browser data is cleared or you change devices.",
    clearSaved: "Clear this checklist",
    clearedMessage: "Checklist cleared.",
    print: "Print or save as PDF",
    completeTitle: "You checked every step. Well done.",
    completeText: "Progress looks different for everyone. When you are ready, you could explore a related guide:",
    resourcesForGuide: "Trusted resources",
    stateFilter: "Show resources for a state (optional)",
    stateAny: "No state selected",
    stateNone: (state) =>
      `We do not have resources for ${state} in this topic yet. National resources are shown below.`,
    sources: "Sources",
    notChecked: "Link not yet checked by an editor",
    reportProblem: "See something wrong or out of date?",
    reportProblemLink: "Report a problem with this guide",
    backToTopics: "All topics",
    opensNewTab: "(opens in a new tab)",
    guideNotFound: "We could not find that guide.",
    showDefinition: (term) => `What does “${term}” mean?`,
  },

  es: {
    skipToContent: "Saltar al contenido principal",
    brandTagline: "Su guía práctica para la vida en EE. UU.",
    menu: "Menú",
    closeMenu: "Cerrar menú",
    mainNavigation: "Navegación principal",
    language: "Idioma",
    nav: {
      start: "Mi camino",
      library: "Todas las guías",
      resources: "Recursos",
      education: "Educación",
      livingWell: "Vivir bien",
      scholarships: "Becas",
      glossary: "Glosario",
      about: "Acerca de",
      contact: "Contacto",
    },
    contentInEnglish:
      "El contenido de esta página está en inglés. Las guías en español aún no están disponibles.",
    interfaceUnreviewed:
      "Los menús y botones están en español, pero esta traducción todavía no ha sido revisada por un traductor calificado.",
    footerMotto: "Aprender. Construir. Pertenecer.",
    footerMission: "De sobrevivir a construir una vida.",
    urgentTitle: "¿Necesita ayuda urgente?",
    urgentText:
      "Este sitio web no es un servicio de emergencia. En una emergencia, llame al 911. Para una crisis de salud mental o suicidio, llame o envíe un mensaje de texto al 988. Para encontrar servicios locales, marque 211.",
    footerLinks: {
      standards: "Normas de contenido y privacidad",
      languages: "Idiomas disponibles",
      contact: "Informar un problema",
    },

    homeEyebrow: "COMIENCE AQUÍ",
    homeTitle: "¿Con qué le gustaría recibir ayuda hoy?",
    homeIntro:
      "Elija un tema para ver un primer paso alcanzable y una lista corta. Sin cuenta y sin preguntas personales.",
    findTopic: "Buscar guías, recursos y términos",
    findTopicPlaceholder: "Pruebe “bank account”, “FAFSA” o “rent”",
    searchResults: (n) => (n === 1 ? "1 resultado" : `${n} resultados`),
    searchNone: "No hubo resultados. Pruebe una palabra más corta o explore los temas.",
    resultGuide: "Guía",
    resultResource: "Recurso",
    resultTerm: "Término",
    chooseTopic: "Elija un tema",
    stepsCount: (n) => `${n} pasos`,
    progressShort: (done, total) => `${done} de ${total} hechos`,
    browseResources: "Ver recursos",
    continueTitle: "Continúe donde lo dejó",
    continueStep: "Su próximo paso",
    allDone: "Todos los pasos marcados",
    howItWorksTitle: "Cómo funciona esta guía",
    howItWorks: [
      ["Elija una meta", "Elija lo que más le importa ahora. Puede cambiar en cualquier momento."],
      ["Dé un paso", "Cada guía empieza con un primer paso alcanzable y una lista corta."],
      ["Consulte la fuente", "Cada guía enlaza a organizaciones oficiales o calificadas."],
    ],

    beforeYouBegin: "Antes de comenzar",
    effort: "Esfuerzo",
    cost: "Costos posibles",
    prepare: "Útil tener a mano",
    appliesTo: "Dónde aplica",
    reviewStatus: "Estado de revisión",
    statusDraft: "Borrador — aún no revisado por un editor",
    statusReviewed: (date) => `Revisado ${date}`,
    whatWeCanVerify: "Lo que esta guía puede y no puede decirle",
    yourFirstStep: "Su primer paso",
    yourNextStep: "Su próximo paso",
    checklistTitle: "Su lista",
    progressLabel: "Progreso de la lista",
    progressText: (done, total) => `${done} de ${total} pasos marcados`,
    optional: "Opcional",
    suggested: "Sugerido",
    markDone: "Marcar como hecho",
    saveOnDevice: "Guardar mi progreso en este dispositivo",
    saveOnDeviceHelp:
      "Desactivado por defecto. Si lo activa, su lista se guarda solo en este navegador. Nunca se nos envía y puede perderse si se borran los datos del navegador o cambia de dispositivo.",
    clearSaved: "Borrar esta lista",
    clearedMessage: "Lista borrada.",
    print: "Imprimir o guardar como PDF",
    completeTitle: "Marcó todos los pasos. ¡Bien hecho!",
    completeText: "El progreso es diferente para cada persona. Cuando esté listo, puede explorar una guía relacionada:",
    resourcesForGuide: "Recursos de confianza",
    stateFilter: "Mostrar recursos de un estado (opcional)",
    stateAny: "Ningún estado seleccionado",
    stateNone: (state) =>
      `Todavía no tenemos recursos de ${state} para este tema. Abajo se muestran recursos nacionales.`,
    sources: "Fuentes",
    notChecked: "Enlace aún no verificado por un editor",
    reportProblem: "¿Ve algo incorrecto o desactualizado?",
    reportProblemLink: "Informar un problema con esta guía",
    backToTopics: "Todos los temas",
    opensNewTab: "(se abre en una pestaña nueva)",
    guideNotFound: "No encontramos esa guía.",
    showDefinition: (term) => `¿Qué significa “${term}”?`,
  },
};

// Languages with only part of the reference-page interface translated; the rest
// falls back to English. The picture lessons are fully translated (src/journey/lang).
function partial(nav, text) {
  return { ...strings.en, ...text, nav, footerLinks: { ...strings.en.footerLinks, ...text.footerLinks } };
}
strings.fr = partial(
  { start: "Mon chemin", library: "Tous les guides", resources: "Ressources", education: "Éducation", livingWell: "Vie quotidienne", scholarships: "Bourses", glossary: "Glossaire", about: "À propos", contact: "Contact" },
  { skipToContent: "Aller au contenu", menu: "Menu", closeMenu: "Fermer", language: "Langue", mainNavigation: "Navigation principale",
    contentInEnglish: "Cette page est en anglais.", interfaceUnreviewed: "Traduction provisoire, pas encore vérifiée.",
    urgentTitle: "Besoin d’aide urgente ?", urgentText: "Urgence : appelez le 911. Crise ou envie de mourir : 988. Aide locale : 211.",
    opensNewTab: "(nouvel onglet)", footerLinks: { standards: "Règles et vie privée", languages: "Langues", contact: "Signaler un problème" } },
);
strings.sw = partial(
  { start: "Njia yangu", library: "Miongozo yote", resources: "Rasilimali", education: "Elimu", livingWell: "Maisha", scholarships: "Ufadhili", glossary: "Maneno", about: "Kuhusu", contact: "Wasiliana" },
  { skipToContent: "Nenda kwenye maudhui", menu: "Menyu", closeMenu: "Funga", language: "Lugha", mainNavigation: "Menyu kuu",
    contentInEnglish: "Ukurasa huu uko kwa Kiingereza.", interfaceUnreviewed: "Tafsiri ya awali, bado haijakaguliwa.",
    urgentTitle: "Unahitaji msaada wa haraka?", urgentText: "Dharura: piga 911. Msongo au kutaka kufa: 988. Msaada wa karibu: 211.",
    opensNewTab: "(ukurasa mpya)", footerLinks: { standards: "Kanuni na faragha", languages: "Lugha", contact: "Ripoti tatizo" } },
);
strings.ar = partial(
  { start: "طريقي", library: "كل الأدلة", resources: "موارد", education: "التعليم", livingWell: "الحياة اليومية", scholarships: "المنح", glossary: "كلمات", about: "من نحن", contact: "اتصل بنا" },
  { skipToContent: "انتقل إلى المحتوى", menu: "القائمة", closeMenu: "إغلاق", language: "اللغة", mainNavigation: "القائمة الرئيسية",
    contentInEnglish: "هذه الصفحة بالإنجليزية.", interfaceUnreviewed: "ترجمة أولية لم تُراجع بعد.",
    urgentTitle: "تحتاج مساعدة عاجلة؟", urgentText: "طوارئ: 911. أزمة نفسية أو رغبة في الموت: 988. مساعدة محلية: 211.",
    opensNewTab: "(صفحة جديدة)", footerLinks: { standards: "المعايير والخصوصية", languages: "اللغات", contact: "أبلغ عن مشكلة" } },
);
strings.rw = partial(
  { start: "Inzira yanjye", library: "Amabwiriza yose", resources: "Ubufasha", education: "Amashuri", livingWell: "Imibereho", scholarships: "Buruse", glossary: "Amagambo", about: "Abo turi bo", contact: "Twandikire" },
  { skipToContent: "Jya ku bikubiyemo", menu: "Menu", closeMenu: "Funga", language: "Ururimi", mainNavigation: "Menu nyamukuru",
    contentInEnglish: "Uru rupapuro ruri mu Cyongereza.", interfaceUnreviewed: "Ubusobanuro butaragenzurwa.",
    urgentTitle: "Ukeneye ubufasha bwihuse?", urgentText: "Ibyihutirwa: 911. Agahinda kenshi cyangwa gushaka gupfa: 988. Ubufasha bwa hafi: 211.",
    opensNewTab: "(urundi rupapuro)", footerLinks: { standards: "Amabwiriza n’ubuzima bwite", languages: "Indimi", contact: "Menyesha ikibazo" } },
);
strings.rn = partial(
  { start: "Inzira yanje", library: "Inyobozi zose", resources: "Imfashanyo", education: "Amashure", livingWell: "Ubuzima", scholarships: "Burusi", glossary: "Amajambo", about: "Abo turi bo", contact: "Twandikire" },
  { skipToContent: "Genda ku birimwo", menu: "Menu", closeMenu: "Ugara", language: "Ururimi", mainNavigation: "Menu nyamukuru",
    contentInEnglish: "Uru rupapuro ruri mu Congereza.", interfaceUnreviewed: "Ubusiguzi butarasuzumwa.",
    urgentTitle: "Ukeneye imfashanyo yihuta?", urgentText: "Ivyihutirwa: 911. Intuntu nyinshi canke gushaka gupfa: 988. Imfashanyo ya hafi: 211.",
    opensNewTab: "(urundi rupapuro)", footerLinks: { standards: "Amabwirizwa n’ubuzima bwite", languages: "Indimi", contact: "Menyesha ikibazo" } },
);
