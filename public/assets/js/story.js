// The story on the About me page: chapters reveal as they scroll into view, a thin bar shows reading progress.
// Wrapped in a function because main.js runs on the same page.
(function () {
  document.documentElement.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const chapters = [...document.querySelectorAll('.sx-chap')];
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });
    chapters.forEach(c => io.observe(c));
  } else {
    chapters.forEach(c => c.classList.add('in'));
  }

  // the chapter nearest the middle of the screen is "active"; the others are softly blurred (see story.css)
  function markActive() {
    const mid = innerHeight * 0.5;
    let best = null, bestD = Infinity;
    chapters.forEach(c => { const b = c.getBoundingClientRect(); const d = Math.abs(b.top + b.height / 2 - mid); if (d < bestD) { bestD = d; best = c; } });
    chapters.forEach(c => c.classList.toggle('is-active', c === best));
  }
  addEventListener('scroll', markActive, { passive: true });
  addEventListener('resize', markActive);
  markActive();

  const bar = document.getElementById('progress');
  function progress() {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  }
  addEventListener('scroll', progress, { passive: true });
  addEventListener('resize', progress);
  progress();
})();
