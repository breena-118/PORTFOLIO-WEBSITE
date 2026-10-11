// Runs before CSS to prevent a theme flash. Storage may be unavailable in private contexts.
(function () {
  document.documentElement.classList.add('js');
  let stored;
  try { stored = localStorage.getItem('breena-theme'); } catch {}
  const dark = stored === 'dark' || (stored !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#20231f' : '#f6f3ec');
})();
