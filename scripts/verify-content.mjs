import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createServer } from 'vite';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
const data=JSON.parse(await readFile('src/content/wireframe.json','utf8'));
const source=await readFile('content-source/esperer-nutrition-wireframe.html');
assert.equal(createHash('sha256').update(source).digest('hex'),data.sourceSha256,'Source file changed');
const normalize=value=>value.replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&#x27;|&#39;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim();
function leaves(node){return typeof node==='string'?[node]:node.children.flatMap(leaves);}
const server=await createServer({server:{middlewareMode:true},appType:'custom',logLevel:'error'});
try {
 const {SitePage}=await server.ssrLoadModule('/src/App.jsx');
 const photographs = new Map();
 for(const [key,page] of Object.entries(data.pages)){
   const markup=renderToStaticMarkup(React.createElement(SitePage,{pageKey:key}));
   const plain=normalize(markup);
   const expected=page.sections.flatMap(leaves).concat(leaves(data.footer)).map(normalize).filter(s=>s && !['‹','›'].includes(s));
   for(const value of expected) assert.ok(plain.includes(value),`${key}: missing exact text: ${value}`);
   assert.equal((markup.match(/<h1\b/g)||[]).length,1,key+': one h1');
   assert.equal((markup.match(/<section\b/g)||[]).length,page.sections.length,key+': all sections');
   const ids=[...markup.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size,key+': unique IDs');
   for (const image of markup.matchAll(/<img\b[^>]*>/g)) {
     const src = image[0].match(/\bsrc="([^"]+)"/)?.[1];
     assert.ok(src, key + ': every image has a source');
     if (!src.includes('/assets/images/')) continue;
     assert.ok(!photographs.has(src), `${key}: photograph is reused from ${photographs.get(src)}: ${src}`);
     photographs.set(src, key);
     assert.ok(src.endsWith('.webp'), key + ': photographs use WebP');
   }
   console.log(`${key}: ${page.sections.length} sections, ${expected.length} verbatim strings verified for the Indian site.`);
 }
 console.log('Wireframe source checksum and all seven rendered pages passed.');
 // The two homepage science presentations now use native animated diagrams.
 assert.equal(photographs.size, 19, 'All 19 photograph placements must have distinct assets');
 console.log('All 19 photograph placements use distinct WebP assets.');
}finally{await server.close();}
