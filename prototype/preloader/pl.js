// Tiny timeline: tracks run fn(progress 0..1) between t0 and t1 seconds.
window.PL = (() => {
  const E = {
    out: t => 1 - Math.pow(1 - t, 3),
    expo: t => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)),
    inOut: t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    in: t => t * t * t,
    lin: t => t,
  };
  function run(tracks, end, onDone) {
    const start = performance.now();
    function frame(now) {
      const s = (now - start) / 1000;
      for (const k of tracks) { const p = Math.min(1, Math.max(0, (s - k[0]) / (k[1] - k[0]))); if (p !== k.last) { k.last = p; k[3]((E[k[2]] || E.lin)(p)); } }
      if (s < end) requestAnimationFrame(frame); else onDone && onDone();
    }
    requestAnimationFrame(frame);
  }
  // odometer counter
  function counter(el) {
    let cur = '';
    return v => {
      const str = String(Math.round(v)).padStart(2, '0') + '%';
      if (str === cur) return; cur = str;
      while (el.children.length < str.length) { const d = document.createElement('b'); d.className = 'd'; d.innerHTML = '<span>' + '0123456789%'.split('').map(c => '<i>' + c + '</i>').join('') + '</span>'; el.appendChild(d); }
      [...el.children].forEach((d, i) => { const c = str[i]; d.style.display = c === undefined ? 'none' : ''; if (c !== undefined) d.firstChild.style.transform = 'translateY(' + (-'0123456789%'.indexOf(c)) + 'em)'; });
    };
  }
  function nav(n) {
    const v = document.createElement('nav'); v.className = 'pl-nav';
    v.innerHTML = [1, 2, 3, 4, 5].map(i => `<a href="../${i}/" class="${i === n ? 'on' : ''}">Preloader ${i}</a>`).join('') + '<button type="button">Replay</button>';
    v.querySelector('button').onclick = () => location.reload();
    document.body.appendChild(v);
  }
  const logo = '<div class="logo"><img src="/v1/assets/bc59f.svg" alt=""><span>925 Studios</span></div>';
  return { run, counter, nav, logo, E };
})();
