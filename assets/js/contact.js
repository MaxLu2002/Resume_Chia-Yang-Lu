/* Copy button beside the mail address. The button carries the address (data-copy) and the two messages
   (data-copied, data-failed) in the page's language. On success its label and the live region beside it say
   so for two seconds; if the clipboard is refused, the address is selected so Ctrl/Cmd+C still works. */
(function () {
  'use strict';

  var RESET_MS = 2000;

  function selectText(el) {
    var range = document.createRange();
    range.selectNodeContents(el);
    var selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }

  function setUp(button) {
    var row = button.closest('.contact-mail');
    var status = row && row.querySelector('.contact-mail__status');
    var link = row && row.querySelector('.contact-mail__link');
    var address = button.getAttribute('data-copy');
    if (!address || !status) {
      console.error('contact.js: the copy button needs data-copy and a .contact-mail__status beside it.');
      return;
    }
    var label = button.textContent;
    var timer = 0;

    function show(message) {
      button.textContent = message;
      status.textContent = message;
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        button.textContent = label;
        status.textContent = '';
      }, RESET_MS);
    }

    function fail(error) {
      console.error('contact.js: could not copy the address.', error);
      if (link) selectText(link);
      show(button.getAttribute('data-failed') || label);
    }

    button.addEventListener('click', function () {
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        fail(new Error('Clipboard API unavailable'));
        return;
      }
      navigator.clipboard.writeText(address).then(function () {
        show(button.getAttribute('data-copied') || label);
      }, fail);
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll('.contact-mail__copy'), setUp);
})();
