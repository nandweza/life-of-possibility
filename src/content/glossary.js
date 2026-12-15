// Plain-language definitions (PLAN.md section 5.7).
export const glossary = [
  { id: "american-job-center", term: "American Job Center", definition: "A free, government-funded office that helps people look for work, write resumes, and find training." },
  { id: "apprenticeship", term: "Apprenticeship", definition: "A job where you are paid while you learn skills from experienced workers, often with classroom training." },
  { id: "budget", term: "Budget", definition: "A plan that compares the money you expect to receive with the money you expect to spend." },
  { id: "community-college", term: "Community college", definition: "A public college that offers two-year degrees, certificates, and classes, usually at a lower cost than a university." },
  { id: "credit-score", term: "Credit score", definition: "A number lenders and landlords may use to judge how likely you are to repay money. It is based on your credit history." },
  { id: "fafsa", term: "FAFSA", definition: "Free Application for Federal Student Aid. The form used to apply for federal grants, loans, and work-study for college." },
  { id: "ged", term: "GED", definition: "A test that, when passed, gives a high school equivalency credential. Some states use other equivalency tests." },
  { id: "itin", term: "ITIN", definition: "Individual Taxpayer Identification Number. A tax number from the IRS for people who need to file taxes but cannot get a Social Security number." },
  { id: "lease", term: "Lease", definition: "A written contract between a renter and a landlord that lists the rent, length of stay, and rules." },
  { id: "medicaid", term: "Medicaid", definition: "A public health coverage program run by states with federal funding. Rules and eligibility differ by state." },
  { id: "notario", term: "Notario público", definition: "In many countries, a notario is a legal professional. In the U.S., a notary public only witnesses signatures and cannot give legal advice." },
  { id: "resume", term: "Resume", definition: "A short document, usually one or two pages, that lists your work experience, skills, and education for employers." },
  { id: "security-deposit", term: "Security deposit", definition: "Money you pay a landlord before moving in. It may be returned when you move out, minus costs for damage, depending on local law." },
  { id: "sliding-scale", term: "Sliding scale", definition: "A way of setting prices so people with lower incomes pay less." },
];

export function getTerm(id) {
  return glossary.find((entry) => entry.id === id);
}
