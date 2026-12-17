(function () {
  var root = document.documentElement;
  var media = window.matchMedia('(prefers-color-scheme: dark)');
  var toggle = document.getElementById('theme-toggle');

  function isDark() {
    var attr = root.getAttribute('data-theme');
    return attr ? attr === 'dark' : media.matches;
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      root.setAttribute('data-theme', isDark() ? 'light' : 'dark');
    });
  }

  // Scroll reveal. Elements stay visible without JS or with reduced motion.
  var reveals = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if ('IntersectionObserver' in window && reveals.length) {
    reveals.forEach(function (el) {
      var group = Array.prototype.filter.call(el.parentNode.children, function (child) {
        return child.hasAttribute && child.hasAttribute('data-reveal');
      });
      el.style.setProperty('--pt-reveal-delay', Math.min(group.indexOf(el), 5) * 70 + 'ms');
    });
    root.classList.add('pt-motion');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { observer.observe(el); });
  }
})();
