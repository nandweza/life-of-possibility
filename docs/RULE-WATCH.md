# Rule watch

Rules for newcomers change often. In 2025 and 2026 alone, SNAP, Medicaid, and work permit rules all changed. The pages that explain them change quietly, and a guide that is wrong about them can cost people food, health care, or a job.

Rule watch notices those changes so a person can recheck the lessons. **It never edits a lesson by itself.** It only tells a person where to look.

## How it works

1. `src/journey/sources.json` lists, for every lesson, the official pages its facts come from, what the lesson relies on each page for, and the date a person last checked the facts (`checked`).
2. Every Monday, the GitHub workflow `.github/workflows/rule-watch.yml` runs `scripts/rule-watch.mjs`. It fetches each source page and each lesson's official link, keeps only the readable main text, and compares it with the copy saved in `rule-watch/pages/`.
3. If a page **changed**, **moved** (now redirects somewhere else), or is **broken** (404), the workflow opens one issue labeled `rule-watch`, or updates the open one. The issue lists the lessons that use the page, the facts to recheck, and the lines that changed.
4. A person opens the page, compares it with the lesson, and fixes the lesson in every language if needed. Then they run:

   ```sh
   npm run rule-watch -- --accept papers,work
   ```

   This saves the new page copies and sets those lessons' `checked` date to today. Commit the changes and close the issue.
5. Each lesson's last screen shows "Checked on [date]" in the reader's language, so people and helpers can see how fresh the facts are.
6. `npm run build` warns when a lesson has not been checked for 180 days.

## Commands

| Command | What it does |
|---|---|
| `npm run rule-watch` | Check every page and print the result. Changes nothing. |
| `npm run rule-watch -- --report report.md` | Also write the Markdown report that goes in the issue. |
| `npm run rule-watch -- --accept papers` | After a person rechecked the `papers` lesson: save its new page copies and set its checked date. |
| `npm run rule-watch -- --accept all` | The same for every lesson. |
| `npm run rule-watch -- --baseline` | Save page copies without changing any checked date (first setup, or after adding a source). |

To watch a new page, add it to the lesson's `sources` in `src/journey/sources.json`, with `facts` saying what the lesson relies on it for, then run `--baseline`.

## Limits

- **A change is not always a rule change.** Pages are reworded, reorganized, and updated with new dates. Rule watch shows the changed lines so a person can tell quickly.
- **Some sites block automated visits** (CareerOneStop answers 403). These are listed under "could not be checked automatically", to be opened by hand. If a page that used to work starts blocking, the issue says so, so the watch never goes quiet without anyone knowing.
- **Pages built by JavaScript** (the HRSA health center finder, ReportFraud.ftc.gov) have no text to compare. Rule watch only checks that they still load.
- **PDFs** are compared as whole files: any change is reported, without the changed lines.
- **Laws change before pages do.** Rule watch does not replace a person who follows the news and the [research notes](RESEARCH.md).
- GitHub stops scheduled workflows in a repository with no activity for 60 days. Re-enable it in the Actions tab if that happens.
