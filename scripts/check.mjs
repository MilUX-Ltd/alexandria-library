// The gate. Reads every item and exits non-zero if anything is wrong.
// Run: node scripts/check.mjs   (add --root <dir> to check another folder)
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, KINDS, LICENCES, parse, itemFiles, readJson } from './lib.mjs';

const fails = [];
const fail = (file, line, msg) => fails.push(`${file}${line ? ':' + line : ''}  ${msg}`);

// Text that must not be published. Each is checked on every line of every item.
const FORBIDDEN = [
  [/\bML[0-9]\b/, 'a maturity level code'],
  [/\bPractice \d{2}\b/, 'an internal practice number'],
  [/\bR-\d+\b/, 'an internal rule number'],
  [/\bcard \d{4}\b/i, 'an internal card number'],
  [/\/Users\//, 'an absolute path'],
  [/obsidian:\/\//, 'an internal link'],
  [/\[\[/, 'a wikilink'],
];
// The maintainers keep a further private list of terms, used when the file is present.
const LOCAL = new URL('../tools/forbidden-local.json', import.meta.url);
if (existsSync(LOCAL)) for (const [src, flags, why] of JSON.parse(readFileSync(LOCAL, 'utf8'))) FORBIDDEN.push([new RegExp(src, flags), why]);
const EM_DASH = String.fromCharCode(8212);
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const REQUIRED = {
  note: ['id', 'kind', 'group', 'domain', 'title', 'version', 'licence', 'source', 'reviewed', 'review_by'],
  method: ['id', 'kind', 'group', 'title', 'version', 'licence', 'source', 'reviewed', 'review_by'],
  skill: ['name', 'description', 'id', 'kind', 'group', 'version', 'licence', 'source'],
  role: ['name', 'description', 'id', 'kind', 'group', 'version', 'licence', 'source'],
  template: ['id', 'kind', 'group', 'title', 'version', 'licence', 'source', 'reviewed', 'review_by'],
};
const ALLOWED = new Set(['id', 'kind', 'group', 'domain', 'name', 'description', 'title', 'version', 'licence', 'source', 'sources', 'reviewed', 'review_by', 'time_sensitive']);

const files = itemFiles();
const foothold = readJson('foothold.json', {});
const ids = new Map();
const parsed = [];

for (const f of files) {
  const { fm, body, odd, headerLines } = parse(f.file);
  parsed.push({ ...f, fm, body });
  for (const o of odd) fail(f.rel, 1, `header line not understood: ${String(o).slice(0, 60)}`);
  for (const k of REQUIRED[f.kind]) if (fm[k] === undefined || fm[k] === '') fail(f.rel, 1, `header is missing "${k}"`);
  for (const k of Object.keys(fm)) if (!ALLOWED.has(k)) fail(f.rel, 1, `header field "${k}" is not part of the public schema`);
  if (fm.id && fm.id !== f.id) fail(f.rel, 1, `id "${fm.id}" does not match the file path ("${f.id}")`);
  if (fm.kind && fm.kind !== f.kind) fail(f.rel, 1, `kind "${fm.kind}" does not match its folder ("${f.kind}")`);
  if (fm.kind && !KINDS.includes(fm.kind)) fail(f.rel, 1, `unknown kind "${fm.kind}"`);
  if ((f.kind === 'skill' || f.kind === 'role') && fm.name && fm.name !== f.id) fail(f.rel, 1, `name "${fm.name}" does not match the file path ("${f.id}")`);
  if (f.kind === 'note' && fm.domain && fm.domain !== f.domain) fail(f.rel, 1, `domain "${fm.domain}" does not match its folder ("${f.domain}")`);
  if (fm.licence && !LICENCES.includes(fm.licence)) fail(f.rel, 1, `licence "${fm.licence}" is not one of: ${LICENCES.join(', ')}`);
  for (const k of ['reviewed', 'review_by']) if (fm[k] && !DATE.test(fm[k])) fail(f.rel, 1, `${k} "${fm[k]}" is not a date (YYYY-MM-DD)`);
  if (fm.reviewed && fm.review_by && DATE.test(fm.reviewed) && DATE.test(fm.review_by) && fm.review_by <= fm.reviewed) fail(f.rel, 1, 'review_by is not after reviewed');
  if (fm.time_sensitive !== undefined && !['true', 'false'].includes(String(fm.time_sensitive))) fail(f.rel, 1, 'time_sensitive is not true or false');
  if (!body.trim()) fail(f.rel, headerLines + 1, 'the item has no text');
  if (ids.has(f.id)) fail(f.rel, 1, `id "${f.id}" is also used by ${ids.get(f.id)}`); else ids.set(f.id, f.rel);

  const lines = readFileSync(f.file, 'utf8').split('\n');
  lines.forEach((line, i) => {
    if (line.includes(EM_DASH)) fail(f.rel, i + 1, 'an em-dash');
    for (const [rx, why] of FORBIDDEN) { const m = line.match(rx); if (m) fail(f.rel, i + 1, `${why}: "${m[0]}"`); }
    for (const m of line.matchAll(/\[note:([a-z]{3}-\d{4})\]/g)) {
      if (!ids.has(m[1]) && !foothold[m[1]]) fail(f.rel, i + 1, `cites ${m[1]}, which is not in the library or in foothold.json`);
    }
  });
}
// Citations are resolved against the whole set, so run them again for ids seen later.
const stillMissing = fails.filter((x) => /cites [a-z]{3}-\d{4}, which/.test(x));
for (const x of stillMissing) {
  const id = x.match(/cites ([a-z]{3}-\d{4})/)[1];
  if (ids.has(id)) fails.splice(fails.indexOf(x), 1);
}

// The jobs must point at items that exist.
const routes = readJson('routes.json', null);
if (routes) {
  for (const r of routes.routes || []) for (const s of r.steps || []) if (!ids.has(s)) fail('routes.json', 0, `job "${r.id}" names "${s}", which is not in the library`);
  for (const s of routes.skillOrder || []) if (!ids.has(s)) fail('routes.json', 0, `skillOrder names "${s}", which is not in the library`);
  for (const s of Object.keys(routes.does || {})) if (!ids.has(s)) fail('routes.json', 0, `"does" has an entry for "${s}", which is not in the library`);
}
// No em-dashes in the repository's own pages either.
for (const f of readdirSync(ROOT).filter((x) => x.endsWith('.md'))) {
  readFileSync(join(ROOT, f), 'utf8').split('\n').forEach((line, i) => { if (line.includes(EM_DASH)) fail(f, i + 1, 'an em-dash'); });
}

const counts = Object.fromEntries(KINDS.map((k) => [k, files.filter((f) => f.kind === k).length]));
console.log(`${files.length} item(s) checked:`, counts);
if (fails.length) {
  console.log(`\n${fails.length} problem(s):`);
  for (const x of fails) console.log('  ' + x);
  process.exit(1);
}
console.log('No problems found.');
