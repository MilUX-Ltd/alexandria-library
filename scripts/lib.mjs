// Shared by check.mjs and build.mjs: where the items live and how to read one.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = (() => {
  const i = process.argv.indexOf('--root');
  return i > -1 ? process.argv[i + 1] : join(dirname(fileURLToPath(import.meta.url)), '..');
})();

export const KINDS = ['note', 'method', 'skill', 'role', 'template'];
export const LICENCES = ['MIT', 'MIT AND OGL-UK-3.0'];

// Reads the header between the two '---' lines. Values are single-line. A
// 'sources' list may run over several indented lines and is kept as raw text.
export function parse(file) {
  const raw = readFileSync(file, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const fm = {};
  const odd = [];
  if (!m) return { fm, body: raw, odd: ['no header'], headerLines: 0 };
  const lines = m[1].split('\n');
  for (let i = 0; i < lines.length; i++) {
    const kv = lines[i].match(/^([A-Za-z_]+):\s*(.*)$/);
    if (!kv) { if (lines[i].trim()) odd.push(lines[i]); continue; }
    let v = kv[2].trim();
    if (v === '' && lines[i + 1] && /^\s+-\s/.test(lines[i + 1])) {
      const list = [];
      while (lines[i + 1] && /^\s+-\s/.test(lines[i + 1])) { list.push(unquote(lines[++i].replace(/^\s+-\s/, '').trim())); }
      fm[kv[1]] = list;
      continue;
    }
    fm[kv[1]] = v.startsWith('[') ? v : unquote(v);
  }
  return { fm, body: m[2], odd, headerLines: lines.length + 2 };
}
function unquote(v) {
  if (v.startsWith('"') && v.endsWith('"') && v.length > 1) { try { return JSON.parse(v); } catch { return v.slice(1, -1); } }
  if (v.startsWith("'") && v.endsWith("'") && v.length > 1) return v.slice(1, -1).replace(/''/g, "'");
  return v;
}

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, out); else if (f.endsWith('.md')) out.push(p);
  }
  return out;
}

// Every item file, with the kind its folder says it is and the id its path says it has.
export function itemFiles() {
  const list = [];
  for (const p of walk(join(ROOT, 'notes'))) list.push({ file: p, kind: 'note', id: p.split('/').pop().replace('.md', ''), domain: p.split('/').slice(-2)[0] });
  for (const p of walk(join(ROOT, 'methods'))) list.push({ file: p, kind: 'method', id: p.split('/').pop().replace('.md', '') });
  for (const p of walk(join(ROOT, 'skills'))) if (p.endsWith('/SKILL.md')) list.push({ file: p, kind: 'skill', id: p.split('/').slice(-2)[0] });
  for (const p of walk(join(ROOT, 'roles'))) list.push({ file: p, kind: 'role', id: p.split('/').pop().replace('.md', '') });
  for (const p of walk(join(ROOT, 'templates'))) list.push({ file: p, kind: 'template', id: p.split('/').pop().replace('.md', '') });
  return list.map((x) => ({ ...x, rel: relative(ROOT, x.file) }));
}

export function readJson(name, fallback) {
  const p = join(ROOT, name);
  return existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : fallback;
}
