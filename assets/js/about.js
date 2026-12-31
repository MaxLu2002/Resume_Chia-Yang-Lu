/* The path under the statement. The word-highlight moment turns the statement's words on (.mo-w.is-on) as the page
   scrolls; each stage of the statement is wrapped in [data-stage], so the stage of the last lit word is where the
   reader is. This script marks the stops up to that stage as reached and the stage itself as active. It only goes
   live once the moment has split the words, so without the moment, under reduced motion and in print every stop
   shows as it stands in the markup. */
(function () {
  'use strict';

  var text = document.querySelector('#about .mo-wh__text');
  var path = document.querySelector('#about .path');
  if (!text || !path) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var LIVE_CLASS = 'path--live';
  var stops = Array.prototype.slice.call(path.querySelectorAll('.path__stop'));
  var current = -1;

  function stageOf(stop) {
    return Number(stop.getAttribute('data-stage'));
  }

  function readStage() {
    var lit = text.querySelectorAll('.mo-w.is-on');
    if (!lit.length) return 0;
    var holder = lit[lit.length - 1].closest('[data-stage]');
    return holder ? Number(holder.getAttribute('data-stage')) : 0;
  }

  function render(stage) {
    stops.forEach(function (stop) {
      stop.classList.toggle('is-reached', stageOf(stop) <= stage);
      stop.classList.toggle('is-active', stageOf(stop) === stage);
    });
    path.style.setProperty('--path-p', String(stage / stops.length));
  }

  function update() {
    if (!text.querySelector('.mo-w')) return;   // the moment has not split the statement yet
    path.classList.add(LIVE_CLASS);
    var stage = readStage();
    if (stage === current) return;
    current = stage;
    render(stage);
  }

  new MutationObserver(update).observe(text, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
  update();
})();
