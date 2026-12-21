// Intro screen: runs on every full load. After HOLD the panel slides up. Esc or Enter skips it.
(function () {
  'use strict';

  const HOLD = 1700; // ms the intro stays fully visible
  const EXIT = 600;  // ms of the curtain slide (keep in sync with intro.css)

  const root = document.documentElement;
  const el = document.getElementById('intro-screen');
  if (!el) { root.classList.remove('is-intro'); return; }

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // a refresh always starts at the hero: the head script switched scroll restoration off for it, and the top is forced again
  // while the intro plays, when it ends and shortly after (some browsers restore the old position late)
  let isReload = false;
  try { const nv = performance.getEntriesByType('navigation')[0]; isReload = !!(nv && nv.type === 'reload'); } catch (e) { /* ignore */ }
  const toTop = () => scrollTo({ top: 0, left: 0, behavior: 'instant' });
  if (isReload) { toTop(); addEventListener('load', toTop); }
  const word = el.querySelector('.intro-word');

  let done = false, exiting = false;

  function finish() {
    if (done) return;
    done = true;
    el.remove();
    root.classList.remove('is-intro');
    if ('scrollRestoration' in history) history.scrollRestoration = 'auto'; // back/forward restore the scroll as usual again
    if (isReload) { toTop(); setTimeout(toTop, 120); setTimeout(toTop, 500); }
    document.dispatchEvent(new CustomEvent('intro:done'));
    if (location.hash.length > 1) { // landed on /#section: jump there, no animation
      try { const t = document.querySelector(location.hash); if (t) t.scrollIntoView({ behavior: 'instant', block: 'start' }); } catch (e) { /* bad hash */ }
    }
  }

  function exit() {
    if (exiting || done) return;
    exiting = true;
    el.classList.add('intro-exit');
    setTimeout(finish, (reduce ? 250 : EXIT) + 40);
  }

  // letters rise one after another (40 ms apart)
  [...word.textContent].forEach((c, i) => {
    const s = document.createElement('span');
    s.className = 'intro-ch';
    s.style.setProperty('--i', i);
    s.textContent = c === ' ' ? '\u00A0' : c;
    word.appendChild(s);
  });
  word.firstChild && word.firstChild.nodeType === 3 && word.removeChild(word.firstChild);

  // the welcome line: every word slides up out of its own mask (words inside <em> keep the accent colour)
  const welcome = el.querySelector('.intro-welcome');
  if (welcome) {
    let wi = 0;
    const build = (node, into) => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach(t => {
          if (!t) return;
          if (/^\s+$/.test(t)) { into.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'intro-w';
          const i = document.createElement('span'); i.className = 'intro-wi'; i.style.setProperty('--i', wi++); i.textContent = t;
          w.appendChild(i); into.appendChild(w);
        });
      } else if (n.nodeType === 1) { const c = n.cloneNode(false); into.appendChild(c); build(n, c); }
    });
    const out = document.createElement('p'); out.className = welcome.className;
    build(welcome, out);
    welcome.replaceWith(out);
  }

  // start once the logo is decoded and the name font is ready (at most 600 ms), so nothing pops in half-way
  function begin() {
    if (done || exiting || el.classList.contains('intro-play')) return;
    el.classList.add('intro-play');
    if (reduce) {
      setTimeout(exit, 600);
    } else {
      setTimeout(exit, HOLD);
    }
  }
  const logo = el.querySelector('.intro-logo');
  const ready = [
    logo && logo.decode ? logo.decode().catch(() => {}) : null,
    document.fonts && document.fonts.load ? document.fonts.load('1em "Playfair Display"').catch(() => {}) : null
  ].filter(Boolean);
  Promise.race([Promise.all(ready), new Promise(r => setTimeout(r, 600))]).then(begin);

  document.addEventListener('keydown', e => { if (!done && (e.key === 'Escape' || e.key === 'Enter')) exit(); });
  // coming back with the browser's Back/Forward (page restored from cache): no replay
  addEventListener('pageshow', e => { if (e.persisted) finish(); });
  // safety net: never leave the site stuck behind the intro
  setTimeout(finish, HOLD + EXIT + 1500);
})();
