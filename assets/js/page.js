/* Language switch. The language lives in the URL (?lang=en) so a link can be shared;
   the switch reloads the page, which lets the kit mount on the final text. */
(function () {
  'use strict';

  var DEFAULT_LANG = 'zh-TW';
  var SWITCH_LABELS = { 'zh-TW': 'English', en: '中文' };

  function readLang() {
    var value = new URLSearchParams(window.location.search).get('lang');
    return value === 'en' ? 'en' : DEFAULT_LANG;
  }

  function applyStrings(strings) {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var text = strings[el.getAttribute('data-i18n')];
      if (typeof text === 'string') el.innerHTML = text;   // static strings from i18n.js only
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(',').forEach(function (pair) {
        var parts = pair.split(':');
        var text = strings[parts[1]];
        if (typeof text === 'string') el.setAttribute(parts[0], text);
      });
    });
    if (strings.title) document.title = strings.title;
    var description = document.querySelector('meta[name="description"]');
    if (description && strings.description) description.setAttribute('content', strings.description);
  }

  function setUpSwitch(lang) {
    var link = document.querySelector('[data-lang-switch]');
    if (!link) return;
    var target = lang === 'en' ? DEFAULT_LANG : 'en';
    link.textContent = SWITCH_LABELS[lang];
    link.setAttribute('href', target === 'en' ? '?lang=en' : window.location.pathname);
    link.setAttribute('hreflang', target);
    link.setAttribute('lang', target);
  }

  var lang = readLang();
  var dictionary = window.RESUME_I18N || {};
  if (lang === 'en') {
    if (dictionary.en) {
      document.documentElement.lang = 'en';
      applyStrings(dictionary.en);
    } else {
      console.error('page.js: English strings are missing; showing the Chinese page.');
      lang = DEFAULT_LANG;
    }
  }
  setUpSwitch(lang);
})();
