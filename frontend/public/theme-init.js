(function () {
  var theme = 'dark';
  try {
    var saved = window.localStorage.getItem('sang-ehsan-theme');
    if (saved === 'dark' || saved === 'light') theme = saved;
  } catch (_) {}
  document.documentElement.setAttribute('data-theme', theme);
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'light' ? '#F7F7F5' : '#0A0A0A');
})();
