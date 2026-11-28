// Builds dist/library.json: every item, rendered, with the links between them.
// This one file is what a site or a tool reads. Nothing is fetched from a network.
// Run: node scripts/build.mjs   (add --root <dir> to build another folder)
import { writeFileSync, mkdirSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';
import { ROOT, KINDS, parse, itemFiles, readJson } from './lib.mjs';

const words = (s) => s.split(/\s+/).filter(Boolean).length;
const titleCase = (id) => id.split('-').map((w) => (['and', 'of'].includes(w) ? w : w[0].toUpperCase() + w.slice(1))).join(' ')
  .replace(/\bIt\b/, 'IT').replace(/\bIls\b/, 'ILS').replace(/\bDsat\b/, 'DSAT').replace(/\bCadmid\b/, 'CADMID').replace(/\bTlcm\b/, 'TLCM').replace(/\bDevops\b/, 'DevOps').replace(/\bUat\b/, 'UAT');
function firstPara(body) {
  const p = body.split(/\n\s*\n/).map((x) => x.trim()).find((x) => x && !x.startsWith('#') && !x.startsWith('>') && !x.startsWith('|') && !x.startsWith('-'));
  const t = (p || '').replace(/\s+/g, ' ').replace(/\[note:[a-z]+-\d+\]/g, '').replace(/[*`]/g, '');
  return t.length > 210 ? t.slice(0, 207).replace(/\s+\S*$/, '') + '…' : t;
}
const licenceLabel = (l) => (l === 'MIT AND OGL-UK-3.0' ? 'MIT and Open Government Licence' : l || 'MIT');

// Builds the data file's contents from the folder at root. Returns the object; writes nothing.
export function buildLibrary(root = ROOT, { now } = {}) {
  const ROUTES = readJson('routes.json', { routes: [], skillOrder: [], does: {} }, root);
  const foothold = readJson('foothold.json', {}, root);
  const pkg = readJson('package.json', { version: '0.0.0' }, root);
  const items = itemFiles(root).map((f) => {
    const { fm, body } = parse(f.file);
    return {
      id: f.id, kind: f.kind, group: fm.group || '',
      title: fm.title || titleCase(f.id),
      summary: fm.description || '',
      source: fm.source || '', version: String(fm.version || ''),
      reviewed: fm.reviewed || '', reviewBy: fm.review_by || '',
      timeSensitive: String(fm.time_sensitive) === 'true',
      licence: licenceLabel(fm.licence), body,
    };
  });

  // ---- Links -------------------------------------------------------------
  const byId = Object.fromEntries(items.map((i) => [i.id, i]));
  const roleIds = items.filter((i) => i.kind === 'role').map((i) => i.id).sort((a, b) => b.length - a.length);
  const skillIds = items.filter((i) => i.kind === 'skill').map((i) => i.id).sort((a, b) => b.length - a.length);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const never = /(?!)/g;
  const alt = (list) => list.map(esc).join('|');
  const hyphenIds = [...roleIds, ...skillIds].sort((a, b) => b.length - a.length);
  const hyphenRx = hyphenIds.length ? new RegExp(`(?<![\\w/-])(${alt(hyphenIds)})(?![\\w-])`, 'g') : never;
  const spacedRx = roleIds.length ? new RegExp(`(?<![\\w-])(${roleIds.map((r) => esc(r.replace(/-/g, ' '))).join('|')})s?(?![\\w-])`, 'gi') : never;
  const skillRx = skillIds.length ? new RegExp('`(' + alt(skillIds) + ')`', 'g') : never;
  // The names people use in running text for a skill or a method.
  const ALIASES = {
    'architecture discovery': 'architecture-discovery', 'intake gate': 'intake-classification', 'intake classification': 'intake-classification',
    'pre-uat review': 'pre-uat-review', 'pre-uat diff review': 'pre-uat-review', 'flow review': 'flow-review', 'incident response': 'incident-response',
    'technical setup': 'plan-technical-setup', 'compliance artefacts': 'draft-compliance-artefacts', 'user acceptance testing': 'run-uat', 'user acceptance test': 'run-uat',
    'definition of ready': 'author-spec', 'failing acceptance tests': 'author-spec', 'build preflight': 'new-software-build', 'preflight gate': 'new-software-build',
    'human factors integration plan': 'ins-0002', 'hfip': 'ins-0002', 'value proposition canvas': 'ins-0003', 'value proposition test': 'ins-0003',
    'red-team': 'ins-0004', 'red team': 'ins-0004', 'evidence weight': 'ins-0074', 'continuous research': 'ins-0075', 'commissioned research': 'ins-0076', 'contract review': 'ins-0078', 'ir35': 'ins-0078',
    'dpia screening': 'dpia-screening', 'ethics check': 'ethics-check', 'supplier due diligence questions': 'supplier-due-diligence-questions', 'ai incident runbook': 'ai-incident-runbook',
  };
  const aliasRx = new RegExp(`(?<![\\w-])(${Object.keys(ALIASES).sort((a, b) => b.length - a.length).map((k) => esc(k).replace(/ /g, '\\s+')).join('|')})(?![\\w-])`, 'gi');

  for (const it of items) {
    const out = new Set();
    const external = new Map();
    const tokens = [];
    const tok = (html) => { tokens.push(html); return `@@T${tokens.length - 1}@@`; };
    const link = (id, label) => { out.add(id); return tok(`<a class="x x-${byId[id].kind}" href="/item/${id}/" data-id="${id}">${label}</a>`); };
    // The page shows the title itself, so a leading top-level heading is dropped.
    let text = it.body.replace(/^\s*# [^\n]*\n/, '');
    // 1. explicit note references
    text = text.replace(/\[note:([a-z]{3}-\d{4})\]/g, (_, id) => {
      if (id === it.id) return '';
      if (byId[id]) return link(id, byId[id].title);
      if (foothold[id]) { external.set(id, foothold[id]); return tok(`<span class="x x-ext" title="This note is in Foothold">${foothold[id]} <small>Foothold</small></span>`); }
      return tok(`<span class="x x-ext">${id}</span>`);
    });
    // 2. skills named in backticks
    text = text.replace(skillRx, (m, id) => (id === it.id ? m : link(id, `<code>${id}</code>`)));
    // 3. roles and skills by hyphenated name, then roles by spoken name (first mention only)
    text = text.replace(hyphenRx, (m, id) => (id === it.id ? m : link(id, id)));
    const seen = new Set();
    const segs = text.split(/(@@T\d+@@|^#.*$|`[^`]*`)/m);
    text = segs.map((seg, i) => (i % 2 ? seg : seg.replace(spacedRx, (m, name) => {
      const id = name.toLowerCase().replace(/ /g, '-');
      if (id === it.id || seen.has(id) || !byId[id]) return m;
      seen.add(id);
      return link(id, m);
    }))).join('');
    // 4. skills, methods and templates by the name people use for them (first mention only)
    text = text.split(/(@@T\d+@@|^#.*$|`[^`]*`)/m).map((seg, i) => (i % 2 ? seg : seg.replace(aliasRx, (m) => {
      const id = ALIASES[m.toLowerCase().replace(/\s+/g, ' ')];
      if (!id || id === it.id || seen.has(id) || !byId[id]) return m;
      // In a template, "red-team" means testing an AI use, not the pitch method.
      if (id === 'ins-0004' && it.kind === 'template') return m;
      seen.add(id);
      return link(id, m);
    }))).join('');
    let html = marked.parse(text, { gfm: true });
    html = html.replace(/@@T(\d+)@@/g, (_, n) => tokens[Number(n)]);
    it.html = html;
    it.out = [...out];
    it.external = [...external].map(([id, title]) => ({ id, title }));
    it.words = words(it.body);
    if (!it.summary) it.summary = firstPara(it.body.replace(/\[note:([a-z]{3}-\d{4})\]/g, (_, id) => (byId[id] ? byId[id].title : foothold[id] || 'another note')));
    // The plain text is kept so a tool can return an item as it was written.
    it.markdown = it.body;
    delete it.body;
  }
  for (const it of items) it.in = items.filter((o) => o.out.includes(it.id)).map((o) => o.id);
  // Related: shared neighbours first, then same group.
  for (const it of items) {
    const mine = new Set([...it.out, ...it.in]);
    const scored = items.filter((o) => o.id !== it.id && !mine.has(o.id)).map((o) => {
      const theirs = new Set([...o.out, ...o.in]);
      let shared = 0;
      for (const x of mine) if (theirs.has(x)) shared++;
      return { id: o.id, score: shared * 3 + (o.group === it.group && o.kind === it.kind ? 1 : 0) };
    }).filter((x) => x.score > 1).sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
    it.related = scored.slice(0, 5).map((x) => x.id);
  }
  items.sort((a, b) => a.kind.localeCompare(b.kind) || a.group.localeCompare(b.group) || a.id.localeCompare(b.id));

  // What each item does, in one sentence, for the job cards and the map.
  const firstSentence = (t) => { const m = (t || '').replace(/\s+/g, ' ').match(/^.*?[.!?](?=\s|$)/); return (m ? m[0] : t || '').trim(); };
  for (const it of items) { it.does = (ROUTES.does || {})[it.id] || firstSentence(it.summary); if ((ROUTES.does || {})[it.id]) it.summary = it.does; }
  const routes = (ROUTES.routes || []).map((r) => ({ ...r, steps: r.steps.filter((id) => byId[id]) })).filter((r) => r.steps.length);
  const edges = [];
  for (const it of items) for (const t of it.out) edges.push([it.id, t]);

  const out = {
    version: pkg.version,
    built: (now || new Date()).toISOString(),
    counts: Object.fromEntries(KINDS.map((k) => [k, items.filter((i) => i.kind === k).length])),
    items, edges, routes,
    skillOrder: (ROUTES.skillOrder || []).filter((id) => byId[id]),
  };
  return out;
}

// Run as a script (not when a test imports it).
// SOURCE_DATE_EPOCH (seconds), when set, fixes the build time so a release can be built twice
// and compared byte for byte.
export function buildTime(env = process.env) {
  const s = env.SOURCE_DATE_EPOCH;
  if (s === undefined || s === '') return new Date();
  if (!/^\d+$/.test(s)) throw new Error(`SOURCE_DATE_EPOCH "${s}" is not a whole number of seconds`);
  return new Date(Number(s) * 1000);
}

if (process.argv[1] && realpathSync(fileURLToPath(import.meta.url)) === realpathSync(process.argv[1])) {
  const out = buildLibrary(ROOT, { now: buildTime() });
  mkdirSync(join(ROOT, 'dist'), { recursive: true });
  writeFileSync(join(ROOT, 'dist/library.json'), JSON.stringify(out));
  console.log(`dist/library.json: ${out.items.length} items, ${out.edges.length} links`);
  console.log(out.counts);
}
