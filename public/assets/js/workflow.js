(function () {
  'use strict';

  const section = document.getElementById('process');
  if (!section) return;

  const steps = Array.from(section.querySelectorAll('.step'));
  const cards = Array.from(section.querySelectorAll('.wf-card'));
  if (steps.length === 0) return;

  section.classList.add('wf-js');

  steps.forEach(function (step, idx) {
    step.style.setProperty('--wf-i', String(idx));
    if (!step.querySelector('.wf-dot')) {
      const dot = document.createElement('i');
      dot.className = 'wf-dot';
      dot.setAttribute('aria-hidden', 'true');
      step.appendChild(dot);
    }
  });

  // Preload optional workflow images without console error spam
  section.querySelectorAll('.wf-img').forEach(function (img) {
    const src = img.getAttribute('data-src');
    if (!src) return;
    const loader = new Image();
    loader.onload = function () {
      img.src = src;
      img.removeAttribute('hidden');
      const back = img.closest('.wf-back');
      if (back) back.classList.add('has-img');
    };
    loader.onerror = function () {
      // Keep placeholder silently
    };
    loader.src = src;
  });

  function setFlipped(card, state) {
    cards.forEach(function (c) {
      const next = c === card ? state : false;
      c.classList.toggle('is-flipped', next);
      c.setAttribute('aria-pressed', next ? 'true' : 'false');
    });
  }

  cards.forEach(function (card) {
    card.addEventListener('click', function () {
      if (!section.classList.contains('wf-ready')) return;
      const isFlipped = card.classList.contains('is-flipped');
      setFlipped(card, !isFlipped);
    });

    card.addEventListener('keydown', function (e) {
      if (!section.classList.contains('wf-ready')) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const isFlipped = card.classList.contains('is-flipped');
        setFlipped(card, !isFlipped);
      } else if (e.key === 'Escape') {
        setFlipped(null, false);
      }
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('#process .wf-card')) {
      setFlipped(null, false);
    }
  });

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const READY_DELAY = prefersReduced ? 160 : 2900;

  function markReady() {
    window.setTimeout(function () {
      section.classList.add('wf-ready');
    }, READY_DELAY);
  }

  if (!('IntersectionObserver' in window)) {
    section.classList.add('wf-in', 'wf-ready');
    return;
  }

  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      section.classList.add('wf-in');
      io.unobserve(section);
      markReady();
    });
  }, { threshold: 0.2 });

  io.observe(section);
})();
