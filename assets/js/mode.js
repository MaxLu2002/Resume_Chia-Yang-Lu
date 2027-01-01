/* Light and dark mode. The inline script in <head> has already set <html data-mode> from the saved choice or the
   system setting; this file runs the switch in the nav, saves the choice, and follows the system while none is saved. */
(function () {
  'use strict';

  var STORAGE_KEY = 'resume-mode';
  var THEME_COLORS = { dark: '#0c1018', light: '#f4f1ea' };

  var root = document.documentElement;
  var button = document.querySelector('[data-mode-toggle]');
  if (!button) {
    console.error('mode.js: no [data-mode-toggle] button; the mode switch is off.');
    return;
  }

  function currentMode() {
    return root.getAttribute('data-mode') === 'light' ? 'light' : 'dark';
  }

  function readSaved() {
    try {
      var value = window.localStorage.getItem(STORAGE_KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch (error) {
      console.warn('mode.js: storage is not readable; following the system setting.', error);
      return null;
    }
  }

  function save(mode) {
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch (error) {
      console.warn('mode.js: the choice could not be saved; it lasts until the page is closed.', error);
    }
  }

  // data-tone and .ic-dark are the kit's own switches (footer tone, icon inversion); they follow the mode
  function render(mode) {
    root.setAttribute('data-mode', mode);
    root.setAttribute('data-tone', mode);
    root.classList.toggle('ic-dark', mode === 'dark');
    button.setAttribute('aria-pressed', String(mode === 'light'));
    var themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute('content', THEME_COLORS[mode]);
  }

  button.addEventListener('click', function () {
    var next = currentMode() === 'light' ? 'dark' : 'light';
    render(next);
    save(next);
  });

  if (window.matchMedia) {
    var systemLight = window.matchMedia('(prefers-color-scheme: light)');
    var followSystem = function (event) {
      if (readSaved() === null) render(event.matches ? 'light' : 'dark');
    };
    if (systemLight.addEventListener) systemLight.addEventListener('change', followSystem);
  }

  render(currentMode());
})();
