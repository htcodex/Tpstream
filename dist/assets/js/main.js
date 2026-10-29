// Progressive enhancement only: navigation, blog filters and TOC highlighting.
// The site is fully usable without this file.
(function () {
  'use strict';

  /* Mobile navigation */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      nav.classList.toggle('is-open', !open);
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a') && window.innerWidth <= 900) {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
        nav.classList.remove('is-open');
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
        nav.classList.remove('is-open');
      }
    });
  }

  /* Blog category filter */
  var filterBar = document.querySelector('.filter-bar');
  var postGrid = document.getElementById('post-grid');

  if (filterBar && postGrid) {
    var buttons = filterBar.querySelectorAll('.filter-bar__btn');
    var cards = postGrid.querySelectorAll('.post-card');

    filterBar.addEventListener('click', function (event) {
      var button = event.target.closest('.filter-bar__btn');
      if (!button) return;
      var filter = button.getAttribute('data-filter');

      buttons.forEach(function (item) {
        item.classList.toggle('is-active', item === button);
      });

      cards.forEach(function (card) {
        var show = filter === 'all' || card.getAttribute('data-category') === filter;
        card.hidden = !show;
      });
    });
  }

  /* Highlight the current section in the table of contents */
  var tocLinks = document.querySelectorAll('.toc a[href^="#"]');
  var sections = Array.prototype.map.call(tocLinks, function (link) {
    return document.querySelector(link.getAttribute('href'));
  });

  if ('IntersectionObserver' in window && sections.some(Boolean)) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          tocLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
          });
        });
      },
      { rootMargin: '-96px 0px -65% 0px', threshold: 0 },
    );

    sections.forEach(function (section) {
      if (section) observer.observe(section);
    });
  }
})();
