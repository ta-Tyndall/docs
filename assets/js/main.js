/**
 * 蜀韵·成都｜入口脚本
 * 使用 defer 经典脚本按顺序加载各交互模块，页面统一通过本地 HTTP 服务访问。
 */
(function () {
  'use strict';

  var start = function () {
    document.documentElement.classList.remove('no-js');

    var app = window.Shuyun;
    if (!app) return;

    app.initNavigation();
    app.initReveal();
    app.initCarousel();
    app.initVideo();
    app.initInkCanvas();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
