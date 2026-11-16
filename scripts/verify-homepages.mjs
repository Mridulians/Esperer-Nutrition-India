import assert from 'node:assert/strict';
import { createServer } from 'vite';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

// Compare content independently of layout and the moved Home4 credibility strip.
// Effects do not run during SSR, so all versions show the same first carousel page.
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const contentTokens = html => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().split(' ').sort();
try {
  let baseline;
  for (let number = 1; number <= 4; number++) {
    const { default: Page } = await server.ssrLoadModule(`/src/pages/Home${number}/Home${number}.jsx`);
    const html = renderToStaticMarkup(React.createElement(Page));
    const tokens = contentTokens(html);
    if (!baseline) baseline = tokens;
    else assert.deepEqual(tokens, baseline, `Home ${number} has different content`);
    assert.equal((html.match(/<h1\b/g) || []).length, 1, 'Exactly one page title');
    assert.equal((html.match(/<header\b/g) || []).length, 1, 'Exactly one header');
    assert.equal((html.match(/<footer\b/g) || []).length, 1, 'Exactly one footer');
    assert.equal((html.match(/class="research-accreditations"/g) || []).length, 1, 'Credibility content appears once');
    assert.equal((html.match(/<section\b/g) || []).length, 6, 'Five main sections plus contact within the footer group');
    assert.ok(!html.includes('Pause testimonials') && !html.includes('Play testimonials'), 'No animation toggles');
    console.log(`Home ${number}: matching content, seven component groups, single title and credibility strip.`);
  }
} finally {
  await server.close();
}
