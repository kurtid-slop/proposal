// Tells GoatCounter when each paragraph comes on screen ("on": its middle is visible)
// and when it leaves ("off": fully scrolled away, or the tab/app is hidden)
(() => {
  const base = location.pathname.replace(/\/$/, '');
  const ps = [...document.querySelectorAll('main p')];
  const on = new Set();
  const send = (path, tries = 0) => window.goatcounter && goatcounter.count
    ? goatcounter.count({ path, title: path.split('/').slice(-2).join(' '), event: true })
    : tries < 40 && setTimeout(() => send(path, tries + 1), 500); // count.js loads async; give up after 20 s (blocked)
  const mark = (i, state) => { state ? on.add(i) : on.delete(i); send(`${base}/p${i + 1}/${state ? 'on' : 'off'}`); };
  const check = () => {
    if (document.hidden) return;
    ps.forEach((p, i) => {
      const r = p.getBoundingClientRect(), mid = r.top + r.height / 2;
      if (!on.has(i) && mid > 0 && mid < innerHeight) mark(i, true);
      else if (on.has(i) && (r.bottom <= 0 || r.top >= innerHeight)) mark(i, false);
    });
  };
  addEventListener('scroll', check, { passive: true });
  addEventListener('resize', check);
  document.addEventListener('visibilitychange', () => document.hidden ? [...on].forEach(i => mark(i, false)) : check());
  check();
})();
