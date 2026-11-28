import { courseId } from '../courses.js';
import { html, linkList, sprite } from './html.js';
import { projectHref } from '../links.js';
import { figuresHtml, maybePlaceholder, usesRow } from './projects.js';

const ACCENTS = ['var(--mint)', 'var(--pink-soft)', 'var(--mustard)', 'var(--peach)', 'var(--blue)'];
const arrow = (cls) => sprite('arrowhead', 14, 14, cls);

/* ---------- Experience: connected process steps ---------- */
export function renderExperience(roles) {
  return html`<ol class="path">${roles.map((r, i) => html`
    ${i > 0 ? html`<li class="pconn" aria-hidden="true"><span class="pconn__line"></span>${arrow('pconn__head')}</li>` : ''}
    <li class="pstep" style="--accent:${ACCENTS[i % ACCENTS.length]}">
      <div class="pstep__bar"><strong>${r.role}</strong>${r.when ? html`<span>${r.when}</span>` : ''}</div>
      <div class="pstep__body">
        <h3>${r.org}</h3>
        <p>${r.summary}</p>
        <ul class="tags">${r.tags.map((t) => html`<li class="tag">${t}</li>`)}</ul>
      </div>
    </li>`)}</ol>`;
}

/* ---------- Experience: compact timeline for the home page ---------- */
export function renderTimeline(roles) {
  return html`<ol class="timeline">${roles.map((r) => html`<li class="timeline__item">
    <div class="timeline__head"><h3>${r.role} <span class="timeline__at">· ${r.org}</span></h3>${r.when ? html`<span class="timeline__when">${r.when}</span>` : ''}</div>
    <p>${r.summary}</p>
  </li>`)}</ol>`;
}

/* ---------- Research ---------- */
function studyHtml(r) {
  const t = r.resultsTable;
  return html`<article class="study" id="research-${r.id}">
    <span class="washi washi--yellow washi--l" aria-hidden="true"></span>
    <div class="study__main">
      <span class="unpub pilot">research ${r.kind}${r.year ? ` · ${r.year}` : ''}</span>
      <h3>${r.title}</h3>
      <p class="study__q"><strong>Question:</strong> ${maybePlaceholder(r.question)}</p>
      <p class="card__text"><strong>Why it matters.</strong> ${r.summary}</p>
      <p class="card__label">&gt; method</p>
      <ul class="ticks">${r.method.map((m) => html`<li>${m}</li>`)}</ul>
      ${usesRow([r.course, ...(r.extraCourses || [])])}
      <div class="card__foot">
        ${r.projectId ? html`<a class="status" href="${projectHref(r.projectId)}">open the project folder →</a>` : ''}
        ${linkList(r.links)}
      </div>
    </div>
    <div class="study__side">
      ${r.correction ? html`<div class="twist"><strong>${r.correction.title}</strong><p>${r.correction.text}</p></div>` : ''}
      ${t
        ? html`<div class="rtable-wrap" role="region" aria-label="Results table, ${r.title}" tabindex="0">
          <table class="rtable">
            <caption>${t.caption}</caption>
            <thead><tr>${t.columns.map((c) => html`<th scope="col">${c}</th>`)}</tr></thead>
            <tbody>${t.rows.map(([first, ...rest]) => html`<tr><th scope="row">${first}</th>${rest.map((c) => html`<td>${c}</td>`)}</tr>`)}</tbody>
          </table>
        </div>`
        : ''}
      ${r.takeaway ? html`<p class="takeaway"><strong>Takeaway:</strong> ${r.takeaway}</p>` : ''}
      ${r.limits?.length
        ? html`<div>
          <p class="card__label card__label--rust">&gt; limits</p>
          <ul class="ticks">${r.limits.map((l) => html`<li>${maybePlaceholder(l)}</li>`)}</ul>
        </div>`
        : ''}
    </div>
    ${r.figures?.length
      ? html`<div class="study__results">
        <p class="card__label card__label--rust">&gt; results</p>
        ${figuresHtml(r.figures)}
      </div>`
      : ''}
    ${r.image
      ? html`<figure class="study__figure">
        <img src="${r.image.src}" alt="${r.image.alt}" width="${r.image.width}" height="${r.image.height}" loading="lazy" decoding="async">
        <figcaption>${r.image.caption}</figcaption>
      </figure>`
      : ''}
  </article>`;
}

export function renderResearch(items) {
  return html`${items.map(studyHtml)}`;
}

/* ---------- Coursework ---------- */
const usedId = (name) => `used-${courseId(name).slice('course-'.length)}`;

const gradeBadge = (g) => (g ? html`<span class="grade"><span class="sr">grade </span>${g}</span>` : '');

export function renderCoursework(groups, usage) {
  return html`<ul class="groups">${groups.map((g, gi) => {
    const linked = g.courses.filter((c) => usage.has(c.name));
    return html`<li class="group" style="--accent:${ACCENTS[gi % ACCENTS.length]}">
      <div class="group__head"><h3>${g.theme}</h3><span>${g.courses.length} courses</span></div>
      <div class="group__body">
        <ul class="courses">${g.courses.map((c) => html`<li>${usage.has(c.name)
          ? html`<button type="button" class="course" id="${courseId(c.name)}" aria-expanded="false" aria-controls="${usedId(c.name)}">${c.name}${gradeBadge(c.grade)}</button>`
          : html`<span class="course" id="${courseId(c.name)}" tabindex="-1">${c.name}${gradeBadge(c.grade)}</span>`}</li>`)}</ul>
        ${linked.map((c) => html`<div class="used" id="${usedId(c.name)}" hidden>
          <p class="used__title">${c.name} → used in</p>
          <ul>${usage.get(c.name).map((u) => html`<li><a href="${u.href}"><span class="used__kind">${u.kind}</span>${u.title}</a></li>`)}</ul>
        </div>`)}
      </div>
    </li>`;
  })}</ul>
  <p class="course-legend">Solid chips open the work that used them. Dashed chips have no linked project yet. A yellow “A” sticker is a grade A.</p>`;
}

/** Opens one course panel per group; returns a function that opens a course by its element id. */
export function wireCoursework(root) {
  const open = (btn, expanded) => {
    btn.setAttribute('aria-expanded', String(expanded));
    document.getElementById(btn.getAttribute('aria-controls')).hidden = !expanded;
  };
  root.querySelectorAll('button.course').forEach((btn) =>
    btn.addEventListener('click', () => {
      const willOpen = btn.getAttribute('aria-expanded') !== 'true';
      btn.closest('.group').querySelectorAll('button.course[aria-expanded="true"]').forEach((b) => open(b, false));
      open(btn, willOpen);
    }),
  );
  return (id) => {
    const el = document.getElementById(id);
    if (!el || !root.contains(el)) return;
    if (el.matches('button.course')) {
      el.closest('.group').querySelectorAll('button.course[aria-expanded="true"]').forEach((b) => open(b, false));
      open(el, true);
    }
    el.focus({ preventScroll: true });
  };
}
