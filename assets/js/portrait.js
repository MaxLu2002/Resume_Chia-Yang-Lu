/* Hero portrait carousel. Crossfades stacked portrait images every 5 seconds, pauses on hover/focus
   or when the user clicks the pause button (WCAG 2.2.2), and stays static under prefers-reduced-motion. */
(function () {
  'use strict';

  var INTERVAL_MS = 5000;
  var media = document.querySelector('.hero__media');
  if (!media) return;

  var slides = Array.prototype.slice.call(media.querySelectorAll(':scope > img'));
  var ctrl = media.querySelector('.portrait-ctrl');
  if (slides.length < 2) {
    if (ctrl) ctrl.hidden = true;
    return;
  }

  var pauseBtn = ctrl ? ctrl.querySelector('.portrait-ctrl__pause') : null;
  var dots = ctrl ? Array.prototype.slice.call(ctrl.querySelectorAll('.portrait-ctrl__dot')) : [];
  var isEn = document.documentElement.lang === 'en';
  var dict = (window.RESUME_I18N && window.RESUME_I18N.en) || {};
  var pauseLabel = isEn ? (dict.carouselPause || 'Pause slideshow') : '暫停輪播';
  var playLabel = isEn ? (dict.carouselPlay || 'Resume slideshow') : '繼續輪播';

  dots.forEach(function (dot, i) {
    dot.setAttribute('aria-label', isEn ? 'Photo ' + (i + 1) : '第 ' + (i + 1) + ' 張');
  });

  var reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var index = 0;
  var userPaused = false;
  var hoverPaused = false;
  var focusPaused = false;
  var timer = null;

  function show(next) {
    index = (next + slides.length) % slides.length;
    slides.forEach(function (img, i) {
      img.classList.toggle('is-active', i === index);
    });
    dots.forEach(function (dot, i) {
      dot.setAttribute('aria-current', i === index ? 'true' : 'false');
    });
  }

  function stop() {
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  function start() {
    stop();
    if (userPaused || hoverPaused || focusPaused || reducedQuery.matches) return;
    timer = window.setInterval(function () { show(index + 1); }, INTERVAL_MS);
  }

  function syncPauseButton() {
    if (!pauseBtn) return;
    pauseBtn.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
    pauseBtn.setAttribute('aria-label', userPaused ? playLabel : pauseLabel);
  }

  if (pauseBtn) {
    pauseBtn.addEventListener('click', function () {
      userPaused = !userPaused;
      syncPauseButton();
      if (userPaused) stop(); else start();
    });
  }

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () {
      show(i);
      start();
    });
  });

  media.addEventListener('pointerenter', function () { hoverPaused = true; stop(); });
  media.addEventListener('pointerleave', function () { hoverPaused = false; start(); });
  media.addEventListener('focusin', function () { focusPaused = true; stop(); });
  media.addEventListener('focusout', function (ev) {
    if (!media.contains(ev.relatedTarget)) { focusPaused = false; start(); }
  });

  if (typeof reducedQuery.addEventListener === 'function') {
    reducedQuery.addEventListener('change', function () {
      if (reducedQuery.matches) stop(); else start();
    });
  }

  show(0);
  syncPauseButton();
  start();
})();
