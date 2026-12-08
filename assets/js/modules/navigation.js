(function () {
  'use strict';

  /**
   * 移动端导航与滚动页头
   * 负责菜单开合、焦点陷阱、Esc/遮罩关闭、断点复位与背景滚动锁定。
   */
  function initNavigation() {
    const navRoots = document.querySelectorAll('[data-mobile-nav]');
    const desktopQuery = window.matchMedia('(min-width: 901px)');
    const inertTargets = document.querySelectorAll('main, body > footer, .travel-dock');

    navRoots.forEach((root) => {
      const toggle = root.querySelector('[data-nav-toggle]');
      const nav = root.querySelector('nav');
      const links = nav ? Array.from(nav.querySelectorAll('a[href]')) : [];
      const firstLink = links[0];
      if (!toggle || !nav) return;

      const setOpen = (open, restoreFocus = false) => {
        const wasOpen = root.classList.contains('is-nav-open');
        if (wasOpen === open) return;

        root.classList.toggle('is-nav-open', open);
        document.documentElement.classList.toggle('nav-open', open);
        document.body.classList.toggle('nav-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');

        inertTargets.forEach((target) => {
          target.inert = open;
        });

        if (open) {
          window.setTimeout(() => firstLink?.focus(), 220);
        } else {
          if (restoreFocus) toggle.focus();
        }
      };

      toggle.addEventListener('click', () => {
        setOpen(!root.classList.contains('is-nav-open'));
      });

      links.forEach((link) => {
        link.addEventListener('click', () => setOpen(false));
      });

      // 全屏菜单的留白区域也可点击关闭，满足“点击外部关闭”的触控习惯。
      nav.addEventListener('click', (event) => {
        if (event.target === nav && root.classList.contains('is-nav-open')) {
          setOpen(false, true);
        }
      });

      document.addEventListener('keydown', (event) => {
        if (!root.classList.contains('is-nav-open')) return;

        if (event.key === 'Escape') {
          event.preventDefault();
          setOpen(false, true);
          return;
        }

        if (event.key !== 'Tab') return;
        const focusable = [toggle, ...links].filter((item) => item && !item.hidden);
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      });

      document.addEventListener('click', (event) => {
        if (root.classList.contains('is-nav-open') && !root.contains(event.target)) {
          setOpen(false, true);
        }
      });

      desktopQuery.addEventListener('change', (event) => {
        if (event.matches && root.classList.contains('is-nav-open')) {
          setOpen(false, true);
        }
      });
    });

    const headers = document.querySelectorAll('[data-site-header]');
    if (!headers.length) return;

    let ticking = false;
    const updateHeaders = () => {
      headers.forEach((header) => {
        header.classList.toggle('is-scrolled', window.scrollY > 28);
      });
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateHeaders);
    };

    updateHeaders();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  window.Shuyun = window.Shuyun || {};
  window.Shuyun.initNavigation = initNavigation;
})();
