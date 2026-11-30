import assert from 'node:assert/strict';
import { readFile, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createInterestServer } from '../server/interest.mjs';
const directory = await mkdtemp(join(tmpdir(),'en-api-test-'));
const server = createInterestServer({directory, origins:['http://localhost']});
await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
const url = `http://127.0.0.1:${server.address().port}/api/interest`;
const post = (data,origin='http://localhost') => fetch(url,{method:'POST',headers:{'Content-Type':'application/json',Origin:origin},body:JSON.stringify(data)});
const valid = { name:'Test User',email:'test@example.com',role:'Patient',country:'India',consent:true };
try {
 assert.equal((await post({...valid,consent:false})).status,400);
 assert.equal((await post({...valid,email:'invalid'})).status,400);
 assert.equal((await post(valid,'https://untrusted.example')).status,403);
 assert.equal((await post({...valid,website:'spam'})).status,400);
 assert.equal((await post(valid)).status,201);
 const records=(await readFile(join(directory,'registrations.jsonl'),'utf8')).trim().split('\n');
 assert.equal(records.length,1);assert.equal(JSON.parse(records[0]).country,'India');assert.ok(!('region' in JSON.parse(records[0])));
 console.log('Interest API: validation, consent, origin checking and persistence passed.');
} finally { await new Promise(resolve=>server.close(resolve)); await rm(directory,{recursive:true}); }
