import { createServer } from 'node:http';
import { mkdir, appendFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { randomUUID } from 'node:crypto';
import { pathToFileURL } from 'node:url';
const roles = ['Patient', 'Caregiver', 'Healthcare Professional', 'Just Exploring'];
export function validateInterest(value) {
  if (!value || typeof value !== 'object') return false;
  return ['name','email','country'].every(k => typeof value[k] === 'string' && value[k].trim().length > 0 && value[k].length <= 180)
    && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email) && roles.includes(value.role)
    && value.consent === true
    && (value.phone === undefined || typeof value.phone === 'string' && value.phone.length <= 40);
}
export function createInterestServer({ directory = process.env.EN_DATA_DIR || resolve('.data/interest'), origins = (process.env.EN_ALLOWED_ORIGINS || 'http://127.0.0.1:5174,http://localhost:5174').split(',') } = {}) {
  const attempts = new Map();
  const server = createServer(async (req, res) => {
    const send = (code, body) => { res.writeHead(code, { 'Content-Type':'application/json', 'Cache-Control':'no-store' }); res.end(JSON.stringify(body)); };
    if (req.url !== '/api/interest') return send(404, { error:'Not found' });
    if (req.method !== 'POST') return send(405, { error:'Method not allowed' });
    if (!origins.includes(req.headers.origin)) return send(403, { error:'Origin not allowed' });
    if (!req.headers['content-type']?.startsWith('application/json')) return send(415, { error:'JSON required' });
    const key = process.env.EN_TRUST_PROXY === '1' ? req.headers['x-real-ip'] || req.socket.remoteAddress : req.socket.remoteAddress;
    const now = Date.now();
    for (const [ip, entry] of attempts) if (now - entry.start > 600000) attempts.delete(ip);
    const entry = attempts.get(key) || { start:now, count:0 }; entry.count++; attempts.set(key,entry);
    if (entry.count > 10) return send(429, { error:'Too many requests' });
    try {
      let raw = ''; for await (const chunk of req) { raw += chunk; if (Buffer.byteLength(raw) > 8192) return send(413, { error:'Request too large' }); }
      let data; try { data = JSON.parse(raw); } catch { return send(400, { error:'Invalid JSON' }); }
      if (data.website) return send(400, { error:'Invalid submission' });
      if (!validateInterest(data)) return send(400, { error:'Invalid fields or consent' });
      const record = { id:randomUUID(), createdAt:new Date().toISOString(), name:data.name.trim(), email:data.email.trim(), phone:data.phone?.trim() || '', role:data.role, country:data.country.trim(), consent:true };
      await mkdir(directory, { recursive:true, mode:0o700 });
      await appendFile(resolve(directory, 'registrations.jsonl'), JSON.stringify(record)+'\n', { mode:0o600 });
      send(201, { ok:true, id:record.id });
    } catch { send(500, { error:'Unable to save registration' }); }
  });
  return server;
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const port = Number(process.env.PORT || 8787);
  createInterestServer().listen(port, '127.0.0.1', () => console.log(`EN interest API listening on 127.0.0.1:${port}`));
}
