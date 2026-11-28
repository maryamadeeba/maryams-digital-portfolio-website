import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Reads the colour tokens and checks every text/background pair the site uses.
const css = readFileSync(new URL('../styles/tokens.css', import.meta.url), 'utf8');
const token = (name) => {
  const m = css.match(new RegExp(`--${name}:\\s*(#[0-9A-Fa-f]{6})`));
  assert.ok(m, `token --${name}`);
  return m[1];
};

const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// [text, background] — every text colour on every surface it is used on
const PAIRS = [
  ['ink', 'cream'], ['ink', 'paper'], ['ink', 'lime'], ['ink', 'pink'], ['ink', 'blue'], ['ink', 'green'],
  ['ink', 'yellow'], ['ink', 'lilac'], ['ink', 'mint'], ['ink', 'pink-pale'], ['ink', 'coral'], ['ink', 'violet-soft'],
  ['cream', 'violet'], ['lime', 'ink'], ['cream', 'ink'],
  ['teal-text', 'cream'], ['teal-text', 'paper'],
  ['text-body', 'cream'], ['text-body', 'paper'], ['text-muted', 'cream'], ['text-muted', 'paper'],
  ['text-rust', 'cream'], ['text-rose', 'cream'],
];

for (const [fg, bg] of PAIRS) {
  test(`--${fg} on --${bg} is at least 4.5:1`, () => {
    const r = ratio(token(fg), token(bg));
    assert.ok(r >= 4.5, `${r.toFixed(2)}:1`);
  });
}

test('focus outlines are at least 3:1 against their surface', () => {
  assert.ok(ratio(token('violet'), token('cream')) >= 3);
  assert.ok(ratio(token('violet'), token('paper')) >= 3);
  assert.ok(ratio(token('cream'), token('violet')) >= 3);
});

test('code card colours on violet are at least 4.5:1', () => {
  for (const c of ['#E6FF9E', '#FFF0F5', '#FFFFFF']) assert.ok(ratio(c, token('violet')) >= 4.5, c);
});
