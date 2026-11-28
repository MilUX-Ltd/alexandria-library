// scripts/release-check.mjs: a release is refused unless the tag, the version and the changelog agree.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { releaseProblems } from '../scripts/release-check.mjs';

const CHANGELOG = '# Changelog\n\n## 1.2.0\n\n- Something.\n\n## 1.1.0\n\n- Before.\n';

test('a tag that matches the version and a released changelog heading passes', () => {
  assert.deepEqual(releaseProblems({ tag: 'v1.2.0', version: '1.2.0', changelog: CHANGELOG }), []);
});

test('a heading with a date or a note after the version still counts', () => {
  assert.deepEqual(releaseProblems({ tag: 'v1.2.0', version: '1.2.0', changelog: '## 1.2.0 (29 November 2026)\n' }), []);
});

test('a tag that is not vX.Y.Z is refused', () => {
  for (const tag of ['1.2.0', 'v1.2', 'v1.2.0-rc1', 'release', '', undefined]) {
    assert.match(releaseProblems({ tag, version: '1.2.0', changelog: CHANGELOG })[0], /is not of the form vX\.Y\.Z/, String(tag));
  }
});

test('a tag that does not match package.json is refused', () => {
  assert.match(releaseProblems({ tag: 'v1.3.0', version: '1.2.0', changelog: '## 1.3.0\n' }).join('\n'), /does not match the version in package\.json \(1\.2\.0\)/);
});

test('a version with no changelog heading is refused', () => {
  assert.match(releaseProblems({ tag: 'v1.4.0', version: '1.4.0', changelog: CHANGELOG }).join('\n'), /no heading for 1\.4\.0/);
});

test('a heading for a similar version does not count', () => {
  assert.match(releaseProblems({ tag: 'v1.2.0', version: '1.2.0', changelog: '## 1.2.01\n## 11.2.0\n' }).join('\n'), /no heading for 1\.2\.0/);
});

test('a version still marked unreleased is refused', () => {
  assert.match(releaseProblems({ tag: 'v1.2.0', version: '1.2.0', changelog: '## 1.2.0 (unreleased)\n' }).join('\n'), /still marks 1\.2\.0 as unreleased/);
});
