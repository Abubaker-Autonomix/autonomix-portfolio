(function () {
  'use strict';

  const marquee = document.querySelector('#team .team-marquee');
  const track = marquee ? marquee.querySelector('.team-marquee-track') : null;
  if (!marquee || !track) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SPEED = 120;
  let paused = false;
  let touchTimer = null;
  let rafId = null;
  let lastTime = null;

  function wrapScroll() {
    const half = track.scrollWidth / 2;
    if (half <= 0) return;
    if (marquee.scrollLeft >= half) {
      marquee.scrollLeft -= half;
    } else if (marquee.scrollLeft <= 0) {
      marquee.scrollLeft += half;
    }
  }

  function tick(now) {
    if (lastTime === null) lastTime = now;
    const deltaSeconds = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;

    if (!paused && !prefersReduced) {
      marquee.scrollLeft += SPEED * deltaSeconds;
      wrapScroll();
    }
    rafId = window.requestAnimationFrame(tick);
  }

  marquee.addEventListener('mouseenter', function () { paused = true; });
  marquee.addEventListener('mouseleave', function () { paused = false; });
  marquee.addEventListener('focusin', function () { paused = true; });
  marquee.addEventListener('focusout', function () { paused = false; });

  marquee.addEventListener('wheel', function (e) {
    if (e.deltaY === 0 && e.deltaX === 0) return;
    e.preventDefault();
    marquee.scrollLeft += e.deltaY + e.deltaX;
    wrapScroll();
  }, { passive: false });

  marquee.addEventListener('touchstart', function () {
    paused = true;
    window.clearTimeout(touchTimer);
  }, { passive: true });

  marquee.addEventListener('touchend', function () {
    window.clearTimeout(touchTimer);
    touchTimer = window.setTimeout(function () {
      paused = false;
    }, 2000);
  }, { passive: true });

  marquee.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      marquee.scrollLeft += 120;
      wrapScroll();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      marquee.scrollLeft -= 120;
      wrapScroll();
    }
  });

  if (!prefersReduced) {
    rafId = window.requestAnimationFrame(tick);
  }
})();
