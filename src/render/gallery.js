import { html } from './html.js';

/* Small, deterministic tilts so the wall looks hand-pinned but never jumps between loads. */
const TILTS = [-3, 2, -1.5, 3, -2.5, 1.5];
const TAPES = ['washi--pink', 'washi--mint', 'washi--yellow', 'washi--blue'];

const src = (file) => `assets/shop/${file}.jpg`;

/** Polaroid wall of product photos inside a "gallery.exe" window. */
export function renderGallery(photos) {
  return html`<div class="gwin">
    <div class="gwin__bar">
      <span>muskurahatt_gallery.exe</span>
      <span class="window__dots" aria-hidden="true"><i></i><i></i><i></i></span>
    </div>
    <div class="gwin__load" aria-hidden="true">
      <span class="pixel">LOADING HAPPINESS…</span>
      <span class="gwin__track"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <span>${photos.length}/${photos.length}</span>
    </div>
    <ul class="polaroids">${photos.map((p, i) => html`<li class="polaroid" style="--tilt:${TILTS[i % TILTS.length]}deg">
      <span class="washi ${TAPES[i % TAPES.length]} polaroid__tape" aria-hidden="true"></span>
      <button type="button" class="polaroid__btn" data-photo="${i}" aria-haspopup="dialog" aria-label="Enlarge photo: ${p.title}">
        <img src="${src(p.file)}" alt="${p.alt}" width="640" height="800" loading="lazy" decoding="async">
      </button>
      <p class="polaroid__cap"><span>${p.title}</span><span class="polaroid__tag">${p.tag}</span></p>
    </li>`)}</ul>
  </div>`;
}

/** Lightbox: opens the clicked photo larger, with arrow keys / buttons to move between photos. */
export function wireGallery(root, dialog, photos) {
  const img = dialog.querySelector('img');
  const cap = dialog.querySelector('.lightbox__cap');
  const count = dialog.querySelector('.lightbox__count');
  let index = 0;
  let opener = null;

  const show = (i) => {
    index = (i + photos.length) % photos.length;
    const p = photos[index];
    img.src = src(p.file);
    img.alt = p.alt;
    cap.textContent = p.title;
    count.textContent = `${index + 1}/${photos.length}`;
  };

  root.addEventListener('click', (e) => {
    const btn = e.target instanceof Element ? e.target.closest('[data-photo]') : null;
    if (!btn) return;
    opener = btn;
    show(Number(btn.dataset.photo));
    dialog.showModal();
  });
  dialog.querySelector('[data-prev]').addEventListener('click', () => show(index - 1));
  dialog.querySelector('[data-next]').addEventListener('click', () => show(index + 1));
  dialog.querySelector('.win__close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
  dialog.addEventListener('close', () => opener?.focus());
}
