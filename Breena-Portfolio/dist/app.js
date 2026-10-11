const root = document.documentElement;
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const themeButton = document.querySelector('.theme-toggle');
function updateThemeButton() {
  const dark = root.dataset.theme === 'dark';
  themeButton?.setAttribute('aria-label', dark ? 'Use light theme' : 'Use dark theme');
  themeButton?.setAttribute('aria-pressed', String(dark));
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#20231f' : '#f6f3ec');
}
updateThemeButton();
themeButton?.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('breena-theme', root.dataset.theme); } catch {}
  updateThemeButton();
});
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event => {
  let stored;
  try { stored = localStorage.getItem('breena-theme'); } catch {}
  if (!['dark', 'light'].includes(stored)) {
    root.dataset.theme = event.matches ? 'dark' : 'light';
    updateThemeButton();
  }
});
window.addEventListener('storage', event => {
  if (event.key === 'breena-theme') {
    root.dataset.theme = event.newValue === 'dark' || (event.newValue !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
    updateThemeButton();
  }
});
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Open navigation');
  navigation?.classList.remove('is-open');
}
menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navigation?.classList.toggle('is-open', open);
  if (open) navigation?.querySelector('a')?.focus();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
    closeMenu(); menuButton.focus();
  }
});
navigation?.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
window.matchMedia('(min-width: 761px)').addEventListener('change', event => { if (event.matches) closeMenu(); });
// Content is always visible. Intersection observers add motion only after arrival.
if ('IntersectionObserver' in window && !motion.matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('enter-gently'); observer.unobserve(entry.target); } });
  }, { threshold: .08 });
  document.querySelectorAll('.section-heading, .skill-row, .recognitions article').forEach(el => observer.observe(el));
}
const progress = document.querySelector('.reading-progress');
let ticking = false;
function updateScroll() {
  const range = root.scrollHeight - window.innerHeight;
  if (progress) progress.style.transform = 'scaleX(' + Math.min(1, Math.max(0, range > 0 ? window.scrollY / range : 0)) + ')';
  ticking = false;
}
window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(updateScroll); } }, { passive: true });
window.addEventListener('resize', updateScroll);
updateScroll();
const cards = [...document.querySelectorAll('.project-card')];
const search = document.querySelector('#project-search');
let filter = 'All';
function filterProjects() {
  const query = search?.value.trim().toLowerCase() || '';
  let count = 0;
  for (const card of cards) {
    const show = (filter === 'All' || card.dataset.category === filter) && card.dataset.search.includes(query);
    card.hidden = !show;
    if (show) count++;
  }
  const empty = document.querySelector('.empty-state');
  if (empty) empty.hidden = count > 0;
  const status = document.querySelector('#project-results');
  if (status) status.textContent = count + (count === 1 ? ' project' : ' projects');
}
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  filter = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  filterProjects();
}));
search?.addEventListener('input', filterProjects);
document.querySelectorAll('[data-enhancement]').forEach(el => { el.hidden = false; });
document.querySelectorAll('.copy-email').forEach(button => button.addEventListener('click', async () => {
  const status = button.closest('.container')?.querySelector('.copy-status');
  try {
    if (!navigator.clipboard) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(button.dataset.email);
    if (status) status.textContent = 'Email address copied.';
  } catch {
    if (status) status.textContent = 'Copy isn’t available here. Select the email address, or tap it to open your mail app.';
  }
}));
document.querySelectorAll('[data-current-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
