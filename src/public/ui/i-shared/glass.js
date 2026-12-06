/* A Cats World · Frosted Glass charts (design 5). Plain SVG + vanilla JS, no libraries. window.GC.
   GC.panel(parent,{cat,title,sub,big,bigSub}) -> body element
   GC.candles(body,{bars:[{t,o,h,l,c}],trades:[...],now,height})   price candles, Monocle's face marks each trade
   GC.step(body,{pts:[[t,v]],money:true,height,marks:[{t,good,tip}]}) glowing stepped line (profit or loss)
   GC.columns(body,{rows:[{label,values:{k:v}}],series:[{k,n,c}],height,fmt}) stacked glass columns
   GC.hbars(body,{rows:[{cat,label,value,note,color}],fmt})          glass bars with cat faces
   Times are shown in the town's clock (UTC+8, no daylight saving). */
(function(){"use strict";
var NS='http://www.w3.org/2000/svg',UID=0;
var CAT={monocle:['Monocle','#a99bff'],sia:['Ava','#6cb4ff'],buzz:['Buzz','#ff5c74'],fluff:['Fluff','#ff8fb3'],static:['Static','#8f7bff'],calico:['Calico','#6fd27b'],orange:['Orange','#ff9f45']};
function face(id){return '/assets/about/cat-'+id+'.webp?v=5'}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function L(ts){return new Date((ts+28800)*1000)}
function clock(ts){var p=L(ts),H=p.getUTCHours(),M=('0'+p.getUTCMinutes()).slice(-2);return ((H%12)||12)+':'+M+' '+(H<12?'am':'pm')}
function dkey(ts){return Math.floor((ts+28800)/86400)}
function dayWord(ts){var n=Date.now()/1000,k=dkey(ts);if(k===dkey(n))return 'today';if(k===dkey(n)-1)return 'yesterday';var p=L(ts);return DOW[p.getUTCDay()]+', '+MON[p.getUTCMonth()]+' '+p.getUTCDate()}
function when(ts){return ts?dayWord(ts)+', '+clock(ts):'\u2014'}
function dayLab(ts){var p=L(ts);return DOW[p.getUTCDay()]+', '+MON[p.getUTCMonth()]+' '+p.getUTCDate()}
function midnights(t0,t1){var o=[],t=Math.ceil((t0+28800)/86400)*86400-28800;for(;t<=t1;t+=86400)o.push(t);return o}
function money(v,d){v=+v||0;return (v<0?'\u2212':'+')+'$'+Math.abs(v).toFixed(d==null?2:d)}
function lin(a,b,c,d){return function(x){return c+(x-a)*(d-c)/((b-a)||1)}}
function nice(raw){var m=Math.pow(10,Math.floor(Math.log10(raw||1)));var s=[1,2,2.5,5,10].map(function(k){return k*m});for(var i=0;i<s.length;i++)if(s[i]>=raw)return s[i];return s[s.length-1]}
function fmtN(v){v=+v||0;return Math.abs(v)>=1000?(Math.round(v/100)/10).toLocaleString()+'k':String(Math.round(v*100)/100)}

/* ---- axis labels that never overlap (Nov 28, 2026) ----
   Measures each label, picks the longest form that fits ("Sat Nov 21" > "Nov 21" > "21"),
   and thins labels from the newest day backwards when space is tight. */
var MC=null;function tw(t,px,wt){try{if(!MC)MC=document.createElement('canvas').getContext('2d');MC.font=(wt||700)+' '+(px||10.5)+'px Nunito, system-ui, sans-serif';return MC.measureText(String(t)).width}catch(e){return String(t).length*(px||10.5)*.58}}
function forms(lab){lab=String(lab==null?'':lab);var m=/^([A-Z][a-z]{2}),?\s+([A-Z][a-z]{2})\s+(\d{1,2})$/.exec(lab);if(m)return [m[1]+' '+m[2]+' '+m[3],m[2]+' '+m[3],m[3]];
  m=/^([A-Z][a-z]{2})\s+(\d{1,2})$/.exec(lab);if(m)return [lab,lab,m[2]];return [lab,lab,lab]}
function xLabels(items,lo,hi,y){/* items: [{x,label}] in order */
  var n=items.length;if(!n)return '';var gap=n>1?Math.abs(items[n-1].x-items[0].x)/(n-1):(hi-lo);
  var F=items.map(function(it){return forms(it.label)}),W=[0,1,2].map(function(k){return Math.max.apply(null,F.map(function(f){return tw(f[k])}))+10});
  var k=W[0]<=gap?0:1,step=k?Math.max(1,Math.ceil(W[1]/gap)):1;
  var out='',lastR=-1e9;
  for(var i=0;i<n;i++){if((n-1-i)%step)continue;var t=F[i][k],w=tw(t),cx=Math.min(Math.max(items[i].x,lo+w/2),hi-w/2);
    if(cx-w/2<lastR+6)continue;lastR=cx+w/2;out+='<text class="gax" x="'+cx.toFixed(1)+'" y="'+y+'" text-anchor="middle">'+esc(t)+'</text>'}
  return out}
function yStep(lo,hi,px,minPx){var st=nice((hi-lo)/4||1),guard=0;while((hi-lo)/st*minPx>px&&guard++<8)st=nice(st*1.6);return st}
/* tooltip */
var tipEl=null;function tip(h,x,y){if(!tipEl){tipEl=document.createElement('div');tipEl.id='gctip';document.body.appendChild(tipEl)}tipEl.innerHTML=h;tipEl.style.opacity=1;var w=tipEl.offsetWidth,hh=tipEl.offsetHeight;tipEl.style.left=Math.min(Math.max(8,x-w/2),window.innerWidth-w-8)+'px';tipEl.style.top=Math.max(8,y-hh-14)+'px'}
function untip(){if(tipEl)tipEl.style.opacity=0}
function defs(u){return '<defs><linearGradient id="gu'+u+'" x1="0" x2="1"><stop offset="0" stop-color="#7fe0b8"/><stop offset=".5" stop-color="#c9f5e2"/><stop offset="1" stop-color="#6fd5ac"/></linearGradient><linearGradient id="gd'+u+'" x1="0" x2="1"><stop offset="0" stop-color="#ff7aa6"/><stop offset=".5" stop-color="#ffc3d6"/><stop offset="1" stop-color="#ff6c9c"/></linearGradient><linearGradient id="gv'+u+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="ga'+u+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9fc0" stop-opacity=".9"/><stop offset="1" stop-color="#c9b2ff" stop-opacity=".15"/></linearGradient><linearGradient id="gm'+u+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fe5c6" stop-opacity=".9"/><stop offset="1" stop-color="#c9b2ff" stop-opacity=".12"/></linearGradient><filter id="gg'+u+'" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="4"/></filter><clipPath id="gf'+u+'"><circle cx="0" cy="0" r="11"/></clipPath></defs>'}
function gl(x1,x2,y1,y2){return '<line x1="'+x1+'" x2="'+x2+'" y1="'+y1+'" y2="'+y2+'" stroke="#fff" stroke-opacity=".8" stroke-width="1"/>'}
function hl(u,x,y,w,h,r){return '<rect x="'+(x+w*.18)+'" y="'+(y+2)+'" width="'+(w*.22)+'" height="'+Math.max(0,h-4)+'" rx="'+r+'" fill="url(#gv'+u+')"/>'}
/* render with the element's width, and again when it resizes */
function mount(body,draw){var last=0;function go(){var w=Math.round(body.clientWidth||body.getBoundingClientRect().width||320);if(w<60)return;if(Math.abs(w-last)<4)return;last=w;body.innerHTML='';draw(w)}
  go();if(window.ResizeObserver){var ro=new ResizeObserver(function(){go()});ro.observe(body)}else window.addEventListener('resize',go)}
function svgEl(body,w,h,inner){var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 '+w+' '+h);s.setAttribute('width',w);s.setAttribute('height',h);s.style.height=h+'px';s.innerHTML=inner;body.appendChild(s);return s}
function hover(svg,pts,html,mark){var g=document.createElementNS(NS,'g');g.setAttribute('pointer-events','none');svg.appendChild(g);
  function mv(e){var r=svg.getBoundingClientRect(),cx=(e.touches?e.touches[0].clientX:e.clientX),cy=(e.touches?e.touches[0].clientY:e.clientY),sx=(cx-r.left)*(svg.viewBox.baseVal.width/r.width),sy=(cy-r.top)*(svg.viewBox.baseVal.height/r.height);
    if(!pts.length)return;var b=pts[0];for(var i=0;i<pts.length;i++){var p=pts[i];var d=p.r?Math.hypot(p.x-sx,p.y-sy):Math.abs(p.x-sx);var db=b.r?Math.hypot(b.x-sx,b.y-sy):Math.abs(b.x-sx);if(d<db)b=p}
    g.innerHTML=mark?mark(b):'';var k=r.width/svg.viewBox.baseVal.width;tip(html(b),r.left+b.x*k,r.top+b.y*k)}
  svg.addEventListener('mousemove',mv);svg.addEventListener('touchstart',mv,{passive:true});svg.addEventListener('mouseleave',function(){g.innerHTML='';untip()});svg.addEventListener('touchend',function(){setTimeout(untip,1600)})}
function animLines(svg){[].forEach.call(svg.querySelectorAll('.gdl'),function(p){try{var l=p.getTotalLength();p.style.strokeDasharray=l;p.style.setProperty('--l',l);p.style.animation='gdraw 1.3s ease-out both'}catch(e){}})}

var GC={face:face,cats:CAT,when:when,clock:clock,dayWord:dayWord,money:money,esc:esc,dayLab:dayLab};
GC.panel=function(parent,o){var d=document.createElement('section');d.className='gp '+(o.cls||'');var c=(CAT[o.cat]||[])[1]||'#e58aa8';d.style.setProperty('--cc',c);
  d.innerHTML='<header>'+(o.cat?'<img class="gav" src="'+face(o.cat)+'" alt="">':'')+'<div class="gti"><h3>'+o.title+'</h3>'+(o.sub?'<p>'+o.sub+'</p>':'')+'</div>'+(o.big!=null?'<div class="gbig">'+o.big+'<small>'+(o.bigSub||'')+'</small></div>':'')+'</header><div class="gbody"></div>'+(o.note?'<p class="gnote">'+o.note+'</p>':'');
  parent.appendChild(d);return d.querySelector('.gbody')};
GC.empty=function(body,msg){body.innerHTML='<div class="gempty">'+esc(msg)+'</div>'};
GC.legend=function(items){return '<div class="glg">'+items.map(function(i){return '<span><i style="background:'+i.c+'"></i>'+esc(i.n)+'</span>'}).join('')+'</div>'};

GC.candles=function(body,o){var bars=(o.bars||[]).filter(function(b){return b&&b.h!=null});if(bars.length<3){GC.empty(body,'Price candles appear once the market data is in.');return}
 mount(body,function(w){var u=++UID,H=o.height||(w<420?220:250),m={l:8,r:52,t:26,b:22},step=o.step||3600,group=w<420?2:1;
  var B=[];for(var i=0;i<bars.length;i+=group){var g=bars.slice(i,i+group);B.push({t:g[0].t,o:+g[0].o,c:+g[g.length-1].c,h:Math.max.apply(null,g.map(function(k){return +k.h})),l:Math.min.apply(null,g.map(function(k){return +k.l}))})}
  var t0=B[0].t,t1=B[B.length-1].t+step*group,nowT=Date.now()/1000;if(o.now)t1=Math.max(t1,Math.min(nowT,t1+step*group));
  var tr=(o.trades||[]).filter(function(t){return t.t_open_real&&(t.t_closed_real||nowT)>=t0});
  var vals=[];B.forEach(function(k){vals.push(k.h,k.l)});tr.forEach(function(t){if(t.t_open_real>=t0)vals.push(+t.entry);if(t.exit&&t.t_closed_real>=t0)vals.push(+t.exit)});
  var lo=Math.min.apply(null,vals),hi=Math.max.apply(null,vals),pad=(hi-lo)*.08||hi*.01;lo-=pad;hi+=pad;
  var x=lin(t0,t1,m.l,w-m.r),y=lin(lo,hi,H-m.b,m.t),cw=Math.max(2.5,(w-m.l-m.r)/B.length*.66),s=defs(u),st=yStep(lo,hi,H-m.t-m.b,20);
  var nyy=o.now?y(+o.now):-1e9;for(var v=Math.ceil(lo/st)*st;v<=hi;v+=st)s+=gl(m.l,w-m.r,y(v),y(v))+(Math.abs(y(v)-nyy)<14?'':'<text class="gax" x="'+(w-m.r+6)+'" y="'+(y(v)+3.5)+'">'+o.fmt(v)+'</text>');
  s+=xLabels(midnights(t0,t1).filter(function(t){return x(t)>m.l+14&&x(t)<w-m.r-10}).map(function(t){return {x:x(t),label:dayLab(t)}}),m.l,w-m.r,H-5);
  /* shaded spans while each trade was on */
  tr.forEach(function(t){var a=x(Math.max(t0,t.t_open_real)),b=x(Math.min(t1,t.t_closed_real||t1)),good=t._open?(+t.upnl||0)>=0:t.win;s+='<rect x="'+a.toFixed(1)+'" y="'+(m.t-4)+'" width="'+Math.max(3,b-a).toFixed(1)+'" height="'+(H-m.b-m.t+4)+'" rx="8" fill="'+(good?'#3fb68b':'#f06a96')+'" opacity=".09"/>'});
  var P=[];B.forEach(function(k,i){var cx=x(k.t+step*group/2),up=k.c>=k.o,top=y(Math.max(k.o,k.c)),bh=Math.max(2.5,Math.abs(y(k.o)-y(k.c)));
   s+='<g style="animation:gfade .5s '+(i*.006).toFixed(3)+'s both"><line x1="'+cx.toFixed(1)+'" x2="'+cx.toFixed(1)+'" y1="'+y(k.h).toFixed(1)+'" y2="'+y(k.l).toFixed(1)+'" stroke="'+(up?'#5cc9a0':'#f4709f')+'" stroke-width="1.6" stroke-linecap="round" opacity=".8"/><rect x="'+(cx-cw/2).toFixed(1)+'" y="'+top.toFixed(1)+'" width="'+cw.toFixed(1)+'" height="'+bh.toFixed(1)+'" rx="'+Math.min(4,cw/2).toFixed(1)+'" fill="url(#'+(up?'gu':'gd')+u+')" stroke="#fff" stroke-width="1"/>'+(cw>5?hl(u,cx-cw/2,top,cw,bh,1.5):'')+'</g>';P.push({x:cx,y:top,k:k})});
  /* Trade marks (only if a trade still carries an entry price). Public pages strip those fields. */
  var MK=[],lastAx=-1e9;tr.sort(function(a,b){return a.t_open_real-b.t_open_real});tr.forEach(function(t){var good=t._open?(+t.upnl||0)>=0:t.win,col=good?'#3fb68b':'#f06a96';
   if(t.t_open_real>=t0&&t.entry!=null&&isFinite(+t.entry)){var cx=x(t.t_open_real),py=y(+t.entry),cy=Math.max(m.t-8,py-(t.side==='long'?-20:20));if(t.side==='long')cy=Math.min(H-m.b-10,py+20);
    s+='<line x1="'+cx.toFixed(1)+'" x2="'+cx.toFixed(1)+'" y1="'+py.toFixed(1)+'" y2="'+cy.toFixed(1)+'" stroke="'+col+'" stroke-width="1.4" stroke-dasharray="2 3"/><circle cx="'+cx.toFixed(1)+'" cy="'+py.toFixed(1)+'" r="2.6" fill="'+col+'"/><g transform="translate('+cx.toFixed(1)+','+cy.toFixed(1)+')"><circle r="12.5" fill="#fff" stroke="'+col+'" stroke-width="2.4"/><image href="'+face('monocle')+'" x="-11" y="-11" width="22" height="22" clip-path="url(#gf'+u+')" preserveAspectRatio="xMidYMid slice"/>'+(cx-lastAx>30&&cx+24<w-m.r?'<text x="13" y="-7" font-size="11" font-weight="900" fill="'+col+'">'+(t.side==='long'?'\u2191':'\u2193')+'</text>':'')+'</g>';if(cx-lastAx>30)lastAx=cx;
    MK.push({x:cx,y:cy,r:1,t:t})}
   if(!t._open&&t.exit&&t.t_closed_real>=t0&&t.t_closed_real<=t1){var ex=x(t.t_closed_real),ey=y(+t.exit);s+='<circle cx="'+ex.toFixed(1)+'" cy="'+ey.toFixed(1)+'" r="5" fill="#fff" fill-opacity=".85" stroke="'+col+'" stroke-width="2.2"/>';MK.push({x:ex,y:ey,r:1,t:t,exit:1})}});
  if(o.now){var nx=x(Math.min(t1,nowT)),ny=y(+o.now);s+='<line x1="'+m.l+'" x2="'+(w-m.r)+'" y1="'+ny.toFixed(1)+'" y2="'+ny.toFixed(1)+'" stroke="#9a82e8" stroke-dasharray="3 4" opacity=".6"/><rect x="'+(w-m.r+2)+'" y="'+(ny-8).toFixed(1)+'" width="'+(m.r-4)+'" height="16" rx="8" fill="#9a82e8"/><text x="'+(w-m.r/2)+'" y="'+(ny+3.5).toFixed(1)+'" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">'+o.fmt(+o.now)+'</text>'}
  var svg=svgEl(body,w,H,s);
  hover(svg,MK.concat(P),function(p){if(p.t){var t=p.t;return (t.side==='long'?'Long':'Short')+'<small>'+when(t.t_open_real)+'</small>'+(t._open?'<small>Still open \u00b7 '+money(t.upnl_units)+' so far</small>':'<small>Closed '+when(t.t_closed_real)+'</small><small>'+money(t.pnl_units)+' after fees</small>')}
   return o.fmt(p.k.o)+' \u2192 '+o.fmt(p.k.c)+'<small>'+when(p.k.t)+'</small><small>High '+o.fmt(p.k.h)+' \u00b7 low '+o.fmt(p.k.l)+'</small>'},
   function(p){return p.t?'<circle cx="'+p.x+'" cy="'+p.y+'" r="15" fill="none" stroke="#9a82e8" stroke-width="2"/>':'<rect x="'+(p.x-8)+'" y="'+m.t+'" width="16" height="'+(H-m.b-m.t)+'" rx="8" fill="#fff" opacity=".4"/>'})})};

GC.step=function(body,o){var pts=(o.pts||[]).slice().sort(function(a,b){return a[0]-b[0]});if(pts.length<2){GC.empty(body,o.emptyMsg||'The line appears after the first result.');return}
 mount(body,function(w){var u=++UID,H=o.height||(w<420?200:230),m={l:o.money===false?34:46,r:14,t:14,b:26},t0=pts[0][0],t1=pts[pts.length-1][0];
  var ys=pts.map(function(p){return p[1]}),lo=Math.min.apply(null,ys.concat([o.base||0])),hi=Math.max.apply(null,ys.concat([o.base||0])),st=yStep(lo,hi,H-m.t-m.b,22);lo=Math.floor(lo/st)*st;hi=Math.ceil(hi/st)*st;if(hi===lo)hi=lo+st;
  var x=lin(t0,t1,m.l,w-m.r),y=lin(lo,hi,H-m.b,m.t),s=defs(u),f=o.money===false?function(v){return fmtN(v)}:function(v){return Math.abs(v)<1e-9?'$0':money(v,Math.abs(st)<1?1:0)};
  for(var v=lo;v<=hi+1e-9;v+=st)s+=gl(m.l,w-m.r,y(v),y(v))+'<text class="gax" x="'+(m.l-6)+'" y="'+(y(v)+3.5)+'" text-anchor="end">'+f(v)+'</text>';
  s+=xLabels(midnights(t0,t1).filter(function(t){return x(t)>m.l+12}).map(function(t){return {x:x(t),label:dayLab(t)}}),m.l,w-m.r,H-6);
  var d='M'+x(pts[0][0]).toFixed(1)+','+y(pts[0][1]).toFixed(1);pts.forEach(function(p,i){if(i)d+='H'+x(p[0]).toFixed(1)+'V'+y(p[1]).toFixed(1)});var y0=y(o.base||0),last=pts[pts.length-1];
  var good=last[1]>=(o.base||0)||o.money===false;
  s+='<path d="'+d+'L'+x(t1).toFixed(1)+','+y0+'L'+x(t0).toFixed(1)+','+y0+'Z" fill="url(#'+(good?'gm':'ga')+u+')" opacity=".75" style="animation:gfade 1s both"/><line x1="'+m.l+'" x2="'+(w-m.r)+'" y1="'+y0+'" y2="'+y0+'" stroke="#fff" stroke-width="2"/>';
  var col=good?'#36b083':'#f06a96';
  s+='<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="7" opacity=".35" filter="url(#gg'+u+')"/><path class="gdl" d="'+d+'" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path class="gdl" d="'+d+'" fill="none" stroke="'+col+'" stroke-width="2" stroke-linejoin="round"/>';
  (o.marks||[]).forEach(function(k){if(k.t<t0||k.t>t1)return;var best=pts[0];pts.forEach(function(p){if(p[0]<=k.t)best=p});s+='<circle cx="'+x(k.t).toFixed(1)+'" cy="'+y(best[1]).toFixed(1)+'" r="2.8" fill="'+(k.good?'#3fb68b':'#f06a96')+'" stroke="#fff" stroke-width="1"/>'});
  s+='<circle cx="'+x(last[0])+'" cy="'+y(last[1])+'" r="9" fill="'+col+'" opacity=".25"/><circle cx="'+x(last[0])+'" cy="'+y(last[1])+'" r="4.5" fill="#fff" stroke="'+col+'" stroke-width="2.5"/>';
  var svg=svgEl(body,w,H,s);animLines(svg);
  hover(svg,pts.map(function(p){return {x:x(p[0]),y:y(p[1]),p:p}}),function(q){return (o.money===false?fmtN(q.p[1])+(o.unit?' '+o.unit:''):money(q.p[1]))+'<small>'+(o.dayOnly?dayLab(q.p[0]):when(q.p[0]))+'</small>'},function(q){return '<circle cx="'+q.x+'" cy="'+q.y+'" r="11" fill="'+col+'" opacity=".3"/><circle cx="'+q.x+'" cy="'+q.y+'" r="5.5" fill="#fff" stroke="'+col+'" stroke-width="3"/>'})})};

GC.columns=function(body,o){var rows=o.rows||[],ser=o.series||[];var tot=rows.map(function(r){return ser.reduce(function(a,s){return a+(+r.values[s.k]||0)},0)});
 if(!rows.length||Math.max.apply(null,tot)<=0){GC.empty(body,o.emptyMsg||'Nothing to show yet.');return}
 var lg=ser.length>1?GC.legend(ser):'';
 mount(body,function(w){var u=++UID,H=o.height||(w<420?200:220),m={l:34,r:6,t:22,b:26},mx=Math.max.apply(null,tot),st=nice(mx/4),top=Math.ceil(mx/st)*st;
  var y=lin(0,top,H-m.b,m.t),gw=(w-m.l-m.r)/rows.length,bw=Math.max(8,Math.min(64,gw*.58)),s=defs(u),P=[];
  for(var v=0;v<=top+1e-9;v+=st)s+=gl(m.l,w-m.r,y(v),y(v))+'<text class="gax" x="'+(m.l-6)+'" y="'+(y(v)+3.5)+'" text-anchor="end">'+(o.fmtAxis||fmtN)(v)+'</text>';
  rows.forEach(function(r,i){var cx=m.l+gw*(i+.5),acc=0,ks=ser.filter(function(s){return (+r.values[s.k]||0)>0});
   ks.forEach(function(sv,j){var val=+r.values[sv.k]||0,y1=y(acc),y2=y(acc+val),hh=Math.max(3,y1-y2),lastSeg=j===ks.length-1;
    s+='<g style="transform-origin:'+cx.toFixed(1)+'px '+(H-m.b)+'px;animation:ggrow .8s '+(i*.06+j*.04).toFixed(2)+'s both"><rect x="'+(cx-bw/2).toFixed(1)+'" y="'+y2.toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+hh.toFixed(1)+'" rx="'+(lastSeg?Math.min(12,bw/3):3)+'" fill="'+sv.c+'" opacity=".9" stroke="#fff" stroke-width="1.3"/>'+hl(u,cx-bw/2,y2,bw,hh,3)+'</g>';acc+=val});
   var vt=(o.fmt||fmtN)(tot[i]);if(tot[i]>0&&tw(vt,11.5,800)+4<=gw)s+='<text x="'+cx.toFixed(1)+'" y="'+(y(tot[i])-7).toFixed(1)+'" text-anchor="middle" font-size="11.5" font-weight="800" fill="#5a4356">'+(o.fmt||fmtN)(tot[i])+'</text>';
   P.push({x:cx,y:y(tot[i]),r:null,row:r,t:tot[i]})});
  s+=xLabels(rows.map(function(r,i){return {x:m.l+gw*(i+.5),label:r.label}}),m.l-4,w-m.r,H-6);
  if(lg){var dv=document.createElement('div');dv.innerHTML=lg;body.appendChild(dv.firstChild)}
  var svg=svgEl(body,w,H,s);
  hover(svg,P,function(p){return esc(p.row.tip||p.row.label)+ser.map(function(sv){return '<small>'+esc(sv.n)+': '+(o.fmt||fmtN)(+p.row.values[sv.k]||0)+'</small>'}).join('')},function(p){return '<rect x="'+(p.x-bw/2-4)+'" y="'+m.t+'" width="'+(bw+8)+'" height="'+(H-m.b-m.t)+'" rx="12" fill="#fff" opacity=".3"/>'})})};

GC.hbars=function(body,o){var rows=o.rows||[];if(!rows.length){GC.empty(body,o.emptyMsg||'Nothing to show yet.');return}
 var mx=Math.max.apply(null,rows.map(function(r){return Math.abs(+r.value||0)}))||1,f=o.fmt||fmtN;
 body.innerHTML='<div class="ghb">'+rows.map(function(r,i){var c=r.color||(CAT[r.cat]||[])[1]||'#ff8fb3',v=+r.value||0;
  return '<div class="r" style="--cc:'+c+'">'+(r.cat?'<img src="'+face(r.cat)+'" alt="">':'<span class="nf"></span>')+'<span>'+esc(r.label||(CAT[r.cat]||[])[0]||'')+'</span><div class="tr"><div class="fl" style="width:'+Math.max(v?4:0,Math.abs(v)/mx*100).toFixed(1)+'%;animation-delay:'+(i*.08).toFixed(2)+'s'+(v<0?';background:linear-gradient(180deg,rgba(255,255,255,.75),#f06a96 58%)':'')+'"></div></div><span class="v">'+f(v)+(r.note?'<small>'+esc(r.note)+'</small>':'')+'</span></div>'}).join('')+'</div>'};


/* Heat strip (Nov 28, 2026): one rounded square per day with its count, weekday + date under it,
   darker blue = more, pale = zero, today ringed in pink, Fewer/More key. Tap a square for that day.
   GC.heat(body,{rows:[{date:'2026-11-21',value:18}],unit:'job',units:'jobs',verb:'finished'}) */
GC.heat=function(body,o){var rows=(o.rows||[]).filter(function(r){return r&&r.date});if(!rows.length||!rows.some(function(r){return +r.value>0})){GC.empty(body,o.emptyMsg||'Nothing to show yet.');return}
 var DOWL=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],mx=Math.max.apply(null,rows.map(function(r){return +r.value||0}))||1,todayK=dkey(Date.now()/1000);
 var lv=function(v){if(!(v>0))return 0;var f=v/mx;return f>.66?4:f>.33?3:f>.12?2:1};
 var u1=o.unit||'job',un=o.units||'jobs',verb=o.verb||'finished',n=rows.length,sel=-1;
 var info=rows.map(function(r){var t=Date.parse(r.date+'T12:00:00+08:00')/1000,p=L(t);return {t:t,v:+r.value||0,w:DOW[p.getUTCDay()].slice(0,2),dl:DOWL[p.getUTCDay()]+', '+MON[p.getUTCMonth()]+' '+p.getUTCDate(),d:MON[p.getUTCMonth()]+' '+p.getUTCDate(),today:dkey(t)===todayK}});
 for(var i=0;i<n;i++)if(info[i].today)sel=i;if(sel<0)sel=n-1;
 var tot=info.reduce(function(a,x){return a+x.v},0);
 var wrap=document.createElement('div');wrap.className='ghm';
 wrap.innerHTML='<div class="ghm-sc"><div class="ghm-g" role="group" aria-label="Jobs finished each day" style="--n:'+n+'">'+info.map(function(x,i){return '<button type="button" class="ghm-d l'+lv(x.v)+(x.today?' t':'')+'" data-i="'+i+'" aria-label="'+esc(x.dl+': '+x.v+' '+(x.v===1?u1:un)+' '+verb)+'"><span class="w">'+esc(x.today?'Today':x.w)+'</span><span class="c">'+x.v+'</span><span class="n">'+esc(x.d)+'</span></button>'}).join('')+'</div></div>'+
  '<div class="ghm-f"><p class="ghm-x" aria-live="polite"></p><div class="ghm-k" aria-hidden="true"><span>Fewer</span><i class="l0"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i><span>More</span></div></div>';
 body.appendChild(wrap);
 var X=wrap.querySelector('.ghm-x'),B=wrap.querySelectorAll('.ghm-d');
 function pick(i){sel=i;[].forEach.call(B,function(b,k){b.classList.toggle('on',k===i);b.setAttribute('aria-pressed',k===i?'true':'false')});var x=info[i];
  X.innerHTML='<b>'+esc(x.today?'Today, '+x.d:x.dl)+'</b> \u00b7 '+(x.v?x.v+' '+(x.v===1?u1:un)+' '+verb:'nothing '+verb)+'<small>'+tot+' '+(tot===1?u1:un)+' in '+n+' days</small>'}
 wrap.addEventListener('click',function(e){var b=e.target.closest('.ghm-d');if(b)pick(+b.dataset.i)});
 pick(sel);
 var sc=wrap.querySelector('.ghm-sc'),fade=function(){sc.classList.toggle('more',sc.scrollLeft>2)};sc.addEventListener('scroll',fade,{passive:true});requestAnimationFrame(function(){sc.scrollLeft=sc.scrollWidth;fade()})};

GC.tiles=function(list){return '<div class="gtiles">'+list.map(function(t){return '<div class="gtile"><b'+(t.cls?' class="'+t.cls+'"':'')+'>'+t.v+'</b><span>'+esc(t.l)+'</span></div>'}).join('')+'</div>'};
window.GC=GC;
})();
