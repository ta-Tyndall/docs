(function () {
  'use strict';

  /**
   * 宣传视频控制器
   * 播放失败时在封面区域给出可见提示，同时保留原生控制器与字幕能力。
   */
  function initVideo() {
    const video = document.querySelector('[data-video-player]');
    const frame = document.querySelector('[data-video-frame]');
    const trigger = document.querySelector('[data-video-trigger]');
    const videoStatus = document.querySelector('[data-video-status]');

    if (!video || !frame || !trigger) return;

    const setStatus = (message) => {
      if (!videoStatus) return;
      videoStatus.textContent = message;
    };

    const setBusy = (busy) => {
      frame.setAttribute('aria-busy', String(busy));
    };

    const revealPoster = () => {
      frame.classList.remove('is-playing');
      setBusy(false);
    };

    const playVideo = async () => {
      try {
        setBusy(true);
        setStatus('宣传片正在载入…');
        frame.classList.add('is-playing');
        video.controls = true;
        await video.play();
        video.focus({ preventScroll: true });
      } catch (error) {
        revealPoster();
        setStatus('宣传片暂时无法播放，请确认本地视频文件可访问。');
        console.warn('宣传视频未能播放：', error);
      }
    };

    const handleFailure = () => {
      revealPoster();
      setStatus('宣传片载入失败，请检查 assets/video/promo.mp4。');
    };

    trigger.addEventListener('click', playVideo);
    video.addEventListener('playing', () => {
      setBusy(false);
      setStatus('');
    });
    video.addEventListener('error', handleFailure);
    video.addEventListener('ended', () => {
      video.currentTime = 0;
      revealPoster();
      setStatus('宣传片播放结束。');
    });

    video.addEventListener('play', () => frame.classList.add('is-playing'));
    video.addEventListener('pause', () => setBusy(false));
  }

  window.Shuyun = window.Shuyun || {};
  window.Shuyun.initVideo = initVideo;
})();
