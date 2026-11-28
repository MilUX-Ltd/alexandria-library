// Run by the release workflow before anything is published.
// Run: node scripts/release-check.mjs v1.2.3
// Fails unless the tag is vX.Y.Z, matches the version in package.json, and CHANGELOG.md has a
// heading for that version that no longer says it is unreleased.
import { readFileSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT } from './lib.mjs';

export function releaseProblems({ tag, version, changelog }) {
  const problems = [];
  const m = /^v(\d+\.\d+\.\d+)$/.exec(tag || '');
  if (!m) return [`tag "${tag}" is not of the form vX.Y.Z`];
  if (m[1] !== version) problems.push(`tag ${tag} does not match the version in package.json (${version})`);
  const heading = changelog.split('\n').find((l) => new RegExp(`^## ${m[1].replace(/\./g, '\\.')}(\\s|$)`).test(l));
  if (!heading) problems.push(`CHANGELOG.md has no heading for ${m[1]}`);
  else if (/unreleased/i.test(heading)) problems.push(`CHANGELOG.md still marks ${m[1]} as unreleased`);
  return problems;
}

if (process.argv[1] && realpathSync(fileURLToPath(import.meta.url)) === realpathSync(process.argv[1])) {
  const tag = process.argv[2];
  const { version } = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
  const changelog = readFileSync(join(ROOT, 'CHANGELOG.md'), 'utf8');
  const problems = releaseProblems({ tag, version, changelog });
  if (problems.length) {
    for (const p of problems) console.log(p);
    process.exit(1);
  }
  console.log(`${tag} matches package.json and CHANGELOG.md.`);
}
