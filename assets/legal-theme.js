/* Optional presentation only. Legal copy, navigation and language links work without JavaScript. */
(() => {
  const root = document.documentElement;
  const button = document.getElementById('theme');
  const storageKey = 'zenlot-legal-theme';
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  let chosen;
  try { const saved = localStorage.getItem(storageKey); if (saved === 'dark' || saved === 'light') chosen = saved; } catch {}
  const render = () => {
    const theme = chosen || (media.matches ? 'dark' : 'light');
    root.dataset.theme = theme;
    if (!button) return;
    button.hidden = false;
    button.setAttribute('aria-label', theme === 'dark' ? button.dataset.lightLabel : button.dataset.darkLabel);
    button.setAttribute('title', theme === 'dark' ? button.dataset.lightLabel : button.dataset.darkLabel);
    button.querySelector('.sun').toggleAttribute('hidden', theme !== 'dark');
    button.querySelector('.moon').toggleAttribute('hidden', theme !== 'light');
  };
  button?.addEventListener('click', () => {
    chosen = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(storageKey, chosen); } catch {}
    render();
  });
  media.addEventListener?.('change', () => { if (!chosen) render(); });
  render();
  const menu = document.querySelector('.language-picker');
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu?.open) { menu.open = false; menu.querySelector('summary')?.focus(); } });
  document.addEventListener('click', event => { if (menu?.open && !menu.contains(event.target)) menu.open = false; });
  const headings = [...document.querySelectorAll('#main h2[id]')];
  const outlineLinks = [...document.querySelectorAll('.outline a')];
  const highlight = id => outlineLinks.forEach(link => {
    const active = link.hash === '#' + id;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      const first = entries.find(entry => entry.isIntersecting);
      if (first) highlight(first.target.id);
    }, { rootMargin: '-20% 0px -60% 0px' });
    headings.forEach(heading => observer.observe(heading));
  }
  document.querySelectorAll('.mobile-outline .outline a').forEach(link => {
    link.addEventListener('click', () => { document.querySelector('.mobile-outline').open = false; });
  });
})();
