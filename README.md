# khushkelowna.github.io

My portfolio front page: five AI testing projects, each with a one-minute story and a live demo.

**[Open the page](https://khushkelowna.github.io/)**

The [case studies](https://khushkelowna.github.io/case-studies/) cover all 19 projects: the problem, the
approach, the result and the limits of each.

Plain HTML and CSS with no build step, no scripts, no tracking and no outside requests. GitHub Pages
serves the `main` branch as it is.

```sh
python3 -m http.server          # look at it on http://localhost:8000
node scripts/check.mjs          # files, #links and alt text
node scripts/check.mjs --live   # the same, plus every outside link
```

The link check also runs every Monday, so a demo that goes down gets noticed.

The beetles come from [Find the Bug](https://github.com/KhushKelowna/find-the-bug). The typeface is
Rethink Sans ([OFL](fonts/OFL.txt)). Written with Claude Code.
