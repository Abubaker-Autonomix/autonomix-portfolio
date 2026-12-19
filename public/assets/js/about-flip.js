(function () {
  'use strict';

  const card = document.querySelector('#team .af-card');
  if (!card) return;

  const back = card.querySelector('.af-back');
  const signReal = card.querySelector('.af-sign-real');

  if (signReal) {
    const pngSrc = signReal.getAttribute('data-src');
    const svgSrc = signReal.getAttribute('data-src-svg');

    function tryLoad(src, onFail) {
      if (!src) {
        if (onFail) onFail();
        return;
      }
      const loader = new Image();
      loader.onload = function () {
        const absUrl = new URL(src, location.href).href;
        signReal.style.setProperty('--af-sign-url', 'url("' + absUrl + '")');
        signReal.removeAttribute('hidden');
        if (back) back.classList.add('has-img');
      };
      loader.onerror = function () {
        if (onFail) onFail();
      };
      loader.src = src;
    }

    tryLoad(pngSrc, function () {
      tryLoad(svgSrc, null);
    });
  }

  function setFlipped(state) {
    card.classList.toggle('is-flipped', state);
    card.setAttribute('aria-pressed', state ? 'true' : 'false');
  }

  card.addEventListener('click', function () {
    if (!card.classList.contains('af-ready')) return;
    setFlipped(!card.classList.contains('is-flipped'));
  });

  card.addEventListener('keydown', function (e) {
    if (!card.classList.contains('af-ready')) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setFlipped(!card.classList.contains('is-flipped'));
    } else if (e.key === 'Escape') {
      setFlipped(false);
    }
  });

  document.addEventListener('click', function (e) {
    if (!card.contains(e.target)) {
      setFlipped(false);
    }
  });

  window.setTimeout(function () {
    card.classList.add('af-ready');
  }, 1400);
})();
