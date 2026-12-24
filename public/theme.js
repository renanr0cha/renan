// Runs before the first paint. Two small jobs:
// 1. use the colours the visitor chose last time, if any
// 2. on the home page, get the words ready for the wave
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') root.dataset.theme = saved;
  } catch (e) {}
  if (root.dataset.wave !== undefined && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.dataset.wave = 'waiting';
    // If the script for the wave never arrives, show the headline anyway
    setTimeout(function () {
      if (root.dataset.wave === 'waiting') root.dataset.wave = '';
    }, 4000);
  }
})();
