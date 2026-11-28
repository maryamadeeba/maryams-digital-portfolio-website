/**
 * Header and footer shared by every page, so the navigation is written once.
 * Each page has an empty <header class="top"> and <footer class="foot">; this fills them.
 * Layout (bento): [logo cell] [nav cell] [contact cell].
 */
import { PAGES, contactHref } from './links.js';
import { html, sprite } from './render/html.js';
import { startMotion } from './motion.js';

const logo = (home) => html`<a class="top__logo" href="${home ? '#top' : './'}">${sprite('cursor', 14, 21)}<span>&lt;/&gt; maryam.exe</span></a>`;

function header(current) {
  const home = current === 'home';
  return html`<div class="top__bar">
    ${logo(home)}
    <nav class="top__nav" aria-label="Pages">
      ${PAGES.map((p) => html`<a href="${p.href}" ${p.key === current ? html`aria-current="page"` : ''}>${p.label}</a>`)}
    </nav>
    <a class="top__cta" href="${home ? '#contact' : contactHref}">Contact me <span aria-hidden="true">→</span></a>
  </div>
  <span class="scroll-progress" aria-hidden="true"></span>`;
}

const SOCIALS = [
  { href: 'https://github.com/maryamadeeba', label: 'GitHub', icon: ['code', 26, 13] },
  { href: 'https://www.linkedin.com/in/maryam-adeeba-535a1b254/', label: 'LinkedIn', icon: ['id-card', 26, 15] },
  { href: 'mailto:maryam.adeeba87@gmail.com', label: 'Email', icon: ['mail', 26, 15] },
];

const footer = (home) => html`<div class="foot__bar">
    ${logo(home)}
    <p class="foot__copy">© 2026 Maryam Adeeba · built like a program, wrapped like a gift</p>
    <ul class="plain foot__socials">${SOCIALS.map((s) => html`<li><a class="sq sq--sm" href="${s.href}" aria-label="${s.label}">${sprite(...s.icon)}</a></li>`)}</ul>
  </div>`;

/** Fills the shared header and footer for this page, then starts the motion layer. */
export function boot(current) {
  const top = document.querySelector('header.top');
  const foot = document.querySelector('footer.foot');
  if (top) top.innerHTML = String(header(current));
  if (foot) foot.innerHTML = String(footer(current === 'home'));
  startMotion();
}
