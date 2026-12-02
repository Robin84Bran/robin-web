// Runs before paint. An explicit choice wins; otherwise preserve the page's design.
(() => {
  let choice;
  try { choice = localStorage.getItem('iamrobin-theme'); } catch { /* Storage is optional. */ }
  const path = location.pathname.replace(/^\/(?:zh-hans|zh-hant|ja)(?=\/|$)/, '') || '/';
  const defaultNight = path === '/' || /^\/asymmetry(?:\/|$)/.test(path);
  const theme = choice === 'day' || choice === 'night' ? choice : defaultNight ? 'night' : 'native';
  document.documentElement.dataset.siteTheme = theme;
  if (theme !== 'native') document.documentElement.dataset.siteTone = theme;
})();
