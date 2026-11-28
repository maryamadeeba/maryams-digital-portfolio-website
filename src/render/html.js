/**
 * Tiny HTML templating: every interpolated value is escaped unless it is
 * itself the result of html`` (or raw()). Arrays are joined; null/false/undefined render nothing.
 */
class Safe {
  constructor(value) {
    this.value = value;
  }
  toString() {
    return this.value;
  }
}

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const escape = (s) => String(s).replace(/[&<>"']/g, (c) => ESCAPES[c]);

const toHtml = (v) => {
  if (v === null || v === undefined || v === false) return '';
  if (v instanceof Safe) return v.value;
  if (Array.isArray(v)) return v.map(toHtml).join('');
  return escape(v);
};

export const raw = (s) => new Safe(String(s));

export function html(strings, ...values) {
  let out = strings[0];
  values.forEach((v, i) => {
    out += toHtml(v) + strings[i + 1];
  });
  return new Safe(out);
}

/** Decorative pixel sprite: alt="" because the text next to it says the same thing. */
export const sprite = (name, width, height, cls = '') =>
  html`<img class="px ${cls}" src="assets/sprites/${name}.svg" alt="" width="${width}" height="${height}">`;

/** True when a string still contains a [placeholder]. */
export const isPlaceholder = (s) => /\[[^\]]+\]/.test(String(s));

/** A link list where missing links show as visible placeholders, never dead links. */
export const linkList = (links) =>
  links.length
    ? html`<ul class="links">${links.map((l) =>
        html`<li>${l.href
          ? html`<a href="${l.href}">${l.label}: ${l.text} <span aria-hidden="true">→</span></a>`
          : html`<span class="placeholder">${l.label}: ${l.text}</span>`}</li>`)}</ul>`
    : '';

export const mount = (id, content) => {
  const el = document.getElementById(id);
  if (el) el.innerHTML = String(content);
  return el;
};
