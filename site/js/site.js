(() => {
  const root = document.documentElement;
  const motion = root.classList.contains('motion');
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => t * t * (3 - 2 * t);
  const span = (v, a, b) => ease(clamp((v - a) / (b - a)));
  const move = (el, x, y, s = 1, r = 0) => {
    el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${s.toFixed(4)}) rotate(${r.toFixed(2)}deg)`;
  };

  const hero = $('.hero'), stage = $('.hero-stage');
  const plate = $('.plate'), ring = $('.ring-wrap'), title = $('.hero-title'), seeds = $('.seeds'),
        can = $('.can-wrap'), fore = $('.fore'), copy = $('.hero-copy');
  const explode = $('.explode'), ex = $('.ex-stage'), rig = $('.rig'), lid = $('.lid'), body = $('.piece.body'),
        interior = $('.interior'), column = $('.column'), bursts = $$('.burst'), rims = $$('.rim'),
        whole = $('.d-whole'), half = $('.d-half'), drift = $('.d-seeds'), labels = $$('.label');
  const taste = $('.taste'), wave = $('.wave');
  const froid = $$('.shoutmask span'), froidBox = $('.shoutmask');
  const wipe = $('.wipe'), w1 = $('.w1'), w2 = $('.w2');
  const moments = $('.moments'), track = $('.mo-track');

  /* ---------- découpe : le couvercle et le corps se rejoignent sur un arc ---------- */
  const arc = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16, u = 1 - t;
    const x = u*u*u*358 + 3*u*u*t*358 + 3*u*t*t*977 + t*t*t*977;
    const y = u*u*u*400 + 3*u*u*t*453 + 3*u*t*t*453 + t*t*t*400;
    arc.push(`${(x / 13.33).toFixed(2)}% ${(y / 20).toFixed(2)}%`);
  }
  lid.style.clipPath = `polygon(0 0,100% 0,100% 20%,${[...arc].reverse().join(',')},0 20%)`;
  body.style.clipPath = `polygon(0 20%,${arc.join(',')},100% 20%,100% 100%,0 100%)`;

  /* ---------- masque en forme de graine ---------- */
  const seedPts = (() => {
    const curves = [[[0,-11],[6,-5],[8,4],[0,11]], [[0,11],[-8,4],[-6,-5],[0,-11]]];
    const a = 28 * Math.PI / 180, out = [];
    curves.forEach(c => {
      for (let i = 0; i < 18; i++) {
        const t = i / 18, u = 1 - t;
        const p = k => u*u*u*c[0][k] + 3*u*u*t*c[1][k] + 3*u*t*t*c[2][k] + t*t*t*c[3][k];
        const x = p(0), y = p(1);
        out.push([x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]);
      }
    });
    return out;
  })();

  let W, H, EH, mobile, portrait, s0, s1, baseW, top = {}, travel = 0;

  function layoutLabels(cx, cy) {
    // positions fixes, calculées sur la vue ouverte
    labels.forEach(l => {
      const line = l.querySelector('i');
      if (mobile) { l.style.left = l.style.top = l.style.width = ''; return; }
      const [ax, ay0] = l.dataset.anchor.split(',').map(Number);
      const ay = ay0 < 400 ? ay0 - 180 : ay0 > 1200 ? ay0 + 600 : ay0;
      const x = cx + (ax - 667) * s1, y = cy + (ay - 1260) * s1;
      const lw = Math.min(272, W * .22), gap = Math.min(W * .17, 250);
      const right = l.dataset.side === 'right';
      const left = right ? cx + gap : cx - gap - lw;
      l.style.width = lw + 'px';
      l.style.left = left + 'px';
      const t = $('.ex-title');
      l.style.top = Math.max(y - 13, right ? 0 : t.offsetTop + t.offsetHeight + 22) + 'px';
      const len = Math.max(20, right ? left - x - 12 : x - (left + lw) - 12);
      line.style.width = len + 'px';
      line.style.left = right ? -(len + 12) + 'px' : (lw + 12) + 'px';
    });
  }

  function measure() {
    W = root.clientWidth;
    H = stage.offsetHeight;
    EH = ex.offsetHeight;
    mobile = W <= 760;
    portrait = H >= W;
    // échelle : pixels par unité de l’image de la canette (1333 x 2000)
    const labelRoom = mobile ? $('.labels').offsetHeight - 24 : 24;
    const titleRoom = mobile ? $('.ex-title').offsetHeight + 74 : 60;
    const avail = EH - (mobile ? titleRoom + labelRoom : 84);
    s0 = Math.min((EH - (mobile ? titleRoom + 70 : 100)) / 1644, W * (mobile ? .46 : .6) / 643);
    s1 = Math.min(avail / 2424, W * .5 / 643);
    baseW = 1333 * s0;
    rig.style.setProperty('--rw', baseW + 'px');
    const cx = W / 2;
    const cy = mobile ? titleRoom + avail / 2 : 60 + (EH - 60) / 2;
    geo = { cx, cy, cy0: mobile ? titleRoom + (EH - titleRoom) / 2 - 20 : cy };
    layoutLabels(cx, cy);
    [hero, explode, taste, froidBox, wipe, moments].forEach(el => {
      top[el.className.split(' ')[0]] = el.getBoundingClientRect().top + scrollY;
    });
    if (motion) {
      travel = Math.max(0, track.scrollWidth - W);
      moments.style.height = (travel + H) + 'px';
      // la hauteur des moments ne déplace que ce qui suit : les repères restent valables
    }
  }
  let geo;

  /* ---------- vue éclatée, q de 0 (fermée) à 1 (ouverte) ---------- */
  function drawExplode(q) {
    const o = span(q, .04, .46);            // ouverture
    const s = lerp(s0, s1, span(q, 0, .4));
    const k = s / s0;
    const midY = lerp(1050, 1260, o);
    const cy = lerp(geo.cy0, geo.cy, o);
    move(rig, geo.cx - 667 * s, cy - midY * s, k);
    move(lid, 0, -180 * o * s0, 1);
    move(body, 0, 600 * o * s0, 1);
    interior.style.transform = `translate3d(0,${600 * o * s0}px,0)`;
    interior.style.opacity = span(o, 0, .15);
    rims.forEach(el => { el.style.opacity = span(o, 0, .12); });
    move(column, 0, lerp(60, 0, o) * s0, 1);
    const b = span(q, .2, .6);
    bursts.forEach(el => {
      el.style.opacity = b;
      el.style.transform = `translate3d(0,0,0) scale(${lerp(.45, 1, b)},${lerp(.3, .5, b)}) rotate(${lerp(-30, 0, b)}deg)`;
    });

    // le fruit s’écarte
    const d = span(q, .1, .7), float = q * 40;
    const ww = whole.offsetWidth, hw = half.offsetWidth, sw = drift.offsetWidth, sh = drift.offsetHeight;
    const ex0 = mobile ? { x: -W * .39, y: EH * .06 } : { x: -W * .39, y: EH * .28 };
    const ex1 = mobile ? { x: W * .39, y: -EH * .12 } : { x: W * .39, y: -EH * .25 };
    move(whole, lerp(-ww * .5, ex0.x - ww / 2, d), lerp(0, ex0.y, d) - ww / 2 - float, lerp(.3, 1, d), lerp(30, -12, d));
    move(half, lerp(-hw * .5, ex1.x - hw / 2, d), lerp(0, ex1.y, d) - hw / 2 + float, lerp(.3, 1, d), lerp(-40, 8, d));
    whole.style.opacity = half.style.opacity = span(q, .08, .3);
    move(drift, -sw / 2, -sh / 2 - float, lerp(.25, .96, d), lerp(-8, 4, q));
    drift.style.opacity = span(q, .08, .3) * .85;

    if (mobile) $('.labels').style.opacity = span(q, .38, .46); else $('.labels').style.opacity = '';
    labels.forEach(l => {
      const at = +l.dataset.at, v = span(q, at, at + .09);
      l.style.opacity = v;
      const line = l.querySelector('i');
      line.style.transform = `scaleX(${v})`;
    });
  }

  /* ---------- ouverture : chaque plan à sa vitesse ---------- */
  let mx = 0, my = 0, tx = 0, ty = 0;
  function drawHero(p) {
    const m = portrait ? .55 : 1;
    const px = d => mx * d, py = d => my * d;
    move(plate, px(-8), p * H * .07 + py(-6), 1 + p * .08);
    move(ring, px(-18), -p * H * .1 * m + py(-12), 1 + p * .45, p * 40);
    move(title, px(-12), -p * H * .28 * m + py(-8), 1);
    move(seeds, px(26), -p * H * .55 * m + py(18), 1 + p * .25, p * -5);
    move(can, px(16), -p * H * .06 + py(10), 1 + p * .18, p * -11);
    move(fore, px(48), -p * H * .28 * m + py(32), 1 + p * .7);
    const gone = span(p, .08, .42);
    move(copy, 0, -gone * 90);
    copy.style.opacity = 1 - gone;
    copy.style.visibility = gone > .98 ? 'hidden' : '';
  }

  function drawSeedMask(r) {
    if (r >= .999) { ex.style.clipPath = 'none'; return; }
    const k = Math.pow(r, 1.6) * Math.hypot(W, EH) / 9;
    const cx = W * (portrait ? .64 : .73), cy = EH * .55;
    const x = lerp(cx, W / 2, r), y = lerp(cy, EH / 2, r);
    ex.style.clipPath = `polygon(${seedPts.map(([a, b]) => `${(x + a * k).toFixed(1)}px ${(y + b * k).toFixed(1)}px`).join(',')})`;
  }

  function update() {
    const y = scrollY, vh = H;
    const vhUnit = innerHeight;
    if (y < top.explode + vhUnit * 2) drawHero(clamp((y - top.hero) / (vhUnit * 1.5)));
    const r = (y - top.explode) / (vhUnit * .9);
    drawSeedMask(clamp(r));
    can.style.opacity = 1 - span(r, .05, .4);
    const exEnd = explode.offsetHeight - EH;
    drawExplode(clamp((y - top.explode - vhUnit * .9) / (exEnd - vhUnit * .9)));

    const tt = top.taste - y;              // position de la section goût dans la fenêtre
    if (tt < vh * 1.6 && tt > -vh) wave.style.transform = `scaleY(${lerp(.35, 1.1, span(vh - tt, 0, vh * .75)).toFixed(3)})`;

    const ft = top.shoutmask - y;
    if (ft < vh && ft > -froidBox.offsetHeight) {
      const f = (vh - ft) / (vh + froidBox.offsetHeight) - .5;
      froid.forEach((el, i) => move(el, f * W * (i % 2 ? .22 : -.22), 0));
    }

    const wt = wipe.getBoundingClientRect().top;
    const wp = span(vh - wt, vh * .02, vh * .6);
    w1.style.transform = `translate3d(${(wp - 1) * 108}%,0,0) skewY(-7deg)`;
    w2.style.transform = `translate3d(${(1 - wp) * 108}%,0,0) skewY(-7deg)`;

    const mt = moments.getBoundingClientRect().top;
    move(track, -clamp(-mt, 0, travel), 0);
  }

  /* ---------- une seule boucle rAF ---------- */
  let queued = false;
  const tick = () => {
    queued = false;
    mx += (tx - mx) * .08; my += (ty - my) * .08;
    update();
    if (Math.abs(tx - mx) + Math.abs(ty - my) > .004) request();
  };
  const request = () => { if (!queued) { queued = true; requestAnimationFrame(tick); } };

  function still() {          // mouvement réduit : tout est composé et ouvert
    measure();
    drawExplode(1);
  }

  const refresh = () => { if (motion) { measure(); update(); } else still(); };
  addEventListener('resize', refresh);
  addEventListener('load', refresh);
  document.fonts && document.fonts.ready.then(refresh);
  refresh();

  if (motion) {
    addEventListener('scroll', request, { passive: true });
    if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
      stage.addEventListener('pointermove', e => {
        tx = e.clientX / W - .5; ty = e.clientY / H - .5; request();
      });
      stage.addEventListener('pointerleave', () => { tx = ty = 0; request(); });
    }
  }

  /* ---------- aucune donnée n’est envoyée ---------- */
  $$('[data-say]').forEach(b => b.addEventListener('click', () => { $('.say').textContent = b.dataset.say; }));
  $('.news').addEventListener('submit', e => {
    e.preventDefault();
    const input = $('#mail'), out = $('.news-say');
    if (!input.value || !input.checkValidity()) { out.textContent = 'Saisis une adresse e-mail valide.'; input.focus(); return; }
    out.textContent = 'C’est noté. Comme il s’agit d’un concept, ton adresse n’est ni envoyée ni enregistrée.';
    input.value = '';
  });

  /* ---------- aide à la vérification : ?y=1234 ---------- */
  const q = new URLSearchParams(location.search).get('y');
  if (q !== null) {
    $$('img[loading]').forEach(i => i.loading = 'eager');
    addEventListener('load', () => setTimeout(() => {
      root.style.scrollBehavior = 'auto';
      refresh();
      scrollTo(0, +q);
      if (motion) update();
    }, 60));
  }
})();
