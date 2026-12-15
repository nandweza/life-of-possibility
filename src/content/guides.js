// Guided pathways (PLAN.md sections 3, 5.1, 7).
//
// Every guide is a draft until an editor reviews it: set `status` to "reviewed",
// fill in `lastReviewed` / `nextReviewDue`, and set `checked` on each source
// after opening the link. `npm run validate` checks the required fields.
//
// In step text, [[term]] links to a glossary entry with that id.

export const guides = [
  {
    id: "work",
    icon: "briefcase",
    title: "Find work and grow your career",
    shortTitle: "Work and careers",
    summary:
      "Get ready to look for a job, understand basic workplace rights, and find free local help.",
    audience: "Anyone looking for a job, a better job, or a new career direction.",
    riskTier: "medium",
    status: "draft",
    lastReviewed: null,
    nextReviewDue: null,
    scope: "United States. Some rules, like minimum wage, differ by state and city.",
    canVerify: [
      "General steps many job seekers find helpful.",
      "Where to find free, official job-search help.",
    ],
    cannotVerify: [
      "Whether you are eligible for a particular job, license, or work authorization.",
      "Current wages, openings, or hiring decisions.",
    ],
    before: {
      effort: "A few hours over one or two weeks, at your own pace. This is an estimate, not a promise.",
      cost: "Usually free. Some training or certificates cost money.",
      prepare: ["A list of jobs you have had (paid or unpaid)", "An email address you check often"],
    },
    steps: [
      {
        id: "list-skills",
        title: "Write down what you already know how to do",
        body: "List jobs, volunteer work, caregiving, and skills from any country. Example: “managed a shop’s cash and stock”. These become your [[resume]].",
        kind: "suggested",
      },
      {
        id: "job-center",
        title: "Find your nearest American Job Center",
        body: "An [[american-job-center]] offers free help with job searches, resumes, and training. You do not need an appointment at many centers, but check first.",
        kind: "suggested",
        resource: {
          label: "Find an American Job Center",
          href: "https://www.careeronestop.org/LocalHelp/AmericanJobCenters/find-american-job-centers.aspx",
        },
      },
      {
        id: "explore-roles",
        title: "Explore jobs that match your skills",
        body: "Look up job titles to see daily tasks, typical pay, and training. Job titles in the U.S. may differ from those in other countries.",
        kind: "suggested",
        resource: { label: "Explore occupations on O*NET", href: "https://www.onetonline.org/" },
      },
      {
        id: "rights",
        title: "Learn your basic rights at work",
        body: "Most workers have rights to at least the minimum wage, to be paid for hours worked, and to a safe workplace. Your state may give more protection.",
        kind: "suggested",
        resource: { label: "U.S. Department of Labor: wages and hours", href: "https://www.dol.gov/agencies/whd" },
      },
      {
        id: "apprenticeship",
        title: "Consider paid training",
        body: "An [[apprenticeship]] lets you earn money while you learn a skilled trade or profession.",
        kind: "optional",
        resource: { label: "Search apprenticeships", href: "https://www.apprenticeship.gov/career-seekers" },
      },
    ],
    resourceTopic: "work",
    related: ["education", "scams"],
    sources: [
      { name: "CareerOneStop (U.S. Department of Labor)", href: "https://www.careeronestop.org/", checked: null },
      { name: "U.S. Department of Labor, Wage and Hour Division", href: "https://www.dol.gov/agencies/whd", checked: null },
    ],
  },

  {
    id: "money",
    icon: "wallet",
    title: "Manage money, bills, and banking",
    shortTitle: "Money and bills",
    summary: "Make a simple budget, open a safe place for your money, and learn how credit works.",
    audience: "Anyone who wants more control over everyday money.",
    riskTier: "high",
    status: "draft",
    lastReviewed: null,
    nextReviewDue: null,
    scope: "United States. Bank requirements differ by bank.",
    canVerify: [
      "General money basics and where to find free, unbiased help.",
    ],
    cannotVerify: [
      "Which bank, card, or loan is right for you. This is education, not financial advice.",
      "Current interest rates, fees, or tax deadlines.",
    ],
    before: {
      effort: "About an hour to start a budget. Opening an account can take a visit to a bank.",
      cost: "Budgeting is free. Some accounts have monthly fees; ask before opening.",
      prepare: ["Recent pay stubs or income amounts", "A list of regular bills"],
    },
    steps: [
      {
        id: "budget",
        title: "Write a simple monthly budget",
        body: "Add up money coming in, then list rent, food, transportation, phone, and other costs. A [[budget]] shows where your money goes.",
        kind: "suggested",
        resource: { label: "Free budgeting tools from the CFPB", href: "https://www.consumerfinance.gov/consumer-tools/" },
      },
      {
        id: "bank-account",
        title: "Choose a safe place for your money",
        body: "Banks and credit unions insured by the FDIC or NCUA protect deposits. Ask what identification they accept and what fees they charge.",
        kind: "suggested",
        resource: { label: "Learn about bank accounts (FDIC)", href: "https://www.fdic.gov/consumer-resource-center" },
      },
      {
        id: "credit",
        title: "Learn how credit works",
        body: "Your [[credit-score]] can affect renting, loans, and sometimes jobs. Paying bills on time helps build it. You can check your credit reports for free.",
        kind: "suggested",
        resource: { label: "Get free credit reports", href: "https://www.annualcreditreport.com/" },
      },
      {
        id: "taxes",
        title: "Find free help with taxes",
        body: "Volunteer programs prepare tax returns for free for many people with lower or moderate incomes. Some people use an [[itin]] instead of a Social Security number to file.",
        kind: "suggested",
        resource: {
          label: "Free tax help from the IRS",
          href: "https://www.irs.gov/individuals/free-tax-return-preparation-for-qualifying-taxpayers",
        },
      },
      {
        id: "scam-check",
        title: "Learn the warning signs of money scams",
        body: "No real agency will ask you to pay with gift cards or wire transfers.",
        kind: "optional",
        guideLink: "scams",
      },
    ],
    resourceTopic: "money",
    related: ["scams", "housing"],
    sources: [
      { name: "Consumer Financial Protection Bureau", href: "https://www.consumerfinance.gov/", checked: null },
      { name: "Federal Deposit Insurance Corporation", href: "https://www.fdic.gov/", checked: null },
      { name: "Internal Revenue Service", href: "https://www.irs.gov/", checked: null },
    ],
  },

  {
    id: "education",
    icon: "book",
    title: "Continue your education or training",
    shortTitle: "Education and training",
    summary: "Improve your English, finish high school, or find college and job training.",
    audience: "Adults and young people thinking about school or training.",
    riskTier: "medium",
    status: "draft",
    lastReviewed: null,
    nextReviewDue: null,
    scope: "United States. Programs, tuition, and aid rules differ by state and school.",
    canVerify: ["Common education routes and official places to research them."],
    cannotVerify: [
      "Whether you qualify for a program or financial aid.",
      "Whether a school will accept your previous education.",
    ],
    before: {
      effort: "A few hours to research. Applications take longer.",
      cost: "Many adult education classes are free or low-cost. College tuition varies widely.",
      prepare: ["Any diplomas or transcripts you have, from any country"],
    },
    steps: [
      {
        id: "goal",
        title: "Decide what you want to learn first",
        body: "Examples: English classes, a high school equivalency like the [[ged]], a short job certificate, or a college degree.",
        kind: "suggested",
      },
      {
        id: "adult-ed",
        title: "Look for adult education near you",
        body: "Local adult education programs often offer English (ESL) and high school equivalency classes at low or no cost.",
        kind: "suggested",
        route: { label: "Browse education resources", to: "/education" },
      },
      {
        id: "compare",
        title: "Compare schools and programs",
        body: "Look at cost, schedule, length, and whether employers recognize the credential. A [[community-college]] is often a lower-cost start.",
        kind: "suggested",
        resource: { label: "Compare colleges (College Navigator)", href: "https://nces.ed.gov/collegenavigator/" },
      },
      {
        id: "funding",
        title: "Learn how to pay for it",
        body: "The [[fafsa]] is the federal form for student aid. Schools and organizations also offer scholarships with their own rules.",
        kind: "suggested",
        route: { label: "Explore scholarships", to: "/scholarships" },
      },
      {
        id: "career-plan",
        title: "Build a career exploration plan",
        body: "Enter a career to get research steps and official links. It is a planning aid, not a list of requirements.",
        kind: "optional",
        route: { label: "Open the career path explorer", to: "/education" },
      },
    ],
    resourceTopic: "education",
    related: ["work", "money"],
    sources: [
      { name: "Federal Student Aid", href: "https://studentaid.gov/", checked: null },
      { name: "National Center for Education Statistics", href: "https://nces.ed.gov/", checked: null },
    ],
  },

  {
    id: "health",
    icon: "heart",
    title: "Get health care and support",
    shortTitle: "Health and daily life",
    summary: "Find a clinic, learn about health coverage, and know where to get help in a crisis.",
    audience: "Anyone who needs medical care, mental health support, or health coverage.",
    riskTier: "high",
    status: "draft",
    lastReviewed: null,
    nextReviewDue: null,
    scope: "United States. Coverage options and eligibility differ by state and situation.",
    canVerify: ["Where to look for care and coverage information."],
    cannotVerify: [
      "Medical advice. Talk to a health professional about your health.",
      "Whether you qualify for any program or coverage.",
    ],
    before: {
      effort: "Finding a clinic can take less than an hour. Applying for coverage takes longer.",
      cost: "Health centers often charge based on income. Ask about costs before your visit.",
      prepare: ["A list of medicines you take", "Your address and income amount if asked"],
    },
    steps: [
      {
        id: "health-center",
        title: "Find a community health center",
        body: "Many health centers serve patients regardless of ability to pay and use a [[sliding-scale]] for fees.",
        kind: "suggested",
        resource: { label: "Find a health center (HRSA)", href: "https://findahealthcenter.hrsa.gov/" },
      },
      {
        id: "coverage",
        title: "Learn about health coverage options",
        body: "Options may include employer plans, the Health Insurance Marketplace, and [[medicaid]]. Eligibility depends on your situation. Federal rules for many immigrants, including refugees and people with asylum, changed on October 1, 2026. Ask a local helper or your state Medicaid office before you apply or cancel.",
        kind: "suggested",
        resource: { label: "Health coverage at HealthCare.gov", href: "https://www.healthcare.gov/" },
      },
      {
        id: "interpreter",
        title: "Ask for an interpreter if you need one",
        body: "Many clinics and hospitals provide interpreters at no cost. You can ask when you make an appointment.",
        kind: "suggested",
      },
      {
        id: "crisis",
        title: "Save crisis and help numbers",
        body: "In an emergency, call 911. For a mental health or suicide crisis, call or text 988. Dial 211 to find local food, housing, and other services.",
        kind: "suggested",
        resource: { label: "988 Suicide & Crisis Lifeline", href: "https://988lifeline.org/" },
      },
    ],
    resourceTopic: "health",
    related: ["housing", "money"],
    sources: [
      { name: "Health Resources and Services Administration", href: "https://www.hrsa.gov/", checked: null },
      { name: "HealthCare.gov", href: "https://www.healthcare.gov/", checked: null },
      { name: "988 Suicide & Crisis Lifeline", href: "https://988lifeline.org/", checked: null },
    ],
  },

  {
    id: "housing",
    icon: "home",
    title: "Find and keep a place to live",
    shortTitle: "Housing",
    summary: "Understand leases and deposits, know your basic rights, and find housing help.",
    audience: "Renters and people looking for a place to live.",
    riskTier: "high",
    status: "draft",
    lastReviewed: null,
    nextReviewDue: null,
    scope: "United States. Tenant laws differ a lot by state and city.",
    canVerify: ["General renting basics and where to find qualified help."],
    cannotVerify: [
      "Legal advice about your lease or an eviction. Contact local legal aid.",
      "Availability of housing or assistance programs.",
    ],
    before: {
      effort: "Varies. Reading a lease carefully can take an hour.",
      cost: "Rent, a security deposit, and sometimes application fees.",
      prepare: ["Proof of income if you have it", "Contact details for references"],
    },
    steps: [
      {
        id: "budget-rent",
        title: "Decide how much rent you can afford",
        body: "Include utilities, transportation, and a [[security-deposit]]. Your money guide budget can help.",
        kind: "suggested",
        guideLink: "money",
      },
      {
        id: "read-lease",
        title: "Read the lease before you sign",
        body: "A [[lease]] is a contract. Check the rent, length, who pays utilities, and rules for repairs and moving out. Ask questions, and keep a copy.",
        kind: "suggested",
      },
      {
        id: "fair-housing",
        title: "Know that housing discrimination is illegal",
        body: "Federal law protects people from housing discrimination based on national origin, race, religion, sex, disability, family status, and color.",
        kind: "suggested",
        resource: { label: "Fair housing information (HUD)", href: "https://www.hud.gov/" },
      },
      {
        id: "counselor",
        title: "Talk to a free housing counselor",
        body: "Housing counselors approved by HUD can help with renting, budgeting, and avoiding eviction or foreclosure.",
        kind: "optional",
        resource: { label: "Find a housing counselor", href: "https://www.consumerfinance.gov/find-a-housing-counselor/" },
      },
      {
        id: "local-help",
        title: "Find local help with rent or shelter",
        body: "Dial 211 or visit 211.org to reach local services, including rental assistance where available.",
        kind: "optional",
        resource: { label: "Find local services (211)", href: "https://www.211.org/" },
      },
    ],
    resourceTopic: "housing",
    related: ["money", "scams"],
    sources: [
      { name: "U.S. Department of Housing and Urban Development", href: "https://www.hud.gov/", checked: null },
      { name: "Consumer Financial Protection Bureau", href: "https://www.consumerfinance.gov/", checked: null },
    ],
  },

  {
    id: "scams",
    icon: "shield",
    title: "Spot and report scams",
    shortTitle: "Avoid scams",
    summary: "Learn common warning signs and where to report job, rental, money, and immigration scams.",
    audience: "Everyone. Scammers often target newcomers.",
    riskTier: "high",
    status: "draft",
    lastReviewed: null,
    nextReviewDue: null,
    scope: "United States.",
    canVerify: ["Common warning signs and official reporting channels."],
    cannotVerify: [
      "Whether a specific message or offer is a scam. When unsure, contact the organization using a number you find yourself.",
    ],
    before: {
      effort: "About 15 minutes to learn the warning signs.",
      cost: "Free.",
      prepare: [],
    },
    steps: [
      {
        id: "signs",
        title: "Learn the most common warning signs",
        body: "Pressure to act now, threats of arrest or deportation, requests for gift cards, wire transfers, or cryptocurrency, and offers that seem too good to be true.",
        kind: "suggested",
        resource: { label: "Consumer advice from the FTC", href: "https://consumer.ftc.gov/" },
      },
      {
        id: "immigration",
        title: "Know who can give immigration legal help",
        body: "Only licensed attorneys and accredited representatives at recognized organizations can give immigration legal advice. A [[notario]] is not a lawyer in the U.S.",
        kind: "suggested",
        resource: { label: "Avoid immigration scams (USCIS)", href: "https://www.uscis.gov/scams-fraud-and-misconduct/avoid-scams" },
      },
      {
        id: "pause",
        title: "Pause before you pay or share information",
        body: "Hang up and call back using a number from an official website. Never share passwords or one-time codes.",
        kind: "suggested",
      },
      {
        id: "report",
        title: "Report a scam",
        body: "Reporting helps protect others, even if you did not lose money. Do not send sensitive documents through unknown forms.",
        kind: "optional",
        resource: { label: "Report fraud to the FTC", href: "https://reportfraud.ftc.gov/" },
      },
    ],
    resourceTopic: "scams",
    related: ["money", "work"],
    sources: [
      { name: "Federal Trade Commission", href: "https://consumer.ftc.gov/", checked: null },
      { name: "U.S. Citizenship and Immigration Services", href: "https://www.uscis.gov/", checked: null },
    ],
  },
];

export function getGuide(id) {
  return guides.find((guide) => guide.id === id);
}
