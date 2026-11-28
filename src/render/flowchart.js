import { html, sprite } from './html.js';

const arrow = (cls) => sprite('arrowhead', 14, 14, cls);

const tagRow = (tags) => html`<span class="tags">${tags.map((t) => html`<span class="tag">${t}</span>`)}</span>`;

function nodeHtml(n) {
  switch (n.kind) {
    case 'terminal':
      return html`<a class="node-term ${n.dark ? 'node-term--dark' : ''}" href="${n.href}" data-step="${n.key}">${n.label}</a>`;
    case 'process':
      return html`<a class="node-proc" href="${n.href}" data-step="${n.key}">
        <span class="kicker">${n.eyebrow}</span>
        <span class="node-proc__title">${n.title}</span>
        <span class="node-proc__text">${n.text}</span>
        ${tagRow(n.tags)}
      </a>`;
    case 'decision':
      return html`<a class="diamond" href="${n.href}" data-step="${n.key}" aria-label="Decision: ${n.question} Yes leads to ${n.branch.title}">
        <span class="diamond__inner" aria-hidden="true"><span class="diamond__kicker">DECISION</span><span class="diamond__q">${n.question}</span></span>
      </a>`;
    default:
      return '';
  }
}

const branchHtml = (b) => html`<div class="branch branch--${b.tone}" data-step="${b.key}">
  <span class="kicker">${b.eyebrow}</span>
  <p class="branch__title">${b.title}</p>
  <ul class="plain chips2">${b.chips.map(
    (c) => html`<li><a class="chip" href="${c.href}"><span>${c.label}</span><span aria-hidden="true">→</span></a></li>`,
  )}</ul>
</div>`;

const yesConnector = html`<div class="hconn" aria-hidden="true"><span class="conn-label conn-label--yes">yes</span><span class="hconn__line"></span>${arrow('hconn__head')}</div>`;

const downConnector = (label) => html`<div class="map-row" aria-hidden="true">
  <div class="vconn"><span class="vconn__line"></span>${arrow('vconn__head')}${label ? html`<span class="conn-label">${label}</span>` : ''}</div>
</div>`;

/** The whole map as an ordered list, so assistive tech reads it in program order. */
export function renderFlow(flow) {
  return html`<ol class="map">${flow.map((n, i) => html`<li>
    <div class="map-row">
      <div>${nodeHtml(n)}</div>
      <div>${n.branch ? yesConnector : ''}</div>
      <div>${n.branch ? branchHtml(n.branch) : ''}</div>
    </div>
    ${i < flow.length - 1 ? downConnector(n.kind === 'decision' ? 'no' : '') : ''}
  </li>`)}</ol>`;
}
