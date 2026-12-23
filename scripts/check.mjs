// Checks the page before it goes live: local files exist, #links have a target,
// every image has an alt attribute, and (with --live) every outside link answers.
import { existsSync, readFileSync } from "node:fs";

const html = readFileSync("index.html", "utf8");
const problems = [];
const links = [...new Set([...html.matchAll(/\b(?:href|src|content)="([^"]+)"/g)].map((m) => m[1]))];

for (const link of links) {
  if (link.startsWith("#")) {
    if (!html.includes(`id="${link.slice(1)}"`)) problems.push(`${link} has no target`);
  } else if (/^[\w./-]+\.(svg|webp|png|css|woff2)$/.test(link) && !existsSync(link)) {
    problems.push(`${link} is missing`);
  }
}
for (const [tag] of html.matchAll(/<img[^>]*>/g)) {
  if (!/\balt=/.test(tag)) problems.push(`no alt text: ${tag}`);
}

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
