/* A Cats World · design2.js (Nov 29, 2026). Design 2 extras:
   Inter font; on a cat's own dashboard: frosted stat cards (real numbers from /api/dashboard),
   icons on the tap-to-open bubbles, and an icon sidebar / phone dock that opens only this cat's sections. */
(function(){
  "use strict";
  if(window.CWD2) return; window.CWD2 = 1;
  var d = document;
  if(!d.getElementById("d2-font")){
    var l = d.createElement("link"); l.id = "d2-font"; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap";
    d.head.appendChild(l);
  }

  /* Auto-dark pass: anything still painted in the old light pastel glass gets the dark frosted
     treatment, and dark ink is lifted to light text (hue kept). Charts are left as drawn. */
  function rgba(c){ var m = c && c.match(/rgba?\(([^)]+)\)/); if(!m) return null; var p = m[1].split(",").map(parseFloat); return {r:p[0],g:p[1],b:p[2],a:p.length>3?p[3]:1}; }
  function L(c){ return (0.2126*c.r+0.7152*c.g+0.0722*c.b)/255; }
  function hsl(c){ var r=c.r/255,g=c.g/255,b=c.b/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),h=0,s=0,l=(mx+mn)/2;
    if(mx!==mn){ var dd=mx-mn; s=l>.5?dd/(2-mx-mn):dd/(mx+mn); h = mx===r?(g-b)/dd+(g<b?6:0):mx===g?(b-r)/dd+2:(r-g)/dd+4; h*=60; } return {h:h,s:s,l:l}; }
  var SKIP = "svg,svg *,img,video,canvas,iframe,.d2-side,.d2-side *,.d2-dock,.d2-dock *,.d2-stats,.d2-stats *,.gbody,.gbody *,.fl,.coin-btn,.pillbtn.main,.pillbtn.teal,[class^='l0'],i.l0,i.l1,i.l2,i.l3,i.l4,.cw-chev";
  function darken(root){
    if(!isDark()) return;
    if(!root && isTown()){ var sc = d.querySelectorAll(TOWN_SCOPES); for(var s=0;s<sc.length;s++){ if(sc[s].offsetParent!==null || sc[s].id==="modal") darken(sc[s]); } return; }
    var els = (root||d.body).querySelectorAll("*");
    for(var i=0;i<els.length;i++){
      var e = els[i];
      if(e.matches(SKIP)) continue;
      if(e.closest("#cw-main-chart .gbody, #cw-main-chart svg")) continue;
      var cs = getComputedStyle(e);
      if(cs.display === "none") continue;
      var bi = cs.backgroundImage, light = false, bc = rgba(cs.backgroundColor);
      if(bc && bc.a > .3 && L(bc) > .62) light = true;
      if(bi && bi !== "none" && /gradient/.test(bi) && !/url\(/.test(bi)){
        var cols = (bi.match(/rgba?\([^)]+\)/g)||[]).map(rgba).filter(Boolean);
        var lc = cols.filter(function(x){ return x.a > .3 && L(x) > .62; });
        if(cols.length && lc.length >= cols.length/2){ light = true; if(!bc || bc.a < .3) bc = lc[0]; }
      }
      if(light){
        var h = hsl(bc), tint = h.s > .25 ? "rgba("+Math.round(bc.r)+","+Math.round(bc.g)+","+Math.round(bc.b)+",.16)" : "rgba(255,255,255,.08)";
        e.style.setProperty("background", tint, "important");
        e.style.setProperty("box-shadow", "none", "important");
        var bd = rgba(cs.borderTopColor);
        if(bd && parseFloat(cs.borderTopWidth) > 0 && L(bd) > .6) e.style.setProperty("border-color", "rgba(255,255,255,.14)", "important");
      }
      var hasText = false;
      for(var k=0;k<e.childNodes.length;k++){ var n = e.childNodes[k]; if(n.nodeType===3 && n.textContent.trim()){ hasText = true; break; } }
      if(hasText){
        var tc = rgba(cs.color);
        if(tc && L(tc) < .45){
          var th = hsl(tc);
          if(th.s < .2) e.style.setProperty("color", "rgba(255,255,255,.86)", "important");
          else e.style.setProperty("color", "hsl("+Math.round(th.h)+","+Math.round(Math.min(90,th.s*100))+"%,78%)", "important");
        }
      }
    }
  }
  function isTown(){ return d.body && d.body.classList.contains("info") && d.body.classList.contains("i1"); }
  function isDark(){ return d.body && (d.body.classList.contains("dsh") || d.body.classList.contains("d2-map") || isTown()); }
  var TOWN_SCOPES = "#modal,#cinBar,#eyePick,#snapToast,#rideTag,#cwIndoor,#gctip";
  var dkT = 0;
  function darkSoon(){ clearTimeout(dkT); dkT = setTimeout(function(){ darken(); }, 60); }
  function darkBoot(){
    if(!d.body) return;
    if(/\/thoughts(\.html)?$/.test(location.pathname)) d.body.classList.add("d2-map");
    if(!isDark()) return;
    darken();
    new MutationObserver(function(ms){
      for(var i=0;i<ms.length;i++){ var t = ms[i].target; if(t && t.closest && t.closest(".d2-side,.d2-dock,#labels,#world,#avatars,#cwThoughts")) continue; darkSoon(); return; }
    }).observe(d.body, {childList:true, subtree:true, attributes:true, attributeFilter:["class","hidden","aria-expanded"]});
  }
  if(d.readyState === "loading") d.addEventListener("DOMContentLoaded", darkBoot); else darkBoot();
  var P = location.pathname || "";
  var m = P.match(/\/cat\/([a-z]+)\/?$/);
  var id = m ? m[1] : (/monocle\.html$/.test(P) ? "monocle" : null);
  if(!id && /\/cat\/?$/.test(P)){ var q = new URLSearchParams(location.search).get("c"); if(q) id = q; }
  if(!id) return;
  var apiId = id === "ava" ? "sia" : id;
  var COL = {orange:"#ff9f45",monocle:"#a99bff",fluff:"#ff8fb3",static:"#8f7bff",calico:"#6fd27b",sia:"#6cb4ff",buzz:"#ff5c74"};
  var color = COL[apiId] || "#fff";
  var I = {
    chart:'<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',
    week:'<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
    latest:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    clips:'<path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2"/>',
    stats:'<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    learn:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    totals:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    open:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    closed:'<path d="M21.8 10A10 10 0 1 1 17 3.3"/><path d="m9 11 3 3L22 4"/>',
    setups:'<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
    lessons:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    journal:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    coins:'<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/>',
    shop:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    town:'<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" x2="9" y1="3" y2="18"/><line x1="15" x2="15" y1="6" y2="21"/>'
  };
  var ACC = ["#10B981","#3B82F6","#8B5CF6","#F59E0B"];
  function svg(n){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(I[n]||I.stats)+'</svg>'; }
  function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
  function money(l){ return /balance|profit|loss|earn|revenue|\$|usd/i.test(l); }
  function fmt(v,l,sign){
    if(v==null || v==="") return "–";
    if(typeof v !== "number") return esc(v);
    var s = money(l) ? "$"+Math.abs(v).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}) : Math.abs(v).toLocaleString("en-US");
    if(v<0) return "−"+s;
    return (sign && v>0 ? "+" : "")+s;
  }
  function stats(){
    if(d.getElementById("d2-stats")) return;
    fetch("/api/dashboard",{cache:"no-store"}).then(function(r){return r.ok?r.json():null;}).then(function(j){
      if(!j || !j.cats || d.getElementById("d2-stats")) return;
      var c = null; j.cats.forEach(function(x){ if(x.id===apiId) c = x; });
      if(!c || !c.stats || !c.stats.length) return;
      var list = c.stats.slice(0,4);
      var h = list.map(function(s,i){
        var pl = /profit|loss/i.test(s.label);
        var today = (s.today!=null && s.today!=="") ? '<b>'+fmt(s.today,s.label,true)+'</b> today' : "";
        var sub = [today, s.note ? esc(s.note) : ""].filter(Boolean).join(" · ");
        return '<div class="d2-stat" style="--d2a:'+ACC[i%4]+'"><div class="l">'+esc(s.label)+'<i></i></div><div class="v">'+fmt(s.total,s.label,pl)+'</div><div class="d">'+(sub||"all time")+'</div><span class="g"></span></div>';
      }).join("");
      var box = d.createElement("section"); box.id = "d2-stats"; box.className = "d2-stats"; box.setAttribute("aria-label","Numbers");
      box.style.setProperty("--n", Math.min(4,list.length)); box.innerHTML = h;
      var slot = d.getElementById("cw-main-chart");
      if(slot && slot.parentNode) slot.parentNode.insertBefore(box, slot);
    }).catch(function(){});
  }
  function decorate(){
    var host = d.getElementById("cw-folds"); if(!host) return false;
    d.body.classList.add("d2-dash");
    d.body.style.setProperty("--d2c", color);
    host.querySelectorAll(".cw-fold").forEach(function(f){
      var b = f.querySelector(".cw-fold-btn"); if(!b || b.querySelector(".d2-ib")) return;
      var ib = d.createElement("i"); ib.className = "d2-ib"; ib.innerHTML = svg(f.getAttribute("data-fold"));
      b.insertBefore(ib, b.firstChild);
    });
    var a = host.querySelector("a.cw-fold-link");
    if(a && !a.querySelector(".d2-ib")){ var ib2 = d.createElement("i"); ib2.className = "d2-ib"; ib2.innerHTML = svg("shop"); a.insertBefore(ib2, a.firstChild); }
    // Monocle coin bubbles: ring color from his wins and losses (no prices or sizes)
    d.querySelectorAll(".coin-row").forEach(function(r){
      var s = (r.querySelector(".coin-sum")||{}).textContent || ""; var mm = s.match(/W(\d+)\s*\/\s*L(\d+)/);
      r.classList.remove("d2-loss","d2-flat");
      if(mm){ var w=+mm[1], l=+mm[2]; if(l>w) r.classList.add("d2-loss"); else if(w+l===0) r.classList.add("d2-flat"); }
    });
    nav();
    return true;
  }
  function folds(){
    var host = d.getElementById("cw-folds"); var out = [];
    if(!host) return out;
    host.querySelectorAll(".cw-fold").forEach(function(f){ var t = f.querySelector(".cw-fold-btn span:not(.cw-chev)"); out.push([f.getAttribute("data-fold"), t ? t.textContent.trim() : ""]); });
    return out;
  }
  var navKey = "";
  function nav(){
    var fs = folds(); var key = fs.map(function(x){return x[0];}).join(",");
    if(key === navKey && d.getElementById("d2-side")) return;
    navKey = key;
    ["d2-side","d2-dock"].forEach(function(x){ var e = d.getElementById(x); if(e) e.remove(); });
    var face = d.querySelector(".mface, .hero img, #hface");
    var src = (face && (face.currentSrc || face.src)) || ("/assets/about/cat-"+apiId+".webp?v=5");
    var name = ((d.getElementById("htitle")||{}).textContent||"").replace(/’s.*$|'s.*$/,"") || "This cat";
    var side = d.createElement("nav"); side.id = "d2-side"; side.className = "d2-side"; side.setAttribute("aria-label", name+"’s sections");
    var h = '<img src="'+esc(src)+'" alt="">'+'<button type="button" class="on" data-go="chart" data-tip="Main chart" aria-label="Main chart">'+svg("chart")+'</button>';
    fs.forEach(function(x){ h += '<button type="button" data-go="'+esc(x[0])+'" data-tip="'+esc(x[1])+'" aria-label="'+esc(x[1])+'">'+svg(x[0])+'</button>'; });
    h += '<span class="sp"></span><a href="/#town" data-tip="Return to town" aria-label="Return to town">'+svg("town")+'</a>';
    side.innerHTML = h; d.body.appendChild(side);
    var dock = d.createElement("nav"); dock.id = "d2-dock"; dock.className = "d2-dock"; dock.setAttribute("aria-label", name+"’s sections");
    var pick = fs.filter(function(x){ return x[0] !== "stats"; }).slice(0,3);
    var dh = '<button type="button" class="on" data-go="chart" aria-label="Main chart">'+svg("chart")+'</button>';
    pick.forEach(function(x){ dh += '<button type="button" data-go="'+esc(x[0])+'" aria-label="'+esc(x[1])+'">'+svg(x[0])+'</button>'; });
    dh += '<a href="/#town" aria-label="Return to town">'+svg("town")+'</a>';
    dock.innerHTML = dh; d.body.appendChild(dock);
  }
  d.addEventListener("click", function(e){
    var b = e.target.closest && e.target.closest("[data-go]"); if(!b) return;
    var go = b.getAttribute("data-go");
    d.querySelectorAll("[data-go]").forEach(function(x){ x.classList.toggle("on", x.getAttribute("data-go")===go); });
    var top = d.querySelector(".top"); var off = top ? top.getBoundingClientRect().height + 10 : 70;
    if(go === "chart"){
      var s = d.getElementById("d2-stats") || d.getElementById("cw-main-chart");
      if(s) window.scrollTo({top: Math.max(0, s.getBoundingClientRect().top + scrollY - off - 120), behavior:"smooth"});
      return;
    }
    if(window.CWFold) window.CWFold.open(go);
    var f = d.querySelector('.cw-fold[data-fold="'+go+'"]');
    if(f) setTimeout(function(){ window.scrollTo({top: Math.max(0, f.getBoundingClientRect().top + scrollY - off), behavior:"smooth"}); }, 60);
  });
  function boot(){
    stats();
    var tries = 0;
    (function wait(){ if(decorate() || ++tries > 60) watch(); else setTimeout(wait, 150); })();
  }
  function watch(){
    var mo = new MutationObserver(function(){ clearTimeout(watch.t); watch.t = setTimeout(function(){ decorate(); stats(); }, 120); });
    mo.observe(d.querySelector("main") || d.body, {childList:true, subtree:true});
  }
  if(d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot); else boot();
})();
