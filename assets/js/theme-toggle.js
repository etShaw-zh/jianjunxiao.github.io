(function () {
  var STORAGE_KEY = 'site-theme-mode';
  var MODES = ['auto', 'light', 'dark'];
  var LABELS = {
    en: { auto: 'Auto', light: 'Light', dark: 'Dark' },
    zh: { auto: '自动', light: '亮色', dark: '暗色' }
  };
  var ICON_PATHS = {
    auto: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor" stroke="none"/>',
    light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.56 1.56M17.51 17.51l1.56 1.56M2 12h2.2M19.8 12H22M4.93 19.07l1.56-1.56M17.51 6.49l1.56-1.56" stroke-linecap="round"/>',
    dark: '<path d="M20.35 14.35A8.5 8.5 0 0 1 9.65 3.65a8.5 8.5 0 1 0 10.7 10.7Z" fill="currentColor" stroke="none"/>'
  };

  function getStoredMode() {
    try {
      var mode = localStorage.getItem(STORAGE_KEY);
      return MODES.indexOf(mode) !== -1 ? mode : 'auto';
    } catch (e) {
      return 'auto';
    }
  }

  function resolveTheme(mode) {
    if (mode === 'light' || mode === 'dark') return mode;
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  }

  function applyTheme(mode, persist) {
    var resolved = resolveTheme(mode);
    document.documentElement.setAttribute('data-theme-mode', mode);
    document.documentElement.setAttribute('data-theme', resolved);

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, mode);
      } catch (e) {}
    }

    document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
      var lang = button.getAttribute('data-lang') === 'zh' ? 'zh' : 'en';
      var labelEl = button.querySelector('[data-theme-label]');
      var iconEl = button.querySelector('[data-theme-icon]');
      var label = LABELS[lang][mode];
      if (labelEl) labelEl.textContent = label;
      if (iconEl) iconEl.innerHTML = ICON_PATHS[mode];
      var nextMode = MODES[(MODES.indexOf(mode) + 1) % MODES.length];
      var nextLabel = LABELS[lang][nextMode];
      button.setAttribute(
        'title',
        lang === 'zh'
          ? '外观模式：' + label + '（点击切换至' + nextLabel + '）'
          : 'Appearance: ' + label + ' (click for ' + nextLabel + ')'
      );
      button.setAttribute('aria-pressed', String(mode !== 'auto'));
    });
  }

  function initMobileNav() {
    var toggle = document.querySelector('[data-nav-toggle]');
    var menu = document.getElementById('main-navbar');
    var nav = toggle && toggle.closest('.site-navbar');
    if (!toggle || !menu) return;

    function setOpen(open) {
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      if (nav) nav.classList.toggle('top-nav-expanded', open);
    }

    toggle.addEventListener('click', function () {
      setOpen(!menu.classList.contains('is-open'));
    });

    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (menu.classList.contains('is-open')) setOpen(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', function (e) {
      if (menu.classList.contains('is-open') && nav && !nav.contains(e.target)) {
        setOpen(false);
      }
    });

    if (window.matchMedia) {
      var desktopQuery = window.matchMedia('(min-width: 1200px)');
      var onDesktop = function (e) {
        if (e.matches && menu.classList.contains('is-open')) setOpen(false);
      };
      if (desktopQuery.addEventListener) desktopQuery.addEventListener('change', onDesktop);
      else if (desktopQuery.addListener) desktopQuery.addListener(onDesktop);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var currentMode = getStoredMode();
    applyTheme(currentMode, false);
    initMobileNav();

    document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
      button.addEventListener('click', function () {
        var mode = document.documentElement.getAttribute('data-theme-mode') || 'auto';
        var nextIndex = (MODES.indexOf(mode) + 1) % MODES.length;
        applyTheme(MODES[nextIndex], true);
      });
    });

    if (window.matchMedia) {
      var mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      var onChange = function () {
        if ((document.documentElement.getAttribute('data-theme-mode') || 'auto') === 'auto') {
          applyTheme('auto', false);
        }
      };
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener('change', onChange);
      } else if (mediaQuery.addListener) {
        mediaQuery.addListener(onChange);
      }
    }
  });
})();
