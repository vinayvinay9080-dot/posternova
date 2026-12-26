import test from 'node:test';
import assert from 'node:assert/strict';
import { TEMPLATES, STICKERS, wrapLines } from '../src/utils/poster.js';

test('PosterNova templates and text wrapping work', () => {
  assert.ok(TEMPLATES.length >= 12);
  assert.ok(TEMPLATES.every(t => t.title && t.subtitle && t.colors.length === 2 && t.pattern && t.layout && t.badge));
  assert.ok(STICKERS.includes('👑'));
  const fakeCtx = { measureText: text => ({ width: text.length * 10 }) };
  assert.deepEqual(wrapLines(fakeCtx, 'Happy Birthday Vinay', 120), ['Happy', 'Birthday', 'Vinay']);
});
