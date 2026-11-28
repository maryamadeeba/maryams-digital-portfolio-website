import { EXPERIENCE } from './data/portfolio.js';
import { mount } from './render/html.js';
import { renderExperience } from './render/sections.js';
import { boot } from './chrome.js';

mount('experience-mount', renderExperience(EXPERIENCE));
document.getElementById('experience-count').textContent = `PROCESS · ${EXPERIENCE.length} steps`;

/* Cats: click one for a meow and a little hop (click again to hide the meow). */
const catButtons = [...document.querySelectorAll('[data-meow]')];
catButtons.forEach((btn) =>
  btn.addEventListener('click', () => {
    const on = btn.getAttribute('aria-pressed') !== 'true';
    catButtons.forEach((b) => {
      const isThis = b === btn && on;
      b.setAttribute('aria-pressed', String(isThis));
      document.getElementById(`meow-${b.dataset.meow}`).hidden = !isThis;
    });
    btn.classList.remove('hop');
    void btn.offsetWidth; // restart the animation on repeat clicks
    btn.classList.add('hop');
  }),
);

boot('about');
