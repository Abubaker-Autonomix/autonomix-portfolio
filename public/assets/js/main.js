const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const lerp = (a, b, t) => a + (b - a) * t;

// ---------- Menu overlay ----------
const menuBtn = document.getElementById('menuBtn');
const overlay = document.getElementById('overlay');
const pageEl = document.getElementById('page');
overlay.querySelectorAll('a').forEach((a, i) => a.style.setProperty('--i', i));
function setMenu(open) {
  if (open === overlay.classList.contains('open')) return;
  // pivot the page around the bottom-left corner of what the visitor is looking at right now
  if (open) {
    pageEl.style.transformOrigin = `0px ${scrollY + innerHeight}px`;
    // the logo falls from the top-left and lands in the bottom-right corner (CSS scales it 1.7x)
    const nav = document.querySelector('.nav'), logo = nav.querySelector('.logo');
    // the header may be slid away from scrolling down: bring it back instantly before measuring
    nav.style.transition = 'none'; nav.classList.remove('hide'); void nav.offsetHeight; nav.style.transition = '';
    const r = logo.getBoundingClientRect(), pad = parseFloat(getComputedStyle(nav).paddingLeft);
    logo.style.setProperty('--lx', `${document.documentElement.clientWidth - pad - r.width * 1.7 - r.left}px`);
    logo.style.setProperty('--ly', `${innerHeight - pad - r.height * 1.7 - r.top}px`);
  }
  document.documentElement.classList.toggle('menu-open', open);
  overlay.classList.toggle('open', open);
  menuBtn.textContent = open ? 'Close' : 'Menu';
  menuBtn.setAttribute('aria-expanded', open);
}
menuBtn.addEventListener('click', () => setMenu(!overlay.classList.contains('open')));
// choosing a link: the page swings back first, then scrolls to the section
overlay.querySelectorAll('a').forEach(a => a.addEventListener('click', e => {
  if (!a.getAttribute('href').startsWith('#')) return; // links to other pages just navigate
  e.preventDefault();
  const target = document.querySelector(a.getAttribute('href'));
  setMenu(false);
  setTimeout(() => target && target.scrollIntoView(), 1000);
}));
// the logo, while it sits in the corner, also closes the menu
document.querySelector('.nav .logo').addEventListener('click', e => {
  if (overlay.classList.contains('open')) { e.preventDefault(); setMenu(false); }
});
// clicking the tilted page also closes the menu
pageEl.addEventListener('click', e => {
  if (overlay.classList.contains('open')) { e.preventDefault(); e.stopPropagation(); setMenu(false); }
}, true);
document.addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

// Hover reveal: the role letters spread across the name; a circle around the cursor swaps the name for the role
function revealRole(h) {
  const skill = h.querySelector('.skill');
  if (!skill) return;
  'Agentic AI Developer'.split('').forEach(ch => { const s = document.createElement('span'); s.textContent = ch === ' ' ? '\u00A0' : ch; skill.appendChild(s); });
  h.addEventListener('mousemove', e => { const r = h.getBoundingClientRect(); h.style.setProperty('--x', (e.clientX - r.left) + 'px'); h.style.setProperty('--y', (e.clientY - r.top) + 'px'); });
  h.addEventListener('mouseenter', () => h.classList.add('active'));
  h.addEventListener('mouseleave', () => h.classList.remove('active'));
}

// ---------- Hero wordmark: letters rise in ----------
(function () {
  const h = document.querySelector('.wordmark');
  let i = 0; // letters in the first name and the surname (.sur) all rise in one sequence
  const texts = [];
  const tw = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
  while (tw.nextNode()) texts.push(tw.currentNode);
  texts.forEach(node => {
    const frag = document.createDocumentFragment();
    [...node.textContent].forEach(c => {
      const w = document.createElement('span'); w.className = 'ch-wrap';
      const s = document.createElement('span'); s.className = 'ch'; s.style.setProperty('--i', i++); s.textContent = c === ' ' ? '\u00A0' : c;
      w.appendChild(s); frag.appendChild(w);
    });
    node.parentNode.replaceChild(frag, node);
  });
  h.setAttribute('aria-label', 'Abubaker Maqsood');

  revealRole(h);
})();

// ---------- Headings: word-by-word reveal ----------
function splitWords(el) {
  let i = 0;
  (function walk(parent) {
    [...parent.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(t => {
          if (!t) return;
          if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w';
          const s = document.createElement('span'); s.className = 'wi'; s.style.setProperty('--i', i++); s.textContent = t;
          w.appendChild(s); frag.appendChild(w);
        });
        parent.replaceChild(frag, n);
      } else if (n.nodeType === 1) walk(n);
    });
  })(el);
  el.classList.add('split');
}
document.querySelectorAll('.intro h2, .sec-head:not(.price-head) h2, .team h2, .note h3, .big-label').forEach(h => {
  splitWords(h);
  h.closest('.reveal')?.classList.add('in'); // avoid double fade on the parent
  if (h.matches('.intro h2')) { h.classList.remove('split'); h.classList.add('scrub'); } // scroll-scrubbed instead
});

// ---------- Footer wordmark: letters rise when it scrolls into view ----------
(function () {
  const el = document.querySelector('.foot-word');
  const base = el.querySelector('.base') || el;
  const frag = document.createDocumentFragment();
  [...base.textContent].forEach((c, i) => {
    const w = document.createElement('span'); w.className = 'ch-wrap';
    const s = document.createElement('span'); s.className = 'ch'; s.style.setProperty('--i', i); s.textContent = c === ' ' ? '\u00A0' : c;
    w.appendChild(s); frag.appendChild(w);
  });
  base.textContent = ''; base.appendChild(frag);
  el.setAttribute('aria-label', 'Abubaker Maqsood');
  revealRole(el);
})();

// ---------- Numbers: pinned section, the big digit rolls to the next value as you scroll ----------
(function () {
  const sec = document.getElementById('numbers');
  const vals = sec.dataset.values.split(',').map(v => v.trim());
  const items = [...sec.querySelectorAll('.num-item')];
  const dots = [...sec.querySelectorAll('.num-dots i')];
  const imgs = (sec.dataset.images || '').split(',').filter(Boolean); // photo shown inside the digit for each stat
  const bigA = sec.querySelector('.big');
  const firstStrip = bigA.querySelector('.strip');
  const stripVals = ['0', ...vals];
  stripVals.forEach(v => {
    const s = document.createElement('span');
    if (v.endsWith('+')) {
      s.append(v.slice(0, -1));
      const p = document.createElement('small');
      p.className = 'plus';
      p.textContent = '+';
      s.appendChild(p);
    } else {
      s.textContent = v;
    }
    firstStrip.appendChild(s);
  });
  // Two identical layers stacked: the photo inside the digit cross-fades from one layer to the other
  const bigB = bigA.cloneNode(true);
  bigA.parentNode.appendChild(bigB);
  const layers = [bigA, bigB], strips = layers.map(l => l.querySelector('.strip'));
  const sizes = (sec.dataset.size || '').split(',');   // per-photo background-size  (e.g. "cover")
  const poss = (sec.dataset.pos || '').split(',');     // per-photo background-position (e.g. "center 20%")
  const url = p => `url("${new URL(p, location.href).href}")`; // absolute, so it doesn't resolve from the CSS folder
  const setImg = (strip, n) => {
    strip.style.setProperty('--img', url(imgs[n]));
    strip.style.setProperty('--size', (sizes[n] || 'cover').trim());
    strip.style.setProperty('--pos', (poss[n] || 'center').trim());
  };
  let front = 0, shownImg = -1, cur = -2;
  function show(i) {
    if (i === cur) return; cur = i;
    const idx = Math.max(0, i);
    items.forEach((el, n) => el.classList.toggle('on', n === idx));
    dots.forEach((d, n) => d.classList.toggle('on', i >= 0 && n <= i));
    if (imgs[idx] && idx !== shownImg) {
      if (shownImg < 0) { setImg(strips[0], idx); layers[0].classList.add('front'); }
      else {
        const next = 1 - front;
        setImg(strips[next], idx);
        layers[next].classList.add('front'); layers[front].classList.remove('front'); front = next;
      }
      shownImg = idx;
    }
    const t = i < 0 ? 'translateY(0)' : `translateY(-${((i + 1) * 100) / stripVals.length}%)`; // digit 0 until the section is reached
    strips.forEach(s => { s.style.transform = t; });
  }
  function update() {
    const r = sec.getBoundingClientRect();
    const total = sec.offsetHeight - innerHeight;
    const p = Math.max(0, Math.min(1, -r.top / total));
    const entered = r.top < innerHeight * 0.4;
    show(entered ? Math.min(items.length - 1, Math.floor(p * items.length)) : -1);
  }
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
})();

// ---------- Scroll reveal ----------
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('in');
    io.unobserve(en.target);
  });
}, { threshold: 0.18 });
document.querySelectorAll('.reveal, .split, .foot-word').forEach(el => io.observe(el));

// ---------- Services: the row nearest the middle of the screen is "on" ----------
const svcRows = [...document.querySelectorAll('.svc')];
function markActiveService() {
  const mid = innerHeight * 0.5;
  let best = null, bestD = Infinity;
  svcRows.forEach(r => {
    const b = r.getBoundingClientRect();
    const d = Math.abs(b.top + b.height / 2 - mid);
    if (d < bestD) { bestD = d; best = r; }
  });
  svcRows.forEach(r => r.classList.toggle('on', r === best && bestD < innerHeight * 0.45));
}
addEventListener('scroll', markActiveService, { passive: true });
addEventListener('resize', markActiveService);
markActiveService();

// ---------- Header hides on scroll down, returns on scroll up ----------
const navEl = document.querySelector('.nav');
let lastNavY = scrollY;
addEventListener('scroll', () => {
  const y = scrollY, dy = y - lastNavY;
  if (Math.abs(dy) > 6) {
    navEl.classList.toggle('hide', dy > 0 && y > 200 && !overlay.classList.contains('open'));
    lastNavY = y;
  }
}, { passive: true });
// Awards rows: staggered fade-up
document.querySelectorAll('.awards li').forEach((li, i) => {
  li.classList.add('row');
  li.style.transitionDelay = `0s,0s,${i * 0.08}s,${i * 0.08}s`;
  io.observe(li);
});

// ---------- Testimonial slider ----------
const quotes = [...document.querySelectorAll('#slider blockquote')];
const dots = document.getElementById('dots');
let cur = 0, timer;
quotes.forEach((_, i) => {
  const b = document.createElement('button');
  b.setAttribute('aria-label', 'Testimonial ' + (i + 1));
  b.onclick = () => { show(i); restart(); };
  dots.appendChild(b);
});
function show(i) {
  cur = i;
  quotes.forEach((q, n) => q.classList.toggle('active', n === i));
  [...dots.children].forEach((d, n) => d.classList.toggle('on', n === i));
}
function restart() { clearInterval(timer); timer = setInterval(() => show((cur + 1) % quotes.length), 5500); }
show(0); restart();

// ---------- Pricing toggle ----------
document.querySelectorAll('#toggle button').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('#toggle button').forEach(b => b.classList.toggle('on', b === btn));
  const key = btn.dataset.mode === 'yearly' ? 'y' : 'm';
  document.querySelectorAll('.price span').forEach(s => s.textContent = s.dataset[key]);
}));

if (!reduce) {
  // ---------- Marquee: auto-scroll that reacts to scroll velocity ----------
  const track = document.querySelector('.track');
  let mx = 0, lastY = scrollY, vel = 0;
  (function loop() {
    const dy = scrollY - lastY; lastY = scrollY;
    vel = lerp(vel, dy, 0.1);
    mx -= 1.2 + Math.abs(vel) * 0.6;
    const half = track.scrollWidth / 2;
    if (-mx >= half) mx += half;
    track.style.transform = `translate3d(${mx}px,0,0) skewX(${Math.max(-8, Math.min(8, -vel * 0.4))}deg)`;
    requestAnimationFrame(loop);
  })();

  // ---------- Parallax ----------
  const par = [
    ['.stack', -0.12], ['.p1', -0.06], ['.p2', 0.06], ['.note', -0.04], ['.wordmark', 0.08], ['.foot-word', -0.05]
  ].map(([s, k]) => [document.querySelector(s), k, s]).filter(p => p[0]);
  function parallax() {
    const vh = innerHeight;
    par.forEach(([el, k]) => {
      const r = el.getBoundingClientRect();
      const mid = r.top + r.height / 2 - vh / 2;
      if (r.bottom < -200 || r.top > vh + 200) return;
      el.style.transform = `translate3d(0,${mid * k}px,0)`;
    });
  }
  const stackEl = document.querySelector('.stack');
  const scrubH = document.querySelector('.intro h2.scrub');
  const scrubWords = scrubH ? [...scrubH.querySelectorAll('.wi')] : [];
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const scatter = scrubWords.map(() => ({ x: (rnd() - .5) * 560, y: 140 + rnd() * 280, r: (rnd() - .5) * 26 }));
  const clamp01 = v => Math.max(0, Math.min(1, v));
  function scrollFx() {
    // hero cards fan out wider as you scroll away from the top
    stackEl.style.setProperty('--p', clamp01(scrollY / (innerHeight * 0.9)).toFixed(3));
    // headline words fly in from scattered positions and settle (scroll-scrubbed)
    if (scrubH) {
      const r = scrubH.getBoundingClientRect(), vh = innerHeight;
      const p = clamp01((vh * 0.95 - r.top) / (vh * 0.6));
      scrubWords.forEach((w, i) => {
        const lp = clamp01(p * 1.5 - (i / scrubWords.length) * 0.5);
        const e = 1 - Math.pow(1 - lp, 3), k = 1 - e, s = scatter[i];
        w.style.transform = `translate3d(${s.x * k}px,${s.y * k}px,0) rotate(${s.r * k}deg)`;
        w.style.opacity = e.toFixed(3);
      });
    }
  }
  addEventListener('scroll', () => { parallax(); scrollFx(); }, { passive: true });
  addEventListener('resize', scrollFx);
  parallax(); scrollFx();

  // ---------- Hero card stack follows the mouse ----------
  const stack = document.querySelector('.stack');
  addEventListener('mousemove', e => {
    const x = (e.clientX / innerWidth - .5) * 24, y = (e.clientY / innerHeight - .5) * 24;
    stack.style.translate = `${x}px ${y}px`;
  });

  // ---------- Magnetic buttons ----------
  if (fine) document.querySelectorAll('.btn, .menu-btn, .toggle button, .news button').forEach(b => {
    b.classList.add('mag');
    b.style.transition += (b.style.transition ? ',' : '') + 'translate .35s cubic-bezier(.2,.8,.2,1)';
    b.addEventListener('mousemove', e => {
      const r = b.getBoundingClientRect();
      b.style.translate = `${(e.clientX - r.left - r.width / 2) * .3}px ${(e.clientY - r.top - r.height / 2) * .4}px`;
    });
    b.addEventListener('mouseleave', () => b.style.translate = '0 0');
  });

  // ---------- Custom cursor ----------
  if (fine) {
    const cur = document.getElementById('cursor');
    document.documentElement.classList.add('has-cursor');
    let tx = 0, ty = 0, x = 0, y = 0;
    addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; cur.classList.add('on'); });
    document.addEventListener('mouseleave', () => cur.classList.remove('on'));
    document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,summary,.card,.plan,.svc,.awards li,select')));
    (function move() { x = lerp(x, tx, .2); y = lerp(y, ty, .2); cur.style.transform = `translate(${x}px,${y}px)`; requestAnimationFrame(move); })();
  }
}

// ---------- Smooth (inertial) wheel scrolling ----------
// Mouse wheel and trackpad only. Touch, keyboard, scrollbar drag and anchor links stay native.
if (!reduce && fine) {
  let target = scrollY, current = scrollY, running = false;
  const maxY = () => document.documentElement.scrollHeight - innerHeight;
  const clamp = v => Math.max(0, Math.min(maxY(), v));
  function step() {
    current = lerp(current, target, 0.1);
    if (Math.abs(target - current) < 0.5) { current = target; running = false; }
    scrollTo({ top: current, behavior: 'instant' });
    if (running) requestAnimationFrame(step);
  }
  addEventListener('wheel', e => {
    if (e.ctrlKey || overlay.classList.contains('open') || (e.target.closest && e.target.closest('select'))) return;
    e.preventDefault();
    target = clamp(target + e.deltaY * (e.deltaMode === 1 ? 32 : 1));
    if (!running) { running = true; current = scrollY; requestAnimationFrame(step); }
  }, { passive: false });
  // Keep in sync when something else moves the page (anchors, keyboard, scrollbar)
  addEventListener('scroll', () => { if (!running) target = current = scrollY; }, { passive: true });
}

// ---------- Hero 3D carousel ----------
(function () {
  const stack = document.querySelector('.stack');
  const cards = [...stack.querySelectorAll('.card')];
  // every card gets a front face and a back face, so the cards on the far side of the ring read correctly (not mirrored)
  cards.forEach(c => {
    const html = c.innerHTML;
    c.innerHTML = `<div class="face">${html}</div><div class="face back">${html}</div>`;
  });
  // size: 3 cards visible at once with gaps; radius chosen so neighbours (45 degrees apart) leave a gap
  const size = () => {
    const H = stack.offsetHeight, W = stack.offsetWidth;
    const h = Math.min(H * 0.78, W / 2.75 / 0.68), w = h * 0.68;
    stack.style.setProperty('--h', h + 'px');
    stack.style.setProperty('--w', w + 'px');
    stack.style.setProperty('--r', (w * 1.45) + 'px');
  };
  new ResizeObserver(size).observe(stack); size();
  // The turning is driven here (not by a CSS animation), same rules as the pricing ring:
  //  - by itself it turns slowly; while the cursor is on a card the ring stops with the nearest card facing you;
  //  - scrolling the wheel there brings the NEXT card (down) or the PREVIOUS card (up), one card per scroll step.
  const spinEl = stack.querySelector('.spin');
  const BASE_SPEED = 360 / 28, STEP = 45;      // degrees per second (one turn in 28 s) / degrees per card (8 cards)
  const heroNarrow = matchMedia('(max-width:860px)');
  let angle = 0, speed = BASE_SPEED, target = 0, holding = false, lastT = performance.now(), wheelAcc = 0, wheelLock = 0, lastWheel = 0;
  const snap = a => Math.round(a / STEP) * STEP;
  stack.addEventListener('mouseover', e => {
    const onCard = !!(e.target.closest && e.target.closest('.card'));
    if (onCard && !holding) { holding = true; target = snap(angle + speed * 0.25); }
    if (!onCard && holding) { holding = false; speed = 0; }
  });
  stack.addEventListener('mouseleave', () => { if (holding) { holding = false; speed = 0; } });
  stack.addEventListener('wheel', e => {
    if (!holding || reduce) return;                            // cursor not on a card: the page scrolls as usual
    e.preventDefault();
    e.stopPropagation();                                        // keep the page's own smooth-scroll from also moving
    const now = performance.now();
    if (now - lastWheel > 200) wheelAcc = 0;
    lastWheel = now;
    if (now < wheelLock) return;
    wheelAcc += e.deltaY * (e.deltaMode === 1 ? 32 : 1);
    if (Math.abs(wheelAcc) > 30) {
      target += (wheelAcc > 0 ? 1 : -1) * STEP;
      wheelAcc = 0; wheelLock = now + 600;
    }
  }, { passive: false });
  if (!reduce) (function frame(t) {
    const dt = Math.min(0.25, (t - lastT) / 1000); lastT = t;
    if (holding) {
      angle += (target - angle) * (1 - Math.pow(0.002, dt));
    } else {
      speed = lerp(speed, BASE_SPEED, 1 - Math.pow(0.05, dt));
      angle += speed * dt;
      target = angle;
    }
    spinEl.style.transform = 'rotateY(' + (-angle).toFixed(2) + 'deg)';
    requestAnimationFrame(frame);
  })(performance.now());
  // the whole ring leans with the cursor: cursor high = leans forward (down), cursor low = leans back (up). Up/down only, never sideways
  if (!reduce && fine) {
    const BASE = -5, RANGE = 10; // degrees
    let target = BASE, tilt = BASE;
    addEventListener('mousemove', e => { target = BASE + (e.clientY / innerHeight - 0.5) * 2 * RANGE; });
    (function loop() {
      tilt = lerp(tilt, target, 0.06);
      stack.style.setProperty('--tilt', tilt.toFixed(2));
      requestAnimationFrame(loop);
    })();
  }
})();

// ---------- Pricing: 3 categories, 3D ring ----------
(function () {
  const stage = document.querySelector('.plans');
  const toggle = document.getElementById('toggle');
  if (!stage) return;

  const SECTIONS = [
    [
      { title: 'Starter', desc: 'A focused chatbot for one job.', points: ['Single-purpose AI chatbot (FAQ or support)', 'Trained on your content', 'Website or WhatsApp embed', 'Live in 1 to 2 weeks'], label: 'AI Solution', price: '<small>Fixed-scope quote after a short demo on your data.</small>', btn: 'Start this', featured: false },
      { title: 'Studio', desc: 'RAG or voice agent on your data.', points: ['Document ingestion and vector search', 'Citation-backed answers or live voice', 'Tested on your real data', 'Live deployment and handover'], label: 'AI Solution', price: '<small>Fixed-scope quote after a short demo on your data.</small>', btn: 'Start this', featured: true },
      { title: 'Signature', desc: 'A complete AI system built around your business.', points: ['Custom agentic AI systems', 'Multi-step agents that take actions', 'Human-in-the-loop controls', 'Deployment and training'], label: 'AI Solution', price: '<small>Fixed-scope quote after a short demo on your data.</small>', btn: 'Start this', featured: false }
    ],
    [
      { title: 'Website Plugin Integration', desc: 'Add AI and automation to your existing website.', points: ['AI chatbot or smart search on your current site', 'WhatsApp, CRM, payment and email integrations', 'Works with your existing site, no rebuild', 'Tested and handed over with documentation'], label: 'Web Development', price: '<small>Fixed-scope quote after a short demo on your data.</small>', btn: 'Get a quote', featured: false },
      { title: 'Custom Software', desc: 'Built around how your business runs.', points: ['Web apps, dashboards and internal tools', 'Backend services and APIs', 'Integrations with your existing tools', 'Scoped after a free discovery call'], label: 'Custom Software', price: '<span>Custom quote</span>', btn: 'Get a quote', featured: true },
      { title: 'ERP Customization', desc: 'Make your ERP fit the way you work.', points: ['ERP modules, reports and workflows', 'Automation of repetitive back-office tasks', 'Connect your ERP with other systems and AI', 'Scoped after a free discovery call'], label: 'ERP Development', price: '<span>Custom quote</span>', btn: 'Get a quote', featured: false }
    ],
    [
      { title: 'Embedded Engineer', desc: 'A forward deployed engineer (FDE) inside your team.', points: ['Works inside your team, tools and chat', 'Builds directly on your data and systems', 'Weekly demos and progress reports', 'Cancel with notice'], label: 'Enterprise AI', price: '<small>Fixed-scope quote after a short demo on your data.</small>', btn: 'Book a call', featured: true }
    ]
  ];

  const natural0 = () => (stage.clientWidth - 2 * 20) / 3;
  const ring = document.createElement('div'); ring.className = 'p-ring';
  const spin = document.createElement('div'); spin.className = 'p-spin';
  ring.appendChild(spin);
  stage.textContent = ''; stage.appendChild(ring); stage.classList.add('p-stage');

  let currentCount = 3;
  let STEP = 120;
  let angle = 0, speed = 11, target = 0, holding = false, lastT = performance.now(), wheelAcc = 0, wheelLock = 0, lastWheel = 0;

  function buildPlanEl(d) {
    const art = document.createElement('article');
    art.className = 'plan reveal in' + (d.featured ? ' featured' : '');
    art.innerHTML = '<h3>' + d.title + '</h3><p>' + d.desc + '</p><ul>' +
      d.points.map(p => '<li>' + p + '</li>').join('') +
      '</ul><span class="price-label">' + d.label + '</span><div class="price">' + d.price + '</div>' +
      '<a href="#contact" class="btn' + (d.featured ? '' : ' dark') + '">' + d.btn + '</a>';
    return art;
  }

  const size = () => {
    const pw = natural0();
    stage.style.setProperty('--pw', pw + 'px');
    stage.style.setProperty('--pr', currentCount === 1 ? '0px' : (pw * 0.56) + 'px');
    const ph = Math.max(...[...stage.querySelectorAll('.p-face:not(.p-back) .plan')].map(p => { p.style.height = 'auto'; const h = p.offsetHeight; p.style.height = ''; return h; }));
    stage.style.setProperty('--ph', ph + 'px');
  };

  function renderSection(idx) {
    const list = SECTIONS[idx] || SECTIONS[0];
    currentCount = list.length;
    STEP = currentCount > 1 ? 360 / currentCount : 0;
    stage.style.setProperty('--step-deg', STEP + 'deg');
    spin.textContent = '';
    list.forEach((d, i) => {
      const plan = buildPlanEl(d);
      const card = document.createElement('div'); card.className = 'p-card'; card.style.setProperty('--i', i);
      const front = document.createElement('div'); front.className = 'p-face';
      front.appendChild(plan);
      const back = document.createElement('div'); back.className = 'p-face p-back';
      const copy = plan.cloneNode(true);
      copy.classList.remove('reveal'); copy.setAttribute('aria-hidden', 'true'); copy.setAttribute('inert', '');
      copy.querySelectorAll('a').forEach(a => a.setAttribute('tabindex', '-1'));
      back.appendChild(copy);
      card.append(front, back); spin.appendChild(card);
    });
    angle = 0; target = 0; holding = false; speed = currentCount === 1 ? 0 : 11;
    size();
  }

  renderSection(0);
  new ResizeObserver(size).observe(stage);

  if (toggle) {
    const tabs = [...toggle.querySelectorAll('button')];
    tabs.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        tabs.forEach((b, j) => {
          b.classList.toggle('on', j === idx);
          b.setAttribute('aria-selected', j === idx ? 'true' : 'false');
        });
        renderSection(idx);
      });
    });
  }

  const spinEl = stage.querySelector('.p-spin');
  const narrow = matchMedia('(max-width:860px)');
  const BASE_SPEED = 11;
  const snap = a => STEP ? Math.round(a / STEP) * STEP : 0;
  stage.addEventListener('mouseover', e => {
    if (currentCount === 1) return;
    const onCard = !!(e.target.closest && e.target.closest('.p-card'));
    if (onCard && !holding) { holding = true; target = snap(angle + speed * 0.25); }
    if (!onCard && holding) { holding = false; speed = 0; }
  });
  stage.addEventListener('mouseleave', () => { if (holding) { holding = false; speed = 0; } });
  stage.addEventListener('wheel', e => {
    if (!holding || currentCount === 1 || narrow.matches || reduce) return;
    e.preventDefault();
    e.stopPropagation();
    const now = performance.now();
    if (now - lastWheel > 200) wheelAcc = 0;
    lastWheel = now;
    if (now < wheelLock) return;
    wheelAcc += e.deltaY * (e.deltaMode === 1 ? 32 : 1);
    if (Math.abs(wheelAcc) > 30) {
      target += (wheelAcc > 0 ? 1 : -1) * STEP;
      wheelAcc = 0; wheelLock = now + 650;
    }
  }, { passive: false });
  if (!reduce) (function frame(t) {
    const dt = Math.min(0.25, (t - lastT) / 1000); lastT = t;
    if (currentCount === 1) {
      angle = 0;
    } else if (holding) {
      angle += (target - angle) * (1 - Math.pow(0.002, dt));
    } else {
      speed = lerp(speed, BASE_SPEED, 1 - Math.pow(0.05, dt));
      angle += speed * dt;
      target = angle;
    }
    spinEl.style.transform = narrow.matches ? '' : 'rotateY(' + (-angle).toFixed(2) + 'deg)';
    requestAnimationFrame(frame);
  })(performance.now());
  if (!reduce && fine) {
    const BASE = -4, RANGE = 8;
    let target = BASE, tilt = BASE;
    addEventListener('mousemove', e => { target = BASE + (e.clientY / innerHeight - 0.5) * 2 * RANGE; });
    (function loop() { tilt = lerp(tilt, target, 0.06); stage.style.setProperty('--ptilt', tilt.toFixed(2)); requestAnimationFrame(loop); })();
  }
})();

// ---------- Contact form: styled dropdowns (budget + timeframe) and a small confetti burst on "Get in Touch" ----------
(function () {
  const form = document.getElementById('form');
  const allDropdowns = [];
  form.querySelectorAll('select').forEach(sel => {
    // the real <select> stays in the page (hidden) so the chosen value is still there; this is a themed menu on top of it
    const wrap = document.createElement('span'); wrap.className = 'dd';
    const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'dd-btn';
    btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false');
    const list = document.createElement('ul'); list.className = 'dd-list'; list.setAttribute('role', 'listbox');
    const items = [];
    [...sel.options].forEach((o, i) => {
      if (o.disabled) return;
      const li = document.createElement('li'); li.setAttribute('role', 'option'); li.tabIndex = -1; li.textContent = o.textContent;
      li.addEventListener('click', () => { choose(i); close(); btn.focus(); });
      list.appendChild(li); items.push({ li, i });
    });
    const label = () => {
      const o = sel.options[sel.selectedIndex];
      btn.textContent = o ? o.textContent : '';
      items.forEach(it => it.li.setAttribute('aria-selected', it.i === sel.selectedIndex));
    };
    const choose = i => { sel.selectedIndex = i; sel.dispatchEvent(new Event('change', { bubbles: true })); label(); };
    const open = () => {
      allDropdowns.forEach(d => d.close());
      wrap.classList.add('open'); btn.setAttribute('aria-expanded', 'true');
      const cur = items.find(it => it.i === sel.selectedIndex) || items[0]; cur.li.focus();
    };
    const close = () => { wrap.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', () => wrap.classList.contains('open') ? close() : open());
    list.addEventListener('keydown', e => {
      const k = e.key, idx = items.findIndex(it => it.li === document.activeElement);
      if (k === 'ArrowDown') { e.preventDefault(); items[Math.min(items.length - 1, idx + 1)].li.focus(); }
      else if (k === 'ArrowUp') { e.preventDefault(); items[Math.max(0, idx - 1)].li.focus(); }
      else if (k === 'Enter' || k === ' ') { e.preventDefault(); if (idx >= 0) choose(items[idx].i); close(); btn.focus(); }
      else if (k === 'Escape' || k === 'Tab') { close(); btn.focus(); }
    });
    sel.after(wrap); wrap.append(btn, list);
    label();
    allDropdowns.push({ close });
  });
  document.addEventListener('click', e => { if (!e.target.closest || !e.target.closest('.dd')) allDropdowns.forEach(d => d.close()); });

  // a small celebration once the message has been sent
  const goBtn = form.querySelector('.btn');
  function burst() {
    if (reduce) return;
    const r = goBtn.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const colors = ['#ff7a00', '#ffd84a', '#ffffff', '#ffb347', '#9c9c9c'];
    for (let i = 0; i < 44; i++) {
      const p = document.createElement('span'); p.className = 'confetti';
      p.style.background = colors[i % colors.length];
      p.style.left = cx + 'px'; p.style.top = cy + 'px';
      document.body.appendChild(p);
      const ang = (-Math.PI / 2) + (Math.random() - 0.5) * Math.PI * 1.3, dist = 90 + Math.random() * 180;
      const dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist;
      const a = p.animate([
        { transform: 'translate(-50%,-50%) rotate(0deg)', opacity: 1 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${Math.random() * 540 - 270}deg)`, opacity: 1, offset: 0.55 },
        { transform: `translate(calc(-50% + ${dx * 1.15}px), calc(-50% + ${dy + 150}px)) rotate(${Math.random() * 720 - 360}deg)`, opacity: 0 }
      ], { duration: 1100 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.3,1)' });
      a.onfinish = () => p.remove();
    }
    goBtn.animate([{ transform: 'scale(1)' }, { transform: 'scale(.94)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 450, easing: 'ease-out' });
  }

  // ---------- Sending: the message goes to my inbox through Formspree (the visitor's email becomes the reply-to) ----------
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mqpbygkv'; // form endpoint from formspree.io (it is meant to be public)
  const thanks = document.getElementById('thanks'), errBox = document.getElementById('formError');
  const showError = msg => { errBox.textContent = msg; errBox.hidden = false; };
  form.addEventListener('submit', async e => {
    e.preventDefault();
    errBox.hidden = true;
    const bad = [...form.elements].find(el => el.willValidate && !el.checkValidity());
    if (bad) {
      if (bad.tagName === 'SELECT') { showError('Please choose a budget and a timeframe.'); bad.parentNode.querySelector('.dd-btn')?.focus(); }
      else bad.reportValidity();
      return;
    }
    if (FORMSPREE_ENDPOINT.includes('[[')) { showError('The form is not connected yet. Please email me instead.'); return; }
    const v = n => form.elements[n].value.trim();
    const label = goBtn.textContent;
    goBtn.disabled = true; goBtn.textContent = 'Sending…';
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: 'New project inquiry from ' + v('name'),
          _gotcha: form.elements._gotcha.value,
          name: v('name'), email: v('email'), company: v('company'), budget: form.elements.budget.value, timeframe: form.elements.time.value,
          message: v('goal') + '\n\nCompany: ' + v('company') + '\nBudget: ' + form.elements.budget.value + '\nTimeframe: ' + form.elements.time.value
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error((data.errors && data.errors[0] && data.errors[0].message) || 'Request failed');
      thanks.hidden = false;
      form.querySelectorAll('input,select').forEach(f => f.disabled = true);
      goBtn.textContent = 'Sent';
      burst();
    } catch (err) {
      goBtn.disabled = false; goBtn.textContent = label;
      showError('Sorry, the message could not be sent. Please try again or email me directly.');
    }
  });
})();
