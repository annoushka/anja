/* common.js — no libraries needed */
(function () {
  'use strict';

  /* Logo button: show / hide the intro box (.info-hidden) */
  document.querySelectorAll('.info-toggle').forEach(function (button) {
    button.addEventListener('click', function () {
      document.querySelectorAll('.info-hidden').forEach(function (box) {
        box.classList.toggle('is-open');
      });
    });
  });

  /* Hamburger button: show / hide the mobile menu */
  document.querySelectorAll('.navbar-toggle').forEach(function (button) {
    button.addEventListener('click', function () {
      document.querySelectorAll('.navbar-nav').forEach(function (menu) {
        menu.classList.toggle('is-open');
      });
    });
  });

  /* Blog: expand / collapse a post */
  document.querySelectorAll('.blog-post-title').forEach(function (button) {
    button.addEventListener('click', function () {
      var expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));

      var post = button.closest('.blog-post');
      var content = post && post.querySelector('.blog-post-content');
      if (content) {
        content.style.display = content.style.display === 'block' ? 'none' : 'block';
      }
    });
  });

  /* Fade-in on scroll: a block fades in once its top edge passes the middle of the screen */
  var blocks = document.querySelectorAll('.fade-in');
  if (!blocks.length) return;

  if (!('IntersectionObserver' in window)) {
    blocks.forEach(function (block) { block.classList.add('visible'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var triggerLine = entry.rootBounds ? entry.rootBounds.bottom : window.innerHeight / 2;
      var passedTrigger = entry.boundingClientRect.top <= triggerLine;
      if (entry.isIntersecting || passedTrigger) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -50% 0px' });

  blocks.forEach(function (block) { observer.observe(block); });
})();
