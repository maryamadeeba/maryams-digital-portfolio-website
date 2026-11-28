import { EXPERIENCE, HOME_PROJECT_COUNT, PROJECTS } from './data/portfolio.js';
import { FLOW, STEPS } from './data/flow.js';
import { mount } from './render/html.js';
import { renderFlow } from './render/flowchart.js';
import { renderCarousel, wireCarousel } from './render/projects.js';
import { renderTimeline } from './render/sections.js';
import { boot } from './chrome.js';

const $ = (id) => document.getElementById(id);
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Render data-driven sections ---------- */
mount('flow-mount', renderFlow(FLOW));
mount('projects-mount', renderCarousel(PROJECTS, HOME_PROJECT_COUNT));
mount('timeline-mount', renderTimeline(EXPERIENCE));
wireCarousel($('projects'));
$('flow-count').textContent = `FLOWCHART · ${STEPS.length} nodes`;

/* ---------- step() / reset: walk the flowchart and print console lines ---------- */
let step = -1;
const progress = $('console-progress');
const line = $('console-line');

function renderStep() {
  const current = step >= 0 ? STEPS[step] : null;
  document.querySelectorAll('[data-step]').forEach((el) => {
    el.dataset.active = String(current !== null && el.dataset.step === current.key);
  });
  progress.textContent = `[${step + 1}/${STEPS.length}]`;
  line.textContent = current ? current.log : '> ready. press step() to trace the flow, or click any node.';
  if (current) {
    const node = document.querySelector(`#flow-mount [data-step="${current.key}"]`);
    node?.scrollIntoView({ block: 'nearest', behavior: reducedMotion() ? 'auto' : 'smooth' });
  }
}

$('step-btn').addEventListener('click', () => {
  step = (step + 1) % STEPS.length;
  renderStep();
});
$('reset-btn').addEventListener('click', () => {
  step = -1;
  renderStep();
});
renderStep();

boot('home');
