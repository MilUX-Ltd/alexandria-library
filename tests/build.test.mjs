// scripts/build.mjs: the data file's shape, its links, and that it is the same every time.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildLibrary, buildTime } from '../scripts/build.mjs';
import { makeLibrary, put, change, cleanUp } from './fixture.mjs';

after(cleanUp);
const NOW = new Date('2026-11-29T00:00:00Z');
const byId = (out) => Object.fromEntries(out.items.map((i) => [i.id, i]));

test('the top level carries the version, build time, counts, items, edges, routes and skill order', () => {
  const out = buildLibrary(makeLibrary(), { now: NOW });
  assert.deepEqual(Object.keys(out), ['version', 'built', 'counts', 'items', 'edges', 'routes', 'skillOrder']);
  assert.equal(out.version, '9.9.9');
  assert.equal(out.built, '2026-11-29T00:00:00.000Z');
  assert.deepEqual(out.counts, { note: 2, method: 1, skill: 1, role: 1, template: 1 });
  assert.equal(out.items.length, 6);
  assert.deepEqual(out.skillOrder, ['run-check']);
});

test('each item carries the fields the contract names', () => {
  const out = buildLibrary(makeLibrary(), { now: NOW });
  const fields = ['id', 'kind', 'group', 'title', 'summary', 'source', 'author', 'version', 'reviewed', 'reviewBy', 'timeSensitive', 'licence', 'html', 'out', 'external', 'words', 'markdown', 'in', 'related', 'does'];
  for (const it of out.items) assert.deepEqual(Object.keys(it).sort(), [...fields].sort(), it.id);
});

test('header values are carried across, with a title made from the id when there is none', () => {
  const items = byId(buildLibrary(makeLibrary(), { now: NOW }));
  assert.equal(items['agd-0001'].title, 'The first test note');
  assert.equal(items['agd-0001'].reviewBy, '2027-11-01');
  assert.equal(items['agd-0001'].timeSensitive, false);
  assert.equal(items['agd-0002'].licence, 'MIT and Open Government Licence');
  assert.equal(items['test-role'].title, 'Test Role');
  assert.equal(items['run-check'].summary, 'Run a check. Use when testing.');
  assert.equal(items['agd-0001'].author, '');
});

test('an optional author in the header is carried across', () => {
  const root = makeLibrary();
  change(root, 'notes/agentic-delivery/agd-0001.md', 'time_sensitive: false', 'time_sensitive: false\nauthor: "Matt Odell"');
  const items = byId(buildLibrary(root, { now: NOW }));
  assert.equal(items['agd-0001'].author, 'Matt Odell');
});

test('the "does" sentence from routes.json replaces the summary', () => {
  const items = byId(buildLibrary(makeLibrary(), { now: NOW }));
  assert.equal(items['ins-0001'].does, 'Checks a thing in one pass.');
  assert.equal(items['ins-0001'].summary, 'Checks a thing in one pass.');
  assert.equal(items['run-check'].does, 'Run a check.');
});

test('citations, skills in backticks and role names become links, both ways', () => {
  const out = buildLibrary(makeLibrary(), { now: NOW });
  const items = byId(out);
  assert.deepEqual(items['agd-0001'].out.sort(), ['agd-0002', 'run-check']);
  assert.deepEqual(items['agd-0002'].out.sort(), ['agd-0001', 'test-role']);
  assert.deepEqual(items['agd-0001'].in, ['agd-0002']);
  assert.ok(out.edges.some(([a, b]) => a === 'agd-0001' && b === 'agd-0002'));
  assert.match(items['agd-0001'].html, /<a class="x x-note" href="\/item\/agd-0002\/" data-id="agd-0002">The second test note<\/a>/);
  assert.match(items['agd-0001'].html, /href="\/item\/run-check\/"/);
});

test('a Foothold citation is listed as external and not linked', () => {
  const items = byId(buildLibrary(makeLibrary(), { now: NOW }));
  assert.deepEqual(items['agd-0001'].external, [{ id: 'fhd-0001', title: 'A Foothold note' }]);
  assert.match(items['agd-0001'].html, /A Foothold note <small>Foothold<\/small>/);
});

test('the leading heading is dropped from the HTML and kept in the Markdown', () => {
  const items = byId(buildLibrary(makeLibrary(), { now: NOW }));
  assert.doesNotMatch(items['agd-0001'].html, /<h1/);
  assert.match(items['agd-0001'].markdown, /^# The first test note/);
});

test('route steps that name no item are dropped, and an empty route with them', () => {
  const root = makeLibrary();
  put(root, 'routes.json', JSON.stringify({ routes: [{ id: 'a', name: 'A', steps: ['agd-0001', 'gone'] }, { id: 'b', name: 'B', steps: ['gone'] }], skillOrder: ['gone', 'run-check'], does: {} }));
  const out = buildLibrary(root, { now: NOW });
  assert.deepEqual(out.routes, [{ id: 'a', name: 'A', steps: ['agd-0001'] }]);
  assert.deepEqual(out.skillOrder, ['run-check']);
});

test('items are sorted by kind, then group, then id', () => {
  const ids = buildLibrary(makeLibrary(), { now: NOW }).items.map((i) => i.id);
  assert.deepEqual(ids, ['ins-0001', 'agd-0001', 'agd-0002', 'test-role', 'run-check', 'test-template']);
});

test('two builds of the same library are identical apart from the build time', () => {
  const root = makeLibrary();
  assert.deepEqual(buildLibrary(root, { now: NOW }), buildLibrary(root, { now: NOW }));
});

test('the script writes dist/library.json under the root it is given', () => {
  const root = makeLibrary();
  const script = fileURLToPath(new URL('../scripts/build.mjs', import.meta.url));
  const p = spawnSync(process.execPath, [script, '--root', root], { encoding: 'utf8' });
  assert.equal(p.status, 0, p.stderr);
  assert.match(p.stdout, /dist\/library\.json: 6 items/);
  const file = join(root, 'dist/library.json');
  assert.ok(existsSync(file));
  assert.equal(JSON.parse(readFileSync(file, 'utf8')).version, '9.9.9');
});

test('SOURCE_DATE_EPOCH fixes the build time, and a bad value is refused', () => {
  assert.equal(buildTime({ SOURCE_DATE_EPOCH: '1764374400' }).toISOString(), '2025-11-29T00:00:00.000Z');
  assert.throws(() => buildTime({ SOURCE_DATE_EPOCH: 'yesterday' }), /not a whole number/);
  assert.ok(buildTime({}) instanceof Date);
});

test('two runs of the script with SOURCE_DATE_EPOCH set write the same bytes', () => {
  const root = makeLibrary();
  const script = fileURLToPath(new URL('../scripts/build.mjs', import.meta.url));
  const env = { ...process.env, SOURCE_DATE_EPOCH: '1764374400' };
  const file = join(root, 'dist/library.json');
  spawnSync(process.execPath, [script, '--root', root], { env });
  const first = readFileSync(file);
  spawnSync(process.execPath, [script, '--root', root], { env });
  assert.ok(first.equals(readFileSync(file)));
  assert.equal(JSON.parse(first).built, '2025-11-29T00:00:00.000Z');
});
