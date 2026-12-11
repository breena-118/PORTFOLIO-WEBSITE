import { profile } from '../site.config.js';

export function isEmail(value) {
  return typeof value === 'string' && value.length <= 254 &&
    /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value) && !/[\r\n]/.test(value);
}

function social(value, host) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && [host, 'www.' + host].includes(url.hostname) ? url.href : null;
  } catch { return null; }
}

export function contactSettings(env = process.env) {
  const email = env.CONTACT_EMAIL || profile.workEmail;
  const from = env.CONTACT_FROM || '';
  const sender = from.match(/<([^<>]+)>$/)?.[1] || from;
  const validSender = isEmail(sender) && !/[\r\n]/.test(from);
  return {
    email: isEmail(email) ? email : null,
    from: validSender ? from : null,
    apiKey: env.RESEND_API_KEY || null,
    ready: !!(isEmail(email) && validSender && env.RESEND_API_KEY),
  };
}

export function publicProfile(env = process.env) {
  const settings = contactSettings(env);
  return {
    name: profile.name,
    github: profile.github,
    linkedin: social(env.LINKEDIN_URL || profile.linkedin, 'linkedin.com'),
    instagram: social(env.INSTAGRAM_URL || profile.instagram, 'instagram.com'),
    workEmail: settings.email,
    contactReady: settings.ready,
  };
}
