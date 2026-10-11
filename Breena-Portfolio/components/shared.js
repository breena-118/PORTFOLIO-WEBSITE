import { profile } from '../content/portfolio.js';
export const e = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const paths = {
  arrow: '<path d="M5 19 19 5M5 5h14v14"/>', down: '<path d="M12 4v16m-7-7 7 7 7-7"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
  moon: '<path d="M20.6 13A8.7 8.7 0 0 1 11 3.4 8.7 8.7 0 1 0 20.6 13Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
  github: '<path d="M9 19c-4.3 1.3-4.3-2-6-2m12 5v-3.9c0-1.1-.4-1.6-.8-2 2.6-.3 5.3-1.3 5.3-6A4.7 4.7 0 0 0 18.2 7a4.3 4.3 0 0 0-.1-3.2S17.1 3.5 14.6 5a12 12 0 0 0-6.4 0C5.7 3.5 4.7 3.8 4.7 3.8A4.3 4.3 0 0 0 4.6 7a4.7 4.7 0 0 0-1.3 3.2c0 4.7 2.7 5.7 5.3 6-.4.4-.8 1.1-.8 2V22"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7m0-10h.01M11 17v-7m0 3a3 3 0 0 1 6 0v4"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
};
export function icon(name, cls = '') { return `<svg class="icon ${e(cls)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.arrow}</svg>`; }
export const external = (url, text, cls = 'text-link') => `<a class="${cls}" href="${e(url)}" target="_blank" rel="noopener noreferrer">${text}${icon('arrow')}</a>`;
export const label = (number, text) => `<p class="eyebrow"><span>${number}</span> / ${text}</p>`;
export function photo(name, alt, cls = '', eager = false) {
  return `<img class="${e(cls)}" src="/images/${name}-960.webp" srcset="/images/${name}-480.webp 480w, /images/${name}-960.webp 960w" sizes="(max-width: 640px) 88vw, (max-width: 1000px) 45vw, 400px" alt="${e(alt)}" width="${name === 'breena-portrait' ? 963 : 2048}" height="${name === 'breena-portrait' ? 1144 : name === 'breena-everyday' ? 1152 : 1536}" loading="${eager ? 'eager' : 'lazy'}" ${eager ? 'fetchpriority="high"' : 'decoding="async"'}>`;
}
export function socialLinks(cls = '') {
  return `<div class="social-links ${e(cls)}">${[['github','GitHub'],['instagram','Instagram'],['linkedin','LinkedIn']].map(([key,name]) => `<a href="${e(profile[key])}" target="_blank" rel="noopener noreferrer">${icon(key)}<span>${name}</span></a>`).join('')}</div>`;
}
