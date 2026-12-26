import test from 'node:test';
import assert from 'node:assert/strict';
import { TEMPLATES, STICKERS, wrapLines } from '../src/utils/poster.js';

test('PosterNova templates and text wrapping work', () => {
  assert.ok(TEMPLATES.length >= 8);
  assert.ok(TEMPLATES.every(t => t.title && t.subtitle && t.colors.length === 2));
  assert.ok(STICKERS.includes('👑'));
  const fakeCtx = { measureText: text => ({ width: text.length * 10 }) };
  assert.deepEqual(wrapLines(fakeCtx, 'Happy Birthday Vinay', 120), ['Happy', 'Birthday', 'Vinay']);
});
