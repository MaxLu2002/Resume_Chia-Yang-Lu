/* Tag filter. A .filter group names the list it filters (data-filter-target, an id); each button carries a
   data-filter-value and each list item its tags in data-tags, space separated. One button is pressed at a time
   and "all" shows every item; a group may name the value it opens on (data-filter-default). Items are only marked (.is-filtered-out): page.css hides them on screens, so
   print still shows the whole list. The buttons are real buttons, so Tab, Enter and Space work unaided. */
(function () {
  'use strict';

  var ALL = 'all';
  var OUT_CLASS = 'is-filtered-out';

  function tagsOf(item) {
    return (item.getAttribute('data-tags') || '').split(/\s+/).filter(Boolean);
  }

  function matches(item, value) {
    return value === ALL || tagsOf(item).indexOf(value) !== -1;
  }

  function setUp(group) {
    var list = document.getElementById(group.getAttribute('data-filter-target'));
    if (!list) {
      console.error('filter.js: no list with id "' + group.getAttribute('data-filter-target') + '".');
      return;
    }
    var buttons = Array.prototype.slice.call(group.querySelectorAll('[data-filter-value]'));
    var items = Array.prototype.slice.call(list.querySelectorAll('[data-tags]'));

    function apply(value) {
      buttons.forEach(function (button) {
        button.setAttribute('aria-pressed', String(button.getAttribute('data-filter-value') === value));
      });
      items.forEach(function (item) {
        item.classList.toggle(OUT_CLASS, !matches(item, value));
      });
      list.setAttribute('data-filter-active', value);
    }

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        apply(button.getAttribute('data-filter-value') || ALL);
      });
    });

    // a group may open on one of its values (data-filter-default) instead of "all"
    var initial = group.getAttribute('data-filter-default');
    if (!initial) return;
    var isKnown = buttons.some(function (button) { return button.getAttribute('data-filter-value') === initial; });
    if (!isKnown) {
      console.error('filter.js: data-filter-default "' + initial + '" matches no button.');
      return;
    }
    apply(initial);
  }

  Array.prototype.forEach.call(document.querySelectorAll('.filter[data-filter-target]'), setUp);
})();
