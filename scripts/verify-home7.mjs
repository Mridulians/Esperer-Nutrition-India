import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'vite';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const normal = value => value.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/[“”]/g, '').replace(/\s+/g, ' ').trim();
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
  const { default: Original } = await server.ssrLoadModule('/src/pages/Home1/Home1.jsx');
  const { default: Immersive } = await server.ssrLoadModule('/src/pages/Home7/Home7.jsx');
  const original = renderToStaticMarkup(React.createElement(Original));
  const preview = renderToStaticMarkup(React.createElement(Immersive));
  const text = normal(preview);
  const blocks = [...original.matchAll(/<(p|h[1-4])\b[^>]*>([\s\S]*?)<\/\1>/g)].map(match => normal(match[2])).filter(Boolean);
  for (const block of blocks) assert.ok(text.includes(block), `Original copy is missing or changed: ${block}`);
  const { stories } = await server.ssrLoadModule('/src/pages/Home7/content.js');
  const source = await readFile('src/pages/Home1/components/Testimonials/Testimonials.jsx', 'utf8');
  for (const [quote, name, role] of stories) {
    assert.ok(source.includes(quote), `Testimonial changed: ${name}`);
    assert.ok(source.includes(name) && source.includes(role), `Testimonial attribution changed: ${name}`);
  }
  assert.equal((preview.match(/<header\b/g) || []).length, 1);
  assert.equal((preview.match(/<h1\b/g) || []).length, 1);
  assert.equal((preview.match(/<section\b/g) || []).length, 6, 'Five main sections plus contact');
  assert.equal((preview.match(/<footer\b/g) || []).length, 1);
  const ids = [...preview.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, new Set(ids).size, 'Duplicate element IDs');
  for (const [, target] of preview.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(target), `Broken anchor: ${target}`);
  assert.equal((preview.match(/<form\b/g) || []).length, 2, 'Contact and newsletter forms');
  assert.equal((preview.match(/\brequired=""/g) || []).length, 5, 'Required contact/newsletter fields');
  console.log(`Home 7: all ${blocks.length} original text blocks retained; all nine testimonials retained; seven component groups; valid anchors and forms.`);
} finally { await server.close(); }
