// Runs before paint. An explicit choice wins; otherwise preserve the page's design.
(() => {
  document.documentElement.dataset.siteJs = 'true';
  let choice;
  try { choice = localStorage.getItem('iamrobin-theme'); } catch { /* Storage is optional. */ }
  const path = location.pathname.replace(/^\/(?:zh-hans|zh-hant|ja)(?=\/|$)/, '') || '/';
  const defaultNight = path === '/' || /^\/asymmetry(?:\/|$)/.test(path);
  const theme = choice === 'day' || choice === 'night' ? choice : defaultNight ? 'night' : 'native';
  document.documentElement.dataset.siteTheme = theme;
  if (theme !== 'native') document.documentElement.dataset.siteTone = theme;
  // One bounded recovery for a failed homepage enhancement bundle. No polling.
  if (path === '/') setTimeout(() => {
    const atlas = document.querySelector('[data-knowledge-sphere][data-state="static"]');
    if (atlas) atlas.dataset.state = 'fallback';
  }, 5000);
})();
