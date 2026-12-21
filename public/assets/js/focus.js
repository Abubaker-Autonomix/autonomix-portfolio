// Depth blur for the two 3D rings (hero cards and pricing cards). Isolated IIFE, no globals.
(function () {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // The two 3D rings (hero cards, pricing cards): cards turned away from you are blurred, the one facing you is sharp.
  //    The ring's angle is read from the transform the site already sets on the turning element each frame.
  if (reduce) return;
  function depth(spin, cardSel, getStep, k) {
    if (!spin) return;
    const angleOf = () => { const m = /rotateY\((-?[\d.]+)deg\)/.exec(spin.style.transform || ''); return m ? parseFloat(m[1]) : null; };
    (function frame() {
      const a = angleOf(); // null while the ring is flat (small screens)
      const step = getStep();
      spin.querySelectorAll(cardSel).forEach((c, i) => {
        let b = 0;
        if (a !== null && step) b = (1 - Math.cos((i * step + a) * Math.PI / 180)) * k;
        c.style.setProperty('--blur', b.toFixed(2) + 'px');
      });
      requestAnimationFrame(frame);
    })();
  }
  depth(document.querySelector('.stack .spin'), '.card', () => 45, 2);
  const stage = document.querySelector('.plans');
  if (stage) {
    depth(stage.querySelector('.p-spin') || stage, '.p-card', () => parseFloat(stage.style.getPropertyValue('--step-deg')) || 0, 1.6);
  }
})();
