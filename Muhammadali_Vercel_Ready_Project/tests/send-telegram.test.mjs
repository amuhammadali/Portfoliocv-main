// Run with: node --test tests/
// Tests the Vercel function in isolation with a mocked Telegram API (no network).
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import handler from '../api/send-telegram.js';

function mockRes() {
  return {
    statusCode: 200, body: undefined, headers: {},
    setHeader(k, v) { this.headers[k] = v; },
    status(c) { this.statusCode = c; return this; },
    json(b) { this.body = b; return this; },
    end() { return this; }
  };
}

let calls;
let ipCounter = 0;
const req = (method, body) => ({ method, body, headers: { 'x-forwarded-for': '10.0.0.' + (++ipCounter) } });

beforeEach(() => {
  calls = [];
  process.env.TELEGRAM_BOT_TOKEN = 'TEST_TOKEN';
  process.env.TELEGRAM_CHAT_ID = '123';
  globalThis.fetch = async (url, opts) => {
    calls.push({ url, body: JSON.parse(opts.body) });
    return { json: async () => ({ ok: true }) };
  };
});

test('OPTIONS preflight returns 200', async () => {
  const res = mockRes();
  await handler(req('OPTIONS'), res);
  assert.equal(res.statusCode, 200);
});

test('rejects non-POST', async () => {
  const res = mockRes();
  await handler(req('GET'), res);
  assert.equal(res.statusCode, 405);
  assert.equal(res.body.success, false);
});

test('validates required fields', async () => {
  const res = mockRes();
  await handler(req('POST', { name: '', phone: '' }), res);
  assert.equal(res.statusCode, 400);
  assert.equal(calls.length, 0);
});

test('sends escaped HTML message to Telegram', async () => {
  const res = mockRes();
  await handler(req('POST', { name: 'Ali <b>', phone: '+998901234567', message: 'Hi & <script>' }), res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.success, true);
  assert.equal(calls.length, 1);
  assert.match(calls[0].url, /botTEST_TOKEN\/sendMessage$/);
  assert.equal(calls[0].body.chat_id, '123');
  assert.match(calls[0].body.text, /Ali &lt;b&gt;/);
  assert.match(calls[0].body.text, /Hi &amp; &lt;script&gt;/);
});

test('accepts JSON string bodies', async () => {
  const res = mockRes();
  await handler(req('POST', JSON.stringify({ name: 'Ali', phone: '@ali' })), res);
  assert.equal(res.body.success, true);
});

test('honeypot silently succeeds without sending', async () => {
  const res = mockRes();
  await handler(req('POST', { name: 'Bot', phone: '123', website: 'spam.com' }), res);
  assert.equal(res.body.success, true);
  assert.equal(calls.length, 0);
});

test('fails safely when env vars are missing (no hardcoded token)', async () => {
  delete process.env.TELEGRAM_BOT_TOKEN;
  const res = mockRes();
  await handler(req('POST', { name: 'Ali', phone: '@ali' }), res);
  assert.equal(res.statusCode, 500);
  assert.equal(calls.length, 0);
});

test('reports Telegram errors', async () => {
  globalThis.fetch = async () => ({ json: async () => ({ ok: false, description: 'chat not found' }) });
  const res = mockRes();
  await handler(req('POST', { name: 'Ali', phone: '@ali' }), res);
  assert.equal(res.statusCode, 502);
  assert.equal(res.body.success, false);
});

test('rate limits repeated requests from one IP', async () => {
  const r = { method: 'POST', body: { name: 'Ali', phone: '@ali' }, headers: { 'x-forwarded-for': '9.9.9.9' } };
  let last;
  for (let i = 0; i < 6; i++) { last = mockRes(); await handler(r, last); }
  assert.equal(last.statusCode, 429);
});
