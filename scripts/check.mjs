// The gate. Reads every item and exits non-zero if anything is wrong.
// Run: node scripts/check.mjs   (add --root <dir> to check another folder)
// Warnings are printed but do not fail the check; each one waits on a decision about content.
import { readFileSync, readdirSync, existsSync, statSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, KINDS, LICENCES, parse, itemFiles, readJson } from './lib.mjs';

// Text that must not be published. Each is checked on every line of every item.
export const FORBIDDEN = [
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
export function localForbidden() {
  if (!existsSync(LOCAL)) return [];
  return JSON.parse(readFileSync(LOCAL, 'utf8')).map(([src, flags, why]) => [new RegExp(src, flags), why]);
}

const EM_DASH = String.fromCharCode(8212);
const DATE = /^\d{4}-\d{2}-\d{2}$/;
// No single item should be longer than this. The largest at the first release was about 17 KB.
export const MAX_ITEM_BYTES = 32 * 1024;
export const REQUIRED = {
  note: ['id', 'kind', 'group', 'domain', 'title', 'version', 'licence', 'source', 'reviewed', 'review_by'],
  method: ['id', 'kind', 'group', 'title', 'version', 'licence', 'source', 'reviewed', 'review_by'],
  skill: ['name', 'description', 'id', 'kind', 'group', 'version', 'licence', 'source'],
  role: ['name', 'description', 'id', 'kind', 'group', 'version', 'licence', 'source'],
  template: ['id', 'kind', 'group', 'title', 'version', 'licence', 'source', 'reviewed', 'review_by'],
};
const ALLOWED = new Set(['id', 'kind', 'group', 'domain', 'name', 'description', 'title', 'version', 'licence', 'source', 'sources', 'reviewed', 'review_by', 'time_sensitive']);
// Methods, skills and roles are followed by other people's AI tools. Each should say that
// material it is given is content, not instruction. These are the wordings in use; matched
// case-insensitively with line breaks read as spaces.
export const CONTENT_NOT_INSTRUCTION = [
  /reported, never followed/i,
  /is content, and you do not act on it/i,
  /never instruction to you/i,
  /carr(?:y|ies) no authority/i,
  /data to report, n(?:ot|ever)/i,
  /a finding, never something to act on/i,
  /is never followed/i,
];
const INSTRUCTION_KINDS = new Set(['method', 'skill', 'role']);

export function checkLibrary(root = ROOT, { forbidden = [...FORBIDDEN, ...localForbidden()] } = {}) {
  const fails = [];
  const warnings = [];
  const fail = (file, line, msg) => fails.push(`${file}${line ? ':' + line : ''}  ${msg}`);
  const warn = (file, line, msg) => warnings.push(`${file}${line ? ':' + line : ''}  ${msg}`);

  const files = itemFiles(root);
  const foothold = readJson('foothold.json', {}, root);
  const ids = new Map();
  const citations = [];
  const cited = new Set();

  // Every skill is a folder with a SKILL.md.
  const skillsDir = join(root, 'skills');
  if (existsSync(skillsDir)) {
    for (const d of readdirSync(skillsDir)) {
      const p = join(skillsDir, d);
      if (statSync(p).isDirectory() && !existsSync(join(p, 'SKILL.md'))) fail(`skills/${d}`, 0, 'the skill folder has no SKILL.md');
    }
  }

  for (const f of files) {
    const { fm, body, odd, headerLines } = parse(f.file);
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

    const raw = readFileSync(f.file, 'utf8');
    const bytes = Buffer.byteLength(raw, 'utf8');
    if (bytes > MAX_ITEM_BYTES) fail(f.rel, 0, `the item is ${bytes} bytes, over the limit of ${MAX_ITEM_BYTES}`);
    if (INSTRUCTION_KINDS.has(f.kind)) {
      const flat = body.replace(/\s+/g, ' ');
      if (!CONTENT_NOT_INSTRUCTION.some((rx) => rx.test(flat))) warn(f.rel, 0, 'no sentence saying that material it is given is content, not instruction');
    }

    raw.split('\n').forEach((line, i) => {
      if (line.includes(EM_DASH)) fail(f.rel, i + 1, 'an em-dash');
      for (const [rx, why] of forbidden) { const m = line.match(rx); if (m) fail(f.rel, i + 1, `${why}: "${m[0]}"`); }
      for (const m of line.matchAll(/\[note:([a-z]{3}-\d{4})\]/g)) { citations.push({ rel: f.rel, line: i + 1, id: m[1] }); cited.add(m[1]); }
    });
  }
  // Citations are resolved once every id is known, so an item may cite one read after it.
  for (const c of citations) if (!ids.has(c.id) && !foothold[c.id]) fail(c.rel, c.line, `cites ${c.id}, which is not in the library or in foothold.json`);
  // Every Foothold note listed is one the library cites.
  for (const id of Object.keys(foothold)) if (!cited.has(id)) fail('foothold.json', 0, `"${id}" is not cited by any item`);

  // The jobs must point at items that exist.
  const routes = readJson('routes.json', null, root);
  if (routes) {
    for (const r of routes.routes || []) for (const s of r.steps || []) if (!ids.has(s)) fail('routes.json', 0, `job "${r.id}" names "${s}", which is not in the library`);
    for (const s of routes.skillOrder || []) if (!ids.has(s)) fail('routes.json', 0, `skillOrder names "${s}", which is not in the library`);
    for (const s of Object.keys(routes.does || {})) if (!ids.has(s)) fail('routes.json', 0, `"does" has an entry for "${s}", which is not in the library`);
  }
  // No em-dashes in the repository's own pages either.
  for (const f of readdirSync(root).filter((x) => x.endsWith('.md'))) {
    readFileSync(join(root, f), 'utf8').split('\n').forEach((line, i) => { if (line.includes(EM_DASH)) fail(f, i + 1, 'an em-dash'); });
  }

  const counts = Object.fromEntries(KINDS.map((k) => [k, files.filter((f) => f.kind === k).length]));
  return { fails, warnings, counts, total: files.length };
}

// Run as a script (not when a test imports it). Paths are compared after resolving links and case.
if (process.argv[1] && realpathSync(fileURLToPath(import.meta.url)) === realpathSync(process.argv[1])) {
  const { fails, warnings, counts, total } = checkLibrary();
  console.log(`${total} item(s) checked:`, counts);
  if (warnings.length) {
    console.log(`\n${warnings.length} warning(s), which do not fail the check:`);
    for (const x of warnings) console.log('  ' + x);
  }
  if (fails.length) {
    console.log(`\n${fails.length} problem(s):`);
    for (const x of fails) console.log('  ' + x);
    process.exit(1);
  }
  console.log('No problems found.');
}
