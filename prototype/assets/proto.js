/* 925 live prototype interactions. Vanilla JS, no build step.
   Rule from the client brief: motion is a light layer on top of plain HTML text.
   Nothing here creates or hides content; with JS off, every word is still on the page. */
(() => {
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const N = (name, root = document) => $$(`[data-n="${name.replace(/"/g, '\\"')}"]`, root);
  const N1 = (name, root) => N(name, root)[0];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const ver = document.body.className.trim();
  const sections = $$('#page section');
  const secBy = (k) => sections.find((s) => s.dataset.n.toLowerCase().includes(k.toLowerCase()));
  const hero = sections[0];
  const contact = secBy("let's talk");
  let Z = 1;

  /* ---------- fit the 1440 artboard to the window ---------- */
  const fit = () => { Z = Math.min(1.6, innerWidth / 1440); document.documentElement.style.setProperty('--z', Z); };
  fit(); addEventListener('resize', fit);

  /* ---------- smooth scroll (Lenis if the CDN loads, native otherwise) ---------- */
  let lenis = null;
  const s = document.createElement('script');
  s.src = 'https://unpkg.com/lenis@1.1.13/dist/lenis.min.js';
  s.onload = () => {
    if (reduce || !window.Lenis) return;
    lenis = new window.Lenis({ lerp: 0.12, smoothWheel: true });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
  };
  document.head.appendChild(s);
  const scrollTo = (el) => { if (!el) return; lenis ? lenis.scrollTo(el, { duration: 1 }) : el.scrollIntoView({ behavior: 'smooth' }); };
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href'); const t = id === '#top' ? document.body : document.querySelector(id);
    if (t) { e.preventDefault(); id === '#top' ? (lenis ? lenis.scrollTo(0) : scrollTo(document.body)) : scrollTo(t); }
  }));

  /* ---------- owl SVG (taken from the page's own logo) ---------- */
  const owlSrc = N1('Owl mark');
  const owlClone = (w, h) => {
    const o = owlSrc.cloneNode(true); o.removeAttribute('data-n');
    const ow = parseFloat(owlSrc.style.width), oh = parseFloat(owlSrc.style.height);
    o.style.cssText = `position:relative;width:${ow}px;height:${oh}px;transform:scale(${Math.min(w / ow, h / oh)});transform-origin:0 0`;
    const box = document.createElement('div'); box.style.cssText = `width:${w}px;height:${h}px`; box.appendChild(o); return box;
  };

  /* ---------- curtain: intro + page transitions ---------- */
  const curtain = document.createElement('div'); curtain.className = 'curtain'; curtain.setAttribute('aria-hidden', 'true');
  curtain.innerHTML = '<div class="mark"><span class="o"></span><span>925 Studios</span></div><div class="bar"><i></i></div>';
  if (owlSrc) curtain.querySelector('.o').appendChild(owlClone(26, 40));
  document.body.appendChild(curtain);

  /* ---------- version switcher ---------- */
  const sw = document.createElement('nav'); sw.className = 'vswitch'; sw.setAttribute('aria-label', 'Prototype version');
  sw.innerHTML = `<a href="../v1/index.html" class="${ver === 'v1' ? 'on' : ''}">V1</a><a href="../v2/index.html" class="${ver === 'v2' ? 'on' : ''}">V2</a><a href="../index.html">All</a>`;
  document.body.appendChild(sw);
  $$('a', sw).forEach((a) => a.addEventListener('click', (e) => {
    if (a.classList.contains('on')) { e.preventDefault(); return; }
    if (reduce) return; e.preventDefault();
    const t = curtain.querySelector('.mark span:last-child'); if (t) t.textContent = a.textContent === 'All' ? 'All versions' : '925 Studios · ' + a.textContent;
    curtain.classList.add('down-start'); curtain.classList.remove('up', 'show'); setTimeout(() => curtain.classList.add('show'), 250);
    void curtain.offsetWidth; curtain.classList.remove('down-start');
    setTimeout(() => { location.href = a.href; }, 700);
  }));

  /* ---------- word split for headline reveals ---------- */
  const split = (el, base = 0, step = 0.055) => {
    let i = 0; const walk = (node) => {
      [...node.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement('span'); w.className = 'w';
            const inner = document.createElement('i'); inner.textContent = part; inner.style.setProperty('--d', (base + i++ * step).toFixed(3) + 's');
            w.appendChild(inner); frag.appendChild(w);
          });
          c.replaceWith(frag);
        } else if (c.nodeType === 1) walk(c);
      });
    }; walk(el); return i;
  };

  /* ---------- number counters (Doto numbers on V1, serif stats on V2) ---------- */
  const countUp = (el) => {
    const tn = [...el.childNodes].find((c) => c.nodeType === 3 && /\d/.test(c.textContent)); if (!tn || el.dataset.counted) return;
    el.dataset.counted = 1; const final = tn.textContent; const m = final.match(/^([^\d]*)([\d,]+)(.*)$/); if (!m) return;
    const target = parseInt(m[2].replace(/,/g, ''), 10); const comma = m[2].includes(','); const pad = m[2].length;
    const t0 = performance.now(); const dur = 1100;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur); const e = 1 - Math.pow(1 - p, 3); let v = Math.round(target * e);
      let str = comma ? v.toLocaleString('en-US') : String(v); if (!comma && m[2].startsWith('0')) str = str.padStart(pad, '0');
      tn.textContent = m[1] + str + m[3]; if (p < 1) requestAnimationFrame(tick); else tn.textContent = final;
    }; requestAnimationFrame(tick);
  };
  const numberEls = $$('#page h3, #page h2, #page p').filter((el) => {
    const t = el.textContent.trim(); if (!/^[$']?\d[\d,]*[+k%]?$/.test(t.replace(/\s/g, '')) || t.startsWith("'")) return false;
    const fs = parseFloat(el.style.fontSize) || 0; return fs >= 32 && !/\/ ?\d/.test(t);
  });

  /* ---------- Fragment Mono label scramble (V2) ---------- */
  const glyphs = '!<>-_\\/[]{}=+*^?#01';
  const scramble = (el) => {
    if (el.dataset.scr || el.children.length) return; el.dataset.scr = 1;
    const final = el.textContent; let f = 0; const total = 18;
    const tick = () => {
      el.textContent = final.split('').map((ch, i) => (ch === ' ' || i < (f / total) * final.length) ? ch : glyphs[(Math.random() * glyphs.length) | 0]).join('');
      if (++f <= total) setTimeout(tick, 35); else el.textContent = final;
    }; tick();
  };
  const monoEls = $$('#page p').filter((el) => /Fragment Mono/.test(el.style.fontFamily) && el.textContent.length <= 40 && !el.children.length);

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top).forEach((e, i) => {
      const el = e.target; if (!el.style.getPropertyValue('--d')) el.style.setProperty('--d', Math.min(i * 0.05, 0.3) + 's');
      el.classList.add('in'); io.unobserve(el);
      if (numberEls.includes(el)) setTimeout(() => countUp(el), 200);
      if (monoEls.includes(el)) setTimeout(() => scramble(el), 150);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });

  const hasTransform = (el) => /transform:/.test(el.getAttribute('style') || '');
  sections.slice(1).forEach((sec) => {
    $$('h1, h2', sec).forEach((h) => { if (parseFloat(h.style.fontSize) >= 48 && !numberEls.includes(h)) { split(h); io.observe(h); } });
    $$('p, h3, [data-n^="Button"], [data-n="Button"]', sec).forEach((el) => {
      if (el.closest('.w') || el.closest('[data-n^="Button"]') !== null && el.tagName !== 'DIV' || hasTransform(el)) return;
      if (el.closest('h1,h2') ) return;
      el.classList.add('rv'); io.observe(el);
    });
    $$('div', sec).forEach((el) => {
      const st = el.getAttribute('style') || ''; if (!/url\(/.test(st) || hasTransform(el)) return;
      if ((parseFloat(el.style.width) || 0) < 160) return;
      el.classList.add('rv-img'); io.observe(el);
    });
  });
  numberEls.filter((el) => !hero.contains(el)).forEach((el) => io.observe(el));
  monoEls.filter((el) => !hero.contains(el)).forEach((el) => io.observe(el));

  /* ---------- hero entrance ---------- */
  const heroBg = $$('div', hero).find((d) => /url\(/.test(d.getAttribute('style') || ''));
  const h1 = N('Headline', hero)[0] || $$('h1', hero)[0];
  const heroText = $$('p, a.navlink, h3, [data-n^="Button"], [data-n="Primary"], [data-n="Logo"], [data-n="925 / Logo lockup"], [data-n="Card"], [data-n="Client logos"]', hero)
    .filter((el) => !el.closest('h1') && !hasTransform(el) && !(el.tagName === 'P' && el.closest('[data-n^="Button"], [data-n="Primary"]')));
  if (h1) split(h1, 0.05, 0.05);
  heroText.forEach((el, i) => { el.classList.add('rv'); el.style.setProperty('--d', (0.3 + Math.min(i, 14) * 0.04).toFixed(2) + 's'); });
  if (heroBg && !reduce) { heroBg.style.transition = 'transform 1.8s cubic-bezier(.16,1,.3,1)'; heroBg.style.transform = 'scale(1.12)'; }
  const enterHero = () => {
    if (h1) h1.classList.add('in');
    heroText.forEach((el) => el.classList.add('in'));
    if (heroBg) heroBg.style.transform = 'none';
    numberEls.filter((el) => hero.contains(el)).forEach((el) => setTimeout(() => countUp(el), 700));
    monoEls.filter((el) => hero.contains(el)).forEach((el) => setTimeout(() => scramble(el), 500));
  };
  const start = () => {
    if (reduce) { curtain.remove(); enterHero(); return; }
    requestAnimationFrame(() => curtain.classList.add('show'));
    setTimeout(() => { curtain.classList.add('up'); setTimeout(enterHero, 150); }, 650);
  };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(start); else addEventListener('load', start);

  /* No hero background parallax: on V2 the photo sits in the same section as the About block,
     so moving it on scroll slid it over About and the page looked split in two. */

  /* ---------- buttons ---------- */
  const toast = document.createElement('div'); toast.className = 'toast'; document.body.appendChild(toast);
  const say = (msg) => { toast.textContent = msg; toast.classList.add('on'); clearTimeout(say.t); say.t = setTimeout(() => toast.classList.remove('on'), 2600); };
  $$('[data-n^="Button"], [data-n="Button"], [data-n="Primary"], [data-n="Read link"], [data-n="View link"], [data-n="More"]').forEach((b) => {
    b.classList.add('hov-btn'); b.setAttribute('role', 'button'); b.tabIndex = 0;
    if (b.style.width && b.style.height) { b.style.justifyContent = 'center'; b.style.alignItems = 'center'; }
    const p = $$('p', b).find((x) => x.textContent.trim().length > 2);
    if (p && !p.querySelector('.roll')) {
      const r = document.createElement('span'); r.className = 'roll';
      const lh = getComputedStyle(p).lineHeight; r.style.setProperty('--lh', lh);
      const inner = document.createElement('span'); inner.style.textShadow = `0 ${lh} 0 currentColor`;
      inner.append(...p.childNodes); r.appendChild(inner); p.appendChild(r);
    }
    b.addEventListener('click', () => {
      const form = b.closest('[data-n="Form card"], [data-n="Right · form"], [data-n="Email form"]');
      if (form) { say('Thanks. We will reply within 24 hours. (Prototype: nothing was sent.)'); return; }
      if (/review|clutch/i.test(b.dataset.n)) { say('Opens the Clutch reviews page on the live site.'); return; }
      if (/article|link|View all/i.test(b.dataset.n + b.textContent)) { say('Opens the blog on the live site.'); return; }
      scrollTo(contact);
    });
    b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); } });
  });

  /* ---------- V1 hero: golden button, glow travels round the edge ---------- */
  const gold = ver === 'v1' && N1('Primary', hero);
  if (gold) {
    gold.classList.add('gold-btn');
    const halo = document.createElement('div'); halo.className = 'gold-halo'; halo.setAttribute('aria-hidden', 'true');
    halo.style.cssText = `left:${parseFloat(gold.style.left) - 10}px;top:${parseFloat(gold.style.top) - 10}px;width:${parseFloat(gold.style.width) + 20}px;height:${parseFloat(gold.style.height) + 20}px`;
    gold.before(halo);
  }

  /* ---------- image cards: hover zoom ---------- */
  const cardSel = '[data-n^="Gallery card"], [data-n^="Work card"], [data-n^="Tile ·"], [data-n="Article card"], [data-n^="Card /"], [data-n^="Plan /"], [data-n^="Photo ·"], [data-n^="Thumb 0"]';
  $$(cardSel).forEach((c) => {
    c.classList.add('card-hov');
    const img = (/url\(/.test(c.getAttribute('style') || '') ? [c] : $$('div', c).filter((d) => /url\(/.test(d.getAttribute('style') || '')))[0];
    if (img && img !== c) { img.classList.add('zoom'); img.parentElement.classList.add('zoomwrap'); }
    if (img === c) { c.classList.remove('card-hov'); c.classList.add('zoom', 'zoom-self'); c.parentElement.style.overflow = c.parentElement.style.overflow || ''; }
  });

  /* ---------- custom owl cursor ---------- */
  if (fine && owlSrc) {
    document.documentElement.classList.add('has-cursor');
    const cur = document.createElement('div'); cur.className = 'owl-cursor is-hidden'; cur.setAttribute('aria-hidden', 'true');
    const o = document.createElement('div'); o.className = 'owl'; o.appendChild(owlClone(22, 34)); cur.appendChild(o);
    const lbl = document.createElement('span'); lbl.className = 'lbl'; lbl.textContent = 'View'; cur.appendChild(lbl);
    document.body.appendChild(cur);
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener('mousemove', (e) => { x = e.clientX; y = e.clientY; cur.classList.remove('is-hidden'); }, { passive: true });
    document.addEventListener('mouseleave', () => cur.classList.add('is-hidden'));
    const loop = () => { cx += (x - cx) * 0.35; cy += (y - cy) * 0.35; cur.style.transform = `translate3d(${cx}px,${cy}px,0)`; requestAnimationFrame(loop); }; loop();
    const linkSel = 'a, [role="button"], .chip, .faq-item, input, textarea, [data-n="Previous"], [data-n="Next"], [data-n="Prev"], [data-n^="Tab ·"], [data-n="Arrow"], .row-hov';
    const viewSel = '[data-n^="Gallery card"], [data-n^="Work card"], [data-n^="Tile ·"], [data-n="Article card"], [data-n^="Photo ·"], [data-n="Player"], [data-n="Glass screen"]';
    document.addEventListener('mouseover', (e) => {
      const v = e.target.closest(viewSel), l = e.target.closest(linkSel);
      cur.classList.toggle('is-view', !!v && !l); cur.classList.toggle('is-link', !!l);
      lbl.textContent = v && /Player|Glass/.test(v.dataset.n) ? 'Play' : 'View';
    });
  }

  /* ---------- V1: case study strip marquee (drag to scrub) ---------- */
  const strip = N1('Gallery strip (scrolls)');
  if (strip) {
    const kids = [...strip.children]; const gap = parseFloat(strip.style.columnGap) || 0;
    kids.forEach((k) => { const c = k.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.setAttribute('data-nosnippet', ''); strip.appendChild(c); });
    strip.style.width = 'max-content'; strip.classList.add('marquee-track', 'drag');
    const loopW = kids.reduce((a, k) => a + k.offsetWidth + gap, 0);
    let pos = 0, speed = 0.45, target = 0.45, drag = null;
    strip.addEventListener('mouseenter', () => (target = 0.08)); strip.addEventListener('mouseleave', () => (target = 0.45));
    strip.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, p: pos }; strip.setPointerCapture(e.pointerId); });
    strip.addEventListener('pointermove', (e) => { if (drag) pos = drag.p - (e.clientX - drag.x) / Z; });
    strip.addEventListener('pointerup', () => (drag = null));
    const run = () => { speed += (target - speed) * 0.05; if (!drag && !reduce) pos += speed; pos = ((pos % loopW) + loopW) % loopW; strip.style.transform = `translateX(${-pos}px)`; requestAnimationFrame(run); };
    run();
  }

  /* ---------- V2: client logo marquee ---------- */
  const logos = N1('Client logos');
  if (logos && !reduce) {
    const kids = [...logos.children]; const gap = 72;
    logos.style.justifyContent = 'flex-start'; logos.style.columnGap = gap + 'px';
    const track = document.createElement('div'); track.style.cssText = `display:flex;align-items:center;column-gap:${gap}px;width:max-content;will-change:transform`;
    kids.forEach((k) => track.appendChild(k));
    kids.forEach((k) => { const c = k.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c); });
    logos.appendChild(track);
    logos.style.maskImage = logos.style.webkitMaskImage = 'linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)';
    let pos = 0; const run = () => { const w = track.scrollWidth / 2 + gap / 2; pos = (pos + 0.35) % w; track.style.transform = `translateX(${-pos}px)`; requestAnimationFrame(run); }; run();
  }

  /* ---------- V1: show reel player (thumbnails switch the main frame) ---------- */
  const player = N1('Player');
  if (player) {
    const thumbs = $$('[data-n^="Thumb 0"]');
    const urlOf = (el) => { const d = [el, ...$$('div', el)].find((x) => /url\(/.test(x.getAttribute('style') || '')); return d && (d.getAttribute('style').match(/url\([^)]*\)/) || [])[0]; };
    const counter = $$('p', player).find((p) => /\d+ \/ \d+/.test(p.textContent));
    let idx = Math.max(0, thumbs.findIndex((t) => (t.getAttribute('style') || '').includes('outline') || (t.getAttribute('style') || '').includes('box-shadow')));
    const baseOutline = thumbs.map((t) => t.style.boxShadow + '|' + t.style.outline);
    const show = (i) => {
      idx = (i + thumbs.length) % thumbs.length; const u = urlOf(thumbs[idx]); if (!u) return;
      player.animate([{ filter: 'brightness(.4)' }, { filter: 'brightness(1)' }], { duration: 600, easing: 'ease-out' });
      player.style.backgroundImage = player.style.backgroundImage.replace(/url\([^)]*\)/, u);
      thumbs.forEach((t, j) => { t.style.outline = j === idx ? '2px solid #fcfcfc' : ''; t.style.outlineOffset = '-2px'; t.style.opacity = j === idx ? '1' : '.55'; });
      if (counter) counter.textContent = String(idx + 1).padStart(2, '0') + ' / ' + counter.textContent.split('/')[1].trim();
    };
    let auto = setInterval(() => show(idx + 1), 3500); const stop = () => clearInterval(auto);
    thumbs.forEach((t, i) => { t.style.cursor = 'pointer'; t.style.transition = 'opacity .3s'; t.addEventListener('click', () => { stop(); show(i); }); });
    const card = player.closest('section');
    const prev = N1('Prev', card), next = N1('Next', card);
    [prev, next].forEach((b, k) => b && (b.style.cursor = 'pointer', b.setAttribute('role', 'button'), b.addEventListener('click', () => { stop(); show(idx + (k ? 1 : -1)); })));
    void baseOutline;
  }

  /* ---------- V2: show reel play/pause + progress ---------- */
  const playPill = N1('Play pill'); const progress = N1('Progress');
  if (playPill && progress) {
    const full = parseFloat(progress.style.width) || 100; const track = progress.parentElement; const tw = track ? track.offsetWidth : full * 3;
    let p = full / tw, playing = true; playPill.style.cursor = 'pointer'; playPill.setAttribute('role', 'button');
    const lab = $$('p', playPill)[0]; if (lab) lab.dataset.base = lab.textContent;
    playPill.addEventListener('click', () => { playing = !playing; if (lab) lab.textContent = playing ? lab.dataset.base : 'Paused'; });
    const run = () => { if (playing && !reduce) { p = (p + 0.0012) % 1; progress.style.width = (p * tw).toFixed(1) + 'px'; } requestAnimationFrame(run); }; run();
  }

  /* ---------- services index: hover a service to make it the active row ---------- */
  sections.filter((s) => /^Services/.test(s.dataset.n)).forEach((sec) => {
    const names = $$('p', N1('Service names', sec) || sec).filter((p) => p.closest('[data-n="Service names"]'));
    const nums = [1, 2, 3, 4, 5, 6].map((i) => $$('p', N1('Row ' + i, sec) || document.createElement('div'))[0]).filter(Boolean);
    if (names.length < 3) return;
    const activeI = 2; const onC = names[activeI].style.color, offC = names[0].style.color;
    const onN = nums[activeI] && nums[activeI].style.color, offN = nums[0] && nums[0].style.color;
    const img = N1('Image · Product redesign', sec);
    names.forEach((n, i) => {
      n.style.transition = 'color .35s, transform .45s cubic-bezier(.2,.8,.2,1)'; n.style.cursor = 'pointer';
      n.addEventListener('mouseenter', () => {
        names.forEach((m, j) => { m.style.color = j === i ? onC : offC; m.style.transform = j === i ? 'translateX(10px)' : ''; });
        nums.forEach((m, j) => { m.style.color = j === i ? onN : offN; m.style.transition = 'color .35s'; });
        if (img) img.animate([{ transform: 'scale(1.04) rotate(-.6deg)' }, { transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.2,.8,.2,1)' });
      });
    });
  });

  /* ---------- sliders: testimonials (arrows + drag) ---------- */
  sections.filter((s) => /^Testimonials/.test(s.dataset.n)).forEach((sec) => {
    const track = N1('Cards', sec); if (!track) return;
    const cards = [...track.children]; if (cards.length < 2) return;
    const gap = parseFloat(track.style.columnGap) || 24; const step = cards[0].offsetWidth + gap;
    const visible = Math.max(1, Math.floor((1140 + gap) / step)); const max = Math.max(0, cards.length - visible);
    let i = 0; track.style.transition = 'transform .8s cubic-bezier(.2,.8,.2,1)'; track.classList.add('drag');
    const go = (k) => { i = Math.max(0, Math.min(max, k)); track.style.transform = `translateX(${-i * step}px)`; dots(); };
    const dotEls = N1('Dots', sec) ? [...N1('Dots', sec).children] : [];
    const onDot = dotEls.find((d) => d.dataset.n === 'Active'); const onStyle = onDot && onDot.getAttribute('style'); const offStyle = dotEls.find((d) => d.dataset.n === 'Dot');
    const offS = offStyle && offStyle.getAttribute('style');
    const dots = () => { if (!onStyle) return; dotEls.forEach((d, k) => d.setAttribute('style', k === i ? onStyle : offS)); };
    [N1('Previous', sec), N1('Next', sec)].forEach((b, k) => b && (b.style.cursor = 'pointer', b.setAttribute('role', 'button'), b.addEventListener('click', () => go(i + (k ? 1 : -1)))));
    let sx = null; track.addEventListener('pointerdown', (e) => (sx = e.clientX));
    addEventListener('pointerup', (e) => { if (sx === null) return; const dx = (e.clientX - sx) / Z; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); sx = null; });
  });

  /* ---------- FAQ accordion ---------- */
  const answers = {
    'Who do you work with?': 'Funded founders and product teams building AI, B2B SaaS and Web3 products, from seed to Series B.',
    'Can I try 925 before a bigger project?': 'Yes. Most teams start with a website or a focused product sprint, then move to the monthly retainer once they have seen how we work.',
    'Do you build the website too, or only design it?': 'Both. We design the site and build it in Framer or Webflow, so you get a live, editable website at handover.',
    'Can you redesign our existing product?': 'Yes. We audit what you have, keep what works, and redesign the flows that slow users down, without stopping your roadmap.',
    'How do I get started?': 'Book a call. We scope the work together, send a fixed quote within 48 hours, and can usually start the following week.',
  };
  sections.filter((s) => /^FAQ/.test(s.dataset.n)).forEach((sec) => {
    if (getComputedStyle(sec).display === 'flex') { sec.style.minHeight = sec.style.height; sec.style.height = 'auto'; }
    const openItem = N1('Item / open', sec); if (!openItem) return;
    const tmplAns = N1('Answer', openItem); const plus = N1('Icon / plus', sec);
    const vT = plus && N1('V', plus);
    const items = [openItem, ...N('Item / closed', sec)];
    items.forEach((it) => {
      it.classList.add('faq-item'); it.setAttribute('role', 'button'); it.tabIndex = 0;
      let ans = N1('Answer', it);
      if (!ans) {
        const q = (N1('Question', it) || it).textContent.trim();
        ans = tmplAns.cloneNode(true); $$('.rv', ans).forEach((x) => x.classList.add('in')); const p = $$('p', ans)[0]; if (p) p.textContent = answers[q] || 'We will walk you through this on a short call.';
        it.appendChild(ans);
      }
      ans.classList.add('faq-ans'); ans.style.setProperty('--gap', getComputedStyle(it).rowGap === 'normal' ? '0px' : getComputedStyle(it).rowGap);
      const icon = N1('Icon / minus', it) || N1('Icon / plus', it); if (icon) icon.classList.add('faq-icon');
      if (icon && !N1('V', icon) && vT) icon.appendChild(vT.cloneNode(true));
      const v = icon && N1('V', icon); if (v) v.classList.add('vline');
      it.addEventListener('click', () => {
        const willOpen = !it.classList.contains('open');
        items.forEach((o) => o.classList.remove('open'));
        if (willOpen) { it.classList.add('open'); ans.style.maxHeight = ans.scrollHeight + 40 + 'px'; }
      });
      it.addEventListener('keydown', (e) => { if (e.key === 'Enter') it.click(); });
    });
    $$('.faq-ans', sec).forEach((a) => (a.style.maxHeight = a.scrollHeight + 40 + 'px'));
    openItem.classList.add('open');
  });

  /* ---------- V2 blog topic accordion: the open topic moves with your click ---------- */
  sections.filter((s) => /^Blog/.test(s.dataset.n) && N1('Item / open', s)).forEach((sec) => {
    if (getComputedStyle(sec).display === 'flex') { sec.style.minHeight = sec.style.height; sec.style.height = 'auto'; }
    let open = N1('Item / open', sec); const content = N1('Content', open); const openBg = open.style.background;
    [open, ...N('Item / closed', sec)].forEach((it) => {
      it.style.cursor = 'pointer'; it.style.transition = 'background .4s';
      it.addEventListener('click', () => {
        if (it === open) return;
        const iOpen = N1('Icon / minus', open), iClosed = N1('Icon / plus', it);
        if (iOpen && iClosed) { const ph = document.createElement('i'); iOpen.replaceWith(ph); iClosed.replaceWith(iOpen); ph.replaceWith(iClosed); }
        open.style.background = ''; it.style.background = openBg;
        it.appendChild(content); content.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.2,.8,.2,1)' });
        open = it;
      });
    });
  });

  /* ---------- V2 awards list: row highlight + image that follows the cursor ---------- */
  const awards = N1('Awards list');
  if (awards) {
    const hb = N1('Hover bg', awards), hi = N1('Hover image', awards); const bg = hb ? hb.style.background : 'rgba(0,0,0,.04)';
    if (hb) hb.style.display = 'none';
    if (hi) {
      const w = hi.style.width, h = hi.style.height, bgI = hi.style.background, r = hi.style.borderRadius;
      hi.remove(); hi.removeAttribute('style'); hi.className = 'float-img';
      hi.style.cssText = `width:${w};height:${h};background:${bgI};border-radius:${r || '4px'};box-shadow:0 20px 40px rgba(0,0,0,.18)`;
      awards.appendChild(hi);
    }
    const rows = $$('[data-n^="Row 0"]', awards);
    rows.forEach((row) => {
      row.classList.add('row-hov');
      row.addEventListener('mouseenter', () => { row.style.background = bg; hi && hi.classList.add('on'); });
      row.addEventListener('mouseleave', () => { row.style.background = ''; hi && hi.classList.remove('on'); });
    });
    awards.addEventListener('mousemove', (e) => {
      if (!hi) return; const r = awards.getBoundingClientRect();
      hi.style.left = (e.clientX - r.left) / Z + 'px'; hi.style.top = (e.clientY - r.top) / Z + 'px';
    });
  }
  /* V1 awards ledger: simple row highlight */
  const ledger = N1('Awards table');
  if (ledger) $$('[data-n^="Row ·"]', ledger).forEach((row) => {
    row.classList.add('row-hov');
    row.addEventListener('mouseenter', () => (row.style.background = 'rgba(255,255,255,.04)'));
    row.addEventListener('mouseleave', () => (row.style.background = ''));
  });

  /* ---------- V2 how we work: tabs change the active step ---------- */
  const tabs = $$('[data-n^="Tab · "]');
  const step = N1('Active step');
  if (tabs.length && step) {
    const steps = {
      Call: ['01', 'A 30 minute call to understand the product, the users and the deadline. You leave with a clear next step.'],
      Scope: ['02', 'We write a fixed scope with a published price and timeline, so everyone knows what ships and when.'],
      Design: ['03', step.querySelector('p:last-of-type') ? step.querySelector(':scope > p').textContent : ''],
      Build: ['04', 'We build in Framer or Webflow, or hand off clean files and specs to your engineers.'],
      Launch: ['05', 'We launch, measure, and hand over everything. One point of contact from the first call to launch.'],
    };
    const titleNum = N1('Outlined numeral', step); const title = $$('[data-n="Step title"] p', step)[0]; const desc = step.querySelector(':scope > p');
    const activeTab = tabs.find((t) => /Design/.test(t.dataset.n)) || tabs[0];
    const onP = $$('p', activeTab)[0].getAttribute('style'), onU = N1('Underline', activeTab).getAttribute('style');
    const offTab = tabs.find((t) => t !== activeTab); const offP = $$('p', offTab)[0].getAttribute('style'), offU = N1('Underline', offTab).getAttribute('style');
    let cur = tabs.indexOf(activeTab);
    const pick = (i) => {
      cur = (i + tabs.length) % tabs.length; const key = tabs[cur].dataset.n.replace('Tab · ', '');
      tabs.forEach((t, j) => { $$('p', t)[0].setAttribute('style', j === cur ? onP : offP); N1('Underline', t).setAttribute('style', j === cur ? onU : offU); });
      if (titleNum) titleNum.textContent = steps[key][0]; if (title) title.textContent = key; if (desc) desc.textContent = steps[key][1];
      step.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.2,.8,.2,1)' });
      const nodes = $$('[data-n="Node"]'); nodes.forEach((n, j) => (n.style.transform = j === cur ? 'scale(1.6)' : ''), (n) => n);
    };
    tabs.forEach((t, i) => { t.style.cursor = 'pointer'; t.setAttribute('role', 'tab'); t.addEventListener('click', () => pick(i)); });
    const arrows = N('Arrow', tabs[0].parentElement); arrows.forEach((a, k) => { a.style.cursor = 'pointer'; a.addEventListener('click', () => pick(cur + (k ? 1 : -1))); });
    $$('[data-n="Node"]').forEach((n) => (n.style.transition = 'transform .5s cubic-bezier(.2,.8,.2,1)'));
  }

  /* ---------- V1 how we work: stems grow when the timeline enters ---------- */
  const timeline = N1('Timeline');
  if (timeline && !reduce) {
    const stems = N('Stem', timeline);
    stems.forEach((s) => { s.style.transformOrigin = 'bottom'; s.style.transform = 'scaleY(0)'; s.style.transition = 'transform 1.2s cubic-bezier(.2,.8,.2,1)'; });
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { stems.forEach((s, i) => setTimeout(() => (s.style.transform = 'none'), 150 * i)); o.disconnect(); } }, { threshold: 0.3 }).observe(timeline);
  }

  /* ---------- forms: real inputs + selectable chips ---------- */
  const fieldTexts = $$('[data-n^="Input"] p, [data-n="Email form"] p, [data-n^="Field ·"] p').filter((p) => !p.closest('[data-n^="Button"]'));
  fieldTexts.forEach((p) => {
    const field = p.closest('[data-n^="Field ·"]');
    if (field && p.parentElement !== field) return; // label rows like "YOUR NAME  *" stay text
    const label = field && $$('p', field)[0];
    if (label === p && field && $$('p', field).length > 1) return; // the label itself
    if (/^(Your name|Work email|What do you need|Tell us|How did you find)/i.test(p.textContent) && field && $$('p', field).length > 1) return;
    const long = /project|tell us|building|about/i.test((field && field.dataset.n) || '') && p.textContent.length > 25;
    const inp = document.createElement(long ? 'textarea' : 'input');
    inp.className = 'proto-input'; inp.placeholder = p.textContent; inp.setAttribute('style', p.getAttribute('style')); inp.style.background = 'transparent'; inp.style.border = '0'; inp.style.outline = '0';
    if (!p.style.width && getComputedStyle(p.parentElement).flexDirection === 'row') { inp.style.flex = '1 1 0'; inp.style.minWidth = '0'; inp.style.width = 'auto'; }
    if (long) { inp.style.resize = 'none'; inp.style.height = p.offsetHeight + 'px'; }
    if (/email/i.test(p.textContent + ((field && field.dataset.n) || ''))) inp.type = 'email';
    inp.setAttribute('aria-label', (field && field.dataset.n.replace('Field · ', '')) || p.textContent);
    p.replaceWith(inp);
  });
  // chips: the first chip in each group is the "selected" style
  $$('[data-n^="Chip · "]').forEach((c) => c.parentElement.dataset.chipgroup = 1);
  $$('[data-chipgroup]').forEach((g) => {
    const chips = [...g.children].filter((c) => /^Chip · /.test(c.dataset.n)); if (chips.length < 2) return;
    const sel = chips.find((c) => /✓/.test(c.dataset.n)); const unsel = chips.find((c) => !/✓/.test(c.dataset.n));
    if (!sel || !unsel) { chips.forEach((c) => { c.classList.add('chip'); c.addEventListener('click', () => c.style.filter = c.style.filter ? '' : 'invert(1)'); }); return; }
    const onS = sel.getAttribute('style'), offS = unsel.getAttribute('style'); const onP = $$('p', sel)[0].getAttribute('style'), offP = $$('p', unsel)[0].getAttribute('style');
    chips.forEach((c) => {
      c.classList.add('chip'); c.setAttribute('role', 'checkbox');
      const p = $$('p', c)[0]; const label = p.textContent.replace(/^[✓+]\s*/, '');
      c.addEventListener('click', () => {
        const on = !p.textContent.startsWith('✓');
        c.setAttribute('style', on ? onS : offS); p.setAttribute('style', on ? onP : offP); p.textContent = (on ? '✓  ' : '+  ') + label;
        c.setAttribute('aria-checked', on);
      });
    });
  });

  /* ---------- V1 gallery: endless carousel, circles grow as they reach the centre, never overlap ---------- */
  const circles = N1('Circles');
  if (circles) {
    const kids = [...circles.children]; const n = kids.length; const H = circles.offsetHeight || 312;
    const MIN = 150, MAX = H, GAP = 12, SIG = 1.1; // px sizes, gap between edges, width of the "zoom zone" in slots
    const erf = (x) => { const t = 1 / (1 + 0.3275911 * Math.abs(x)); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x >= 0 ? y : -y; };
    const size = (u) => MIN + (MAX - MIN) * Math.exp(-(u * u) / (SIG * SIG));
    // x(u): integral of size + gaps, so neighbours always sit edge to edge with GAP between them
    const xAt = (u) => (MIN + GAP) * u + (MAX - MIN) * SIG * Math.sqrt(Math.PI) / 2 * erf(u / SIG);
    kids.forEach((k) => { k.classList.remove('rv-img', 'card-hov'); Object.assign(k.style, { left: '0px', top: '0px', width: MAX + 'px', height: MAX + 'px', transition: 'none', willChange: 'transform' }); });
    let t = 0, v = reduce ? 0 : 0.0045, drag = null, hover = false;
    const place = () => {
      const cx = circles.clientWidth / 2;
      kids.forEach((k, i) => {
        let u = ((i - t) % n + n) % n; if (u > n / 2) u -= n;
        const s = size(u) / MAX, x = cx + xAt(u) - MAX / 2;
        k.style.transform = `translate3d(${x.toFixed(1)}px,0,0) scale(${s.toFixed(4)})`; k.style.zIndex = String(100 - Math.round(Math.abs(u) * 10));
      });
    };
    const loop = () => { if (!drag) t += hover ? v * 0.25 : v; place(); requestAnimationFrame(loop); };
    circles.classList.add('drag');
    circles.addEventListener('pointerenter', () => (hover = true)); circles.addEventListener('pointerleave', () => (hover = false));
    circles.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, t }; circles.setPointerCapture(e.pointerId); });
    circles.addEventListener('pointermove', (e) => { if (drag) t = drag.t - (e.clientX - drag.x) / Z / (MIN + GAP + 60); });
    const end = () => (drag = null); circles.addEventListener('pointerup', end); circles.addEventListener('pointercancel', end);
    place(); loop();
  }

  // Inline image pills removed: Lemmy wants the headings exactly as in Figma.

  /* ---------- grids reveal in a scattered order (Pixelflakes pin) ---------- */
  $$('[data-n="Masonry"] .rv-img, [data-n="Circles"] .rv-img, [data-n="Grid"] .rv-img').forEach((el) => el.style.setProperty('--d', (Math.random() * 0.5).toFixed(2) + 's'));

  /* ---------- footers: giant wordmark rises in ---------- */
  sections.filter((s) => /^Footer/.test(s.dataset.n)).forEach((sec) => {
    const wm = N1('Wordmark', sec); if (!wm || reduce) return;
    wm.style.overflow = 'hidden';
    const inner = [...wm.children]; inner.forEach((c) => { c.style.transform = 'translateY(60%)'; c.style.opacity = '0'; c.style.transition = 'transform 1.4s cubic-bezier(.2,.8,.2,1), opacity 1s'; });
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { inner.forEach((c) => { c.style.transform = 'none'; c.style.opacity = '1'; }); o.disconnect(); } }, { threshold: 0.2 }).observe(wm);
  });
})();
