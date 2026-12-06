/* A Cats World: town reduced-motion and accessibility guard (28 Nov 2026).
   A small wrapper that sits beside the Three.js town bundle (/ui/shared/app.js) instead of editing it.
   1. Names the town canvas and the five icon-only buttons (every visitor; no visual change).
   2. When the visitor's system asks for reduced motion, the town starts "calm": it redraws about once a second
      instead of 60 times a second, the camera stops gliding, and a labelled button offers "Play motion".
      The choice is remembered in localStorage (cw-town-motion). With reduced motion off, nothing here runs but the labels. */
(function () {
  'use strict';
  var KEY = 'cw-town-motion', STEP = 1000, FRAME = 1000 / 60, GRACE = 2500;
  var mq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : null;
  var rm = !!(mq && mq.matches);
  var userPlay = false;
  try { userPlay = localStorage.getItem(KEY) === 'on'; } catch (e) {}
  var calm = rm && !userPlay;
  var btn = null;

  /* ---------- 1. accessible names (all visitors) ---------- */
  var CANVAS_LABEL = 'Live 3D view of the cat town. Seven AI cats work and play here; their latest thoughts are listed in the Live thoughts panel.';
  var NAMES = {
    moreBtn: 'More options',
    dirBtn: 'Director mode',
    cardTalk: 'Talk to this cat',
    chatBtn: 'Chat with the cats',
    chatX: 'Close chat'
  };
  function nameButtons() {
    for (var id in NAMES) {
      var b = document.getElementById(id);
      if (!b) continue;
      var hasText = (b.textContent || '').replace(/\s+/g, '').length > 0;
      if (hasText) { if (b.getAttribute('data-cw-aria')) { b.removeAttribute('aria-label'); b.removeAttribute('data-cw-aria'); } }
      else if (!b.getAttribute('aria-label')) { b.setAttribute('aria-label', NAMES[id]); b.setAttribute('data-cw-aria', '1'); }
    }
  }
  function nameCanvas() {
    var c = document.querySelector('#world canvas');
    if (c && !c.getAttribute('aria-label')) { c.setAttribute('role', 'img'); c.setAttribute('aria-label', CANVAS_LABEL); }
    return c;
  }
  function watchDom() {
    nameButtons(); nameCanvas();
    var n = 0, t = setInterval(function () { nameButtons(); var c = nameCanvas(); if (c && ++n > 20) clearInterval(t); if (n > 300) clearInterval(t); }, 500);
    ['moreBtn', 'dirBtn', 'cardTalk', 'chatBtn', 'chatX'].forEach(function (id) {
      var b = document.getElementById(id);
      if (b && window.MutationObserver) new MutationObserver(nameButtons).observe(b, { childList: true, characterData: true, subtree: true });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watchDom); else watchDom();

  if (!mq) return;

  /* ---------- 2. calm mode (reduced motion only; nothing below is installed unless it is asked for) ---------- */
  var installed = false, nid = 1e9, pending = {}, raf, caf;
  var lastT = -1, openNow = true, lastOpen = -1e9, fake = 0, ready = false, graceUntil = 0;
  function gate(t) {
    if (t === lastT) return openNow;
    lastT = t;
    if (!calm) { openNow = true; lastOpen = t; fake = t; return true; }
    if (!ready && window.__town) { ready = true; graceUntil = t + GRACE; }
    if (!ready || t < graceUntil) { openNow = true; lastOpen = t; fake = t; return true; }   /* let the town draw its first frames normally */
    if (t - lastOpen >= STEP) { openNow = true; lastOpen = t; fake += FRAME; }                  /* one calm frame; the app sees a steady 60 fps clock */
    else openNow = false;
    return openNow;
  }
  function damping() {
    var c = window.__controls;
    if (!c || !('enableDamping' in c)) return;
    if (calm) { if (c.__cwDamp === undefined) c.__cwDamp = c.enableDamping; c.enableDamping = false; }
    else if (c.__cwDamp !== undefined) { c.enableDamping = c.__cwDamp; }
  }
  function paint() {
    if (!btn) return;
    btn.hidden = !(rm && window.__town);
    btn.textContent = calm ? 'Play motion' : 'Calm motion';
    btn.setAttribute('aria-pressed', calm ? 'false' : 'true');
    btn.setAttribute('aria-label', calm ? 'Town motion is reduced. Press to play full motion.' : 'Town motion is playing. Press to return to reduced motion.');
  }
  function set(next) {
    calm = next;
    try { localStorage.setItem(KEY, calm ? 'off' : 'on'); } catch (e) {}
    damping(); paint();
  }
  function addButton() {
    if (btn || !document.body) return;
    var st = document.createElement('style');
    st.textContent = '#cwMotion[hidden]{display:none}#cwMotion{position:fixed;right:12px;bottom:84px;z-index:30;min-height:44px;padding:8px 16px;border-radius:26px;background:linear-gradient(145deg,rgba(255,255,255,.72),rgba(255,255,255,.38));-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border:1.5px solid rgba(255,255,255,.9);box-shadow:0 10px 30px rgba(190,70,120,.14),inset 0 1px 0 rgba(255,255,255,.95);color:#5a4356;font:700 13px/1.2 Nunito,system-ui,sans-serif;cursor:pointer}#cwMotion:focus-visible{outline:3px solid #be4678;outline-offset:2px}body.lp-on #cwMotion{display:none}';
    document.head.appendChild(st);
    btn = document.createElement('button'); btn.id = 'cwMotion'; btn.type = 'button';
    btn.addEventListener('click', function () { set(!calm); });
    document.body.appendChild(btn); paint();
  }
  function install() {
    if (installed) return; installed = true;
    raf = window.requestAnimationFrame.bind(window); caf = window.cancelAnimationFrame.bind(window);
    window.requestAnimationFrame = function (cb) {
      var id = nid++;
      (function go() {
        pending[id] = raf(function (t) {
          if (gate(t)) { delete pending[id]; cb(calm && ready ? fake : t); } else go();
        });
      })();
      return id;
    };
    window.cancelAnimationFrame = function (id) {
      if (pending[id] !== undefined) { caf(pending[id]); delete pending[id]; } else caf(id);
    };
    var boot = function () { addButton(); var n = 0, t = setInterval(function () { damping(); paint(); if ((window.__controls && n > 4) || ++n > 400) clearInterval(t); }, 250); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  }
  if (rm) install();
  var onChange = function () {
    var now = !!mq.matches;
    if (now === rm) return;
    rm = now;
    if (rm) { try { userPlay = localStorage.getItem(KEY) === 'on'; } catch (e) {} calm = !userPlay; install(); }
    else calm = false;
    damping(); paint();
  };
  if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);
})();
