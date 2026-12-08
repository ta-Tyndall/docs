(function () {
  'use strict';

  /**
   * 水墨轮播控制器
   * 支持自动播放、指示器、前后切换、键盘、触摸、暂停原因合并与减少动态偏好。
   */
  function initCarousel() {
    const root = document.querySelector('[data-carousel]');
    if (!root) return;

    const slides = Array.from(root.querySelectorAll('[data-slide]'));
    const indicators = Array.from(root.querySelectorAll('[data-carousel-indicator]'));
    const previousButton = root.querySelector('[data-carousel-prev]');
    const nextButton = root.querySelector('[data-carousel-next]');
    const status = root.querySelector('[data-carousel-status]');
    const delay = Number(root.dataset.autoplay) || 7000;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (slides.length < 2) return;

    let currentIndex = Math.max(0, slides.findIndex((slide) => slide.classList.contains('is-active')));
    let timer = 0;
    let pointerStartX = null;
    const pauseReasons = new Set();

    root.style.setProperty('--carousel-duration', `${delay}ms`);

    const slideLabel = (index) => {
      const label = indicators[index]?.getAttribute('aria-label') || `第 ${index + 1} 张`;
      return label.replace(/^显示/, '');
    };

    const clearTimer = () => {
      window.clearTimeout(timer);
      timer = 0;
    };

    const restartProgress = () => {
      root.classList.remove('is-running');
      void root.offsetWidth;
      root.classList.add('is-running');
    };

    const scheduleNext = () => {
      clearTimer();
      if (reduceMotion || pauseReasons.size > 0 || document.hidden) {
        root.classList.remove('is-running');
        return;
      }

      restartProgress();
      timer = window.setTimeout(() => showSlide(currentIndex + 1), delay);
    };

    const setPause = (reason, active) => {
      if (active) pauseReasons.add(reason);
      else pauseReasons.delete(reason);
      scheduleNext();
    };

    const showSlide = (index, options = {}) => {
      const nextIndex = (index + slides.length) % slides.length;
      currentIndex = nextIndex;

      slides.forEach((slide, slideIndex) => {
        const active = slideIndex === nextIndex;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', String(!active));
        slide.inert = !active;
      });

      indicators.forEach((indicator, indicatorIndex) => {
        const active = indicatorIndex === nextIndex;
        indicator.setAttribute('aria-current', String(active));
        indicator.setAttribute('aria-pressed', String(active));
      });

      if (status) {
        status.textContent = `第 ${nextIndex + 1} 张，共 ${slides.length} 张：${slideLabel(nextIndex)}`;
      }

      if (options.announceLive === false) status?.setAttribute('aria-live', 'off');
      else status?.setAttribute('aria-live', 'polite');

      scheduleNext();
    };

    const goPrevious = () => showSlide(currentIndex - 1);
    const goNext = () => showSlide(currentIndex + 1);

    previousButton?.addEventListener('click', goPrevious);
    nextButton?.addEventListener('click', goNext);

    indicators.forEach((indicator, index) => {
      indicator.addEventListener('click', () => showSlide(index));
    });

    root.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrevious();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      } else if (event.key === 'Home') {
        event.preventDefault();
        showSlide(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        showSlide(slides.length - 1);
      }
    });

    root.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') setPause('hover', true);
    });
    root.addEventListener('pointerleave', (event) => {
      if (event.pointerType === 'mouse') setPause('hover', false);
    });

    root.addEventListener('focusin', () => setPause('focus', true));
    root.addEventListener('focusout', (event) => {
      if (!root.contains(event.relatedTarget)) setPause('focus', false);
    });

    root.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse') return;
      pointerStartX = event.clientX;
    });

    root.addEventListener('pointerup', (event) => {
      if (pointerStartX === null) return;
      const distance = event.clientX - pointerStartX;
      pointerStartX = null;
      if (Math.abs(distance) < 48) return;
      distance > 0 ? goPrevious() : goNext();
    });

    root.addEventListener('pointercancel', () => {
      pointerStartX = null;
    });

    document.addEventListener('visibilitychange', () => {
      setPause('hidden', document.hidden);
    });

    showSlide(currentIndex);
  }

  window.Shuyun = window.Shuyun || {};
  window.Shuyun.initCarousel = initCarousel;
})();
