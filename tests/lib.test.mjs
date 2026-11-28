// scripts/lib.mjs: reading a header, finding the items, reading the JSON files.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { parse, itemFiles, readJson, KINDS, LICENCES } from '../scripts/lib.mjs';
import { makeLibrary, put, cleanUp } from './fixture.mjs';

after(cleanUp);

test('parse reads single-line values and unquotes them', () => {
  const root = makeLibrary();
  const { fm, body, odd } = parse(join(root, 'notes/agentic-delivery/agd-0001.md'));
  assert.deepEqual(odd, []);
  assert.equal(fm.id, 'agd-0001');
  assert.equal(fm.title, 'The first test note');
  assert.equal(fm.version, '1');
  assert.equal(fm.reviewed, '2026-11-01');
  assert.equal(fm.time_sensitive, 'false');
  assert.match(body, /^# The first test note/);
});

test('parse keeps a one-line list as raw text and reads an indented list into an array', () => {
  const root = makeLibrary();
  assert.equal(parse(join(root, 'notes/agentic-delivery/agd-0001.md')).fm.sources, '[{"title": "A standard", "issue": "1", "date": "2026"}]');
  assert.deepEqual(parse(join(root, 'notes/agentic-delivery/agd-0002.md')).fm.sources, ['A public source']);
});

test('parse handles escaped double quotes and single-quoted values', () => {
  const root = makeLibrary();
  put(root, 'x.md', '---\na: "say \\"hi\\""\nb: \'it\'\'s\'\n---\nText\n');
  const { fm } = parse(join(root, 'x.md'));
  assert.equal(fm.a, 'say "hi"');
  assert.equal(fm.b, "it's");
});

test('parse reports lines it does not understand, and a file with no header', () => {
  const root = makeLibrary();
  put(root, 'odd.md', '---\nid: x\nthis is not a field\n---\nText\n');
  assert.deepEqual(parse(join(root, 'odd.md')).odd, ['this is not a field']);
  put(root, 'bare.md', 'No header at all.\n');
  const bare = parse(join(root, 'bare.md'));
  assert.deepEqual(bare.odd, ['no header']);
  assert.equal(bare.body, 'No header at all.\n');
});

test('itemFiles finds every item with the kind and id its path gives', () => {
  const root = makeLibrary();
  const list = itemFiles(root).map(({ kind, id, domain, rel }) => ({ kind, id, domain, rel }));
  assert.deepEqual(list, [
    { kind: 'note', id: 'agd-0001', domain: 'agentic-delivery', rel: 'notes/agentic-delivery/agd-0001.md' },
    { kind: 'note', id: 'agd-0002', domain: 'agentic-delivery', rel: 'notes/agentic-delivery/agd-0002.md' },
    { kind: 'method', id: 'ins-0001', domain: undefined, rel: 'methods/ins-0001.md' },
    { kind: 'skill', id: 'run-check', domain: undefined, rel: 'skills/run-check/SKILL.md' },
    { kind: 'role', id: 'test-role', domain: undefined, rel: 'roles/test-role.md' },
    { kind: 'template', id: 'test-template', domain: undefined, rel: 'templates/test-template.md' },
  ]);
});

test('itemFiles reads only SKILL.md in a skill folder, and only Markdown', () => {
  const root = makeLibrary();
  put(root, 'skills/run-check/reference.md', 'A supporting page.\n');
  put(root, 'methods/notes.txt', 'Not an item.\n');
  const ids = itemFiles(root).map((f) => f.id);
  assert.equal(ids.length, 6);
});

test('readJson returns the fallback when the file is absent', () => {
  const root = makeLibrary();
  assert.deepEqual(readJson('foothold.json', {}, root), { 'fhd-0001': 'A Foothold note' });
  assert.equal(readJson('missing.json', 'fallback', root), 'fallback');
});

test('the kinds and licences are the five kinds and the two licence values', () => {
  assert.deepEqual(KINDS, ['note', 'method', 'skill', 'role', 'template']);
  assert.deepEqual(LICENCES, ['MIT', 'MIT AND OGL-UK-3.0']);
});
