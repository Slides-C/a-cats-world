/* A Cats World · solo dashboard folds (28 Nov 2026, fold-fix evening).
   On a cat's own page: keep the header and the main chart visible.
   Everything else sits in closed tap-to-open bubbles. No links to other cats. */
(function(){
  "use strict";
  if(window.CWFold) return;

  var openId = null;
  var bound = false;
  var cssDone = false;

  function $(id){ return document.getElementById(id); }

  function onDash(){
    var p = location.pathname || "";
    return /\/cat\/?$/.test(p) || /\/cat\/[a-z]+\/?$/.test(p) || /monocle\.html$/.test(p);
  }

  function learnTitle(){
    var el = $("llh") || document.querySelector("#learn h2");
    var t = el && el.textContent && el.textContent.trim();
    return t || "Learning Log";
  }

  function catName(){
    var t = ($("htitle") && $("htitle").textContent) || "";
    var m = t.match(/^(.+?)’s\b/) || t.match(/^(.+?)'s\b/);
    if(m) return m[1];
    var h2 = document.querySelector("#secs .cs-head h2, #secs h2");
    return (h2 && h2.textContent.trim()) || "this cat";
  }

  function ensureCss(){
    if(cssDone || $("cw-fold-css")){ cssDone = true; return; }
    cssDone = true;
    var s = document.createElement("style");
    s.id = "cw-fold-css";
    s.textContent = [
      "body.solo-dash #jump{display:none!important}",
      "body.solo-dash #secs{display:none!important}",
      "body.solo-dash #cw-main-chart{margin:16px 0 0}",
      "body.solo-dash #cw-main-chart .gp,body.solo-dash #cw-main-chart .pcard{margin-top:0}",
      ".cw-folds{display:flex;flex-direction:column;gap:8px;margin:16px 0 8px}",
      ".cw-fold{border-radius:18px;background:linear-gradient(135deg,#fffafdf2,#fbf1f8ee 45%,#f3eef8e6);border:1px solid #fff;box-shadow:0 8px 22px #c9a0b833,inset 0 1px 0 #fff;overflow:hidden}",
      ".cw-fold-btn{width:100%;display:flex;align-items:center;gap:10px;padding:13px 16px;border:0;background:transparent;cursor:pointer;text-align:left;font:800 15px var(--font,Nunito,system-ui,sans-serif);color:var(--ink,#3f2a44)}",
      ".cw-fold-btn:hover{background:#fff6}",
      ".cw-fold-btn .cw-chev{margin-left:auto;color:#e58aa8;font-size:20px;line-height:1;transition:transform .22s ease}",
      ".cw-fold.open .cw-chev{transform:rotate(45deg)}",
      ".cw-fold-body{display:grid;grid-template-rows:0fr;transition:grid-template-rows .28s ease,padding .28s ease;padding:0 12px;}",
      ".cw-fold.open .cw-fold-body{grid-template-rows:1fr;padding-bottom:14px}",
      ".cw-fold-inner{overflow:hidden;min-height:0}",
      ".cw-fold-inner>.cw-week-full,#cw-week.cw-week-full{margin:0}",
      ".cw-fold-inner #clips-slot,.cw-fold-inner #clips{display:block}",
      ".cw-fold-inner .cs-sec,.cw-fold-inner .pcard,.cw-fold-inner .cs-tiles{margin-top:10px}",
      ".cw-fold-inner .cs-head{margin-bottom:8px}",
      "a.cw-fold-link{display:flex;align-items:center;gap:10px;padding:13px 16px;border-radius:18px;background:linear-gradient(135deg,#fffafdf2,#fbf1f8ee);border:1px solid #fff;box-shadow:0 8px 22px #c9a0b833,inset 0 1px 0 #fff;text-decoration:none;color:var(--ink,#3f2a44);font:800 15px var(--font,Nunito,system-ui,sans-serif)}",
      "a.cw-fold-link span{margin-left:auto;color:#e58aa8}",
      "body.solo-dash .cw-shoplink{display:none!important}",
      "#cw-main-chart{min-height:var(--cw-chart-h,320px)}",
      "#cw-folds{min-height:var(--cw-folds-h,272px)}",
      "body.dsh.solo-dash #cw-folds .cw-fold:not(.open){min-height:48px}",
      ".cw-vh{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}",
      "@media (max-width:560px){.cw-fold-btn,.cw-fold-link{font-size:14px;padding:12px 14px}body.dsh.solo-dash #cw-folds .cw-fold:not(.open){min-height:46px}}",
      "/* align 29 Nov 2026: equal-height bubble cards, icon and plus pinned and centered, label wraps cleanly */",
      "body.dsh #cw-folds.cw-folds{align-items:stretch!important}",
      "body.dsh #cw-folds .cw-fold:not(.open){display:flex!important;flex-direction:column!important}",
      "body.dsh #cw-folds .cw-fold:not(.open)>.cw-fold-btn{flex:1 1 auto!important}",
      "body.dsh #cw-folds .cw-fold-btn,body.dsh #cw-folds a.cw-fold-link{display:flex!important;align-items:center!important;box-sizing:border-box!important;min-height:64px!important;padding:12px 14px!important;gap:12px!important;line-height:1.25!important;width:100%!important}",
      "body.dsh #cw-folds .cw-fold-btn>.d2-ib,body.dsh #cw-folds a.cw-fold-link>.d2-ib{flex:0 0 34px!important;width:34px!important;height:34px!important;margin:0!important}",
      "body.dsh #cw-folds .cw-fold-btn>span:not(.cw-chev),body.dsh #cw-folds a.cw-fold-link>span:not(:last-child){flex:1 1 auto!important;min-width:0!important;overflow-wrap:anywhere;display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-align:left!important}",
      "body.dsh #cw-folds .cw-fold-btn .cw-chev{flex:0 0 28px!important;width:28px!important;height:28px!important;margin:0 0 0 auto!important;align-self:center!important}",
      "body.dsh #cw-folds a.cw-fold-link{min-height:66px!important}",
      "@media (max-width:820px){.d2-stats>.d2-stat:last-child:nth-child(odd){grid-column:1/-1}}",
      "body.dsh #cw-folds a.cw-fold-link>span:last-child{flex:0 0 28px!important;width:28px!important;text-align:center!important;margin:0 0 0 auto!important}"
    ].join("");
    document.head.appendChild(s);
  }

  function mainSlot(){
    var slot = $("cw-main-chart");
    if(slot) return slot;
    slot = document.createElement("div");
    slot.id = "cw-main-chart";
    var hero = document.querySelector("main .hero");
    var secs = $("secs");
    if(hero && hero.parentNode){
      if(hero.nextSibling) hero.parentNode.insertBefore(slot, hero.nextSibling);
      else hero.parentNode.appendChild(slot);
    } else if(secs && secs.parentNode){
      secs.parentNode.insertBefore(slot, secs);
    }
    return slot;
  }

  function host(){
    var h = $("cw-folds");
    if(!h){
      h = document.createElement("div");
      h.id = "cw-folds";
      h.className = "cw-folds";
    }
    var slot = mainSlot();
    if(slot && slot.parentNode && h.previousElementSibling !== slot){
      if(slot.nextSibling) slot.parentNode.insertBefore(h, slot.nextSibling);
      else slot.parentNode.appendChild(h);
    }
    return h;
  }

  function setOpen(id, should){
    var folds = document.querySelectorAll(".cw-fold");
    folds.forEach(function(f){
      var on = should && f.getAttribute("data-fold") === id;
      f.classList.toggle("open", on);
      var btn = f.querySelector(".cw-fold-btn");
      var body = f.querySelector(".cw-fold-body");
      if(btn) btn.setAttribute("aria-expanded", on ? "true" : "false");
      if(body){
        body.removeAttribute("aria-hidden");
        try{ body.inert = !on; }catch(e){ if(on) body.removeAttribute("inert"); else body.setAttribute("inert",""); }
      }
    });
    openId = should ? id : null;
    if(should && id && history.replaceState){
      try{
        var hash = "#" + (id === "clips" ? "clips" : id === "learn" ? "learn" : id === "coins" ? "coins" : "");
        if(hash.length > 1) history.replaceState(null, "", hash);
      }catch(e){}
    }
  }

  function bind(){
    if(bound) return;
    bound = true;
    document.addEventListener("click", function(e){
      var btn = e.target.closest && e.target.closest(".cw-fold-btn");
      if(!btn) return;
      e.preventDefault();
      var fold = btn.closest(".cw-fold");
      if(!fold) return;
      var id = fold.getAttribute("data-fold");
      setOpen(id, !fold.classList.contains("open"));
      if(fold.classList.contains("open")){
        var top = document.querySelector(".top");
        var off = top ? top.getBoundingClientRect().height + 8 : 70;
        var y = fold.getBoundingClientRect().top + window.scrollY - off;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    });
    window.addEventListener("hashchange", function(){ openFromHash(); });
  }

  function makeFold(id, title){
    var fold = document.createElement("div");
    fold.className = "cw-fold";
    fold.setAttribute("data-fold", id);
    fold.innerHTML = '<button type="button" class="cw-fold-btn" aria-expanded="false"><span></span><span class="cw-chev" aria-hidden="true">+</span></button><div class="cw-fold-body" inert><div class="cw-fold-inner"></div></div>';
    fold.querySelector(".cw-fold-btn span").textContent = title;
    return fold;
  }

  function place(fold){
    var h = host();
    var existing = h.querySelector('[data-fold="'+fold.getAttribute("data-fold")+'"]');
    if(existing) return existing;
    h.appendChild(fold);
    return fold;
  }

  function bodyOf(fold){
    return fold.querySelector(".cw-fold-inner") || fold.querySelector(".cw-fold-body");
  }

  function wrap(id, title, el){
    if(!el) return null;
    var already = el.closest && el.closest(".cw-fold");
    if(already){
      var span = already.querySelector(".cw-fold-btn span");
      if(span && title) span.textContent = title;
      return already;
    }
    var fold = place(makeFold(id, title));
    var span = fold.querySelector(".cw-fold-btn span");
    if(span && title) span.textContent = title;
    var body = bodyOf(fold);
    if(el.parentNode) el.parentNode.removeChild(el);
    el.hidden = false;
    if(el.hasAttribute && el.hasAttribute("hidden")) el.removeAttribute("hidden");
    body.appendChild(el);
    return fold;
  }

  function addShopLink(){
    var h = host();
    if(h.querySelector(".cw-fold-link")) return;
    var a = $("cw-shop-a") || document.querySelector(".cw-shoplink a");
    if(!a || !a.href) return;
    var link = document.createElement("a");
    link.className = "cw-fold-link";
    link.href = a.href;
    link.innerHTML = "<span></span><span>→</span>";
    link.querySelector("span").textContent = a.textContent.trim() || "Shop";
    h.appendChild(link);
  }

  function orderFolds(ids){
    var h = $("cw-folds");
    if(!h) return;
    ids.forEach(function(id){
      var el = (id === "shop") ? h.querySelector(".cw-fold-link") : h.querySelector('[data-fold="'+id+'"]');
      if(el) h.appendChild(el);
    });
  }


  function ensureChartHeading(slot){
    if(!slot) return;
    if(slot.querySelector(".cw-vh")) return;
    var h = slot.querySelector("h1,h2,h3,h4");
    if(!h || h.tagName !== "H3") return;
    var hidden = document.createElement("h2");
    hidden.className = "cw-vh";
    hidden.textContent = (h.textContent || "").trim() || "Main chart";
    h.parentNode.insertBefore(hidden, h);
  }

  function applyMinHeights(){
    var slot = $("cw-main-chart");
    var hostEl = $("cw-folds");
    if(slot){
      var h = Math.ceil(slot.getBoundingClientRect().height);
      if(h > 0) slot.style.setProperty("--cw-chart-h", h + "px");
    }
    if(hostEl){
      var h = Math.ceil(hostEl.getBoundingClientRect().height);
      if(h > 0) hostEl.style.setProperty("--cw-folds-h", h + "px");
    }
  }

  function foldCatStats(){
    var secs = $("secs");
    if(!secs) return;
    var slot = mainSlot();
    var sec = secs.querySelector(":scope > .cs-sec") || secs;
    var head = sec.querySelector(":scope > .cs-head") || secs.querySelector(".cs-head");
    var grid = sec.querySelector(".cs-grid");
    var tiles = sec.querySelector(".cs-tiles");
    var main = null;
    var extras = [];
    if(grid){
      var kids = Array.prototype.slice.call(grid.children);
      main = kids[0] || null;
      extras = kids.slice(1);
    } else {
      var ph = sec.querySelector(".note2, .cw-pending, p");
      if(ph && !tiles) main = ph;
    }
    if(main && main.parentNode !== slot){
      slot.innerHTML = "";
      slot.appendChild(main);
    }
    if(head) wrap("latest", "Latest from " + catName(), head);
    var more = [];
    if(tiles) more.push(tiles);
    extras.forEach(function(el){ more.push(el); });
    if(more.length){
      var fold = place(makeFold("stats", "More numbers and charts"));
      var body = bodyOf(fold);
      more.forEach(function(el){ body.appendChild(el); });
    }
    ensureChartHeading(slot);
  }

  function foldMonocle(){
    if(!$("eq") && !document.querySelector(".hero.sm")) return;
    if(!document.body || !/monocle\.html/.test(location.pathname)) return;
    var slot = mainSlot();
    var eq = $("eq");
    var chartCard = eq && eq.closest(".pcard, .gp, section");
    if(chartCard && chartCard.parentNode !== slot){
      var setups = chartCard.querySelector("#strats");
      var setupsHead = null;
      if(setups){
        setupsHead = setups.previousElementSibling;
        var extraWrap = document.createElement("div");
        extraWrap.className = "cw-mono-setups";
        if(setupsHead && /setups/i.test(setupsHead.textContent || "")) extraWrap.appendChild(setupsHead);
        extraWrap.appendChild(setups);
        var foldS = place(makeFold("setups", "How his setups have done"));
        bodyOf(foldS).appendChild(extraWrap);
      }
      slot.innerHTML = "";
      slot.appendChild(chartCard);
    }
    wrap("week", "This week", $("cw-week"));
    var kp = $("kp");
    var kpCard = kp && kp.closest(".pcard, .gp");
    wrap("totals", "All-time and today", kpCard);
    var open = $("open");
    wrap("open", "Open trades", open && open.closest(".pcard, .gp, section"));
    var closed = $("closed");
    wrap("closed", "Recent closed trades", closed && closed.closest(".pcard, .gp, section"));
    wrap("lessons", "Current lessons", $("lessons") && $("lessons").closest(".pcard, .gp, section"));
    wrap("journal", "Study journal", $("journal") && $("journal").closest(".pcard, .gp, section"));
    wrap("learn", learnTitle(), $("learn"));
    wrap("coins", "Coins he has traded", $("coins-wrap"));
    addShopLink();
    orderFolds(["week","totals","open","closed","setups","lessons","journal","learn","coins","shop"]);
  }

  function foldShared(){
    wrap("week", "This week", $("cw-week"));
    var clips = $("clips-slot") || $("clips");
    if(clips){
      var isStatic = !!(window.CW_Q && /c=static/.test(window.CW_Q)) || /\/cat\/static/.test(location.pathname) || (location.search||"").indexOf("c=static") >= 0;
      if(isStatic || (clips.childNodes && clips.childNodes.length && !clips.hidden)){
        clips.hidden = false;
        wrap("clips", "Static’s clips", clips);
      }
    }
    wrap("learn", learnTitle(), $("learn"));
    addShopLink();
    var upd = $("upd");
    if(upd && !upd.closest(".cw-fold") && !upd.closest("#cw-main-chart")){
      var slot = mainSlot();
      if(slot && !slot.contains(upd)) slot.appendChild(upd);
    }
    orderFolds(["week","latest","clips","stats","learn","shop"]);
  }

  function openFromHash(){
    var h = (location.hash || "").replace(/^#/, "");
    if(!h) return;
    var map = { clips: "clips", learn: "learn", coins: "coins", "coins-wrap": "coins" };
    var id = map[h] || (document.querySelector('.cw-fold[data-fold="'+h+'"]') ? h : null);
    if(id) setOpen(id, true);
  }

  function refresh(){
    if(!onDash()) return;
    ensureCss();
    document.body.classList.add("solo-dash");
    bind();
    var jump = $("jump");
    if(jump){ jump.innerHTML = ""; jump.hidden = true; }
    if(/monocle\.html/.test(location.pathname)) foldMonocle();
    else {
      foldCatStats();
      foldShared();
    }
    if(openId) setOpen(openId, true);
    else openFromHash();
    applyMinHeights();
    document.documentElement.classList.remove("cw-fold-boot");
  }

  window.CWFold = { refresh: refresh, open: function(id){ setOpen(id, true); } };
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(refresh, 0); });
  else setTimeout(refresh, 0);
})();
