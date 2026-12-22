// Header logo burst: the orange starburst behind the "A" turns and breathes with the scroll position.
// Only the burst moves (transform: rotate + scale); the logo itself never does. Isolated IIFE, no globals.
(function () {
  'use strict';
  const burst = document.querySelector('.logo-burst');
  if (!burst) return;
  // prefers-reduced-motion: the burst stays where the CSS puts it, static
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const EASE = 0.12;
  const targetAngle = () => window.scrollY * 0.35;                                   // degrees: clockwise down, counter-clockwise up
  const targetScale = () => 1 + 0.06 * (1 + Math.sin(window.scrollY * 0.006));        // 1 to about 1.12

  let angle = targetAngle(), scale = targetScale(), raf = 0, running = false;
  const apply = () => { burst.style.transform = 'rotate(' + angle.toFixed(2) + 'deg) scale(' + scale.toFixed(4) + ')'; };

  function frame() {
    const ta = targetAngle(), ts = targetScale();
    angle += (ta - angle) * EASE;
    scale += (ts - scale) * EASE;
    if (Math.abs(ta - angle) < 0.01 && Math.abs(ts - scale) < 0.0005) { // settled: snap to the target and stop the loop
      angle = ta; scale = ts; apply(); running = false; raf = 0;
      return;
    }
    apply();
    raf = requestAnimationFrame(frame);
  }
  function onScroll() {
    if (running) return;
    running = true;
    raf = requestAnimationFrame(frame);
  }

  apply();
  addEventListener('scroll', onScroll, { passive: true });
  // clean up when the page goes away
  addEventListener('pagehide', function cleanup() {
    removeEventListener('scroll', onScroll);
    removeEventListener('pagehide', cleanup);
    if (raf) cancelAnimationFrame(raf);
    running = false;
  });
})();
