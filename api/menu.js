/*
  Copyright (c) 2026 Cream N Sugar, Hardoi. All rights reserved. See LICENSE.

  Vercel serverless function behind admin.html.
    GET  /api/menu  -> { menu, sha }        current menu, read fresh from GitHub
    POST /api/menu  -> { ok, sha, commit }  saves a new menu into menu-data.js on GitHub;
                                            Vercel then redeploys the site (about a minute).

  Every request must send the admin username and password in the
  "x-admin-user" and "x-admin-password" headers.

  Settings needed in Vercel (Project -> Settings -> Environment Variables):
    ADMIN_USERNAME  the username for admin.html
    ADMIN_PASSWORD  the password for admin.html
    GITHUB_TOKEN    a fine-grained GitHub token for this repo only, with "Contents: Read and write"
    GITHUB_REPO     optional, default "anshverma1975/Cream-N-Sugar-Cafe-Hardoi"
    GITHUB_BRANCH   optional, default "main"
*/
const crypto = require('crypto');

const REPO = process.env.GITHUB_REPO || 'anshverma1975/Cream-N-Sugar-Cafe-Hardoi';
const BRANCH = process.env.GITHUB_BRANCH || 'main';
const FILE = 'menu-data.js';
const START = '/* MENU-START */';
const END = '/* MENU-END */';

class Bad extends Error { constructor(msg, status = 400) { super(msg); this.status = status; this.publicMessage = msg; } }

const sleep = ms => new Promise(r => setTimeout(r, ms));
function send(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}
function samePassword(given, real) {
  const a = crypto.createHash('sha256').update(String(given)).digest();
  const b = crypto.createHash('sha256').update(String(real)).digest();
  return crypto.timingSafeEqual(a, b);
}

/* ---------- GitHub ---------- */
async function gh(path, opts = {}) {
  return fetch(`https://api.github.com/repos/${REPO}${path}`, {
    ...opts,
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'cream-n-sugar-admin',
      ...(opts.headers || {})
    }
  });
}
async function readFile() {
  const r = await gh(`/contents/${FILE}?ref=${encodeURIComponent(BRANCH)}`);
  if (r.status === 401 || r.status === 403) throw new Bad('GitHub refused the token. Check GITHUB_TOKEN in Vercel settings.', 502);
  if (!r.ok) throw new Bad(`Could not read the menu from GitHub (error ${r.status}).`, 502);
  const j = await r.json();
  return { text: Buffer.from(j.content, 'base64').toString('utf8'), sha: j.sha };
}

/* ---------- menu-data.js <-> menu ---------- */
function extract(text) {
  const a = text.indexOf(START), b = text.indexOf(END);
  if (a < 0 || b < a) throw new Bad('menu-data.js is missing its MENU-START / MENU-END markers.', 500);
  const block = text.slice(a + START.length, b);
  return JSON.parse(block.slice(block.indexOf('['), block.lastIndexOf(']') + 1));
}
const J = v => JSON.stringify(v);
function serialize(menu) {
  return 'const MENU = [\n' + menu.map(g => {
    const head = `  {"tag": ${J(g.tag)}, "icon": ${J(g.icon)}, "tint": ${J(g.tint)}, ` +
      (g.photo ? `"photo": ${J(g.photo)}, ` : '') + `"line": ${J(g.line)}, "cats": {\n`;
    const cats = Object.entries(g.cats).map(([c, items]) => `    ${J(c)}: [${items.map(J).join(', ')}]`).join(',\n');
    return head + cats + '\n  }}';
  }).join(',\n') + '\n];';
}
function replaceMenu(text, menu) {
  const a = text.indexOf(START), b = text.indexOf(END);
  return text.slice(0, a + START.length) + '\n' + serialize(menu) + '\n' + text.slice(b);
}

/* ---------- checking what the admin page sends ---------- */
function clean(s, max, what) {
  if (typeof s !== 'string') throw new Bad(`${what} must be text.`);
  s = s.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
  if (s.length > max) throw new Bad(`${what} is too long (max ${max} characters): "${s.slice(0, 30)}…"`);
  return s;
}
function validate(menu) {
  if (!Array.isArray(menu) || !menu.length) throw new Bad('The menu is empty.');
  if (menu.length > 40) throw new Bad('Too many sections (max 40).');
  let total = 0;
  const seenTags = new Set();
  return menu.map(g => {
    if (!g || typeof g !== 'object') throw new Bad('A section is malformed.');
    const tag = clean(g.tag, 40, 'Section name');
    if (!tag) throw new Bad('Every section needs a name.');
    if (seenTags.has(tag.toLowerCase())) throw new Bad(`Two sections are both called "${tag}".`);
    seenTags.add(tag.toLowerCase());
    const out = {
      tag,
      icon: /^i-[a-z]{2,20}$/.test(g.icon || '') ? g.icon : 'i-plate',
      tint: /^#[0-9a-fA-F]{6}$/.test(g.tint || '') ? g.tint : '#efe4d4',
      line: clean(g.line || '', 80, `Tagline of "${tag}"`),
      cats: {}
    };
    if (g.photo) {
      if (!/^[A-Za-z0-9_]{1,40}$/.test(g.photo)) throw new Bad(`Photo for "${tag}" is not valid.`);
      out.photo = g.photo;
    }
    if (!g.cats || typeof g.cats !== 'object' || Array.isArray(g.cats)) throw new Bad(`"${tag}" has no dishes.`);
    const entries = Object.entries(g.cats);
    if (!entries.length) throw new Bad(`"${tag}" needs at least one sub-heading with dishes.`);
    for (const [c, items] of entries) {
      const cat = clean(c, 40, `Sub-heading in "${tag}"`);
      if (!cat) throw new Bad(`A sub-heading in "${tag}" has no name.`);
      if (out.cats[cat]) throw new Bad(`"${tag}" has two sub-headings called "${cat}".`);
      if (!Array.isArray(items) || !items.length) throw new Bad(`"${cat}" in "${tag}" has no dishes.`);
      out.cats[cat] = items.map(it => {
        if (!Array.isArray(it)) throw new Bad(`A dish in "${cat}" is malformed.`);
        const name = clean(it[0], 60, `Dish name in "${cat}"`);
        if (!name) throw new Bad(`A dish in "${cat}" has no name.`);
        const price = Number(it[1]);
        if (!Number.isInteger(price) || price < 0 || price > 99999) throw new Bad(`"${name}" needs a whole-number price between 0 and 99999.`);
        const row = [name, price];
        if (it[2]) {
          if (typeof it[2] !== 'string' || it[2].length > 300 || !/^(images\/[\w./-]+|https:\/\/[^\s"'<>]+)$/.test(it[2])) throw new Bad(`The photo link for "${name}" is not valid.`);
          row.push(it[2]);
        }
        if (++total > 1500) throw new Bad('Too many dishes (max 1500).');
        return row;
      });
    }
    return out;
  });
}

/* ---------- handler ---------- */
async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD || !process.env.GITHUB_TOKEN) {
    return send(res, 503, { error: 'The admin page is not set up yet: add ADMIN_USERNAME, ADMIN_PASSWORD and GITHUB_TOKEN in Vercel → Settings → Environment Variables, then redeploy.' });
  }
  const userOk = samePassword(String(req.headers['x-admin-user'] || '').trim().toLowerCase(), process.env.ADMIN_USERNAME.trim().toLowerCase());
  const passOk = samePassword(req.headers['x-admin-password'] || '', process.env.ADMIN_PASSWORD);
  if (!userOk || !passOk) {
    await sleep(900);                                           // slows down password guessing
    return send(res, 401, { error: 'Wrong username or password.' });
  }
  try {
    if (req.method === 'GET') {
      const { text, sha } = await readFile();
      return send(res, 200, { menu: extract(text), sha });
    }
    if (req.method === 'POST') {
      let body = req.body;
      if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { throw new Bad('Could not read the request.'); } }
      if (!body || typeof body !== 'object') throw new Bad('Could not read the request.');
      const menu = validate(body.menu);
      const { text, sha } = await readFile();
      if (body.sha && body.sha !== sha) return send(res, 409, { error: 'The menu was changed somewhere else since you opened it. Reload to get the latest version, then make your changes again.' });
      const out = replaceMenu(text, menu);
      if (out === text) return send(res, 200, { ok: true, sha, unchanged: true });
      const note = typeof body.summary === 'string' ? body.summary.replace(/[^\w ,.&₹()'-]/g, '').slice(0, 120).trim() : '';
      const r = await gh(`/contents/${FILE}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: 'Update menu from admin page' + (note ? ': ' + note : ''), content: Buffer.from(out, 'utf8').toString('base64'), sha, branch: BRANCH })
      });
      if (r.status === 409) return send(res, 409, { error: 'The menu was changed somewhere else at the same moment. Reload and try again.' });
      if (r.status === 401 || r.status === 403) throw new Bad('GitHub refused to save. The token needs "Contents: Read and write" on this repo.', 502);
      if (!r.ok) throw new Bad(`GitHub could not save the menu (error ${r.status}).`, 502);
      const j = await r.json();
      return send(res, 200, { ok: true, sha: j.content.sha, commit: j.commit.sha });
    }
    res.setHeader('Allow', 'GET, POST');
    return send(res, 405, { error: 'Method not allowed.' });
  } catch (e) {
    return send(res, e.status || 500, { error: e.publicMessage || 'Something went wrong. Please try again.' });
  }
}

module.exports = handler;
module.exports._test = { extract, serialize, replaceMenu, validate };
