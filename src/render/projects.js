
import { courseHref, projectHref } from '../links.js';
import { html, isPlaceholder, linkList, raw, sprite } from './html.js';

/* Folder colours: front, and a darker back so the folder reads as two layers. */
const FOLDER_TONES = [
  ['var(--yellow)', '#E0B21F'],
  ['var(--pink)', '#E0577F'],
  ['var(--green)', '#5FBF58'],
  ['var(--blue)', '#5AAEDC'],
  ['var(--lilac)', '#D98BCB'],
];

/* The pixel sprite shown for a project: its own, or one for its category. */
const CATEGORY_SPRITE = {
  Research: ['gift', 48, 42],
  'ML & Data': ['chart', 54, 36],
  'Full-stack & Apps': ['code', 56, 28],
  Automation: ['printable', 44, 44],
  Hardware: ['star', 50, 41],
};
const SPRITE_SIZE = { gift: [48, 42], monitor: [54, 45], heart: [45, 40], code: [56, 28], rocket: [48, 45] };
const headSprite = (p) => {
  if (p.sprite) return sprite(p.sprite, ...(SPRITE_SIZE[p.sprite] || [48, 48]));
  const [name, w, h] = CATEGORY_SPRITE[p.category] || ['folder', 48, 40];
  return sprite(name, w, h);
};

/** Shows [placeholders] in a visible dashed style so they are easy to spot before launch. */
export const maybePlaceholder = (s) => (isPlaceholder(s) ? html`<span class="placeholder">${s}</span>` : s);

/** "uses → Linear Algebra ↗" chips; each opens that course in the Coursework section. */
export const usesRow = (names) =>
  names.length
    ? html`<div class="uses"><span class="uses__label">uses →</span>${names.map(
        (n) => html`<a class="course-link" href="${courseHref(n)}">${n}</a>`,
      )}</div>`
    : '';

/** Result charts: each opens full size in a new tab so small labels stay readable. */
export const figuresHtml = (figs) =>
  figs?.length
    ? html`<div class="figs">${figs.map((f) => html`<figure class="fig">
        <a href="${f.src}" target="_blank" rel="noopener"><img src="${f.src}" alt="${f.alt}" width="${f.width}" height="${f.height}" loading="lazy" decoding="async"><span class="sr"> (opens full size in a new tab)</span></a>
        <figcaption>${f.caption}</figcaption>
      </figure>`)}</div>`
    : '';

/** Screenshot gallery shown at the end of a project card; each opens full size. */
export const galleryHtml = (shots) =>
  shots?.length
    ? html`<div class="shots">
        <p class="card__label">&gt; screenshots</p>
        <ul class="shots__grid">${shots.map(
          (g, i) => html`<li><a class="shot" href="${g.src}" target="_blank" rel="noopener">
            <img src="${g.src}" alt="${g.alt}" loading="lazy" decoding="async">
            <span class="sr"> (opens full size in a new tab)</span>
          </a></li>`,
        )}</ul>
      </div>`
    : '';

const folderName = (p) => `${p.id.replace(/-/g, '_')}/`;
const procLabel = (i) => `proc_${String(i + 1).padStart(2, '0')}`;

/* ---------- Folder card ---------- */

/** The paper sheets peeking out of a folder: decorative previews of what is inside. */
function papers(p) {
  const second = p.results[0] || p.whatIBuilt[0] || p.problem;
  const third = p.stack.length ? p.stack.join(' · ') : p.connectsTo.join(' · ') || p.category;
  return html`<span class="folder__papers" aria-hidden="true">
    <span class="paper paper--3"><span class="paper__name">stack.txt</span><span class="paper__text">${third}</span></span>
    <span class="paper paper--2"><span class="paper__name">${p.results[0] ? 'results.log' : 'notes.md'}</span><span class="paper__text">${second}</span></span>
    <span class="paper paper--1"><span class="paper__name">README.md</span><span class="paper__text">${p.tagline}</span></span>
  </span>`;
}

/**
 * One project as an animated folder. On the home page it is a link to the
 * projects page; on the projects page it is a button that opens the project window.
 */
export function folderHtml(p, i, { as }) {
  const [front, back] = FOLDER_TONES[i % FOLDER_TONES.length];
  const tag = raw(as === 'link' ? 'a' : 'button');
  const attrs = as === 'link'
    ? raw(`href="${projectHref(p.id)}"`)
    : raw(`type="button" aria-haspopup="dialog" data-open="${p.id}"`);
  return html`<li class="folder-item" id="project-${p.id}" data-category="${p.category}">
    <${tag} class="folder" ${attrs} style="--front:${front};--back:${back}">
      <span class="folder__back" aria-hidden="true"><span class="folder__tab"></span></span>
      ${papers(p)}
      <span class="folder__front">
        <span class="folder__label">${sprite('folder', 24, 20)}<span>${procLabel(i)} · ${folderName(p)}</span></span>
        <span class="folder__title">${p.title}</span>
        <span class="folder__meta"><span>${p.category}</span><span>status: ${p.status}</span></span>
        <span class="folder__open">${as === 'link' ? 'open folder' : 'open window'} <span aria-hidden="true">→</span></span>
      </span>
      ${p.featured && as !== 'link' ? html`<span class="folder__star" aria-hidden="true">★ featured</span>` : ''}
    </${tag}>
  </li>`;
}

/* ---------- Home page: featured projects carousel ---------- */
const SLIDE_TONES = ['var(--blue)', 'var(--yellow)', 'var(--green)', 'var(--lilac)', 'var(--mint)'];

export function renderCarousel(projects, count) {
  const featured = projects.filter((p) => p.featured).slice(0, count);
  return html`<div class="car" data-car-root>
    <p class="sr" aria-live="polite" data-car-status></p>
    <ul class="plain car__track">${featured.map((p, i) => html`<li class="car__slide" data-slide="${i}" ${i ? html`hidden` : ''} aria-roledescription="slide" aria-label="${i + 1} of ${featured.length}">
      <div class="car__frame">
        <div class="car__cover" style="--bg:${SLIDE_TONES[i % SLIDE_TONES.length]}">
          ${headSprite(p)}
          <span class="car__file">${folderName(p)}</span>
          <span class="car__stamp">${p.category}</span>
        </div>
        <div class="car__body">
          <h3 class="car__title">${p.title}</h3>
          <p class="car__tagline">${p.tagline}</p>
          ${p.stack.length ? html`<ul class="tags" aria-label="Stack">${p.stack.slice(0, 4).map((s) => html`<li class="tag">${s}</li>`)}</ul>` : ''}
          <a class="btn btn--sm" href="${projectHref(p.id)}">Open folder <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </li>`)}</ul>
    <div class="car__dots" role="group" aria-label="Choose a project">${featured.map((p, i) => html`<button type="button" class="car__dot" data-dot="${i}" aria-label="Show ${p.title}" ${i ? '' : html`aria-current="true"`}></button>`)}</div>
  </div>`;
}

/** Prev / next buttons, dots and arrow keys; announces the current slide. */
export function wireCarousel(section) {
  const root = section.querySelector('[data-car-root]');
  if (!root) return;
  const slides = [...root.querySelectorAll('[data-slide]')];
  const dots = [...root.querySelectorAll('[data-dot]')];
  const status = root.querySelector('[data-car-status]');
  let index = 0;
  const show = (i) => {
    index = (i + slides.length) % slides.length;
    slides.forEach((s, k) => {
      s.hidden = k !== index;
      if (k === index) s.classList.add('is-entering');
    });
    dots.forEach((d, k) => (k === index ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')));
    status.textContent = `Project ${index + 1} of ${slides.length}: ${slides[index].querySelector('.car__title').textContent}`;
    setTimeout(() => slides[index].classList.remove('is-entering'), 400);
  };
  section.querySelector('[data-car="prev"]')?.addEventListener('click', () => show(index - 1));
  section.querySelector('[data-car="next"]')?.addEventListener('click', () => show(index + 1));
  dots.forEach((d, k) => d.addEventListener('click', () => show(k)));
  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
}

/* ---------- Project window (the open folder) ---------- */

/** Each category opens onto its own colour band in the window. */
const CATEGORY_TONE = {
  Research: 'var(--lilac)',
  'ML & Data': 'var(--blue)',
  'Full-stack & Apps': 'var(--yellow)',
  Automation: 'var(--mint)',
  Hardware: 'var(--green)',
};

export function projectDetail(p) {
  return html`
    <div class="win__banner" aria-hidden="true" style="--bg:${CATEGORY_TONE[p.category] || 'var(--blue)'}">${headSprite(p)}<span class="win__banner-file">${folderName(p)}</span></div>
    <span class="kicker">${p.category.toUpperCase()}</span>
    <h2 class="win__title" id="win-title">${p.title}</h2>
    ${p.role ? html`<span class="role">role: ${p.role}</span>` : ''}
    <p class="card__tagline">${p.tagline}</p>
    <p class="card__text"><strong>Problem.</strong> ${p.problem}</p>
    ${p.whatIBuilt.length
      ? html`<p class="card__label">&gt; what_i_built</p><ul class="ticks">${p.whatIBuilt.map((b) => html`<li>${b}</li>`)}</ul>`
      : ''}
    ${p.results.length
      ? html`<p class="card__label card__label--rust">&gt; results</p><ul class="ticks ticks--results">${p.results.map((r) => html`<li>${r}</li>`)}</ul>`
      : ''}
    ${figuresHtml(p.figures)}
    ${p.takeaway ? html`<p class="takeaway"><strong>Takeaway:</strong> ${p.takeaway}</p>` : ''}
    ${p.limits?.length
      ? html`<p class="card__label">&gt; honest_limits</p><ul class="ticks">${p.limits.map((l) => html`<li>${maybePlaceholder(l)}</li>`)}</ul>`
      : ''}
    ${p.stack.length ? html`<ul class="tags" aria-label="Stack">${p.stack.map((s) => html`<li class="tag">${s}</li>`)}</ul>` : ''}
    ${usesRow(p.connectsTo)}
    <div class="card__foot">
      <span class="status">status: ${maybePlaceholder(p.status)}</span>
      ${linkList(p.links)}
    </div>
    ${galleryHtml(p.gallery)}`;
}

/* ---------- Projects page ---------- */
export function renderProjectsPage(projects, categories) {
  const used = categories.filter((c) => projects.some((p) => p.category === c));
  const count = (c) => projects.filter((p) => p.category === c).length;
  return html`
    <div class="filters" role="group" aria-label="Filter projects by category">
      <button type="button" class="btn" data-filter="all" aria-pressed="true">all (${projects.length})</button>
      ${used.map((c) => html`<button type="button" class="btn" data-filter="${c}" aria-pressed="false">${c} (${count(c)})</button>`)}
    </div>
    <p class="sr" id="filter-status" role="status" aria-live="polite"></p>
    <ul class="folders">${projects.map((p, i) => folderHtml(p, i, { as: 'button' }))}</ul>
    <p class="filter-empty" hidden>Nothing in this category yet.</p>`;
}

/** Category filter: hides folders outside the category and announces the count. */
export function wireFilters(root) {
  const buttons = [...root.querySelectorAll('[data-filter]')];
  const status = root.querySelector('#filter-status');
  buttons.forEach((btn) =>
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      let shown = 0;
      root.querySelectorAll('[data-category]').forEach((item) => {
        const match = cat === 'all' || item.dataset.category === cat;
        item.hidden = !match;
        if (match) shown += 1;
      });
      root.querySelector('.filter-empty').hidden = shown > 0;
      status.textContent = `Showing ${shown} project${shown === 1 ? '' : 's'}${cat === 'all' ? '' : ` in ${cat}`}.`;
    }),
  );
}

/**
 * Opens a project in the window dialog from a folder click or a #project-id link,
 * keeps the URL hash in sync, and returns focus to the folder on close.
 */
export function wireProjectWindow(root, dialog, projects) {
  const body = dialog.querySelector('.win__body');
  const file = dialog.querySelector('.win__file');
  let opener = null;

  const open = (id, from) => {
    const p = projects.find((x) => x.id === id);
    if (!p) return;
    opener = from || root.querySelector(`[data-open="${id}"]`);
    file.textContent = `${folderName(p)}README.md`;
    body.innerHTML = String(projectDetail(p));
    body.scrollTop = 0;
    if (!dialog.open) dialog.showModal();
    history.replaceState(null, '', `#project-${id}`);
  };

  root.addEventListener('click', (e) => {
    const btn = e.target instanceof Element ? e.target.closest('[data-open]') : null;
    if (btn) open(btn.dataset.open, btn);
  });
  dialog.querySelector('.win__close').addEventListener('click', () => dialog.close());
  // Click on the dimmed backdrop closes the window.
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    history.replaceState(null, '', location.pathname + location.search);
    opener?.focus();
  });

  const fromHash = () => {
    const m = location.hash.match(/^#project-(.+)$/);
    if (m) open(m[1]);
  };
  window.addEventListener('hashchange', fromHash);
  fromHash();
}
