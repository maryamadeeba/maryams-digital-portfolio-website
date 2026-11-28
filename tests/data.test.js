import test from 'node:test';
import assert from 'node:assert/strict';

import { CATEGORIES, COURSE_GROUPS, EXPERIENCE, PROJECTS, RESEARCH } from '../src/data/portfolio.js';
import { FLOW, STEPS } from '../src/data/flow.js';
import { buildCourseUsage, courseId, unknownCourses } from '../src/courses.js';

const STATUSES = ['shipped', 'completed', 'pilot', 'in progress', 'course project', 'hackathon project', '[status]'];

test('every connectsTo / research course is a real course', () => {
  assert.deepEqual(unknownCourses(COURSE_GROUPS, PROJECTS, RESEARCH), []);
});

test('project ids, research ids and course ids are unique', () => {
  const ids = [
    ...PROJECTS.map((p) => `project-${p.id}`),
    ...RESEARCH.map((r) => `research-${r.id}`),
    ...COURSE_GROUPS.flatMap((g) => g.courses.map((c) => courseId(c.name))),
  ];
  assert.equal(new Set(ids).size, ids.length);
});

test('featured projects come first, in the agreed order', () => {
  const featured = PROJECTS.filter((p) => p.featured).map((p) => p.id);
  assert.deepEqual(featured, ['gift-homogenization', 'dimaagi-cart-ai', 'breast-cancer-survival', 'bdomate-ai', 'gift-experiment-75']);
  assert.deepEqual(PROJECTS.slice(0, featured.length).map((p) => p.id), featured);
});

test('every project has a valid category and status, and a one-line tagline', () => {
  for (const p of PROJECTS) {
    assert.ok(CATEGORIES.includes(p.category), `${p.id} category`);
    assert.ok(STATUSES.includes(p.status), `${p.id} status "${p.status}"`);
    assert.ok(!p.tagline.includes('\n'), `${p.id} tagline is one line`);
  }
});

test('research holds only the two gift studies; no unpublished studies, no Big Brains', () => {
  assert.deepEqual(RESEARCH.map((r) => r.id), ['gift-homogenization', 'gift-experiment-75']);
  const all = JSON.stringify({ PROJECTS, RESEARCH, EXPERIENCE }).toLowerCase();
  assert.ok(!all.includes('unpublished') && !all.includes('big brains'));
});

test('the LinkedIn automation project is gone; the phishing demo is in and framed as awareness', () => {
  const ids = PROJECTS.map((p) => p.id);
  assert.ok(!ids.includes('linkedin-automation'));
  const demo = PROJECTS.find((p) => p.id === 'netflix-phishing-demo');
  assert.ok(demo, 'phishing demo present');
  assert.match(demo.tagline + ' ' + demo.whatIBuilt.join(' '), /awareness|teach|demo/i);
});

test('course usage links back to projects and research', () => {
  const usage = buildCourseUsage(PROJECTS, RESEARCH);
  assert.deepEqual(
    usage.get('Linear Algebra').map((u) => u.href),
    ['projects.html#project-gift-homogenization', 'projects.html#project-gift-experiment-75'],
  );
  const ml = usage.get('Machine Learning').map((u) => u.href);
  assert.ok(!ml.some((h) => h.includes('research-gift-homogenization')), 'pilot listed once, as its project');
  assert.deepEqual(usage.get('Information Security').map((u) => u.href), ['projects.html#project-netflix-phishing-demo']);
});

test('flowchart has one node per step and every node links somewhere', () => {
  assert.equal(new Set(STEPS.map((s) => s.key)).size, STEPS.length);
  for (const n of FLOW) {
    if (n.kind !== 'decision') assert.ok(n.href, `${n.key} href`);
    else assert.ok(n.href && n.branch.chips.length, `${n.key} branch`);
  }
  assert.equal(EXPERIENCE.length, 3);
});

test('placeholders still to fill (informational)', () => {
  const found = new Set();
  const walk = (v) => {
    if (typeof v === 'string') (v.match(/\[[^\]]+\]/g) || []).forEach((m) => found.add(m));
    else if (v && typeof v === 'object') Object.values(v).forEach(walk);
  };
  walk({ PROJECTS, RESEARCH, EXPERIENCE });
  console.log(`\nPlaceholders in src/data/portfolio.js:\n  ${[...found].join('\n  ')}\n`);
  assert.ok(true);
});

test('home page shows the first three featured projects', async () => {
  const { HOME_PROJECT_COUNT } = await import('../src/data/portfolio.js');
  assert.equal(HOME_PROJECT_COUNT, 3);
  assert.ok(PROJECTS.filter((p) => p.featured).length >= HOME_PROJECT_COUNT);
});

test('course usage links point at the research and projects pages', () => {
  const usage = buildCourseUsage(PROJECTS, RESEARCH);
  assert.deepEqual(usage.get('Information Security').map((u) => u.href), ['projects.html#project-netflix-phishing-demo']);
});

test('every shop photo exists, is 640x800, and has alt text', async () => {
  const { SHOP_PHOTOS } = await import('../src/data/shop.js');
  const { readFileSync } = await import('node:fs');
  assert.equal(SHOP_PHOTOS.length, 12);
  for (const p of SHOP_PHOTOS) {
    const buf = readFileSync(new URL(`../assets/shop/${p.file}.jpg`, import.meta.url));
    // JPEG SOF0/SOF2 marker holds height then width
    const i = buf.findIndex((b, k) => b === 0xff && (buf[k + 1] === 0xc0 || buf[k + 1] === 0xc2));
    assert.deepEqual([buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)], [640, 800], p.file);
    assert.ok(p.alt.length > 20, `${p.file} alt`);
  }
});

test('every page a link points at exists', async () => {
  const { existsSync, readFileSync } = await import('node:fs');
  const { PAGES } = await import('../src/links.js');
  const pageFile = (href) => (href === './' || href.startsWith('./#') ? 'index.html' : href.split('#')[0]);
  const hrefs = [
    ...PAGES.map((p) => p.href),
    ...FLOW.flatMap((n) => [n.href, ...(n.branch ? n.branch.chips.map((c) => c.href) : [])]),
  ].filter((h) => !h.startsWith('#'));
  for (const h of hrefs) assert.ok(existsSync(new URL(`../${pageFile(h)}`, import.meta.url)), h);
  // anchors on other pages exist in that page's HTML (or are rendered from data)
  const html = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
  for (const [file, id] of [['research.html', 'coursework'], ['about.html', 'experience'], ['about.html', 'certs'], ['about.html', 'life'], ['about.html', 'hobbies'], ['about.html', 'cats'], ['shop.html', 'muskurahatt'], ['shop.html', 'gallery'], ['index.html', 'contact']]) {
    assert.ok(html(file).includes(`id="${id}"`), `${file}#${id}`);
  }
});

test('contact details and cat names are filled in', async () => {
  const { readFileSync } = await import('node:fs');
  const index = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const about = readFileSync(new URL('../about.html', import.meta.url), 'utf8');
  assert.ok(!/\[YOUR (EMAIL|LINKEDIN URL)\]/.test(index));
  assert.ok(index.includes('mailto:'));
  for (const name of ['Hazel', 'Simba', 'Tim Tim']) assert.ok(about.includes(name), name);
  assert.ok(!about.includes('[CAT NAME]'));
});

test('Gift-Experiment-75 is completed and shows its result charts', async () => {
  const { existsSync } = await import('node:fs');
  const project = PROJECTS.find((p) => p.id === 'gift-experiment-75');
  const study = RESEARCH.find((r) => r.id === 'gift-experiment-75');
  assert.equal(project.status, 'completed');
  assert.equal(project.links[0].href, 'https://github.com/maryamadeeba/Gift-Experiment-75');
  assert.equal(study.figures.length, 2);
  for (const f of [...study.figures, study.image]) {
    assert.ok(existsSync(new URL(`../${f.src}`, import.meta.url)), f.src);
    assert.ok(f.alt.length > 20, `${f.src} alt`);
  }
});

test('the gift samples image is shared by both gift studies and its asset exists', async () => {
  const { existsSync } = await import('node:fs');
  const studies = RESEARCH.filter((r) => ['gift-homogenization', 'gift-experiment-75'].includes(r.id));
  assert.equal(studies.length, 2);
  const srcs = new Set(studies.map((r) => r.image && r.image.src));
  assert.equal(srcs.size, 1, 'both studies use the same samples image');
  assert.ok(existsSync(new URL(`../${[...srcs][0]}`, import.meta.url)));
  // the removed real-vs-AI figure is gone
  assert.ok(!JSON.stringify(RESEARCH).includes('ge75-real-vs-ai'));
});
