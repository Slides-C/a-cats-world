/* A Cats World · slim cat profile card. Replaces the old per-cat dashboards.
   Called from info.js as window.CW_CARD(el, id, helpers). Read-only; no emails, keys or secrets. */
(function(){'use strict';
var ST='cw-card-style';
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function css(){if(document.getElementById(ST))return;var s=document.createElement('style');s.id=ST;s.textContent=
'.cwc{background:#fff6fb;border:2px solid #e58aa8;border-radius:20px;padding:14px;color:#4a2a3a;font-family:inherit}'+
'.cwc-top{display:flex;align-items:center;gap:12px}.cwc-top img{width:56px;height:56px;border-radius:50%;border:3px solid var(--c,#e58aa8);object-fit:cover;background:#fff}'+
'.cwc h3{margin:0;font-size:22px;color:#7a3d58}.cwc-role{font-size:12px;background:#ffd6e6;color:#7a3d58;border-radius:999px;padding:2px 10px;display:inline-block;margin-top:3px;font-weight:700}'+
'.cwc-doing{margin:10px 0 8px;font-size:15px;line-height:1.4;font-weight:600}'+
'.cwc-pill{display:inline-block;font-size:13px;font-weight:700;background:#fff;border:1px solid #f0c0d2;border-radius:999px;padding:3px 10px}'+
'.cwc-m{display:grid;grid-template-columns:repeat(auto-fit,minmax(96px,1fr));gap:8px;margin:12px 0 6px}'+
'.cwc-m div{background:#fff;border:1px solid #f0c0d2;border-radius:14px;padding:9px 6px;text-align:center}.cwc-m b{display:block;font-size:21px;color:#7a3d58}.cwc-m span{font-size:12px;opacity:.7}'+
'.cwc-act{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.cwc-act a,.cwc-act button{font:700 14px inherit;font-family:inherit;background:#ffd6e6;color:#7a3d58;border:0;border-radius:999px;padding:7px 14px;text-decoration:none;cursor:pointer}.cwc-act a:hover,.cwc-act button:hover{background:#ffc2da}'+
'.cwc-ch{background:#fff;border:1px solid #f0c0d2;border-radius:14px;padding:8px 10px;margin:8px 0 2px}.cwc-ch h4{margin:0 0 4px;font-size:12px;color:#7a3d58;font-weight:700}.cwc-ch svg{width:100%;height:auto;max-height:110px;display:block}.cwc-ch .ph{font-size:13px;opacity:.65;text-align:center;padding:16px 0;background:none;border:0;color:#4a2a3a}.cwc-ch .cap{font-size:11px;opacity:.6;display:flex;justify-content:space-between}.cwc-m b span{font-size:inherit;opacity:1}.cwc .neg{color:#c0392b}.cwc .pos{color:#1e8e4e}';document.head.appendChild(s)}
function j(u){return fetch(u,{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).catch(function(){return null})}
function loadData(){return new Promise(function(res){if(window.CW_CATDATA)return res(window.CW_CATDATA);var s=document.createElement('script');s.src='/ui/i-shared/cat-data.js?t='+Math.floor(Date.now()/60000);s.onload=function(){res(window.CW_CATDATA||{cats:{}})};s.onerror=function(){res({cats:{}})};document.head.appendChild(s)})}
var nf=function(v){return Number(v||0).toLocaleString('en-US')};
var usd=function(v){return (v<0?'\u2212':'+')+'$'+Math.abs(v).toFixed(2)};
function dayStart(){var p=new Date(Date.now()+8*3600e3);p.setUTCHours(0,0,0,0);return p.getTime()/1000-8*3600}
function jobsLine(items,cat){
  var q=items.filter(function(i){return i.cat===cat&&(i.status==='queued'||i.status==='working')});
  var by={};q.forEach(function(i){by[i.type]=(by[i.type]||0)+1});var out=[];
  if(by.gumroad_product)out.push('Listing '+by.gumroad_product+' product'+(by.gumroad_product>1?'s':'')+' on Gumroad');
  if(by.canva_design)out.push('Designing '+by.canva_design+' thing'+(by.canva_design>1?'s':'')+' in Canva');
  if(by.substack_post)out.push('Writing '+by.substack_post+' newsletter post'+(by.substack_post>1?'s':''));
  return out.join(' and ');
}
function cnt(items,cat,type,st){return items.filter(function(i){return i.cat===cat&&i.type===type&&i.status===st}).length}

function loadCharts(){return new Promise(function(res){if(window.CW_CHARTS)return res(window.CW_CHARTS);var s=document.createElement('script');s.src='/ui/i-shared/chart-data.js?t='+Math.floor(Date.now()/60000);s.onload=function(){res(window.CW_CHARTS||{})};s.onerror=function(){res({})};document.head.appendChild(s)})}
var PH='<div class="ph">Chart fills in as data arrives</div>';
function box(t,inner,cap){return '<div class="cwc-ch"><h4>'+esc(t)+'</h4>'+inner+(cap?'<div class="cap"><span>'+esc(cap[0])+'</span><span>'+esc(cap[1])+'</span></div>':'')+'</div>'}
function bars(t,rows,unit){if(!rows||rows.length<2)return box(t,PH);var W=300,H=90,mx=Math.max.apply(null,rows.map(function(r){return r[1]}))||1,bw=W/rows.length,o='';
  rows.forEach(function(r,i){var h=Math.max(2,(r[1]/mx)*(H-26)),x=i*bw+bw*.15,y=H-16-h;o+='<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+(bw*.7).toFixed(1)+'" height="'+h.toFixed(1)+'" rx="4" fill="#e58aa8"/><text x="'+(x+bw*.35).toFixed(1)+'" y="'+(y-3).toFixed(1)+'" font-size="10" text-anchor="middle" fill="#7a3d58" font-weight="700">'+nf(r[1])+'</text><text x="'+(x+bw*.35).toFixed(1)+'" y="'+(H-3)+'" font-size="10" text-anchor="middle" fill="#8a6a78">'+esc(r[0])+'</text>'});
  return box(t,'<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(t)+'">'+o+'</svg>')}
function line(t,pts,fmt,cap){if(!pts||pts.length<2)return box(t,PH);var W=300,H=84,p=6,xs=pts.map(function(q){return q[0]}),ys=pts.map(function(q){return q[1]}),x0=Math.min.apply(null,xs),x1=Math.max.apply(null,xs)||1,y0=Math.min(0,Math.min.apply(null,ys)),y1=Math.max(0,Math.max.apply(null,ys));if(y1===y0)y1=y0+1;if(x1===x0)x1=x0+1;
  var X=function(x){return p+(x-x0)/(x1-x0)*(W-2*p)},Y=function(y){return H-p-(y-y0)/(y1-y0)*(H-2*p)},d=pts.map(function(q,i){return (i?'L':'M')+X(q[0]).toFixed(1)+' '+Y(q[1]).toFixed(1)}).join(' '),z=Y(0).toFixed(1);
  var last=pts[pts.length-1];
  return box(t,'<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(t)+'"><line x1="'+p+'" x2="'+(W-p)+'" y1="'+z+'" y2="'+z+'" stroke="#f0c0d2" stroke-dasharray="3 3"/><path d="'+d+' L'+X(last[0]).toFixed(1)+' '+z+' L'+X(pts[0][0]).toFixed(1)+' '+z+' Z" fill="#ffd6e6" opacity=".7"/><path d="'+d+'" fill="none" stroke="#e58aa8" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="'+X(last[0]).toFixed(1)+'" cy="'+Y(last[1]).toFixed(1)+'" r="4" fill="#c2437a"/></svg>',cap||['',fmt(last[1])])}
function cum(ts){return ts.map(function(t,i){return [t,i+1]})}
function chartFor(id,r,C,D,d){
  if(id==='static'){var vd=(C.static_views_daily||[]).slice(-6).map(function(x){return [x[0],x[1]]}),st=r[3]||{},tv=(st.views||{}).today;if(vd.length&&tv!=null){vd[vd.length-1]=['Today',tv]}return bars('Clip views per day ',vd)}
  if(id==='monocle'){var st=(d&&d.start_equity)||1000,pts=((d&&d.equity)||[]).map(function(e){return [e[0],Math.round((e[2]-st)*100)/100]});var c=pts.length?pts[pts.length-1][1]:0;return line('Practice profit or loss since he started',pts,function(v){return usd(v)},['pretend money, after fees','now '+usd(c)])}
  if(/^(fluff|orange|calico|sia)$/.test(id)){var dc=((r[7]||{}).cats||[]).filter(function(x){return x.id===id})[0],pr=dc&&(dc.days||[]).map(function(x){return [x.label,(x.values||{})['Products in the shop']]}).filter(function(x){return x[1]!=null});if(pr&&pr.length>1)return bars((id==='calico'||id==='sia')?'Products in the shop by day (whole team)':'My products in the shop by day',pr)}
  var key={orange:'orange:gumroad_product',fluff:'fluff:canva_design',buzz:'buzz:substack_post'}[id];
  if(key){var ts=((C.done_ts||{})[key])||[];var t={orange:'Orange\u2019s products over time',fluff:'Fluff\u2019s designs over time',buzz:'Newsletter posts over time'}[id];return line(t,cum(ts),function(v){return v+' total'})}
  if(id==='calico'||id==='sia'){var all=[];Object.keys(C.done_ts||{}).forEach(function(k){if(/:gumroad_product$/.test(k))all=all.concat(C.done_ts[k])});all.sort();return line('Products in the shop over time',cum(all),function(v){return v+' total'})}
  return '';
}
/* v3: card styles; style 2 is the fixed default */
var BAD=/token|memecoin|launch|solana|crypto|\bcoins?\b|airdrop|market cap|wallet|\bSOL\b|buyback|\bburn/i;
function localDay(ts){var p=new Date((ts+8*3600)*1000);return p.getUTCFullYear()+'-'+(p.getUTCMonth()+1)+'-'+p.getUTCDate()}
function localTime(ts){var p=new Date((ts+8*3600)*1000),H=p.getUTCHours(),m=('0'+p.getUTCMinutes()).slice(-2);return ((H%12)||12)+':'+m+(H<12?' AM':' PM')}
var DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
var ACT={sleep:'Resting',paper_trade:'Practice trades',wander:'Wandering',chat:'Chatting',research:'Researching',work:'Working',idle:'Relaxing',eat:'Eating',nap:'Napping',paint:'Painting',dj:'DJing',fish:'Fishing',chess:'Playing chess'};
function actName(a){a=String(a||'other');return ACT[a]||(a.charAt(0).toUpperCase()+a.slice(1).replace(/_/g,' '))}
function hlab(ts){var H=new Date((ts+8*3600)*1000).getUTCHours();return ((H%12)||12)+(H<12?'a':'p')}
function analytics(items){
  var now=Date.now()/1000,old=items.length?items[items.length-1].ts:now-3600,span=Math.max(3600,now-old),n=6,bw=span/n,daily=[],i;
  for(i=0;i<n;i++)daily.push([hlab(old+bw*i),0]);
  var mix={},thoughts=[];
  items.forEach(function(it){var k=Math.min(n-1,Math.max(0,Math.floor((it.ts-old)/bw)));daily[k][1]++;
    if(it.action!=='sleep')mix[it.action||'other']=(mix[it.action||'other']||0)+1;
    if(it.text&&it.action!=='sleep'&&!BAD.test(it.text)&&thoughts.length<4)thoughts.push(it)});
  var mx=Object.keys(mix).map(function(k){return [actName(k),mix[k]]}).sort(function(a,b){return b[1]-a[1]}).slice(0,5);
  var hrs=Math.max(1,Math.round(span/3600));
  return {daily:daily,mix:mx,today:items.length,week:items.length,hours:hrs,thoughts:thoughts}
}
var PAL=['#e58aa8','#0896C4','#f0b84a','#7cbc9a','#a99bff'];
function donut(mix){if(!mix.length)return '<div class="ph">Fills in as the cat makes decisions</div>';var tot=mix.reduce(function(a,x){return a+x[1]},0),R=38,C=2*Math.PI*R,off=0,o='<circle cx="50" cy="50" r="'+R+'" fill="none" stroke="#fde6f0" stroke-width="14"/>';
  mix.forEach(function(x,i){var l=C*x[1]/tot;o+='<circle cx="50" cy="50" r="'+R+'" fill="none" stroke="'+PAL[i%5]+'" stroke-width="14" stroke-dasharray="'+Math.max(0,l-1.5).toFixed(1)+' '+C.toFixed(1)+'" stroke-dashoffset="'+(-off).toFixed(1)+'" transform="rotate(-90 50 50)"/>';off+=l});
  return '<div class="cwd"><svg viewBox="0 0 100 100" width="110" height="110">'+o+'<text x="50" y="54" text-anchor="middle" font-size="15" font-weight="800" fill="#7a3d58">'+tot+'</text></svg><ul>'+mix.map(function(x,i){return '<li><i style="background:'+PAL[i%5]+'"></i>'+esc(x[0])+' <b>'+x[1]+'</b></li>'}).join('')+'</ul></div>'}
function spark(rows){var v=rows.map(function(r){return r[1]}),mx=Math.max.apply(null,v)||1,W=120,H=30,d=v.map(function(y,i){return (i?'L':'M')+(i*(W/(v.length-1||1))).toFixed(1)+' '+(H-2-(y/mx)*(H-6)).toFixed(1)}).join(' ');return '<svg viewBox="0 0 '+W+' '+H+'" width="120" height="30"><path d="'+d+'" fill="none" stroke="#e58aa8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
function thoughtList(ts){if(!ts.length)return '<div class="ph">No thoughts to show yet</div>';return '<ul class="cwt">'+ts.map(function(t){return '<li><span>'+localTime(t.ts)+'</span>'+esc(String(t.text).slice(0,150))+'</li>'}).join('')+'</ul>'}
function pages(id){var all=[];function go(b,k){return j('/api/thoughts?cat='+id+'&type=decision&limit=100'+(b?'&before='+b:'')).then(function(d){var it=(d&&d.items)||[];all=all.concat(it);return (k>1&&it.length>=100&&d.next_before)?go(d.next_before,k-1):all})}return go(null,3)}
function css2(){if(document.getElementById(ST+'2'))return;var s=document.createElement('style');s.id=ST+'2';s.textContent=
'.cws{margin-top:10px;font-family:inherit}.cws .k{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#a0627d;font-weight:800}'+
'.cws .big{font-size:34px;font-weight:900;color:#7a3d58;line-height:1.05}.cws .sm{font-size:12px;opacity:.7}'+
'.cws .pn{background:#fff;border:1px solid #f0c0d2;border-radius:16px;padding:12px}.cws .pn h4{margin:0 0 6px;font-size:12px;color:#7a3d58}'+
'.cwd{display:flex;gap:12px;align-items:center}.cwd ul{list-style:none;margin:0;padding:0;font-size:13px;display:grid;gap:3px}.cwd i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px}'+
'.cwt{list-style:none;margin:0;padding:0;display:grid;gap:7px;font-size:13px;line-height:1.35}.cwt li span{display:inline-block;font-size:11px;font-weight:800;color:#c2437a;background:#ffe4ef;border-radius:99px;padding:1px 8px;margin-right:6px}'+
'.s2g{display:grid;grid-template-columns:1fr 1fr;gap:10px}.s2g .pn{text-align:center;padding:16px 8px}'+
'.s4r{display:grid;grid-template-columns:1fr auto auto;align-items:center;gap:12px;padding:10px 4px;border-bottom:1px dashed #f0c0d2}.s4r:last-child{border:0}.s4r b{font-size:20px;color:#7a3d58}'+
'.s4bar{height:8px;border-radius:9px;background:#fde6f0;overflow:hidden;margin-top:4px}.s4bar i{display:block;height:100%;background:linear-gradient(90deg,#e58aa8,#0896C4)}'+
'.s5g{display:grid;grid-template-columns:1fr;gap:10px}@media(min-width:620px){.s5g{grid-template-columns:1fr 1fr}.s5g .wide{grid-column:1/-1}}'+
'.cwhead{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px}.stlab{font-size:11px;font-weight:800;color:#a0627d}'+
'.cw-sw{display:flex;gap:6px;margin:0 0 10px;flex-wrap:wrap}.cw-sw button{font:800 12px inherit;font-family:inherit;border:1px solid #f0c0d2;background:#fff;color:#7a3d58;border-radius:99px;padding:4px 10px;cursor:pointer}.cw-sw button.on{background:#e58aa8;color:#fff;border-color:#e58aa8}';
document.head.appendChild(s)}
function style(){return 2}
function kpi(m,cls){return m.map(function(x){return '<div class="pn"><b class="big">'+x[0]+'</b><div class="sm">'+x[1]+'</div></div>'}).join('')}
function head(M){return '<div class="cwc-top"><img src="'+esc(M.av)+'" alt=""><div><h3>'+esc(M.name)+'</h3><span class="cwc-role">'+esc(M.role)+'</span></div></div>'}
function foot(M){return '<div class="cwc-act"><a href="'+(M.id==='monocle'?'/monocle.html':'/cat/'+esc(M.id==='sia'?'ava':M.id)+'/')+'">'+(M.id==='monocle'?'His trades and charts':'My statistics')+' \u2192</a><a href="'+(M.id==='monocle'?'/monocle.html':'/cat/'+esc(M.id==='sia'?'ava':M.id)+'/')+'#learn">My Learning Log \u2192</a>'+M.links+(M.h.follow?'<button type="button" data-cwf="'+esc(M.id)+'">Follow me in town</button>':'')+'</div>'}
var ST_HTML={
 1:function(M){return head(M)+'<div class="cwc-doing">'+esc(M.doing)+'</div>'+(M.pill?'<span class="cwc-pill">'+esc(M.pill)+'</span>':'')+'<div class="cwc-m">'+M.m.map(function(x){return '<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>'}).join('')+'</div>'+M.chart+foot(M)},
 2:function(M){var m=M.m.slice(0,4);
   return head(M)+'<div class="cws"><div class="k">Right now</div><div class="cwc-doing" style="margin-top:2px">'+esc(M.doing)+'</div><div class="s2g">'+kpi(m)+'</div>'+(M.pill?'<span class="cwc-pill" style="margin-top:10px">'+esc(M.pill)+'</span>':'')+'<div style="margin-top:10px">'+M.chart+'</div></div>'+foot(M)},
 3:function(M){return head(M)+'<div class="cws"><div class="pn"><h4>Decisions over the last ' + M.an.hours + ' hours</h4>'+bars('',M.an.daily).replace('<div class="cwc-ch"><h4></h4>','<div>')+'</div><div class="s2g" style="margin-top:10px">'+kpi(M.m.slice(0,2).length?M.m.slice(0,2):[[M.an.today,'recent decisions']])+'</div><div class="pn" style="margin-top:10px"><h4>What I\'m thinking</h4>'+thoughtList(M.an.thoughts.slice(0,3))+'</div></div>'+foot(M)},
 4:function(M){var mx=Math.max.apply(null,M.an.daily.map(function(d){return d[1]}))||1,rows=M.m.map(function(x){return '<div class="s4r"><div>'+x[1]+'</div><b>'+x[0]+'</b><span></span></div>'}).join('');
   return head(M)+'<div class="cws"><div class="pn">'+rows+'<div class="s4r"><div>Recent decisions<div class="s4bar"><i style="width:'+Math.min(100,Math.round(M.an.today/mx*100))+'%"></i></div></div><b>'+M.an.today+'</b>'+spark(M.an.daily)+'</div><div class="s4r"><div>Window (hours)</div><b>'+M.an.hours+'</b><span></span></div></div>'+(M.pill?'<p class="cwc-pill" style="margin-top:10px">'+esc(M.pill)+'</p>':'')+'</div>'+foot(M)},
 5:function(M){return head(M)+'<div class="cws"><div class="s5g"><div class="pn wide"><div class="k">Status</div><div class="cwc-doing" style="margin:2px 0">'+esc(M.doing)+'</div>'+(M.pill?'<span class="cwc-pill">'+esc(M.pill)+'</span>':'')+'</div><div class="pn"><h4>What I do</h4>'+donut(M.an.mix)+'</div><div class="pn"><h4>Key numbers</h4>'+M.m.map(function(x){return '<div style="display:flex;justify-content:space-between;gap:8px;padding:3px 0"><span class="sm">'+x[1]+'</span><b style="color:#7a3d58">'+x[0]+'</b></div>'}).join('')+'<div style="display:flex;justify-content:space-between;padding:3px 0"><span class="sm">recent decisions</span><b style="color:#7a3d58">'+M.an.today+'</b></div></div><div class="pn wide">'+M.chart+'</div><div class="pn wide"><h4>Recent thoughts</h4>'+thoughtList(M.an.thoughts)+'</div></div></div>'+foot(M)}
};
window.CW_CARD=function(el,id,h){
  css();css2();h=h||{};document.body.dataset.view='card-'+id;var tt=document.getElementById('mTitle');if(tt&&h.name)tt.textContent=h.name;el.innerHTML='<p class="empty">Just a moment\u2026</p>';
  Promise.all([loadData(),loadCharts(),j('/api/real_jobs'),id==='static'?j('/api/static/clipping'):null,id==='monocle'?j('/api/monocle'):null,pages(id),id==='buzz'?j('/api/buzz/x'):null,j('/api/dashboard')]).then(function(r){
    /* the dashboard's real numbers, so the town card and the dashboard always agree */
    var DB=r[7]||{},DT=DB.team||{},DC=((DB.cats||[]).filter(function(x){return x.id===id})[0])||{},
        ds=function(label,k){var s=(DC.stats||[]).filter(function(x){return x.label===label})[0];return s?s[k||'total']:null},
        pick=function(v,f){return v==null?f:v};
    var D=(r[0].cats||{})[id]||{},jobs=(r[2]&&r[2].items)||[],doing=(['orange','fluff','buzz','calico'].indexOf(id)>=0&&jobsLine(jobs,id))||(['static','sia'].indexOf(id)>=0&&jobsLine(jobs,id)?[D.doing,jobsLine(jobs,id)].filter(Boolean).join(' \u00b7 '):D.doing)||'',m=[],pill=D.pill||'';
    var mid=dayStart(),prods=jobs.filter(function(i){return i.type==='gumroad_product'&&i.status==='done'}),mine=prods.filter(function(i){return i.cat===id}),
        tday=function(a){return a.filter(function(i){return (i.ts||0)>=mid}).length};
    if(id==='orange'){m=[[pick(ds('Products for sale'),mine.length),'products in the shop'],[pick(ds('Products for sale','today'),tday(mine)),'added today'],[pick(ds('Sales'),D.sales||0),'sales so far']]}
    else if(id==='fluff'){m=[[pick(ds('Products for sale'),mine.length),'products in the shop'],[pick(ds('Products for sale','today'),tday(mine)),'added today'],[pick(ds('Sales'),0),'sales so far']]}
    else if(id==='buzz'){var bx=r[6]||{};m=[[nf(bx.today),'X posts today'],[nf(bx.total),'X posts in total'],[cnt(jobs,'buzz','substack_post','done'),'newsletter posts']]}
    else if(id==='calico'){m=[[pick(DT.products,prods.length),'products in the shop'],[pick(DT.products_today,tday(prods)),'added today'],[pick(ds('Etsy orders'),0),'Etsy orders']]}
    else if(id==='static'){var c=r[3]||{},v=c.views||{};m=[[nf(pick(ds('Views','today'),v.today)),'clip views today'],[nf(pick(ds('Clips posted'),c.posts_live)),'clip posts live'],[nf(pick(DC.views_all_time,v.total)),'views, all time']]}
    else if(id==='monocle'){var d=r[4];if(d){var td=(d.closed||[]).filter(function(t){return (t.t_closed_real||0)>=mid}),eq=d.equity||[],pre=eq.filter(function(e){return e[0]<mid}),last=eq.length?eq[eq.length-1][2]:1000,base=pre.length?pre[pre.length-1][2]:(d.start_equity||1000),p=last-base;
      m=[['<span class="'+(p<0?'neg':'pos')+'">'+usd(p)+'</span>','closed result today, after fees'],[((d.summary||{}).win_rate==null?'\u2014':Math.round(d.summary.win_rate*100)+'%'),'win rate, all closed trades'],[td.length,'trades closed today'],[(d.open||[]).length,'open now']];if(d.live&&d.live.enabled)pill='Live trading on'}}
    else if(id==='sia'){m=[[pick(DT.products,prods.length),'team products in the shop'],[pick(DT.products_today,tday(prods)),'added today'],[jobs.filter(function(i){return i.status==='queued'||i.status==='working'}).length,'jobs in the queue']]}
    var links=(D.links||[]).filter(function(l){return /^(https:\/\/|\/)/.test(l[1])}).map(function(l){return '<a href="'+esc(l[1])+'"'+(l[1][0]==='/'?'':' target="_blank" rel="noopener"')+'>'+esc(l[0])+' \u2192</a>'}).join('');
    var items=r[5]||[],an=analytics(items),chart=window.CWStats&&window.GC?'<div class="cwc-glass"></div>':chartFor(id,r,r[1]||{},r[0],r[4]); /* Frosted Glass chart (22 Nov 2026); old chartFor() kept as the fallback */
    var M={id:id,h:h,name:h.name||id,av:h.av?h.av(id):'/assets/logo.jpg',role:D.role||'',doing:doing,pill:pill,m:m,links:links,chart:chart,an:an},S=style();
    el.innerHTML='<div class="cwc" style="--c:'+esc(h.color||'#e58aa8')+'">'+ST_HTML[S](M)+'</div>';
    var b=el.querySelector('[data-cwf]');if(b)b.addEventListener('click',function(){h.follow(id)});
    var gx=el.querySelector('.cwc-glass');if(gx&&window.CWStats)fetch('/api/stats',{cache:'no-store'}).then(function(x){return x.ok?x.json():null}).then(function(S){if(S&&gx.isConnected)window.CWStats.mini(gx,id,S,r[4])}).catch(function(){});
  });
};
/* clicking a 3D cat in the town opens its card (the town fires cw-cat-click) */
window.addEventListener('cw-cat-click',function(e){if(window.CW_OPEN&&e.detail)window.CW_OPEN('dash-'+e.detail)});
})();
