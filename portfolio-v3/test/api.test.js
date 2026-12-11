import test from 'node:test';
import assert from 'node:assert/strict';
import { createContactHandler } from '../lib/contact.js';
import { createProjectsService } from '../lib/projects.js';
import { publicProfile } from '../lib/profile.js';
import { projects } from '../content/projects.js';
import { readJSON } from '../lib/http.js';

const valid = { name: 'Test Visitor', email: 'visitor@example.com', message: 'I would like to discuss a development collaboration.', topic: 'Development', website: '' };
const env = { CONTACT_EMAIL: 'work@example.com', CONTACT_FROM: 'Portfolio <sender@example.com>', RESEND_API_KEY: 'test-only-key' };
function request(overrides = {}) {
  return { method: 'POST', headers: { 'content-type': 'application/json', host: 'portfolio.test', origin: 'https://portfolio.test' }, body: { ...valid }, socket: { remoteAddress: '127.0.0.1' }, ...overrides };
}
function response() {
  return {
    headers: {}, statusCode: 200,
    setHeader(name, value) { this.headers[name] = value; },
    end(text) { this.body = JSON.parse(text); },
  };
}

test('public profile excludes credentials and unknown contact details', () => {
  const empty = publicProfile({});
  assert.equal(empty.workEmail, 'breenabernad.work@gmail.com');
  assert.equal(empty.instagram, 'https://www.instagram.com/b_r.e.e.n.a/');
  assert.equal(empty.contactReady, false);
  const configured = publicProfile({ ...env, LINKEDIN_URL: 'javascript:alert(1)', INSTAGRAM_URL: 'https://instagram.com/example' });
  assert.equal(configured.workEmail, env.CONTACT_EMAIL);
  assert.equal(configured.contactReady, true);
  assert.equal(configured.linkedin, null);
  assert.equal(configured.instagram, 'https://instagram.com/example');
  assert.ok(!JSON.stringify(configured).includes(env.RESEND_API_KEY));
});

test('contact rejects invalid input and honeypot without contacting the email provider', async () => {
  let calls = 0;
  const handler = createContactHandler({ env, fetchImpl: async () => { calls++; } });
  for (const body of [null, [], { ...valid, email: 'bad' }, { ...valid, name: 'A\nB' }, { ...valid, message: 'short' }, { ...valid, website: 'spam.test' }, { ...valid, topic: 'Injected topic' }]) {
    const res = response();
    await handler(request({ body }), res);
    assert.equal(res.statusCode, 400);
  }
  assert.equal(calls, 0);
});

test('contact refuses requests from a different origin', async () => {
  const handler = createContactHandler({ env });
  const res = response();
  await handler(request({ headers: { 'content-type': 'application/json', host: 'portfolio.test', origin: 'https://other.test' } }), res);
  assert.equal(res.statusCode, 403);
});

test('contact is honest when email delivery is not configured', async () => {
  const handler = createContactHandler({ env: {} });
  const res = response();
  await handler(request(), res);
  assert.equal(res.statusCode, 503);
  assert.notEqual(res.body.accepted, true);
});

test('contact returns success only after the provider acknowledges acceptance', async () => {
  let sent;
  const handler = createContactHandler({
    env,
    fetchImpl: async (url, options) => {
      assert.equal(url, 'https://api.resend.com/emails');
      sent = JSON.parse(options.body);
      return { ok: true, json: async () => ({ id: 'test-message-id' }) };
    },
  });
  const res = response();
  await handler(request(), res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.accepted, true);
  assert.deepEqual(sent.to, [env.CONTACT_EMAIL]);
  assert.equal(sent.reply_to, valid.email);
  assert.equal(sent.from, env.CONTACT_FROM);
  assert.ok(sent.text.includes(valid.message));
});

test('rejection, unacknowledged delivery and network failures never produce a successful form response', async () => {
  for (const fetchImpl of [
    async () => ({ ok: false }),
    async () => ({ ok: true, json: async () => ({}) }),
    async () => { throw new Error('Network unavailable'); },
  ]) {
    const handler = createContactHandler({ env, fetchImpl });
    const res = response();
    await handler(request(), res);
    assert.equal(res.statusCode, 502);
    assert.notEqual(res.body.accepted, true);
  }
});

test('contact limits repeated sends in the same instance', async () => {
  let calls = 0;
  let time = 100;
  const handler = createContactHandler({ env, now: () => time, fetchImpl: async () => {
    calls++; return { ok: true, json: async () => ({ id: 'test-id' }) };
  } });
  for (let i = 0; i < 3; i++) {
    const res = response(); await handler(request(), res); assert.equal(res.statusCode, 200);
  }
  const limited = response(); await handler(request(), limited);
  assert.equal(limited.statusCode, 429);
  assert.equal(calls, 3);
  time += 60001;
  const next = response(); await handler(request(), next);
  assert.equal(next.statusCode, 200);
});

test('contact disallows other HTTP methods', async () => {
  const res = response();
  await createContactHandler({ env })(request({ method: 'GET' }), res);
  assert.equal(res.statusCode, 405);
  assert.equal(res.headers.Allow, 'POST');
});

test('oversized and malformed JSON request bodies are rejected', async () => {
  await assert.rejects(() => readJSON(request({ body: '{broken' })), { status: 400 });
  await assert.rejects(() => readJSON(request({ body: { ...valid, message: 'a'.repeat(13000) } })), { status: 413 });
  await assert.rejects(() => readJSON(request({ headers: { 'content-type': 'text/plain' } })), { status: 415 });
});

test('GitHub results are cached and concurrent requests share one fetch', async () => {
  let calls = 0;
  let time = 0;
  const service = createProjectsService({ env: {}, now: () => time, fetchImpl: async (url) => {
    calls++;
    return { ok: true, json: async () => ({
      name: decodeURIComponent(url.split('/').at(-1)), owner: { login: 'breena-118' },
      private: false, language: 'JavaScript', pushed_at: '2026-01-01T00:00:00Z',
    }) };
  } });
  const [first, simultaneous] = await Promise.all([service(), service()]);
  assert.equal(calls, projects.length);
  assert.deepEqual(first, simultaneous);
  assert.equal(first.source, 'github');
  await service();
  assert.equal(calls, projects.length);
  time = 15 * 60 * 1000 + 1;
  await service();
  assert.equal(calls, projects.length * 2);
});

test('GitHub failures and private or unexpected repositories preserve verified public project content', async () => {
  for (const fetchImpl of [
    async () => { throw new Error('Rate limited'); },
    async () => ({ ok: true, json: async () => ({ private: true }) }),
    async () => ({ ok: true, json: async () => ({ name: 'wrong', owner: { login: 'other' } }) }),
  ]) {
    const result = await createProjectsService({ env: {}, fetchImpl })();
    assert.equal(result.source, 'saved');
    assert.deepEqual(result.projects.map((p) => p.url), projects.map((p) => p.url));
    assert.ok(result.projects.every((p) => p.metadataLive === false));
  }
});
