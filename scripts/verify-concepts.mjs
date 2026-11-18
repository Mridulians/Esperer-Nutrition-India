import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'vite';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { enContent } from '../src/pages/shared/enWireframeContent.js';

const normalize = value => value.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const copy = (node, key = '') => ['id', 'target', 'targets'].includes(key) ? [] : typeof node === 'string' ? [node] : Object.entries(node).flatMap(([k, value]) => copy(value, k));
const strings = copy(enContent);
if (process.argv[2]) {
  const source = normalize(await readFile(process.argv[2], 'utf8'));
  for (const text of strings) assert.ok(source.includes(normalize(text)), `Copy is not verbatim from wireframe: ${text}`);
  console.log(`${strings.length} content strings match the original wireframe.`);
}
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
  let baseline;
  for (const number of [5, 6]) {
    const { default: Page } = await server.ssrLoadModule(`/src/pages/Home${number}/Home${number}.jsx`);
    const html = renderToStaticMarkup(React.createElement(Page));
    const text = normalize(html);
    for (const item of strings) assert.ok(text.includes(normalize(item)), `Home ${number} missing copy: ${item}`);
    const tokens = text.split(' ').sort();
    if (baseline) assert.deepEqual(tokens, baseline, 'The two concepts must contain identical copy');
    else baseline = tokens;
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    assert.equal((html.match(/<header\b/g) || []).length, 1);
    assert.equal((html.match(/<footer\b/g) || []).length, 1);
    assert.equal((html.match(/<section\b/g) || []).length, 8);
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, ids.length, 'IDs must be unique');
    for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id), `Broken section link: #${id}`);
    console.log(`Home ${number}: complete wireframe copy, eight content sections, unique IDs and valid section links.`);
  }
} finally { await server.close(); }
