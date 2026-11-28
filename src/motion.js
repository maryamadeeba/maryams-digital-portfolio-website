/**
 * All motion on the site. Everything here is decoration: content is fully
 * visible without it, and nothing runs when the visitor prefers reduced motion.
 */
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Fade/slide elements in as they scroll into view, staggered within each group. */
function scrollReveal(selector) {
  const items = [...document.querySelectorAll(selector)];
  const fold = window.innerHeight * 0.92;
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }),
    { rootMargin: '0px 0px -8% 0px' },
  );
  items.forEach((el) => {
    // Only hide what is below the fold, so nothing on screen ever flashes away.
    if (el.getBoundingClientRect().top < fold) return;
    const siblings = el.parentElement ? [...el.parentElement.children] : [el];
    el.style.setProperty('--d', `${Math.min(siblings.indexOf(el), 6) * 70}ms`);
    el.classList.add('reveal');
    io.observe(el);
  });
}

/** Wraps text in per-letter spans for the hero name pop; screen readers get the plain text. */
function letterPop(el) {
  const words = [...el.childNodes];
  const label = el.textContent.trim();
  let n = 0;
  // Letters animate one by one, but each word stays unbreakable (no "ENGINEE / R").
  const wrap = (text) =>
    text
      .split(/( )/)
      .map((part) =>
        part === ' ' || part === ''
          ? part
          : `<span class="wd">${[...part].map((ch) => `<span class="ltr" style="--i:${n++}">${ch}</span>`).join('')}</span>`,
      )
      .join('');
  const visual = words
    .map((node) => {
      if (node.nodeType === Node.TEXT_NODE) return wrap(node.textContent);
      const clone = node.cloneNode(true);
      const text = [...clone.childNodes].find((c) => c.nodeType === Node.TEXT_NODE);
      if (text) {
        const span = document.createElement('span');
        span.innerHTML = wrap(text.textContent);
        clone.replaceChild(span, text);
      }
      return clone.outerHTML;
    })
    .join('');
  el.innerHTML = `<span class="sr">${label}</span><span aria-hidden="true">${visual}</span>`;
  el.classList.add('pop');
}

/** Types a line out character by character, with a blinking block cursor. */
function typeLine(el, speed = 32) {
  const text = el.textContent;
  el.innerHTML = `<span class="sr">${text}</span><span class="typed" aria-hidden="true"></span><span class="caret" aria-hidden="true"></span>`;
  const out = el.querySelector('.typed');
  let i = 0;
  const tick = () => {
    out.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(tick, speed);
  };
  setTimeout(tick, 500);
}

/** "Decodes" a short mono label from random glyphs when it scrolls into view. */
function scramble(el) {
  const text = el.textContent;
  const glyphs = '01<>/_#$*+=';
  let frame = 0;
  const total = 14;
  const run = () => {
    el.textContent = [...text]
      .map((ch, i) => (ch === ' ' || i < (frame / total) * text.length ? ch : glyphs[(i + frame) % glyphs.length]))
      .join('');
    if (++frame <= total) setTimeout(run, 40);
    else el.textContent = text;
  };
  run();
}

function scrambleOnView(selector) {
  const io = new IntersectionObserver((entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      scramble(e.target);
      io.unobserve(e.target);
    }),
  );
  document.querySelectorAll(selector).forEach((el) => io.observe(el));
}

/** Counts the hero "epoch" label up while the bar fills (the fill itself is CSS). */
function epochCounter(el, total = 12) {
  let n = 0;
  const step = () => {
    el.textContent = `epoch ${++n}/${total}`;
    if (n < total) setTimeout(step, 130);
  };
  el.textContent = `epoch 0/${total}`;
  setTimeout(step, 400);
}

/** Thin pixel progress bar under the header showing how far down the page you are. */
function scrollProgress(bar) {
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

export function startMotion() {
  const progress = document.querySelector('.scroll-progress');
  if (progress) scrollProgress(progress); // a position indicator, kept even with reduced motion
  if (reduced()) return;
  document.documentElement.classList.add('motion');

  const name = document.querySelector('.hero-name');
  if (name) letterPop(name);
  const sub = document.querySelector('.hero-sub');
  if (sub) typeLine(sub);
  const epoch = document.querySelector('[data-epoch]');
  if (epoch) epochCounter(epoch);

  scrollReveal(
    '.sec-head, .folder-item, .polaroid, .group, .pstep, .map > li, .study, .review, .cert, .hobby, .cat, .crow, .craft-card, .gwin, .page-hero',
  );
  scrambleOnView('.eyebrow');
}
