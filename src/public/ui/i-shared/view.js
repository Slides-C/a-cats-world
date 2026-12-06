/* A Cats World · C1 view switcher: Town, Cinematic, First-person. */
(() => {
  if (window.__view) return;

  const CATS = ['orange', 'monocle', 'fluff', 'static', 'calico', 'sia', 'buzz'];
  const PLAZA = { x: 40.5, y: 0.7, z: 28.5 };
  const PRESETS = {
    wide:     { dist: 36,  phi: 0.70, theta: 0.55, y: 0.7,  plaza: true },
    overhead: { dist: 30,  phi: 0.16, theta: 0.20, y: 0.2,  plaza: true },
    hero:     { dist: 7.0,  phi: 1.42, theta: 0.78, y: 0.72 },
    close:    { dist: 7.2,  phi: 0.96, theta: 0.35, y: 1.15 },
    orbit:    { dist: 15,   phi: 0.86, theta: null, y: 0.85, follow: true, spin: true },
    follow:   { dist: 17,   phi: 0.88, theta: null, y: 0.90, follow: true }
  };
  const ANGLES = [
    ['wide', 'Wide'],
    ['overhead', 'Overhead'],
    ['hero', 'Low hero'],
    ['close', 'Close-up'],
    ['orbit', 'Orbit'],
    ['follow', 'Follow']
  ];

  let mode = 'town';
  let angle = 'wide';
  let autoOn = false;
  let autoAt = 0;
  let lastInput = 0;
  let rideId = null;
  const RL = { y: 0, p: 0, ly: null, lp: null, t: 0, h: null, px: null };
  let tween = null;
  let cinFollow = null;
  let last = performance.now();
  let hintT = 0;
  let raf = 0;
  let keepCat = null;

  const $ = (id) => document.getElementById(id);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const lerp = (a, b, t) => a + (b - a) * t;
  const lerpAng = (a, b, t) => {
    let d = b - a;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return a + d * t;
  };

  function town() { return window.__town; }
  function cam() { return window.__cam; }
  function ctl() { return window.__controls; }

  function sphOf(c, t) {
    const dx = c.position.x - t.x, dy = c.position.y - t.y, dz = c.position.z - t.z;
    const r = Math.hypot(dx, dy, dz) || 1;
    return { r, phi: Math.acos(clamp(dy / r, -1, 1)), theta: Math.atan2(dx, dz) };
  }
  function applySph(c, t, s) {
    const sp = Math.sin(s.phi);
    c.position.set(
      t.x + s.r * sp * Math.sin(s.theta),
      t.y + s.r * Math.cos(s.phi),
      t.z + s.r * sp * Math.cos(s.theta)
    );
    if (c.lookAt) c.lookAt(t.x, t.y, t.z);
  }

  function catPos(id) {
    if (!id) return null;
    const C = window.__C3 && window.__C3[id];
    if (C && C.head && C.head.matrixWorld) {
      const e = C.head.matrixWorld.elements;
      return { x: e[12], y: e[13], z: e[14] };
    }
    const t = town();
    const RS = t && t.RS && t.RS();
    const r = RS && RS[id];
    if (r) return { x: r.x, y: (r.y || 0) + 0.9, z: r.z };
    return null;
  }
  function catHeading(id) {
    const C3 = window.__C3 && window.__C3[id];
    if (C3 && typeof C3.heading === 'number') return C3.heading;
    const t = town();
    const RS = t && t.RS && t.RS();
    const r = RS && RS[id];
    if (r && r.heading != null) return r.heading;
    const C = window.__C3 && window.__C3[id];
    if (C && C.root && C.root.rotation) return C.root.rotation.y;
    return 0;
  }
  function pickCat() {
    const on = document.querySelector('#avatars button.on');
    if (on && on.dataset.follow) return on.dataset.follow;
    if (cinFollow) return cinFollow;
    const t = town();
    const S = t && t.S && t.S();
    if (S) {
      for (const id of CATS) {
        const s = S[id];
        if (s && (s.walking || ((s.vx || 0) * (s.vx || 0) + (s.vz || 0) * (s.vz || 0) > 0.05))) return id;
      }
    }
    return 'orange';
  }
  function catName(id) {
    const b = document.querySelector(`#avatars button[data-follow="${id}"]`);
    return (b && (b.getAttribute('title') || (b.querySelector('span') && b.querySelector('span').textContent))) || id;
  }

  function setFix(px, py, pz, lx, ly, lz, fov) {
    const arr = [px, py, pz, lx, ly, lz];
    if (fov != null) arr.push(fov);
    window.__camFix = arr;
  }
  function clearFix() { if (window.__camFix) window.__camFix = null; }

  function markAvatar(id) {
    document.querySelectorAll('#avatars button').forEach(b => {
      const on = !!id && b.dataset.follow === id;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      const name = (b.querySelector('span') && b.querySelector('span').textContent) || b.dataset.follow;
      b.setAttribute('aria-label', on ? ('Stop following ' + name) : ('Follow ' + name));
    });
    syncFollowStop();
    // Do not call __town.select: it leaves free-camera and cuts back to a default follow shot.
  }

  function stopFollow() {
    const t = town();
    if (t && t.free) t.free();
    markAvatar(null);
  }

  function syncFollowStop() {
    const st = $('followStop');
    if (!st) return;
    const on = document.querySelector('#avatars button.on');
    const id = on && on.dataset.follow;
    if (id && !document.body.classList.contains('ride')) {
      const name = catName(id);
      st.hidden = false;
      st.innerHTML = '<span aria-hidden="true">✕</span> Stop following ' + name;
      st.setAttribute('aria-label', 'Stop following ' + name);
    } else {
      st.hidden = true;
    }
  }

  // One mode at a time: cancel everything the previous mode left running (tweens, auto shots, spin,
  // fixed camera, ride, pick menu, hint, panel) before the next mode starts.
  function resetAll() {
    const k = ctl();
    tween = null;
    autoOn = false;
    autoAt = 0;
    rideId = null;
    rideReset();
    clearFix();
    document.body.classList.remove('ride', 'view-on');
    const tag = $('rideTag'); if (tag) tag.hidden = true;
    const h = $('viewHint'); if (h) { h.classList.remove('on'); clearTimeout(hintT); }
    closePick();
    if (k) {
      k.enabled = true; k.autoRotate = false;
      if (k._max0 != null) k.maxPolarAngle = k._max0;
    }
    try { const a = document.activeElement; if (a && a.blur && a !== document.body && a.closest && a.closest('#viewBox,#cinBar,#avatars,#eyePick,#rideExit')) a.blur(); } catch (_) {}
  }

  function goTownCam() {
    const t = town(), k = ctl();
    rideId = null;
    autoOn = false;
    cinFollow = null;
    tween = null;
    clearFix();
    document.body.classList.remove('ride');
    if (t && t.FP && t.FP.on) t.fp(false);
    if (k) {
      k.enabled = true; k.autoRotate = false;
      if (k._max0 != null) k.maxPolarAngle = k._max0;
    }
    const id = keepCat || pickCat();
    keepCat = null;
    if (t && t.follow) t.follow(id);
    markAvatar(id);
    const tag = $('rideTag'); if (tag) tag.hidden = true;
  }

  function enterCin(first) {
    const t = town(), k = ctl();
    rideId = null;
    document.body.classList.remove('ride');
    clearFix();
    if (t && t.FP && t.FP.on) t.fp(false);
    if (t && t.free) t.free();
    if (k) {
      k.enabled = true; k.autoRotate = false;
      if (k._max0 == null) k._max0 = k.maxPolarAngle;
      k.maxPolarAngle = 1.52;
    }
    setAngle(first || angle || 'wide');
  }

  function enterFP(id) {
    const t = town(), k = ctl();
    autoOn = false;
    cinFollow = null;
    tween = null;
    clearFix();
    if (k) k.autoRotate = false;
    rideReset();
    if (id) {
      cinFollow = id;
      markAvatar(id);
      if (t && t.follow) t.follow(id);
      if (t && t.fp && !(t.FP && t.FP.on)) t.fp(true);
      rideId = id;
      document.body.classList.add('ride');
      const tag = $('rideTag');
      if (tag) { tag.hidden = false; tag.textContent = 'Seeing through ' + catName(id) + "'s eyes"; }
      if (document.pointerLockElement) try { document.exitPointerLock(); } catch (_) {}
    } else {
      rideId = null;
      cinFollow = null;
      markAvatar(null);
      document.body.classList.remove('ride');
      const tag = $('rideTag'); if (tag) tag.hidden = true;
      if (t && t.fp && !(t.FP && t.FP.on)) t.fp(true);
    }
  }

  function setMode(next, opts) {
    opts = opts || {};
    const prevCat = (document.querySelector('#avatars button.on') || {}).dataset;
    keepCat = opts.cat || (prevCat && prevCat.follow) || cinFollow || null;
    resetAll();
    cinFollow = next === 'cin' ? keepCat : null;
    mode = next;
    document.body.classList.toggle('cin', mode === 'cin');
    document.body.classList.toggle('view-fp', mode === 'fp');
    document.body.classList.remove('view-on');
    if (mode !== 'fp') {
      document.body.classList.remove('ride');
      const tag = $('rideTag'); if (tag) tag.hidden = true;
    }
    if (mode === 'town') goTownCam();
    else if (mode === 'cin') enterCin(opts.angle || 'wide');
    else if (mode === 'fp') enterFP(opts.eyes || null);
    syncUi();
    hint(mode === 'fp' && rideId ? 'ride' : mode);
    closePick();
  }

  function subjectFor(p) {
    if (p.plaza) return { id: null, x: PLAZA.x, y: p.y, z: PLAZA.z };
    const id = cinFollow || pickCat();
    const pos = catPos(id);
    if (pos) return { id, x: pos.x, y: p.y ?? pos.y, z: pos.z };
    return { id: null, x: PLAZA.x, y: p.y, z: PLAZA.z };
  }

  function setAngle(name) {
    if (!PRESETS[name]) return;
    angle = name;
    const p = PRESETS[name];
    if (p.follow) cinFollow = cinFollow || pickCat();
    if (!p.follow && !p.plaza) cinFollow = cinFollow || pickCat();
    const sub = subjectFor(p);
    if (sub.id) { cinFollow = sub.id; markAvatar(sub.id); }
    else markAvatar(null);
    const c = cam(), k = ctl();
    if (k) k.autoRotate = false;
    try { const a = document.activeElement; if (a && a.blur && a.closest && a.closest('#cinBar')) a.blur(); } catch (_) {}
    if (!c || !k) return;
    const fromT = { x: k.target.x, y: k.target.y, z: k.target.z };
    const fromS = sphOf(c, fromT);
    const theta = p.theta == null ? fromS.theta : p.theta;
    startTween(fromT, fromS, { x: sub.x, y: sub.y, z: sub.z }, { r: p.dist, phi: p.phi, theta }, 1.1, () => {
      if (k) {
        k.autoRotate = !!(autoOn || p.spin);
        k.autoRotateSpeed = p.spin && !autoOn ? 0.55 : 0.28;
      }
    });
    lastInput = performance.now();
    syncUi();
  }

  function startTween(fromT, fromS, toT, toS, dur, done) {
    const k = ctl();
    if (k) k.enabled = false;
    tween = { t0: performance.now(), dur: (dur || 1) * 1000, fromT, fromS, toT, toS, done };
  }

  function stepTween(now) {
    if (!tween) return false;
    const u = clamp((now - tween.t0) / tween.dur, 0, 1);
    const e = ease(u);
    const t = {
      x: lerp(tween.fromT.x, tween.toT.x, e),
      y: lerp(tween.fromT.y, tween.toT.y, e),
      z: lerp(tween.fromT.z, tween.toT.z, e)
    };
    const s = {
      r: lerp(tween.fromS.r, tween.toS.r, e),
      phi: lerp(tween.fromS.phi, tween.toS.phi, e),
      theta: lerpAng(tween.fromS.theta, tween.toS.theta, e)
    };
    const c = cam(), k = ctl();
    if (c && k) {
      applySph(c, t, s);
      k.target.set(t.x, t.y, t.z);
      setFix(c.position.x, c.position.y, c.position.z, t.x, t.y, t.z);
    }
    if (u >= 1) {
      const fn = tween.done;
      tween = null;
      if (k) k.enabled = true;
      requestAnimationFrame(() => { if (!tween && mode === 'cin') clearFix(); });
      if (fn) fn();
      return false;
    }
    return true;
  }

  function nextAutoShot(now) {
    const shots = ['wide', 'hero', 'close', 'overhead', 'follow', 'orbit', 'hero', 'close'];
    const i = shots.indexOf(angle);
    const next = shots[(i + 1) % shots.length];
    const p = PRESETS[next];
    if (!p.plaza) cinFollow = pickCat();
    autoAt = now + (p.plaza ? 9000 : 11000);
    setAngle(next);
  }

  function stepCin(now, dt) {
    if (mode !== 'cin') return;
    if (stepTween(now)) return;
    const k = ctl(), c = cam();
    if (!k || !c) return;
    const p = PRESETS[angle];
    if (p && p.follow && cinFollow && now - lastInput > 280) {
      const pos = catPos(cinFollow);
      if (pos) {
        const d = 1 - Math.exp(-3.2 * dt);
        k.target.x += (pos.x - k.target.x) * d;
        k.target.y += ((p.y ?? pos.y) - k.target.y) * d;
        k.target.z += (pos.z - k.target.z) * d;
      }
    }
    k.autoRotate = !!(autoOn || (p && p.spin));
    if (k.autoRotate) k.autoRotateSpeed = (p && p.spin && !autoOn) ? 0.55 : 0.28;
    if (autoOn && now - lastInput > 4000 && now >= autoAt) nextAutoShot(now);
  }

  // POV ride: the camera sits just in front of the cat's eyes and looks where the cat looks; drag / swipe looks around
  // (an offset on top of the cat's heading that eases back once you let go); nothing here captures the pointer or the taps.
  function rideReset() { RL.y = RL.p = 0; RL.ly = RL.lp = null; RL.t = 0; RL.h = null; RL.px = null; }
  function stepRide(now, dt) {
    if (mode !== 'fp' || !rideId) return;
    const t = town();
    if (!t || !t.FP || !t.FP.on) return;
    const pos = catPos(rideId);
    if (!pos) return;
    const FP = t.FP;
    // user look input since the last frame (main.js drag / swipe / pointer-lock moves FP.ty / FP.tp)
    if (RL.ly != null) {
      const dy = FP.ty - RL.ly, dp = FP.tp - RL.lp;
      if (Math.abs(dy) + Math.abs(dp) > 1e-5) { RL.y += dy; RL.p = clamp(RL.p + dp, -0.9, 0.75); RL.t = now; }
    }
    if (now - RL.t > 2600) { const k = 1 - Math.exp(-1.2 * dt); RL.y -= RL.y * k; RL.p -= RL.p * k; }
    // heading eased (a turning cat turns the view smoothly, no snaps)
    const h0 = catHeading(rideId);
    if (RL.h == null) RL.h = h0; else RL.h = lerpAng(RL.h, h0, 1 - Math.exp(-8 * dt));
    const h = RL.h, sh = Math.sin(h), ch = Math.cos(h);
    const st = t.S && t.S() && t.S()[rideId];
    const act = st && (st.act || st.anim);
    const scope = act === 'stargaze' || (st && st.anim === 'scope');
    // eye point: in front of the face (outside the head), a little above the eye line;
    // at the telescope: just past the end of the tube, looking along it at the sky (what the cat sees through it)
    const fwd = scope ? 1.56 : 0.42, up = scope ? 0.8 : 0.1;
    let x = pos.x + sh * fwd, y = pos.y + up, z = pos.z + ch * fwd;
    if (RL.px) { const k = 1 - Math.exp(-14 * dt); x = RL.px[0] + (x - RL.px[0]) * k; y = RL.px[1] + (y - RL.px[1]) * k; z = RL.px[2] + (z - RL.px[2]) * k; }
    RL.px = [x, y, z];
    const yaw = h + RL.y, pitch = (scope ? 0.42 : -0.06) + RL.p, cp = Math.cos(pitch);
    const lx = x + Math.sin(yaw) * cp * 3, ly = y + Math.sin(pitch) * 3, lz = z + Math.cos(yaw) * cp * 3;
    FP.x = x; FP.z = z; FP.y = y;
    FP.yaw = FP.ty = yaw + Math.PI; FP.pitch = FP.tp = pitch;
    RL.ly = FP.ty; RL.lp = FP.tp;
    FP.vx = FP.vz = 0; if (FP.keys) FP.keys.clear(); FP.joy = [0, 0];
    setFix(x, y, z, lx, ly, lz, 62);
  }

  function tick(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const t = town();
    const fpOn = !!(t && t.FP && t.FP.on);
    if (fpOn && mode !== 'fp') {
      resetAll();
      mode = 'fp';
      cinFollow = null;
      markAvatar(null);
      document.body.classList.add('view-fp');
      document.body.classList.remove('cin', 'ride');
      syncUi();
      hint('fp');
    } else if (!fpOn && mode === 'fp') {
      const back = rideId;
      resetAll();
      mode = 'town';
      const id = back || pickCat();
      markAvatar(id);
      document.body.classList.remove('view-fp', 'cin', 'ride');
      const tag = $('rideTag'); if (tag) tag.hidden = true;
      if (t && t.follow) t.follow(id);
      syncUi();
    }
    if (mode === 'cin') stepCin(now, dt);
    else if (mode === 'fp') stepRide(now, dt);
    raf = requestAnimationFrame(tick);
  }

  function hint(m) {
    const el = $('viewHint');
    if (!el) return;
    const touch = matchMedia('(pointer: coarse)').matches || innerWidth < 760;
    const msgs = {
      town: '',
      cin: 'Drag to look around · scroll or pinch to zoom · pick an angle or Auto',
      fp: touch
        ? 'Left stick to walk · drag to look · tap a cat to see through their eyes'
        : 'WASD to walk · Shift to run · drag to look · Esc to exit',
      ride: touch
        ? 'Drag to look around · tap another cat to switch · the eye button changes view'
        : 'Drag to look around · click another cat to switch · Esc or Exit cat view to leave'
    };
    el.textContent = msgs[m] || '';
    el.classList.toggle('on', !!msgs[m]);
    clearTimeout(hintT);
    if (msgs[m]) hintT = setTimeout(() => el.classList.remove('on'), 5200);
  }

  function syncUi() {
    const box = $('viewBox');
    if (!box) return;
    box.querySelectorAll('[data-view]').forEach(b => {
      const on = b.dataset.view === mode;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const vb = $('viewBtn');
    if (vb) {
      vb.setAttribute('aria-expanded', document.body.classList.contains('view-on') ? 'true' : 'false');
      vb.classList.toggle('on', mode !== 'town' || document.body.classList.contains('view-on'));
    }
    const bar = $('cinBar');
    if (bar) {
      bar.hidden = mode !== 'cin';
      bar.querySelectorAll('[data-ang]').forEach(b => b.classList.toggle('on', b.dataset.ang === angle));
      const au = bar.querySelector('[data-auto]');
      if (au) { au.classList.toggle('on', autoOn); au.setAttribute('aria-pressed', autoOn ? 'true' : 'false'); }
    }
  }

  function togglePanel() {
    if (document.body.classList.contains('bub-on') || document.body.classList.contains('m-open')) return;
    document.body.classList.toggle('view-on');
    syncUi();
  }

  function setAuto(on) {
    autoOn = !!on;
    autoAt = performance.now() + 900;
    const k = ctl();
    if (k) k.autoRotate = autoOn || !!(PRESETS[angle] && PRESETS[angle].spin);
    syncUi();
  }

  function closePick() {
    const p = $('eyePick');
    if (p) p.hidden = true;
  }

  function showPick(btn) {
    const id = btn.dataset.follow;
    const p = $('eyePick');
    if (!p || !id) return;
    p.hidden = false;
    p.dataset.id = id;
    const name = catName(id);
    const f = p.querySelector('[data-act="follow"] span');
    const e = p.querySelector('[data-act="eyes"] span');
    if (f) f.textContent = 'Follow ' + name;
    if (e) e.textContent = 'See through my eyes';
    p.style.left = '0px';
    p.style.bottom = '0px';
    const w = p.offsetWidth || 200, h = p.offsetHeight || 84;
    const r = btn.getBoundingClientRect();
    let left = r.left + r.width / 2 - w / 2;
    left = Math.max(10, Math.min(innerWidth - w - 10, left));
    p.style.left = left + 'px';
    p.style.bottom = Math.max(10, innerHeight - r.top + 10) + 'px';
  }

  function mount() {
    if ($('viewBtn')) return;
    const btn = document.createElement('button');
    btn.id = 'viewBtn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Change view');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'viewBox');
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.6 12c2.3-4.1 5.5-6.2 9.4-6.2s7.1 2.1 9.4 6.2c-2.3 4.1-5.5 6.2-9.4 6.2S4.9 16.1 2.6 12z"/><circle cx="12" cy="12" r="3.3"/><circle cx="13.3" cy="10.7" r="1" fill="currentColor" stroke="none"/></svg>';
    document.body.appendChild(btn);

    // camera button: an instant photo of the town only (the 3D canvas; no buttons, avatars, name tags or bubbles)
    const snapBtn = document.createElement('button');
    snapBtn.id = 'snapBtn';
    snapBtn.type = 'button';
    snapBtn.setAttribute('aria-label', 'Take a photo of the town');
    snapBtn.title = 'Take a photo';
    snapBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8.2h3.1l1.6-2.4h6.6l1.6 2.4H20a1.2 1.2 0 0 1 1.2 1.2v8.4a1.2 1.2 0 0 1-1.2 1.2H4a1.2 1.2 0 0 1-1.2-1.2V9.4A1.2 1.2 0 0 1 4 8.2z"/><circle cx="12" cy="13.2" r="3.4"/></svg>';
    document.body.appendChild(snapBtn);
    snapBtn.addEventListener('click', e => { e.stopPropagation(); snap(); });

    const box = document.createElement('div');
    box.id = 'viewBox';
    box.innerHTML =
      '<button type="button" data-view="cin" aria-pressed="false"><span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4.5" width="16" height="15" rx="2"/><path d="M8 4.5v15M16 4.5v15M4 9h4M4 15h4M16 9h4M16 15h4"/></svg></span><span class="lb">Cinematic</span></button>' +
      '<button type="button" data-view="fp" aria-pressed="false"><span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M3.5 12h3.2M17.3 12h3.2M12 3.5v3.2M12 17.3v3.2"/><path d="M6.2 6.2l2.1 2.1M15.7 15.7l2.1 2.1M17.8 6.2l-2.1 2.1M8.3 15.7l-2.1 2.1"/></svg></span><span class="lb">First-person</span></button>' +
      '<button type="button" data-view="town" aria-pressed="true"><span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19V9.5L12 4.5l7.5 5V19"/><path d="M9 19v-6h6v6"/></svg></span><span class="lb">Town</span></button>';
    document.body.appendChild(box);

    const bar = document.createElement('div');
    bar.id = 'cinBar';
    bar.hidden = true;
    bar.setAttribute('role', 'toolbar');
    bar.setAttribute('aria-label', 'Camera angles');
    bar.innerHTML = ANGLES.map(([k, lab]) => '<button type="button" data-ang="' + k + '">' + lab + '</button>').join('')
      + '<button type="button" data-auto aria-pressed="false">Auto</button>';
    document.body.appendChild(bar);

    const hintEl = document.createElement('div');
    hintEl.id = 'viewHint';
    document.body.appendChild(hintEl);

    const tag = document.createElement('div');
    tag.id = 'rideTag';
    tag.hidden = true;
    document.body.appendChild(tag);

    const ex = document.createElement('button');
    ex.id = 'rideExit'; ex.type = 'button';
    ex.setAttribute('aria-label', 'Exit cat view');
    ex.innerHTML = '<span aria-hidden="true">✕</span> Exit cat view';
    document.body.appendChild(ex);
    ex.addEventListener('click', e => { e.stopPropagation(); setMode('town'); });
    const st = document.createElement('button');
    st.id = 'followStop'; st.type = 'button';
    st.hidden = true;
    st.setAttribute('aria-label', 'Stop following');
    st.innerHTML = '<span aria-hidden="true">✕</span> Stop following';
    document.body.appendChild(st);
    st.addEventListener('click', e => { e.stopPropagation(); stopFollow(); });
    if (!$('rideExitCss')) {
      const css = document.createElement('style'); css.id = 'rideExitCss';
      css.textContent = '#rideExit{position:fixed;left:50%;transform:translateX(-50%);z-index:36;display:none;align-items:center;gap:6px;'
        + 'bottom:calc(max(16px, env(safe-area-inset-bottom)) + 128px);padding:9px 16px;border-radius:999px;cursor:pointer;'
        + 'font:800 13px var(--font-ui, system-ui);color:var(--ink, #4a3a48);background:var(--bar-bg, #fff8fbee);border:var(--bar-bd, 1px solid #fff);box-shadow:var(--bar-sh, 0 8px 22px #c9a0b844)}'
        + '#rideExit span{font-size:12px;opacity:.75}#rideExit:hover{color:#7a3d58}'
        + 'body.ride #rideExit{display:inline-flex;pointer-events:auto}'
        + 'body.bub-on #rideExit, body.m-open #rideExit{visibility:hidden;pointer-events:none!important}'
        + 'body.ride #fpBtn, body.ride #fpHint, body.ride #fpJoy{display:none!important}'
        + '@media (max-width:760px){#rideExit{bottom:calc(max(12px, env(safe-area-inset-bottom)) + 122px)}}'
        + '#followStop{position:fixed;left:50%;transform:translateX(-50%);z-index:36;display:inline-flex;align-items:center;gap:6px;'
        + 'bottom:calc(max(16px, env(safe-area-inset-bottom)) + 84px);padding:9px 16px;border-radius:999px;cursor:pointer;'
        + 'font:800 13px var(--font-ui, system-ui);color:var(--ink, #4a3a48);background:var(--bar-bg, #fff8fbee);border:var(--bar-bd, 1px solid #fff);box-shadow:var(--bar-sh, 0 8px 22px #c9a0b844)}'
        + '#followStop span{font-size:12px;opacity:.75}#followStop:hover{color:#7a3d58}'
        + '#followStop[hidden]{display:none!important}'
        + 'body.bub-on #followStop, body.m-open #followStop, body.lp-on #followStop, body.ride #followStop{visibility:hidden;pointer-events:none!important}'
        + '@media (max-width:760px){#followStop{left:auto;right:12px;transform:none;bottom:calc(max(12px, env(safe-area-inset-bottom)) + 76px)}}';
      document.head.appendChild(css);
    }

    const pick = document.createElement('div');
    pick.id = 'eyePick';
    pick.hidden = true;
    pick.innerHTML = '<button type="button" data-act="follow"><span>Follow</span></button><button type="button" data-act="eyes"><span>See through my eyes</span></button>';
    document.body.appendChild(pick);

    btn.addEventListener('click', e => { e.stopPropagation(); togglePanel(); });
    box.addEventListener('click', e => {
      const b = e.target.closest('[data-view]');
      if (!b) return;
      setMode(b.dataset.view);
    });
    bar.addEventListener('click', e => {
      const a = e.target.closest('[data-auto]');
      if (a) { setAuto(!autoOn); return; }
      const b = e.target.closest('[data-ang]');
      if (b) setAngle(b.dataset.ang);
    });
    pick.addEventListener('click', e => {
      const b = e.target.closest('[data-act]');
      const id = pick.dataset.id;
      if (!b || !id) return;
      closePick();
      if (b.dataset.act === 'eyes') setMode('fp', { eyes: id });
      else {
        cinFollow = id;
        markAvatar(id);
        const t = town();
        if (mode === 'fp') { setMode('town'); if (t && t.follow) t.follow(id); markAvatar(id); }
        else if (mode === 'cin') setAngle('follow');
        else if (t && t.follow) t.follow(id);
      }
    });

    // Bind only on the avatar row, in capture, so we can offer Follow / See through my eyes
    // without a document-level listener that would intercept Menu or other chrome.
    const row = $('avatars');
    if (row && !row._viewBound) {
      row._viewBound = true;
      row.addEventListener('click', e => {
        const b = e.target.closest('[data-follow]');
        if (!b || !row.contains(b)) return;
        e.preventDefault();
        e.stopPropagation();
        const id = b.dataset.follow;
        document.body.classList.remove('view-on');
        /* Avatar row: follow only. Dashboard opens when the visitor taps the cat in town. */
        if (b.classList.contains('on')) { stopFollow(); syncUi(); return; }
        pick.dataset.id = id;
        const go = pick.querySelector('[data-act=follow]');
        if (go) go.click(); /* follow the cat in town */
        else {
          const t = town();
          if (t && t.follow) t.follow(id);
          markAvatar(id);
        }
        syncUi();
      }, true);
    }

    // Click-outside: bubble phase, never preventDefault, never stop the event.
    document.addEventListener('pointerup', e => {
      const t = e.target;
      if (pick && !pick.hidden && !pick.contains(t) && !(t && t.closest && t.closest('#avatars'))) closePick();
      if (document.body.classList.contains('view-on') && btn && !btn.contains(t) && box && !box.contains(t)) {
        document.body.classList.remove('view-on');
        syncUi();
      }
    });

    addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      if (document.body.classList.contains('m-open') || document.body.classList.contains('bub-on')) return;
      if (pick && !pick.hidden) { closePick(); return; }
      if (document.body.classList.contains('view-on')) { document.body.classList.remove('view-on'); syncUi(); return; }
      if (mode === 'cin' || (mode === 'fp' && rideId)) { setMode('town'); return; }
      if (document.querySelector('#avatars button.on')) { stopFollow(); return; }
    });

    const note = () => { lastInput = performance.now(); };
    const world = document.getElementById('world');
    if (world) world.addEventListener('pointerdown', () => { if (mode === 'cin') note(); });
    addEventListener('wheel', () => { if (mode === 'cin') note(); }, { passive: true });

    syncUi();
  }

  // ---------- town photo ----------
  function stamp() {
    const d = new Date(), p = n => String(n).padStart(2, '0');
    return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes());
  }
  function toBlob(url) {
    const i = url.indexOf(','), bin = atob(url.slice(i + 1)), a = new Uint8Array(bin.length);
    for (let k = 0; k < bin.length; k++) a[k] = bin.charCodeAt(k);
    return new Blob([a], { type: 'image/png' });
  }
  function toast(msg) {
    let t = $('snapToast');
    if (!t) { t = document.createElement('div'); t.id = 'snapToast'; t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.remove('on'); void t.offsetWidth; t.classList.add('on');
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 1800);
  }
  function flash() {
    let f = $('snapFlash');
    if (!f) { f = document.createElement('div'); f.id = 'snapFlash'; document.body.appendChild(f); }
    f.classList.remove('on'); void f.offsetWidth; f.classList.add('on');
  }
  function download(blob, name) {
    const u = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = u; a.download = name; a.rel = 'noopener'; a.style.display = 'none';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 4000);
  }
  function snap() {
    const fn = window.__snapTown;
    if (!fn) { toast('The town is still loading'); return; }
    let url;
    try { url = fn('image/png'); } catch (err) { toast('Could not take a photo'); return; }
    if (!url || url.length < 64) { toast('Could not take a photo'); return; }
    flash();
    const name = 'a-cats-world-' + stamp() + '.png', blob = toBlob(url);
    window.__lastSnap = { name, size: blob.size };
    // phones and tablets: the share sheet (Save Image puts it in Photos); computers: straight to downloads
    const touch = matchMedia('(pointer: coarse)').matches && !matchMedia('(pointer: fine)').matches;
    let file = null;
    try { file = new File([blob], name, { type: 'image/png' }); } catch (err) { file = null; }
    if (touch && file && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], title: 'A Cats World' })
        .then(() => toast('Saved'))
        .catch(err => { if (err && err.name === 'AbortError') return; download(blob, name); toast('Saved'); });
      return;
    }
    download(blob, name);
    toast('Saved');
  }

  function ready(fn) {
    if (window.__town && window.__cam) { fn(); return; }
    const i = setInterval(() => { if (window.__town && window.__cam) { clearInterval(i); fn(); } }, 40);
    setTimeout(() => clearInterval(i), 20000);
  }

  function boot() {
    mount();
    ready(() => { raf = requestAnimationFrame(tick); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.__view = {
    set: setMode,
    angle: setAngle,
    auto: setAuto,
    eyes: (id) => setMode('fp', { eyes: id }),
    get riding() { return mode === 'fp' && !!rideId; },
    snap,
    get mode() { return mode; },
    get ride() { return rideId; },
    get busy() { return !!tween; },
    catPos,
    get angleName() { return angle; }
  };
})();

/* Round 3 (28 Nov 2026): follow-cam cutaway. When the camera is following a cat who is inside a building,
   turn that building's roof and walls see-through so the cat stays in view, and say where the cat is.
   Works for the auto-director too. Respects reduced motion (no fade). Building footprints match the town map. */
(() => {
  if (window.__cwCut) return; window.__cwCut = 1;
  const B = [['Orange’s House',17,5,7,6],['Monocle Trading Co.',52,4,9,7],['the Observatory',70,3,7,7],['the Town Wallet',35,15,10,6],['Fluff Gallery',16,18,8,7],['Club Static',55,17,9,7],['the Fish Café',28,31,6,5],['a house',4,4,6,5],['a house',27,4,6,6],['a house',4,30,6,5],['the Arcade',70,30,7,5],['a house',70,17,6,6],['a house',4,45,6,5],['a house',70,45,6,5]];
  const N = {orange:'Orange',monocle:'Monocle',fluff:'Fluff',static:'Static',calico:'Calico',sia:'Ava',buzz:'Buzz'};
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const cache = new Map(), touched = new Map();
  let forced = -1, bld = -1, who = null, amt = 0, goal = 0, raf = 0, pill = null, pillT = 0, shownFor = '';
  function parts(i) {
    if (cache.has(i)) return cache.get(i);
    const b = B[i], out = [], sc = window.__scene; if (!sc) return out;
    sc.updateMatrixWorld();
    sc.traverse((o) => {
      if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || !o.geometry || Array.isArray(o.material) || !o.material) return;
      for (let p = o; p; p = p.parent) if (p.userData && (p.userData.catId || p.userData.struct)) return;
      const g = o.geometry; if (!g.boundingBox) g.computeBoundingBox(); if (!g.boundingBox) return;
      const bb = g.boundingBox.clone().applyMatrix4(o.matrixWorld);
      const cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2, sx = bb.max.x - bb.min.x, sz = bb.max.z - bb.min.z;
      if (cx < b[1] - .3 || cx > b[1] + b[3] + .3 || cz < b[2] - .3 || cz > b[2] + b[4] + .3) return;
      if (sx > b[3] + 4 || sz > b[4] + 4 || bb.max.y < 2.05) return;
      out.push({ o, k: bb.max.y - bb.min.y < .3 ? 1 : bb.min.y > 1.6 || bb.max.y > 2.7 ? .78 : .5 });
    });
    cache.set(i, out); return out;
  }
  function apply() {
    for (const p of bld >= 0 ? parts(bld) : []) {
      let t = touched.get(p.o);
      if (!t) { if (amt <= 0) continue; t = { mat: p.o.material, vis: p.o.visible, cl: p.o.material.clone() }; t.cl.transparent = true; t.cl.depthWrite = false; touched.set(p.o, t); p.o.material = t.cl; }
      const op = 1 - amt * p.k;
      t.cl.opacity = op * (t.mat.opacity == null ? 1 : t.mat.opacity);
      p.o.visible = t.vis && op > .02; p.o.castShadow = t.mat === p.o.material ? p.o.castShadow : op > .5 && t.vis;
    }
    if (amt <= 0) restoreAll();
  }
  function restoreAll() { touched.forEach((t, o) => { o.material = t.mat; o.visible = t.vis; t.cl.dispose && t.cl.dispose(); }); touched.clear(); }
  let last = 0;
  function step(now) {
    raf = 0; const dt = last ? Math.min(.2, (now - last) / 1000) : .016; last = now; const d = RM.matches ? 1 : dt / .4;
    amt = goal > amt ? Math.min(goal, amt + d) : Math.max(goal, amt - d);
    apply(); if (amt !== goal) raf = requestAnimationFrame(step); else last = 0;
  }
  function setGoal(g) { goal = g; if (!raf) raf = requestAnimationFrame(step); }
  function say(txt) {
    if (!pill) { pill = document.createElement('div'); pill.id = 'cwIndoor'; pill.setAttribute('role', 'status'); pill.setAttribute('aria-live', 'polite');
      pill.style.cssText = 'position:fixed;left:50%;top:calc(max(14px,env(safe-area-inset-top)) + 66px);transform:translateX(-50%);z-index:40;max-width:min(92vw,440px);padding:9px 16px;border-radius:999px;background:#fffffff2;color:#5a4460;font:800 14px/1.35 Nunito,system-ui,sans-serif;box-shadow:0 6px 18px #0003;text-align:center;pointer-events:none;opacity:0;transition:opacity .25s';
      document.body.appendChild(pill); }
    if (txt) pill.textContent = txt; pill.style.opacity = txt ? '1' : '0';
  }
  function inside(x, z) { for (let i = 0; i < B.length; i++) { const b = B[i]; if (x > b[1] + .15 && x < b[1] + b[3] - .15 && z > b[2] + .15 && z < b[2] + b[4] - .15) return i; } return -1; }
  function tick() {
    const t = window.__town, C = window.__C3, ct = window.__controls;
    let id = null, best = 1.6;
    if (t && C && ct && !t.isFree && document.querySelector('#world canvas')) {
      for (const k in C) { const r = C[k] && C[k].root; if (!r || !r.visible) continue; const dd = Math.hypot(r.position.x - ct.target.x, r.position.z - ct.target.z); if (dd < best) { best = dd; id = k; } }
    }
    const i = forced >= 0 ? forced : id ? inside(C[id].root.position.x, C[id].root.position.z) : -1;
    if (forced >= 0 && !id) id = 'orange';
    if (i !== bld) { if (bld >= 0) { amt = 0; apply(); } bld = i; amt = 0; }
    who = id; setGoal(i >= 0 ? 1 : 0);
    const key = i >= 0 ? id + '@' + i : '';
    if (key && key !== shownFor) { shownFor = key; say(`${N[id] || 'This cat'} is inside ${B[i][0]}. You can see in through the roof.`); clearTimeout(pillT); pillT = setTimeout(() => say(''), 6000); }
    if (!key && shownFor) { shownFor = ''; clearTimeout(pillT); say(''); }
  }
  window.__cwCutaway = { preview(i) { forced = i == null ? -1 : i; tick(); } };
  setInterval(tick, 300);
})();

// Screen-reader labels for the bottom-row avatar buttons (review 29 Nov 2026).
(function(){function lab(){var r=document.getElementById('avatars');if(!r)return;r.querySelectorAll('button').forEach(function(b){if(b.getAttribute('aria-label'))return;var sp=b.querySelector('span');var n=((sp&&sp.textContent)||b.title||b.dataset.follow||'').trim();if(n)b.setAttribute('aria-label','Follow '+n)})}
function go(){lab();var r=document.getElementById('avatars');if(r&&window.MutationObserver)new MutationObserver(lab).observe(r,{childList:true,subtree:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
