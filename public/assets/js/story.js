// The Story page: chapters reveal as they scroll into view, a thin bar shows reading progress.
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

const bar = document.getElementById('progress');
function progress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
}
addEventListener('scroll', progress, { passive: true });
addEventListener('resize', progress);
progress();
