// Structure of each stop. Words live in ./lang/*.js; this file holds pictures,
// the right quiz answer, and official links, so it is the same in every language.
//
// pics: one per sentence. quiz: pictures for the three answers; answer: index.
// call: phone number. link: official page ("checked" = when the facts were researched).
// guide: longer English guide for people (or helpers) who want details.

export const stops = [
  { id: "emergency", icon: "phone911", pics: ["phone911", "interpreter", "ambulance", "sad"], quiz: ["phone911", "bus", "calendar"], answer: 0, call: "911", link: "https://www.911.gov/calling-911/", guide: "health" },
  { id: "papers", icon: "papers", pics: ["papers", "mailbox", "calendar", "law"], quiz: ["stranger", "law", "giftcard"], answer: 1, link: "https://www.uscis.gov/addresschange", guide: "scams" },
  { id: "ssn", icon: "ssn", pics: ["ssn", "office", "nocash", "lock"], quiz: ["bus", "stranger", "lock"], answer: 2, link: "https://www.ssa.gov/number-card" },
  { id: "home", icon: "house", pics: ["search", "lease", "cash", "key"], quiz: ["search", "cash", "stranger"], answer: 0, link: "https://www.consumerfinance.gov/find-a-housing-counselor/", guide: "housing" },
  { id: "food", icon: "food", pics: ["phone", "food", "baby", "card"], quiz: ["giftcard", "phone", "ambulance"], answer: 1, call: "211", link: "https://www.211.org/", guide: "housing" },
  { id: "health", icon: "hospital", pics: ["doctor", "ambulance", "interpreter", "insurance"], quiz: ["child", "stranger", "interpreter"], answer: 2, link: "https://findahealthcenter.hrsa.gov/", guide: "health" },
  { id: "school", icon: "school", pics: ["school", "papers", "medicine", "interpreter"], quiz: ["school", "bank", "store"], answer: 0, link: "https://nces.ed.gov/ccd/schoolsearch/", guide: "education" },
  { id: "english", icon: "abc", pics: ["abc", "library", "talk", "star"], quiz: ["hospital", "library", "giftcard"], answer: 1, link: "https://www.nld.org/", guide: "education" },
  { id: "work", icon: "briefcase", pics: ["card", "jobcenter", "handshake", "paycheck"], quiz: ["nocash", "cash", "giftcard"], answer: 0, link: "https://www.careeronestop.org/LocalHelp/AmericanJobCenters/find-american-job-centers.aspx", guide: "work" },
  { id: "money", icon: "bank", pics: ["bank", "cash", "savings", "paycheck"], quiz: ["stranger", "giftcard", "bank"], answer: 2, link: "https://www.consumerfinance.gov/consumer-tools/", guide: "money" },
  { id: "travel", icon: "bus", pics: ["bus", "card", "insurance", "seatbelt"], quiz: ["card", "giftcard", "abc"], answer: 0, link: "https://www.usa.gov/state-motor-vehicle-services" },
  { id: "scams", icon: "shield", pics: ["stranger", "giftcard", "hangup", "friends"], quiz: ["cash", "hangup", "ssn"], answer: 1, link: "https://reportfraud.ftc.gov/", guide: "scams" },
  { id: "feelings", icon: "heart", pics: ["sad", "friends", "talk", "phone"], quiz: ["friends", "lock", "nocash"], answer: 0, call: "988", link: "https://988lifeline.org/", guide: "health" },
  { id: "future", icon: "gradcap", pics: ["star", "gradcap", "college", "briefcase"], quiz: ["stranger", "nocash", "gradcap"], answer: 2, link: "https://www.careeronestop.org/", guide: "education" },
];

export const stopIds = stops.map((stop) => stop.id);
export const getStop = (id) => stops.find((stop) => stop.id === id);

// Suggested stops for how long someone has been here. People can change every one.
export const stages = [
  { id: "new", pic: "papers", suggest: ["emergency", "papers", "ssn", "home", "food", "health"] },
  { id: "months", pic: "house", suggest: ["english", "work", "money", "travel", "scams"] },
  { id: "long", pic: "star", suggest: ["money", "work", "future"] },
];

// The town: a building for each stop.
export const town = [
  ["house", "home"], ["hospital", "health"], ["school", "school"], ["store", "food"],
  ["bank", "money"], ["jobcenter", "work"], ["library", "english"], ["office", "papers"],
  ["ssn", "ssn"], ["bus", "travel"], ["ambulance", "emergency"], ["college", "future"],
  ["friends", "feelings"], ["shield", "scams"],
];

// English phrases to say. Every reply is a good one; there are no wrong answers.
export const dialogues = [
  { id: "call911", who: "officer", pic: "phone911", lines: [
    ["911. What is your emergency?", ["I need an ambulance.", "I need the police."]],
    ["What is your address?", ["My address is…", "I need an interpreter."]],
  ] },
  { id: "doctor", who: "doctor", pic: "hospital", lines: [
    ["How can I help you today?", ["I have pain here.", "I have a fever."]],
    ["Do you need an interpreter?", ["Yes, please.", "Please speak slowly."]],
  ] },
  { id: "school", who: "teacher", pic: "school", lines: [
    ["Welcome! How can I help?", ["I want to enroll my child.", "I want to talk to the teacher."]],
    ["Do you have your papers?", ["Yes, here they are.", "Can you help me get them?"]],
  ] },
  { id: "job", who: "boss", pic: "briefcase", lines: [
    ["Tell me about yourself.", ["I am a hard worker.", "I have experience."]],
    ["Do you have any questions?", ["What are the hours?", "How much is the pay?"]],
  ] },
  { id: "rent", who: "landlord", pic: "house", lines: [
    ["Are you looking for an apartment?", ["Yes. Can I see it, please?", "How much is the rent?"]],
    ["Please sign here.", ["I need time to read it.", "Can I have a copy?"]],
  ] },
  { id: "bank", who: "banker", pic: "bank", lines: [
    ["Good morning. How can I help?", ["I want to open an account.", "I want to send money."]],
    ["I need to see your ID.", ["Here is my ID.", "Is there a monthly fee?"]],
  ] },
];

// Cards to hold up and show someone. Big English, own-language meaning below.
export const cards = [
  { pic: "interpreter", en: "I do not speak much English. I need an interpreter, please." },
  { pic: "doctor", en: "I need a doctor." },
  { pic: "ambulance", en: "This is an emergency. Please call 911." },
  { pic: "search", en: "I am lost. Please help me find this address." },
  { pic: "talk", en: "Please speak slowly." },
  { pic: "lease", en: "Please write it down for me." },
  { pic: "food", en: "I need food for my family." },
  { pic: "child", en: "I want to enroll my child in school." },
  { pic: "law", en: "I want to speak with a lawyer." },
  { pic: "bus", en: "Which bus goes here?" },
];
