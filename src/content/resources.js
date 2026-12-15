// Resource directory (PLAN.md section 5.3).
// `checked` is the date an editor last opened the link; null means not yet checked.
import { educationData } from "../../Js/educationData.js";

export const resourceTopics = {
  work: "Work and careers",
  money: "Money and bills",
  education: "Education and training",
  health: "Health and daily life",
  housing: "Housing",
  community: "Community and local help",
  legal: "Legal information",
  scams: "Scams and safety",
  business: "Starting a business",
};

const national = [
  { title: "CareerOneStop", provider: "U.S. Department of Labor", topic: "work", href: "https://www.careeronestop.org/", description: "Job search tools, career information, training finder, and American Job Center locations." },
  { title: "Registered apprenticeships", provider: "U.S. Department of Labor", topic: "work", href: "https://www.apprenticeship.gov/career-seekers", description: "Search earn-while-you-learn apprenticeship programs." },
  { title: "Workers’ rights and wages", provider: "U.S. Department of Labor", topic: "work", href: "https://www.dol.gov/agencies/whd", description: "Information about minimum wage, overtime, and filing a complaint." },
  { title: "Workplace discrimination", provider: "U.S. Equal Employment Opportunity Commission", topic: "work", href: "https://www.eeoc.gov/", description: "Learn about job discrimination and how to file a charge." },
  { title: "Money tools and guides", provider: "Consumer Financial Protection Bureau", topic: "money", href: "https://www.consumerfinance.gov/consumer-tools/", description: "Free, unbiased guides on budgeting, banking, credit, and debt." },
  { title: "Free credit reports", provider: "AnnualCreditReport.com", topic: "money", href: "https://www.annualcreditreport.com/", description: "The official site for free credit reports from the three national credit bureaus." },
  { title: "Free tax preparation", provider: "Internal Revenue Service", topic: "money", href: "https://www.irs.gov/individuals/free-tax-return-preparation-for-qualifying-taxpayers", description: "Volunteer programs that prepare tax returns at no cost.", eligibility: "Income and other limits apply." },
  { title: "ITIN information", provider: "Internal Revenue Service", topic: "money", href: "https://www.irs.gov/individuals/individual-taxpayer-identification-number", description: "What an ITIN is and how to apply." },
  { title: "Federal Student Aid", provider: "U.S. Department of Education", topic: "education", href: "https://studentaid.gov/", description: "Official information about the FAFSA, grants, and student loans.", eligibility: "Eligibility for federal aid depends on citizenship or immigration category and other factors." },
  { title: "College Navigator", provider: "National Center for Education Statistics", topic: "education", href: "https://nces.ed.gov/collegenavigator/", description: "Search and compare U.S. colleges by location, cost, and programs." },
  { title: "GED official website", provider: "GED Testing Service", topic: "education", href: "https://ged.com/", description: "Learn about the GED test and find study and testing options." },
  { title: "Find a health center", provider: "Health Resources and Services Administration", topic: "health", href: "https://findahealthcenter.hrsa.gov/", description: "Locate community health centers that charge based on income." },
  { title: "HealthCare.gov", provider: "Centers for Medicare & Medicaid Services", topic: "health", href: "https://www.healthcare.gov/", description: "Health Insurance Marketplace coverage and how to apply.", eligibility: "Eligibility depends on immigration status, income, and state." },
  { title: "988 Suicide & Crisis Lifeline", provider: "988 Lifeline", topic: "health", href: "https://988lifeline.org/", description: "Free, confidential support 24/7 by call, text, or chat." },
  { title: "Housing counselor finder", provider: "Consumer Financial Protection Bureau", topic: "housing", href: "https://www.consumerfinance.gov/find-a-housing-counselor/", description: "Find HUD-approved housing counselors near you." },
  { title: "Housing and fair housing", provider: "U.S. Department of Housing and Urban Development", topic: "housing", href: "https://www.hud.gov/", description: "Rental help, fair housing rights, and how to file a complaint." },
  { title: "211", provider: "United Way", topic: "community", href: "https://www.211.org/", description: "Connects people to local help with food, housing, utilities, and more. Dial 211." },
  { title: "Find immigration legal services", provider: "ImmigrationLawHelp.org", topic: "legal", href: "https://www.immigrationlawhelp.org/", description: "Search for free or low-cost nonprofit immigration legal services by location." },
  { title: "Immigrants’ rights", provider: "ACLU", topic: "legal", href: "https://www.aclu.org/know-your-rights/immigrants-rights", description: "Know-your-rights information for immigrants." },
  { title: "Report fraud", provider: "Federal Trade Commission", topic: "scams", href: "https://reportfraud.ftc.gov/", description: "Report scams and get next steps." },
  { title: "Avoid immigration scams", provider: "U.S. Citizenship and Immigration Services", topic: "scams", href: "https://www.uscis.gov/scams-fraud-and-misconduct/avoid-scams", description: "Common immigration scams and how to find authorized legal help." },
  { title: "Internet crime complaints", provider: "Federal Bureau of Investigation", topic: "scams", href: "https://www.ic3.gov/", description: "Report online fraud and internet crime." },
  { title: "Small Business Administration", provider: "U.S. Small Business Administration", topic: "business", href: "https://www.sba.gov/", description: "Plan, launch, and fund a small business; find local assistance." },
  { title: "SCORE mentoring", provider: "SCORE", topic: "business", href: "https://www.score.org/", description: "Free mentoring and workshops for small business owners." },
].map((resource) => ({ ...resource, coverage: "National", checked: null }));

const stateNames = { california: "California", idaho: "Idaho" };

const state = Object.entries(stateNames).flatMap(([key, name]) => {
  const data = educationData[key] || {};
  const groups = [
    ["resources", "Adult education"],
    ["communityColleges", "Community college"],
    ["universities", "University"],
  ];
  return groups.flatMap(([field, kind]) =>
    (data[field] || [])
      .filter((item) => item.link && item.link !== "#")
      .map((item) => ({
        title: item.name,
        provider: item.name,
        topic: "education",
        href: item.link,
        description: `${kind}. Check the institution’s website for current programs and requirements.`,
        coverage: name,
        checked: null,
      })),
  );
});

export const resources = [...national, ...state];

export const resourceStates = [...new Set(state.map((item) => item.coverage))].sort();
