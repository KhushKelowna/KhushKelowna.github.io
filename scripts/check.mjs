// Checks both pages before they go live: local files exist, #links have a target,
// every image has an alt attribute, and (with --live) every outside link answers.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";

const pages = ["index.html", "case-studies/index.html"];
const problems = [];
const all = new Set();

for (const page of pages) {
  const html = readFileSync(page, "utf8");
  const links = new Set([...html.matchAll(/\b(?:href|src|content)="([^"]+)"/g)].map((m) => m[1]));
  for (const link of links) {
    all.add(link);
    if (link.startsWith("#")) {
      if (!html.includes(`id="${link.slice(1)}"`)) problems.push(`${page}: ${link} has no target`);
    } else if (/^[\w./-]+(\.(svg|webp|png|css|woff2)|\/)$/.test(link)) {
      const file = join(dirname(page), link.endsWith("/") ? `${link}index.html` : link);
      if (!existsSync(file)) problems.push(`${page}: ${link} is missing`);
    }
  }
  for (const [tag] of html.matchAll(/<img[^>]*>/g)) {
    if (!/\balt=/.test(tag)) problems.push(`${page}: no alt text: ${tag}`);
  }
}
const links = [...all];

if (process.argv.includes("--live")) {
  // LinkedIn refuses automated visits, so a person has to check that link.
  const outside = links.filter((l) => l.startsWith("https://") && !l.includes("linkedin.com"));
  await Promise.all(
    outside.map(async (url) => {
      try {
        const res = await fetch(url, { signal: AbortSignal.timeout(20_000) });
        if (!res.ok) problems.push(`${url} answered ${res.status}`);
      } catch (error) {
        problems.push(`${url} did not answer (${error.cause?.code ?? error.name})`);
      }
    }),
  );
}

for (const problem of problems) console.error(`- ${problem}`);
console.log(problems.length ? `${problems.length} problem(s)` : `OK: ${links.length} links and files`);
process.exitCode = problems.length ? 1 : 0;
