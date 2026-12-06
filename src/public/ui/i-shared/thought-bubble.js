/* A Cats World · live thoughts bubble (28 Nov 2026).
   A small glass feed on the side of the town: when a cat decides, plans or learns something, it pops up here
   (avatar, name, short text), newest first. Real data only: /api/thoughts. Collapsible; folded by default on phones.
   Monocle's trading talk (prices, sizes, stops, strategies) is never shown here. */
(function(){"use strict";
if(window.__cwt)return;window.__cwt=1;
var CATS={orange:['Orange','#ff9f45'],monocle:['Monocle','#a99bff'],fluff:['Fluff','#ff8fb3'],static:['Static','#8f7bff'],calico:['Calico','#6fd27b'],sia:['Ava','#6cb4ff'],buzz:['Buzz','#ff5c74']};
var TYPES='decision,lesson,diary,goal,memory,standup,habit,venture,pitch,report,campaign,marketing';
var BAD=/\btokens?\b|memecoin|\blaunch|solana|crypto|\bcoins?\b|airdrop|market cap|wallet|\bSOL\b|buyback|\bburn|\bowner\b|purse/i;
var TRADE=/trad(e|es|er|ing)|short|long\b|\bbuy|\bsell|position|stop\b|stops\b|profit|loss|entry|exit|strateg|signal|indicator|\brsi\b|band|\bema\b|\bsma\b|funding|price|market|candle|chart|pnl|hypothes|horizon|\bboard\b|lows?\b|highs?\b|\d\s?%|\bx\d|\d+x\b|paper|practice|bybit|binance|futures/i;
var MAXLEN=220,POLL=15000,STAGGER=2600;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function plain(t){return String(t||'').replace(/\bSia\b/g,'Ava').replace(/_/g,' ').replace(/\s+/g,' ').trim()}
function ok(e){if(!e||!e.text||!CATS[e.cat])return false;var t=plain(e.text);if(t.length<12||BAD.test(t))return false;if(e.cat==='monocle'&&(TRADE.test(t)||e.type==='trade'))return false;return true}
function ago(ts){var s=Math.max(0,Date.now()/1000-ts);if(s<50)return 'just now';if(s<3600)return Math.round(s/60)+' min ago';if(s<86400)return Math.round(s/3600)+' h ago';return Math.round(s/86400)+' d ago'}
function short(t){if(t.length<=MAXLEN)return t;var c=t.slice(0,MAXLEN),i=Math.max(c.lastIndexOf('. '),c.lastIndexOf(', '),c.lastIndexOf(' '));return c.slice(0,i>120?i:MAXLEN).replace(/[,\s]+$/,'')+'…'}
var TL={lesson:'Lesson',memory:'Lesson',decision:'Thought',diary:'Plan',goal:'Goal',standup:'Stand-up',habit:'Habit',venture:'Idea',pitch:'Idea',report:'Report',campaign:'Campaign',marketing:'Marketing'};
function inject(){
var css='#cwThoughts{position:fixed;z-index:25;right:16px;top:calc(max(16px,env(safe-area-inset-top)) + 76px);width:290px;max-width:calc(100vw - 24px);font:600 13px/1.4 Nunito,system-ui,sans-serif;color:#4d3a4a;pointer-events:none}'
+'#cwThoughts>*{pointer-events:auto}'
+'#cwThoughts .cwt-head{display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border-radius:999px;border:1.5px solid rgba(255,255,255,.9);background:linear-gradient(145deg,rgba(255,255,255,.8),rgba(255,255,255,.5));-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:0 8px 22px rgba(120,60,100,.18),inset 0 1px 0 #fff;color:#5a4356;font:800 13px/1 Nunito,system-ui,sans-serif;cursor:pointer;text-align:left}'
+'#cwThoughts .cwt-head b{flex:1;font-weight:800}'
+'#cwThoughts .cwt-dot{width:8px;height:8px;border-radius:50%;background:#ff5c8a;box-shadow:0 0 0 0 #ff5c8a99;animation:cwtp 1.9s ease-out infinite;flex:none}'
+'@keyframes cwtp{0%{box-shadow:0 0 0 0 #ff5c8a99}70%{box-shadow:0 0 0 8px #ff5c8a00}100%{box-shadow:0 0 0 0 #ff5c8a00}}'
+'#cwThoughts .cwt-n{font-size:11px;font-weight:800;color:#fff;background:#b8396a;border-radius:99px;padding:2px 7px;display:none}'
+'#cwThoughts.shut .cwt-n.on{display:inline-block}'
+'#cwThoughts .cwt-chev{width:8px;height:8px;border-right:2px solid #8a6f7e;border-bottom:2px solid #8a6f7e;transform:rotate(45deg) translateY(-2px);transition:transform .25s;flex:none}'
+'#cwThoughts.shut .cwt-chev{transform:rotate(-135deg) translate(-2px,0)}'
+'#cwThoughts .cwt-list{display:flex;flex-direction:column;gap:8px;margin:8px 0 0;max-height:calc(100vh - 76px - 40px - 150px);overflow-y:auto;overflow-x:hidden;scrollbar-width:none;padding:2px 0 4px}#cwThoughts .cwt-list::-webkit-scrollbar{display:none}'
+'#cwThoughts.shut .cwt-list,#cwThoughts.shut .cwt-all{display:none}'
+'#cwThoughts .cwt-c{display:grid;grid-template-columns:34px 1fr;gap:9px;align-items:start;padding:9px 11px;border-radius:20px;border:1.5px solid rgba(255,255,255,.88);background:linear-gradient(145deg,rgba(255,255,255,.78),rgba(255,255,255,.46));-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:0 8px 22px rgba(120,60,100,.16),inset 0 1px 0 #fff;cursor:pointer;transition:opacity .6s,transform .45s cubic-bezier(.2,.8,.2,1);animation:cwtin .5s cubic-bezier(.2,.8,.2,1) both}'
+'@keyframes cwtin{from{opacity:0;transform:translateX(28px) scale(.96)}to{opacity:var(--o,1);transform:none}}'
+'#cwThoughts .cwt-c.out{opacity:0!important;transform:translateX(24px)}'
+'#cwThoughts .cwt-c img{width:34px;height:34px;border-radius:50%;object-fit:cover;background:#1b1640;border:2px solid #fff;box-shadow:0 0 0 2px var(--c,#e58aa8)}'
+'#cwThoughts .cwt-t{min-width:0}'
+'#cwThoughts .cwt-t div{display:flex;align-items:baseline;gap:6px;font-weight:800;color:#5a4356}'
+'#cwThoughts .cwt-t i{font-style:normal;font-weight:700;font-size:11px;color:#a3305f;margin-left:auto;white-space:nowrap}'
+'#cwThoughts .cwt-t em{font-style:normal;font-size:10.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#8a6f7e}'
+'#cwThoughts .cwt-t p{margin:2px 0 0;font-weight:600;color:#4d3a4a;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word}'
+'#cwThoughts .cwt-c.open .cwt-t p{-webkit-line-clamp:unset;display:block}'
+'#cwThoughts .cwt-t a{display:none;margin-top:6px;font-weight:800;font-size:12px;color:#b8396a}'
+'#cwThoughts .cwt-c.open .cwt-t a{display:inline-block}'
+'#cwThoughts .cwt-all{display:block;margin:8px 0 0;text-align:center;padding:7px 12px;border-radius:999px;border:1.5px solid rgba(255,255,255,.9);background:linear-gradient(145deg,rgba(255,255,255,.8),rgba(255,255,255,.5));-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:#b8396a;font-weight:800;font-size:12.5px;text-decoration:none;box-shadow:0 6px 16px rgba(120,60,100,.14)}'
+'body.bub-on #cwThoughts,body.m-open #cwThoughts,body.view-on #cwThoughts,body.cin #cwThoughts,body.fp #cwThoughts,body.ride #cwThoughts,body.lp-on #cwThoughts{opacity:0;pointer-events:none;visibility:hidden}'
+'@media (max-width:640px){#cwThoughts{right:12px;top:calc(max(12px,env(safe-area-inset-top)) + 130px);width:min(300px,calc(100vw - 24px))}#cwThoughts.shut{width:auto}#cwThoughts.shut .cwt-head{width:auto;padding:7px 10px}#cwThoughts.shut .cwt-head b{display:none}#cwThoughts .cwt-list{max-height:34vh}#cwThoughts .cwt-av{display:inline-flex}}'
+'#cwThoughts .cwt-av{display:none}#cwThoughts.shut .cwt-av{display:inline-flex}#cwThoughts .cwt-av img{width:22px;height:22px;border-radius:50%;object-fit:cover;border:2px solid #fff;box-shadow:0 0 0 1.5px var(--c,#e58aa8);background:#1b1640}'
+'@media (prefers-reduced-motion:reduce){#cwThoughts *{animation:none!important;transition:none!important}}';
var st=document.createElement('style');st.id='cwt-css';st.textContent=css;document.head.appendChild(st)}
function build(){
var el=document.createElement('aside');el.id='cwThoughts';el.setAttribute('aria-label','Live thoughts from the cats');
var small=window.matchMedia&&matchMedia('(max-width:640px)').matches,pref=null;try{pref=sessionStorage.getItem('cwt_open')}catch(e){}
var open=pref==null?!small:pref==='1';
el.className=open?'':'shut';
el.innerHTML='<button type="button" class="cwt-head" aria-expanded="'+open+'" aria-controls="cwtList"><span class="cwt-dot" aria-hidden="true"></span><span class="cwt-av" aria-hidden="true"></span><b>Live thoughts</b><span class="cwt-n" aria-hidden="true"></span><span class="cwt-chev" aria-hidden="true"></span></button><div class="cwt-list" id="cwtList" aria-live="polite" aria-relevant="additions"></div><a class="cwt-all" href="/thoughts.html">Open Live learnings →</a>';
document.body.appendChild(el);return el}
function start(){
inject();var el=build(),list=el.querySelector('.cwt-list'),head=el.querySelector('.cwt-head'),nbadge=el.querySelector('.cwt-n'),av=el.querySelector('.cwt-av');
var items=[],seen={},maxId=0,queue=[],unread=0,timer=null,firstLoad=true;
function cap(){return (window.matchMedia&&matchMedia('(max-width:640px)').matches)?3:4}
function setOpen(o){el.classList.toggle('shut',!o);head.setAttribute('aria-expanded',String(o));try{sessionStorage.setItem('cwt_open',o?'1':'0')}catch(e){}if(o){unread=0;badge()}}
function badge(){nbadge.textContent=unread+' new';nbadge.classList.toggle('on',unread>0)}
head.addEventListener('click',function(){setOpen(el.classList.contains('shut'))});
function card(e){var c=CATS[e.cat],t=plain(e.text),d=document.createElement('article');d.className='cwt-c';d.dataset.id=e.id;d.dataset.ts=e.ts;d.style.setProperty('--c',c[1]);d.tabIndex=0;
 d.innerHTML='<img src="/assets/about/cat-'+esc(e.cat)+'.webp?v=5" alt="" width="34" height="34"><div class="cwt-t"><div><span>'+esc(c[0])+'</span><em>'+esc(TL[e.type]||'Thought')+'</em><i>'+esc(ago(e.ts))+'</i></div><p>'+esc(short(t))+'</p><a href="/thoughts.html?cat='+esc(e.cat)+'">More from '+esc(c[0])+' in Live learnings →</a></div>';
 d._full=t;d._short=short(t);
 function tog(){var o=d.classList.toggle('open');d.querySelector('p').textContent=o?t:short(t)}
 d.addEventListener('click',function(ev){if(ev.target.closest('a'))return;tog()});
 d.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();tog()}});
 return d}
function fade(){var cs=list.querySelectorAll('.cwt-c:not(.out)');[].forEach.call(cs,function(c,i){var o=[1,.93,.82,.7][i]||.6;c.style.setProperty('--o',o);c.style.opacity=o})}
function show(e){if(seen['s'+e.id])return;seen['s'+e.id]=1;var c=card(e);list.insertBefore(c,list.firstChild);
 var cs=list.querySelectorAll('.cwt-c:not(.out)');for(var i=cap();i<cs.length;i++){(function(x){x.classList.add('out');setTimeout(function(){x.remove()},650)})(cs[i])}
 fade();av.innerHTML='<img src="/assets/about/cat-'+esc(e.cat)+'.webp?v=5" alt="" style="--c:'+CATS[e.cat][1]+'">';
 if(el.classList.contains('shut')){unread++;badge()}}
function drain(){if(!queue.length){timer=null;return}show(queue.shift());timer=setTimeout(drain,STAGGER)}
function push(arr){arr.forEach(function(e){queue.push(e)});if(!timer)drain()}
function tick(){[].forEach.call(list.querySelectorAll('.cwt-c'),function(c){var i=c.querySelector('.cwt-t i');if(i)i.textContent=ago(+c.dataset.ts)})}
function poll(){if(document.hidden)return;
 fetch('/api/thoughts?limit=40&type='+TYPES,{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(d){if(!d||!d.items)return;
  var its=d.items.filter(ok);its.sort(function(a,b){return a.ts-b.ts||a.id-b.id});
  if(firstLoad){firstLoad=false;its.forEach(function(e){maxId=Math.max(maxId,e.id)});
   var uniq=[],keys={};for(var i=its.length-1;i>=0&&uniq.length<3;i--){var k=its[i].cat+'|'+plain(its[i].text).slice(0,40);if(keys[k])continue;keys[k]=1;uniq.unshift(its[i])}
   push(uniq);return}
  var fresh=its.filter(function(e){return e.id>maxId});fresh.forEach(function(e){maxId=Math.max(maxId,e.id)});
  var keys2={};fresh=fresh.filter(function(e){var k=e.cat+'|'+plain(e.text).slice(0,40);if(keys2[k]||seen['k'+k])return false;keys2[k]=1;seen['k'+k]=1;return true});
  if(fresh.length)push(fresh.slice(-6))}).catch(function(){})}
poll();setInterval(poll,POLL);setInterval(tick,30000);document.addEventListener('visibilitychange',function(){if(!document.hidden)poll()})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
