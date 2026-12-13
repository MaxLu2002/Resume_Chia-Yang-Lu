/* Project side panel. Each project card is a button; clicking it copies the card's marks, title, tags and
   description (already in the page's language) into one modal <dialog> that slides in from the right.
   Esc, the close button and a click on the backdrop close it; the browser returns focus to the card. */
(function () {
  'use strict';

  var panel = document.getElementById('proj-panel');
  if (!panel || typeof panel.showModal !== 'function') return;

  var parts = {
    visual: panel.querySelector('.proj-panel__visual'),
    title: panel.querySelector('.proj-panel__title'),
    tags: panel.querySelector('.proj-panel__tags'),
    stack: panel.querySelector('.proj-panel__stack'),
    text: panel.querySelector('.proj-panel__text')
  };
  var TONES = ['ai', 'aws', 'gcp', 'data', 'iac'];

  function toneOf(card) {
    for (var i = 0; i < TONES.length; i += 1) {
      if (card.classList.contains('proj--' + TONES[i])) return TONES[i];
    }
    return '';
  }

  function copyInto(target, source) {
    target.replaceChildren();
    if (!source) return;
    var root = source.content || source;
    Array.prototype.forEach.call(root.childNodes, function (node) {
      target.appendChild(node.cloneNode(true));
    });
  }

  function open(card) {
    copyInto(parts.visual, card.querySelector('.proj__visual'));
    copyInto(parts.title, card.querySelector('.proj__title'));
    copyInto(parts.tags, card.querySelector('.proj__tags'));
    if (parts.stack) copyInto(parts.stack, card.querySelector('.proj__stack'));
    copyInto(parts.text, card.querySelector('.proj__text'));
    panel.querySelectorAll('img').forEach(function (img) { img.loading = 'eager'; });
    panel.dataset.tone = toneOf(card);
    panel.showModal();
    panel.scrollTop = 0;
  }

  document.querySelectorAll('#projects .proj__open').forEach(function (button) {
    button.addEventListener('click', function () {
      var card = button.closest('.proj');
      if (card) open(card);
    });
  });

  panel.querySelector('.proj-panel__close').addEventListener('click', function () { panel.close(); });
  // the dialog box fills the panel, so a click whose target is the dialog itself landed on the backdrop
  panel.addEventListener('click', function (event) {
    if (event.target === panel) panel.close();
  });
})();
