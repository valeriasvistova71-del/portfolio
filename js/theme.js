'use strict';

(() => {
  const themeKey = 'svistova-theme';
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let theme = 'light';

  try {
    if (localStorage.getItem(themeKey) === 'dark') theme = 'dark';
  } catch {
    // The light theme is available without storage.
  }

  function applyTheme() {
    root.dataset.theme = theme;
    themeColor.content = theme === 'dark' ? '#30221f' : '#432b25';
  }

  applyTheme();

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.theme-toggle');
    const icon = toggle.querySelector('span');

    function updateToggle() {
      toggle.setAttribute('aria-pressed', String(theme === 'dark'));
      icon.textContent = theme === 'dark' ? '☀' : '☾';
    }

    updateToggle();
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      updateToggle();
      try {
        localStorage.setItem(themeKey, theme);
      } catch {
        // The control still works when storage is disabled.
      }
    });
  });
})();
