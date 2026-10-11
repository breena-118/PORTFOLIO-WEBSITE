const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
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
  navigation.classList.toggle('is-open', open);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
    closeMenu(); menuButton.focus();
  }
});
navigation?.addEventListener('click', (event) => { if (event.target.closest('a')) closeMenu(); });
window.matchMedia('(min-width: 761px)').addEventListener('change', (event) => { if (event.matches) closeMenu(); });

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('is-visible'); observer.unobserve(entry.target);
    }
  }, { threshold: 0.08 });
  document.documentElement.classList.add('motion-enabled');
  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
  reducedMotion.addEventListener('change', (event) => {
    if (event.matches) document.documentElement.classList.remove('motion-enabled');
  });
}
const progress = document.querySelector('.reading-progress');
let scrollScheduled = false;
function updateScroll() {
  const range = document.documentElement.scrollHeight - window.innerHeight;
  if (progress) progress.style.transform = 'scaleX(' + Math.min(1, Math.max(0, range > 0 ? window.scrollY / range : 0)) + ')';
  scrollScheduled = false;
}
window.addEventListener('scroll', () => {
  if (!scrollScheduled) { scrollScheduled = true; requestAnimationFrame(updateScroll); }
}, { passive: true });
window.addEventListener('resize', updateScroll);
updateScroll();

const cards = [...document.querySelectorAll('[data-project]')];
let filter = 'All';
const search = document.querySelector('#project-search');
function filterProjects() {
  const query = search?.value.trim().toLowerCase() || '';
  let count = 0;
  for (const card of cards) {
    const show = (filter === 'All' || card.dataset.category === filter) && card.dataset.search.includes(query);
    card.hidden = !show;
    if (show) { count += 1; card.classList.add('is-visible'); }
  }
  const empty = document.querySelector('.empty-state');
  if (empty) empty.hidden = count > 0;
  const results = document.querySelector('#project-results');
  if (results) results.textContent = count + (count === 1 ? ' project' : ' projects');
}
document.querySelectorAll('[data-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    filter = button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach((item) => {
      const active = item === button;
      item.setAttribute('aria-pressed', String(active)); item.classList.toggle('active', active);
    });
    filterProjects();
  });
});
search?.addEventListener('input', filterProjects);
if (cards.length) fetch('/api/projects', { signal: AbortSignal.timeout(7000) }).then(async (response) => {
  if (!response.ok) return;
  const data = await response.json();
  for (const project of data.projects || []) {
    const card = cards.find((item) => item.dataset.project === project.repository);
    if (card && typeof project.language === 'string') card.querySelector('.project-language').textContent = project.language;
  }
}).catch(() => { /* The complete project content is already rendered in the page. */ });

let contact = null;
const form = document.querySelector('#contact-form');
const submit = form?.querySelector('[type=submit]');
const status = form?.querySelector('.form-status');
function formStatus(message, kind = '') {
  if (!status) return;
  status.textContent = message;
  status.className = 'form-status' + (kind ? ' ' + kind : '');
}
async function loadProfile() {
  try {
    const response = await fetch('/api/profile', { signal: AbortSignal.timeout(5000) });
    if (!response.ok) return;
    contact = await response.json();
    for (const kind of ['linkedin', 'instagram']) {
      if (typeof contact[kind] === 'string') document.querySelectorAll('[data-social=' + kind + ']').forEach((link) => {
        link.href = contact[kind]; link.hidden = false;
      });
    }
    if (contact.workEmail) {
      const block = document.querySelector('[data-email-block]');
      const link = document.querySelector('[data-email-link]');
      if (block && link) { block.hidden = false; link.textContent = contact.workEmail; link.href = 'mailto:' + contact.workEmail; }
      if (submit) {
        submit.disabled = false;
        submit.querySelector('span').textContent = contact.contactReady ? 'Send a message' : 'Open an email draft';
      }
      formStatus(contact.contactReady ? 'Your message will go straight to my work inbox.' : 'This will open a draft in your email app. You can send it from there.');
    }
  } catch { /* Keep GitHub contact available when the profile endpoint is unreachable. */ }
}
loadProfile();
document.querySelector('.copy-email')?.addEventListener('click', async () => {
  const announcement = document.querySelector('[data-copy-status]');
  try {
    await navigator.clipboard.writeText(contact.workEmail);
    if (announcement) announcement.textContent = 'Email address copied.';
  } catch { if (announcement) announcement.textContent = 'Select the email address to copy it.'; }
});
form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!form.reportValidity() || !contact?.workEmail) return;
  const values = Object.fromEntries(new FormData(form).entries());
  if (!contact.contactReady) {
    const subject = 'Portfolio enquiry: ' + values.topic;
    const body = values.message + '\n\nFrom: ' + values.name + '\nReply email: ' + values.email;
    window.location.href = 'mailto:' + encodeURIComponent(contact.workEmail) + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    formStatus('Continue in your email app to send your message.'); return;
  }
  submit.disabled = true; submit.setAttribute('aria-busy', 'true');
  const label = submit.querySelector('span'); label.textContent = 'Sending…'; formStatus('Sending your message…');
  try {
    const response = await fetch('/api/contact', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values), signal: AbortSignal.timeout(12000),
    });
    const result = await response.json();
    if (!response.ok || result.accepted !== true) throw new Error(result.error || 'Your message could not be sent.');
    form.reset(); formStatus(result.message, 'success');
  } catch (error) {
    formStatus(error.name === 'TimeoutError' ? 'Sending took too long. Please try again or use the email link.' : error.message || 'Your message could not be sent. Please use the email link.', 'error');
  } finally {
    submit.disabled = false; submit.removeAttribute('aria-busy'); label.textContent = 'Send a message';
  }
});
