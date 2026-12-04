(function () {
  'use strict';

  document.querySelectorAll('.visitor-map-card__frame').forEach(function (frame) {
    var img = frame.querySelector('img');
    if (!img) return;
    var timer;

    function unavailable() {
      clearTimeout(timer);
      frame.dataset.placeholder = frame.dataset.unavailable;
    }

    function loaded() {
      clearTimeout(timer);
      frame.classList.add('is-loaded');
    }

    img.addEventListener('load', loaded);
    img.addEventListener('error', unavailable);
    if (img.complete && img.naturalWidth) {
      loaded();
      return;
    }

    // Lazy images should not time out before the visitor reaches the footer.
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        if (!entries.some(function (entry) { return entry.isIntersecting; })) return;
        if (!frame.classList.contains('is-loaded')) timer = setTimeout(unavailable, 10000);
        observer.disconnect();
      });
      observer.observe(frame);
    } else {
      timer = setTimeout(unavailable, 10000);
    }
  });
})();
