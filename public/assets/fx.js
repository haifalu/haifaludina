/* Shared effects for index.html and about.html.
   1. Hover words: <span class="hx" data-ic="spark" data-alt="Other text">Word</span>
      On hover (tap on touch) a small icon pops above the word and, if data-alt is set,
      the word rolls into the alternate text. Call FX.hx() after any innerHTML change.
   2. FX.tilt(selector): scrapbook cards lean toward the pointer (sets --rx / --ry). */
(function () {
  const S = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const IC = {
    spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11 2l1.9 5.6L18.5 9.5l-5.6 1.9L11 17l-1.9-5.6L3.5 9.5l5.6-1.9zM19 14l.9 2.6 2.6.9-2.6.9L19 21l-.9-2.6-2.6-.9 2.6-.9z"/></svg>',
    pen: S('<path d="M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16z"/><path d="M14 6l3 3"/>'),
    bolt: S('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
    check: S('<path d="M5 12.5l4.5 4.5L19 7"/>'),
    search: S('<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>'),
    layers: S('<path d="M12 3 3 8l9 5 9-5z"/><path d="M3 13l9 5 9-5"/>'),
    cursor: S('<path d="M5 3l14 7-6 2-2 6z"/>'),
    code: S('<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>'),
    heart: S('<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20z"/>'),
  };

  const css = `
.hx{position:relative;display:inline-block;cursor:default;-webkit-tap-highlight-color:transparent;outline:none}
p .hx,li .hx,.stat .hx{font-weight:600;color:var(--ink)}
.hx::before{content:"";position:absolute;left:-.12em;right:-.12em;bottom:.06em;height:.42em;border-radius:.2em;z-index:-1;
  background:rgba(42,98,216,.16);transform:scaleX(0);transform-origin:left;transition:transform .55s cubic-bezier(.16,1,.3,1)}
[data-theme="dark"] .hx::before{background:rgba(130,171,255,.22)}
.hx.on::before{transform:scaleX(1)}
.hx-t{display:inline-block;white-space:nowrap;transition:width .5s cubic-bezier(.16,1,.3,1)}
.hx-t.roll{animation:hxRoll .55s cubic-bezier(.16,1,.3,1)}
@keyframes hxRoll{from{opacity:0;transform:translateY(.45em);filter:blur(3px)}}
/* the icon sticks to the top-right corner of the word like a sticker */
.hx-ic{position:absolute;left:calc(100% - 8px);bottom:calc(100% - 19px);width:26px;height:26px;border-radius:9px;display:grid;place-items:center;
  background:var(--blue);color:#fff;font-style:normal;pointer-events:none;opacity:0;z-index:5;transform-origin:20% 80%;
  transform:translate(-6px,6px) scale(.2) rotate(-40deg);transition:transform .55s cubic-bezier(.3,1.4,.5,1),opacity .25s;
  box-shadow:0 8px 16px -6px rgba(42,98,216,.7),0 0 0 2px var(--bg)}
.hx-ic svg{width:14px;height:14px}
.hx.on .hx-ic{opacity:1;transform:none;rotate:10deg}
h1 .hx-ic,h2 .hx-ic{width:40px;height:40px;border-radius:13px;left:calc(100% - 16px);bottom:calc(100% - 26px)}
h1 .hx-ic svg,h2 .hx-ic svg{width:20px;height:20px}
@media (prefers-reduced-motion:reduce){.hx-t.roll{animation:none}.hx-t{transition:none}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  function swap(el, txt) {
    const t = el.querySelector('.hx-t'); if (!t || t.textContent === txt) return;
    const w0 = t.getBoundingClientRect().width;
    t.style.width = ''; t.textContent = txt;
    const w1 = t.getBoundingClientRect().width;
    t.style.width = w0 + 'px'; void t.offsetWidth; t.style.width = w1 + 'px';
    t.classList.remove('roll'); void t.offsetWidth; t.classList.add('roll');
    clearTimeout(el._tm); el._tm = setTimeout(() => { t.style.width = ''; }, 560);
  }
  function set(el, on) {
    if (el.classList.contains('on') === on) return;
    el.classList.toggle('on', on);
    if (el.dataset.alt) swap(el, on ? el.dataset.alt : el.dataset.o);
  }

  function hx(scope) {
    (scope || document).querySelectorAll('.hx:not([data-o])').forEach(el => {
      el.dataset.o = el.textContent;
      el.innerHTML = `<span class="hx-t">${el.innerHTML}</span><span class="hx-ic" aria-hidden="true">${IC[el.dataset.ic] || IC.spark}</span>`;
      el.tabIndex = 0;
      if (el.dataset.alt) el.setAttribute('aria-label', el.dataset.o + ' / ' + el.dataset.alt);
      if (fine) {
        el.addEventListener('pointerenter', () => set(el, true));
        el.addEventListener('pointerleave', () => set(el, false));
      } else {
        el.addEventListener('click', e => { e.preventDefault(); const on = !el.classList.contains('on');
          document.querySelectorAll('.hx.on').forEach(o => o !== el && set(o, false)); set(el, on); });
      }
      el.addEventListener('focus', () => set(el, true));
      el.addEventListener('blur', () => set(el, false));
    });
  }
  /* play one word once so people discover the effect */
  function hint(el, delay) {
    if (!el) return;
    setTimeout(() => { if (el.matches(':hover')) return; set(el, true); setTimeout(() => { if (!el.matches(':hover')) set(el, false); }, 1700); }, delay || 2200);
  }

  function tilt(sel) {
    if (!fine || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelectorAll(sel).forEach(c => {
      if (c._tilt) return; c._tilt = 1;
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        c.classList.add('tilting'); c.style.setProperty('--ry', (px * 5).toFixed(2) + 'deg'); c.style.setProperty('--rx', (-py * 5).toFixed(2) + 'deg');
      });
      c.addEventListener('pointerleave', () => { c.classList.remove('tilting'); c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
    });
  }

  /* every few seconds one visible word with data-alt flips to its other text, then back */
  function auto() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || window._fxAuto) return; window._fxAuto = 1;
    let n = 0;
    setInterval(() => {
      if (document.hidden) return;
      const vh = innerHeight;
      const list = [...document.querySelectorAll('.hx[data-alt]')].filter(el => {
        const r = el.getBoundingClientRect(); return r.top > 70 && r.bottom < vh - 20 && r.width > 0;
      });
      if (!list.length || document.querySelector('.hx.on:hover,.hx.on:focus')) return;
      const el = list[n++ % list.length];
      set(el, true);
      setTimeout(() => { if (!el.matches(':hover') && document.activeElement !== el) set(el, false); }, 2200);
    }, 3200);
  }

  /* nav: docks flat to the top while scrolling down, floats again when scrolling up.
     "Projects" gets a menu listing every project. home: true on index.html. */
  const navCss = `
.nav{transition:top .55s cubic-bezier(.16,1,.3,1),width .55s cubic-bezier(.16,1,.3,1),border-radius .55s cubic-bezier(.16,1,.3,1),padding .55s cubic-bezier(.16,1,.3,1),background-color .6s}
.nav.docked{top:0!important;width:100%;border-radius:0 0 22px 22px;border-top-color:transparent;
  padding:8px max(10px,calc(50vw - 542px)) 8px max(22px,calc(50vw - 526px))}
.has-menu{position:relative}
.pm-tog{display:none}
.pmenu{position:absolute;left:50%;top:calc(100% + 16px);width:560px;translate:-50% 8px;opacity:0;visibility:hidden;z-index:60;
  display:grid;grid-template-columns:1fr 1fr;gap:6px 18px;padding:18px;border-radius:24px;background:var(--solid);border:1px solid var(--line);
  box-shadow:0 30px 60px -30px rgba(10,30,90,.45);transition:opacity .35s,translate .5s cubic-bezier(.16,1,.3,1),visibility .35s}
.pmenu::before{content:"";position:absolute;left:0;right:0;top:-18px;height:18px}
.has-menu:hover .pmenu,.has-menu:focus-within .pmenu{opacity:1;visibility:visible;translate:-50% 0}
.pm-g h5{font-size:.7rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--blue);margin:2px 8px 8px}
.pm-item{display:flex!important;align-items:center;gap:12px;padding:7px 8px!important;border-radius:14px!important;color:var(--ink)!important;font-size:.88rem!important;line-height:1.25}
.pm-item:hover{background:var(--chip)}
.pm-th{flex:none;width:46px;height:34px;border-radius:8px;background:#dbe9f7 center/cover no-repeat}
.pm-item b{display:block;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:180px}
.pm-item small{display:block;color:var(--muted);font-size:.74rem}
@media (max-width:760px){
  .has-menu{display:flex;flex-wrap:wrap;align-items:center}
  .has-menu > a:first-child{flex:1}
  .pm-tog{display:grid;place-items:center;width:40px;height:40px;border-radius:12px;color:var(--muted)}
  .pm-tog svg{width:16px;transition:transform .4s}
  .has-menu.pm-open .pm-tog svg{transform:rotate(180deg)}
  .pmenu{position:static;width:100%;translate:none;grid-template-columns:1fr;box-shadow:none;background:transparent;border:0;padding:0 0 6px;
    opacity:1;visibility:visible;display:none;max-height:46vh;overflow:auto}
  .has-menu:hover .pmenu,.has-menu:focus-within .pmenu{translate:none}
  .has-menu.pm-open .pmenu{display:grid}
  .nav.docked{border-radius:0 0 20px 20px;padding:6px 10px 6px 18px}
}`;
  function nav(opt) {
    opt = opt || {};
    const el = document.getElementById('nav'); if (!el) return;
    const st2 = document.createElement('style'); st2.textContent = navCss; document.head.appendChild(st2);
    let ly = scrollY;
    addEventListener('scroll', () => {
      const y = scrollY;
      if (y > 140 && y > ly + 3) el.classList.add('docked');
      else if (y < ly - 3 || y <= 140) el.classList.remove('docked');
      ly = y;
    }, { passive: true });

    const a = el.querySelector('.nav-links a[data-i18n="nav.projects"]'); if (!a || !window.PROJECTS) return;
    const li = a.parentElement; li.classList.add('has-menu');
    const tog = document.createElement('button'); tog.className = 'pm-tog'; tog.setAttribute('aria-label', 'Show projects');
    tog.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
    const menu = document.createElement('div'); menu.className = 'pmenu';
    li.append(tog, menu);
    const build = () => {
      const id = document.documentElement.lang === 'id';
      const g = (title, list) => `<div class="pm-g"><h5>${title}</h5>${list.map(p => `<a class="pm-item" href="${p.url || ((opt.home ? '' : 'index.html') + '#p-' + slug(p.t))}" data-p="p-${slug(p.t)}"><i class="pm-th" style="background-image:url('${p.img}')"></i><span><b>${p.t}</b><small>${p.y}</small></span></a>`).join('')}</div>`;
      menu.innerHTML = g(id ? '2026 sampai sekarang' : '2026 to now', PROJECTS.recent) + g(id ? '2025 dan sebelumnya' : '2025 and earlier', PROJECTS.older);
    };
    build();
    li.addEventListener('pointerenter', build);
    tog.addEventListener('click', e => { e.stopPropagation(); build(); li.classList.toggle('pm-open'); });
    menu.addEventListener('click', e => {
      const it = e.target.closest('.pm-item'); if (!it) return;
      li.classList.remove('pm-open'); el.classList.remove('open'); document.activeElement && document.activeElement.blur();
      if (opt.home && !/\.html(\?|$)/.test(it.getAttribute('href'))) { e.preventDefault(); goProject(it.dataset.p); }
    });
    if (opt.home && /^#p-/.test(location.hash)) addEventListener('load', () => setTimeout(() => goProject(location.hash.slice(1)), 350));
  }
  function goProject(id) {
    const t = document.getElementById(id); if (!t) return;
    const hy = window.__hsY ? window.__hsY(t) : null;
    const y = hy != null ? hy : t.getBoundingClientRect().top + scrollY - 120;
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.5 }); else scrollTo({ top: y, behavior: 'smooth' });
    t.classList.add('in');
    setTimeout(() => { t.classList.add('flash'); setTimeout(() => t.classList.remove('flash'), 1800); }, 900);
  }

  window.FX = { hx, hint, tilt, auto, nav, goProject, icons: IC };
})();
