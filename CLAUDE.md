# khushkelowna.github.io

The portfolio front page. Readers are recruiters and hiring managers, many of them not technical.

- Lead with four or five projects only. Everything else is one line under "More from the same lab".
- Each story reads in about a minute (under 150 words), in plain words: the problem, what was built, what happened.
- `case-studies/index.html` covers every project: problem, approach, result and limits, under 150 words in
  all. The limits are never left out.
- Every number comes from the project's own README or results. When a project's result changes, change it here too,
  on both pages.
- A project is featured only if its demo link works. Run `node scripts/check.mjs --live` before every merge.
- The title is "QA Lead". No employer names, no email address, no "looking for work" wording.
- Plain HTML and CSS, no scripts, no outside requests. Check 360px, 768px and 1280px, light and dark.
