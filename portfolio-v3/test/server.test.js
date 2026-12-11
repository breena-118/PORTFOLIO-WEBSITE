import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { resolve } from 'node:path';
import { readFile } from 'node:fs/promises';
import { allProjects } from '../content/portfolio.js';

test('the real server serves every page, its assets, API responses and a useful 404', { timeout: 25000 }, async (t) => {
  const child = spawn(process.execPath, ['server.js'], {
    cwd: resolve(import.meta.dirname, '..'),
    env: { ...process.env, PORT: '0', CONTACT_EMAIL: '', CONTACT_FROM: '', RESEND_API_KEY: '', GITHUB_TOKEN: '' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  const closed = once(child, 'exit');
  t.after(async () => { if (child.exitCode === null) child.kill('SIGTERM'); await closed; });
  const origin = await new Promise((resolveOrigin, reject) => {
    let output = '';
    child.stdout.on('data', (chunk) => {
      output += chunk.toString();
      const match = output.match(/Portfolio running at http:\/\/localhost:(\d+)/);
      if (match) resolveOrigin('http://127.0.0.1:' + match[1]);
    });
    child.on('error', reject);
    child.once('exit', (code) => reject(new Error('Server exited before startup: ' + code)));
  });
  for (const path of ['/', '/about', '/projects', '/contact', ...allProjects.map(p => '/projects/' + p.slug)]) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.match(html, /<main\b[^>]*id="main"[^>]*>/, path);
    const links = [...html.matchAll(/href="(\/[^"]*)"/g)].map((match) => match[1]);
    for (const link of new Set(links)) assert.equal((await fetch(origin + link)).status, 200, link);
    const ids = [...html.matchAll(/\bid="([^"]*)"/g)].map((match) => match[1]);
    assert.equal(ids.length, new Set(ids).size, 'Duplicate IDs on ' + path);
    for (const match of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(match[1]), 'Broken anchor: ' + path + '#' + match[1]);
    const labels = [...html.matchAll(/<label[^>]*for="([^"]*)"/g)].map((match) => match[1]);
    for (const match of html.matchAll(/<(?:input|textarea|select)[^>]*id="([^"]*)"/g)) assert.ok(labels.includes(match[1]), 'Missing label: ' + match[1]);
    if (path === '/') assert.ok(html.includes('Download resume'));
    const assets = [...html.matchAll(/src="(\/[^"]*)"/g)].map(match => match[1]);
    for (const asset of new Set(assets)) assert.equal((await fetch(origin + asset)).status, 200, asset);
  }
  const resume = await fetch(origin + '/downloads/Breena-B-J-Resume.pdf');
  assert.equal(resume.headers.get('content-type'), 'application/pdf');
  assert.deepEqual(Buffer.from(await resume.arrayBuffer()), await readFile(resolve(import.meta.dirname, '../public/downloads/Breena-B-J-Resume.pdf')));
  for (const path of ['/styles.css', '/app.js', '/favicon.svg', '/robots.txt']) {
    assert.equal((await fetch(origin + path)).status, 200, path);
  }
  const profile = await (await fetch(origin + '/api/profile')).json();
  assert.equal(profile.workEmail, 'breenabernad.work@gmail.com');
  assert.equal(profile.contactReady, false);
  const projects = await (await fetch(origin + '/api/projects')).json();
  assert.equal(projects.projects.length, allProjects.filter(p => p.repository).length);
  assert.ok(projects.projects.every((project) => project.url.startsWith('https://github.com/breena-118/')));
  const invalid = await fetch(origin + '/api/contact', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Test', email: 'bad', message: 'A sufficiently long test message.' }),
  });
  assert.equal(invalid.status, 400);
  const notConfigured = await fetch(origin + '/api/contact', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Test', email: 'visitor@example.com', message: 'A sufficiently long test message.' }),
  });
  assert.equal(notConfigured.status, 503);
  assert.equal((await fetch(origin + '/not-a-page')).status, 404);
  assert.equal((await fetch(origin + '/about', { method: 'HEAD' })).status, 200);
});
