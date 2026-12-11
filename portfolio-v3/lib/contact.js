import { createHash } from 'node:crypto';
import { contactSettings, isEmail } from './profile.js';
import { json, readJSON } from './http.js';

export function validateMessage(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return 'Please enter your message.';
  if (body.website) return 'Unable to accept this message.';
  if (typeof body.name !== 'string' || body.name.trim().length < 2 || body.name.length > 80 ||
      /[\r\n]/.test(body.name)) return 'Enter a name between 2 and 80 characters.';
  if (!isEmail(body.email)) return 'Enter a valid email address.';
  if (typeof body.message !== 'string' || body.message.trim().length < 15 || body.message.length > 4000) {
    return 'Enter a message between 15 and 4000 characters.';
  }
  if (body.topic !== undefined && !['Development', 'Creative work', 'Collaboration', 'Something else'].includes(body.topic)) {
    return 'Choose a valid topic.';
  }
  return null;
}

export function createContactHandler({ env = process.env, fetchImpl = globalThis.fetch, now = Date.now } = {}) {
  // This limit is per server instance. For higher traffic, add a shared rate-limit store.
  const attempts = new Map();
  return async function handler(req, res) {
    if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed.' }, { Allow: 'POST' });
    if (req.headers.origin) {
      try {
        const requestHost = (req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim();
        if (new URL(req.headers.origin).host !== requestHost) {
          return json(res, 403, { error: 'Please send your message from this website.' });
        }
      } catch { return json(res, 403, { error: 'Invalid request origin.' }); }
    }
    let body;
    try { body = await readJSON(req); }
    catch (error) { return json(res, error.status || 400, { error: error.message }); }
    const error = validateMessage(body);
    if (error) return json(res, 400, { error });
    const settings = contactSettings(env);
    if (!settings.ready) {
      return json(res, 503, { error: 'Message delivery is not available yet. Please use the profile links to connect.' });
    }
    const time = now();
    for (const [key, item] of attempts) if (time >= item.until) attempts.delete(key);
    const ip = req.headers['x-real-ip'] || req.socket?.remoteAddress || 'unknown';
    const key = createHash('sha256').update(String(ip)).digest('hex');
    const record = attempts.get(key) || { count: 0, until: time + 60 * 1000 };
    if (record.count >= 3 || attempts.size >= 2000) {
      return json(res, 429, { error: 'Please wait a minute before sending another message.' }, { 'Retry-After': '60' });
    }
    record.count += 1;
    attempts.set(key, record);
    try {
      const response = await fetchImpl('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + settings.apiKey, 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          from: settings.from,
          to: [settings.email],
          reply_to: body.email,
          subject: 'Portfolio enquiry: ' + (body.topic || 'Collaboration') + ' — ' + body.name.trim(),
          text: 'Name: ' + body.name.trim() + '\nReply email: ' + body.email +
            '\nTopic: ' + (body.topic || 'Collaboration') + '\n\n' + body.message.trim(),
        }),
      });
      if (!response.ok) throw new Error('Delivery rejected');
      const result = await response.json();
      if (typeof result.id !== 'string' || !result.id) throw new Error('Delivery not acknowledged');
      return json(res, 200, { accepted: true, message: 'Your message was accepted for delivery. Thank you for reaching out!' });
    } catch {
      return json(res, 502, { error: 'Your message could not be sent. Please try again or use the email link.' });
    }
  };
}
