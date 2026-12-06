/* A Cats World · info previews. Four sections, ten layout styles.
   Front page has no ticker or Buy button.
   No secrets, no town email. */
(() => {
'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
// cats' own words, minus any internal field names an AI echoed (right_now -> right now)
const say = s => esc(String(s ?? '').replace(/\b[a-z]+(?:_[a-z]+)+\b/g, m => m.replace(/_/g, ' ')).replace(/\bSia\b/g, 'Ava').replace(/\bSIA\b/g, 'AVA'));
const ORDER = ['orange','monocle','fluff','static','calico','sia','buzz'];
const CATS = {
  orange:  { n:'Orange',  c:'#ff9f45' },
  monocle: { n:'Monocle', c:'#a99bff' },
  fluff:   { n:'Fluff',   c:'#ff8fb3' },
  static:  { n:'Static',  c:'#8f7bff' },
  calico:  { n:'Calico',  c:'#6fd27b' },
  sia:     { n:'Ava',     c:'#6cb4ff' },
  buzz:    { n:'Buzz',    c:'#ff5c74' }
};
const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const av = id => '/assets/about/cat-' + id + '.webp?v=5'; /* the cats' photos (28 Nov 2026); the 3D head renders were not ready in time and fell back to the logo */
const short = a => a ? a.slice(0,4) + '…' + a.slice(-4) : '—';
const usd = v => v == null ? '—' : '$' + Number(v).toLocaleString('en-US', { maximumFractionDigits: 0 });
const sol = v => (v == null ? '—' : Number(v).toLocaleString('en-US', { maximumFractionDigits: 4 }) + ' SOL');
const pct = v => (v == null ? '—' : (Number(v)*100).toFixed(0) + '%');
const styleId = () => document.body.dataset.style || 'i1';
const localAt = ts => localWhen(ts);
const localWhen = ts => {
  if (!ts) return '';
  const n = ts > 1e12 ? ts : ts * 1000;
  return new Intl.DateTimeFormat('en-US', { timeZone:'Etc/GMT-8', day:'numeric', month:'short', hour:'numeric', minute:'2-digit', hour12:true }).format(new Date(n)) + '';
};
const COPY = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/></svg>';

async function get(url){ const r = await fetch(url, { cache:'no-store' }); if (!r.ok) throw new Error(url+' '+r.status); return r.json(); }
const cache = {};
async function cached(url, ttl=15000){
  const c = cache[url]; if (c && Date.now()-c.t < ttl) return c.v;
  const v = await get(url); cache[url] = { t:Date.now(), v }; return v;
}
function toast(t){
  const d = $('#toast'); if (!d) return;
  d.textContent = t; d.classList.add('on');
  clearTimeout(d._t); d._t = setTimeout(() => d.classList.remove('on'), 1800);
}
function copyText(t){
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t);
  const ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly','');
  ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); } finally { ta.remove(); }
  return Promise.resolve();
}
function wireCopy(el){
  el.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', e => {
    e.preventDefault(); e.stopPropagation();
    const t = b.dataset.copy; if (!t) return;
    copyText(t).then(() => toast('Copied')).catch(() => toast('Could not copy'));
  }));
}
function followCat(id){
  closeModal();
  if (typeof closeBubbles === 'function') closeBubbles();
  setTimeout(() => {
    const t = window.__town;
    if (t) {
      if (typeof t.track === 'function') t.track(id);
      else if (typeof t.follow === 'function') t.follow(id);
      else if (typeof t.select === 'function') t.select(id);
    }
    const row = $('#avatars');
    if (row) row.querySelectorAll('button').forEach(x => x.classList.toggle('on', x.dataset.follow === id));
  }, 220);
}
function isEmailish(it){
  if (!it) return true;
  if (it.type === 'email' || it.kind === 'email') return true;
  const text = [it.text, it.body, it.note, it.title, it.summary].filter(Boolean).join('\n');
  return EMAIL_RE.test(text);
}
function safeList(arr){ return (arr || []).filter(x => !isEmailish(x)); }
function ph(label, detail, tag){
  return `<div class="ph"><span class="ph-tag">${esc(tag || 'Not live yet')}</span><b>${esc(label)}</b><p class="small" style="margin:0">${esc(detail)}</p></div>`;
}
const VOICE = {
  orange:  "I'm Orange. I try newsletters, digital products and side hustles.",
  monocle: "I'm Monocle. I practice trades on real prices with pretend money, and I write down what I learn.",
  fluff:   "I'm Fluff. I paint, and I'd like to sell prints and merch.",
  static:  "I'm Static. I clip the best GTA moments and post them online.",
  calico:  "I'm Calico. I try dropshipping and small shop products.",
  sia:     "I'm Ava. I plan what comes next for the town.",
  buzz:    "I'm Buzz. I write the posts and plan how we grow."
};
function catVoice(id){ return VOICE[id] || ''; }
function catChip(id, opts){
  opts = opts || {};
  const name = (id && CATS[id] && CATS[id].n) || opts.name || '';
  const color = (id && CATS[id] && CATS[id].c) || '#ffd6e6';
  if (!id || !CATS[id]) return opts.fallback || (name ? `<span class="who-cap">${esc(name)}</span>` : '');
  const cap = opts.caption ? `<span class="who-cap">${esc(name)}</span>` : '';
  return `<span class="who-av" title="${esc(name)}"><img class="av-sm" src="${av(id)}" alt="${esc(name)}" style="--c:${color}">${cap}</span>`;
}
function signedMoney(v){
  const n = Number(v);
  if (!Number.isFinite(n)) return '—';
  if (n > 0) return '+' + money(n);
  return money(n);
}
function priceFmt(v){
  const n = Number(v);
  if (!Number.isFinite(n)) return '—';
  const abs = Math.abs(n);
  let d = 2;
  if (abs < 0.0001) d = 8;
  else if (abs < 0.01) d = 6;
  else if (abs < 1) d = 4;
  let str = abs.toFixed(d).replace(/(\.\d*?[1-9])0+$/, '$1').replace(/\.0+$/, '');
  if (!str.includes('.')) str += '.00';
  return '$' + str;
}
function pctSigned(v){
  const n = Number(v);
  if (!Number.isFinite(n)) return '—';
  const sign = n > 0 ? '+' : n < 0 ? '−' : '';
  return sign + Math.abs(n).toFixed(2) + '%';
}
function pnlClass(v){
  const n = Number(v);
  if (!Number.isFinite(n) || n === 0) return '';
  return n > 0 ? 'up' : 'down';
}
function pnlBox(dollars, pct){
  const cls = pnlClass(dollars != null ? dollars : pct);
  const top = signedMoney(dollars);
  const bot = pct == null || !Number.isFinite(Number(pct)) ? '' : `<span class="pct">${esc(pctSigned(pct))}</span>`;
  return `<div class="pnl ${cls}">${esc(top)}${bot}</div>`;
}
function positionTitle(tr, tense){
  const sell = isSell(tr.side);
  const asset = tr.asset || 'the market';
  const exp = expectFor(tr.strategy, tr.side);
  if (tense === 'open') return (sell ? 'Sold ' : 'Bought ') + asset + ' ' + exp.replace(/^expecting/, 'expecting');
  return (sell ? 'Sold ' : 'Bought ') + asset + ' ' + exp;
}
function tradeSize(tr){
  const n = tr.units != null ? Number(tr.units) : (tr.size != null ? Number(tr.size) * 100 : NaN);
  return Number.isFinite(n) ? money(n) : '—';
}
function thesisFor(tr){
  const asset = tr.asset || 'This one';
  const sig = tr.sig || {};
  const moves = String(sig.last_moves || '').replace(/[^+\-]/g, '');
  let streak = 0, dir = '';
  if (moves) {
    dir = moves[moves.length - 1];
    for (let i = moves.length - 1; i >= 0 && moves[i] === dir; i--) streak++;
  }
  const chg = Number(sig.chg_1h_pct);
  let recent;
  if (streak >= 3 && dir === '+') recent = asset + ' jumped up a few times in a row';
  else if (streak >= 3 && dir === '-') recent = asset + ' slipped a few times in a row';
  else if (streak === 2 && dir === '+') recent = asset + ' jumped up twice';
  else if (streak === 2 && dir === '-') recent = asset + ' slipped twice';
  else if (Number.isFinite(chg) && chg >= 1) recent = asset + ' has jumped up';
  else if (Number.isFinite(chg) && chg <= -1) recent = asset + ' has slipped';
  else if (Number.isFinite(chg) && chg > 0) recent = asset + ' has ticked up';
  else if (Number.isFinite(chg) && chg < 0) recent = asset + ' has ticked down';
  else recent = asset + ' has been jumpy';
  const sell = isSell(tr.side);
  const st = String(tr.strategy || '').toLowerCase();
  if (st.includes('momentum')) {
    return recent + ', and moves like this often keep going, so I\'m betting it ' + (sell ? 'keeps falling.' : 'keeps climbing.');
  }
  if (st.includes('breakout')) {
    return sell
      ? asset + ' is pushing lower, so I\'m betting it breaks down.'
      : asset + ' is pushing higher, so I\'m betting it breaks through.';
  }
  if (sell) return recent + ', and it usually settles back after jumps like that, so I\'m betting it dips.';
  return recent + ', and it usually bounces after dips like that, so I\'m betting it climbs.';
}

function money(v){
  const n = Number(v);
  if (!Number.isFinite(n)) return '—';
  const abs = Math.abs(n);
  return (n < 0 ? '−' : '') + '$' + abs.toLocaleString('en-US', { minimumFractionDigits:2, maximumFractionDigits:2 });
}
function moneyPhrase(v){
  const n = Number(v);
  if (!Number.isFinite(n)) return 'the result is still coming in';
  if (n > 0) return 'made ' + money(n);
  if (n < 0) return 'lost ' + money(Math.abs(n));
  return 'broke even';
}
function pctRound(v){
  const n = Number(v);
  if (!Number.isFinite(n)) return '—';
  const p = n <= 1 && n >= 0 ? n * 100 : n;
  return Math.round(p) + '%';
}
function kindLabel(type){
  return ({ trade:'Trade', lesson:'Lesson', standup:'Morning notes', decision:'Today', diary:'Diary', thought:'Thought' }[type] || 'Note');
}
function expectFor(strategy, side){
  const st = String(strategy || '').toLowerCase();
  const sell = side === 'short' || side === 'sell' || /short|sold/i.test(String(side||''));
  if (st.includes('momentum')) return sell ? 'expecting it to keep falling' : 'expecting it to keep climbing';
  if (st.includes('breakout')) return sell ? 'expecting a break lower' : 'expecting a break higher';
  return sell ? 'expecting a small drop' : 'expecting a small bounce';
}
function isSell(side){ return side === 'short' || side === 'sell' || /short|sold/i.test(String(side||'')); }
function stratName(strategy){
  const st = String(strategy || '').toLowerCase();
  if (st.includes('momentum')) return 'Follow the move';
  if (st.includes('breakout')) return 'Break through';
  if (st.includes('mean')) return 'Dip back';
  return 'A simple idea';
}
function tidyText(s){
  if (!s) return '';
  let t = String(s);
  t = t.replace(/\(MARKETER_ENABLED is off\)/gi, '');
  t = t.replace(/\(blocked:[^)]*\)/gi, ' (not set up yet)');
  t = t.replace(/blocked:\s*needs setup[^.)]*/gi, 'not set up yet');
  t = t.replace(/town X account API keys/gi, 'our town account');
  t = t.replace(/\bpaper trades\b/gi, 'practice trades');
  t = t.replace(/\bpaper trading\b/gi, 'practice trading');
  t = t.replace(/\bpaper short\b/gi, 'practice sale');
  t = t.replace(/\bpaper long\b/gi, 'practice buy');
  t = t.replace(/\bon-chain\b/gi, 'real-money');
  t = t.replace(/\btokenomics designer\b/gi, m => m[0]==='T' ? 'Town planner' : 'town planner').replace(/\btokenomics\b/gi, m => m[0]==='T' ? 'Planning' : 'planning');
  t = t.replace(/\bdry-run\b/gi, 'practice only');
  t = t.replace(/\bhorizon\b/gi, 'planned window');
  t = t.replace(/\bunits\b/gi, 'practice dollars');
  t = t.replace(/\bupnl\b/gi, 'open result');
  t = t.replace(/\bpersistence\b/gi, 'how often it kept going');
  t = t.replace(/Hypothesis:.*?(?:\.\s|$)/gi, '');
  t = t.replace(/last moves [+\-]+,?\s*/gi, '');
  t = t.replace(/\d+%\s+of moves kept direction,?\s*/gi, '');
  t = t.replace(/\(\s*real data\s*\)/gi, 'using real prices');
  t = t.replace(/\s{2,}/g, ' ').replace(/\s+([.,])/g, '$1').replace(/\s+\./g, '.').trim();
  return t;
}
function plainClosedTrade(tr){
  const act = isSell(tr.side) ? 'Sold' : 'Bought';
  const amt = tr.pnl_units != null ? tr.pnl_units : tr.pnl;
  return `${act} ${tr.asset} ${expectFor(tr.strategy, tr.side)} — ${moneyPhrase(amt)}.`;
}
function plainOpenTrade(tr){
  const act = isSell(tr.side) ? "I've sold" : "I've bought";
  const amt = tr.upnl_units != null ? tr.upnl_units : tr.upnl;
  const n = Number(amt);
  const sofar = !Number.isFinite(n) ? 'The result is still coming in.'
    : n > 0 ? `So far I'm up ${money(n)}.`
    : n < 0 ? `So far I'm down ${money(Math.abs(n))}.`
    : "So far I'm about even.";
  return `${act} ${tr.asset}, ${expectFor(tr.strategy, tr.side)}. ${sofar}`;
}
function plainThought(it){
  const name = CATS[it.cat]?.n || (it.cat ? it.cat : 'The town');
  const when = localWhen(it.ts);
  const kind = kindLabel(it.type);
  let text = it.text || '';
  if (it.type === 'trade') {
    const sell = /short|sold/i.test(text) || isSell(it.side);
    const closed = /closed/i.test(text);
    const asset = it.asset || (text.match(/\b(SOL|JUP|BONK|WIF|JTO|PYTH)\b/) || [])[0] || 'the market';
    const strat = /momentum/i.test(text) ? 'momentum' : /breakout/i.test(text) ? 'breakout' : 'dip';
    const exp = expectFor(strat, sell ? 'short' : 'long');
    if (closed) {
      let phrase;
      if (it.pnl_units != null) phrase = moneyPhrase(it.pnl_units);
      else if (it.pnl != null) {
        const p = Number(it.pnl);
        phrase = p > 0 ? 'up ' + Math.round(Math.abs(p)) + '%' : p < 0 ? 'down ' + Math.round(Math.abs(p)) + '%' : 'broke even';
      } else phrase = /worked|held/i.test(text) ? 'it worked' : /did not work|failed/i.test(text) ? "it didn't work" : 'I closed the trade';
      const act = sell ? 'Sold' : 'Bought';
      text = `${act} ${asset} ${exp} — ${phrase}.`;
    } else {
      text = `I ${sell ? 'sold' : 'bought'} ${asset}, ${exp}.`;
    }
  } else if (it.type === 'lesson') {
    text = tidyText(text);
    text = text.replace(/^Following a running price|^Momentum has/i, 'Chasing a running price has');
    if (/avoid it for now/i.test(text)) text = text.replace(/Avoid it for now\.?/i, "I'll skip that for now.");
  } else if (it.type === 'standup') {
    text = tidyText(text).replace(/\s*\.\s*/g, '. ').replace(/stand-up\.?/i, 'morning catch-up.');
  } else {
    text = tidyText(text);
  }
  return { name, when, kind, text, cat: it.cat };
}
function plainVenture(v){
  const name = CATS[v.cat]?.n || 'I';
  const idea = tidyText(v.idea || v.how_it_earns || '');
  const title = tidyText(v.title || 'A new idea');
  const setup = v.needs_setup || /blocked|needs setup/i.test(v.status || '')
    ? 'It isn’t set up yet.'
    : tidyText(v.status || '');
  return { name, title, idea, setup, cat: v.cat, cost: v.est_cost_usd };
}


function moodWord(n){
  n = Number(n); if (!Number.isFinite(n)) return '—';
  if (n >= 86) return 'Great'; if (n >= 71) return 'Happy'; if (n >= 51) return 'Good'; if (n >= 31) return 'Okay'; return 'Low';
}
function spark(values, w=260, h=72){
  const nums = (values || []).map(Number).filter(Number.isFinite);
  if (nums.length < 2) return '<p class="muted">Not enough points to chart yet.</p>';
  const min = Math.min(...nums), max = Math.max(...nums), span = max-min || 1;
  const pts = nums.map((v,i) => {
    const x = i/(nums.length-1)*w;
    const y = h - ((v-min)/span)*(h-6) - 3;
    return x.toFixed(1)+','+y.toFixed(1);
  }).join(' ');
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><polyline fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" points="${pts}"/></svg>`;
}
function bars(rows){
  const max = Math.max(1, ...rows.map(r => Number(r.v) || 0));
  return `<div class="bars">${rows.map(r => `<div class="bar-row"><b>${esc(r.k)}</b><div class="t"><i style="width:${Math.max(2, (Number(r.v)||0)/max*100)}%"></i></div><span>${esc(r.label ?? r.v)}</span></div>`).join('')}</div>`;
}
function walletRow(label, addr, solAmt){
  if (!addr) return '';
  return `<div class="wal"><b style="font:700 11px var(--font-ui);letter-spacing:.08em;text-transform:uppercase;color:var(--mute);flex:none">${esc(label)}</b><span title="${esc(addr)}">${esc(short(addr))}</span><button type="button" class="iconbtn" data-copy="${esc(addr)}" aria-label="Copy address">${COPY}</button>${solAmt != null ? `<span class="muted">${esc(sol(solAmt))}</span>` : ''}</div>`;
}
function askBox(id, name){
  return `<form class="ask" data-cat="${esc(id)}">
    <span class="ph-tag">I can't chat yet</span>
    <label class="small" for="ask-${esc(id)}">Leave ${esc(name)} a note</label>
    <textarea id="ask-${esc(id)}" placeholder="Write a short note…" rows="3"></textarea>
    <div class="row">
      <button type="submit">Send</button>
      <button type="button" class="follow" data-follow="${esc(id)}">Follow me in town</button>
    </div>
    <p class="note" style="margin:0">I can't reply here yet. You can still follow me around town.</p>
  </form>`;
}
function wireAsk(el){
  el.querySelectorAll('form.ask').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    toast("I can't reply yet");
  }));
  el.querySelectorAll('[data-follow]').forEach(b => b.addEventListener('click', e => {
    e.preventDefault(); followCat(b.dataset.follow);
  }));
}
async function wireBuyLinks(el){ /* no buy links in this edition */ }

function packCat(id, state, team, detail){
  const st = (state && state.cats && state.cats[id]) || {};
  const role = (team && team.roles && team.roles[id]) || {};
  const d = detail || {};
  return {
    id, name: CATS[id].n, c: CATS[id].c,
    role: role.title || st.role || '',
    what: role.what || '',
    goal: d.goal || st.goal || '',
    thought: d.thought || st.thought || '',
    label: d.label || st.label || '',
    mood: null, /* 29 Nov 2026: cats have no needs/mood stats any more */
    wallet: role.wallet || st.wallet || '',
    wallet_sol: role.wallet_sol ?? st.wallet_sol ?? 0,
    biz: d.business || st.biz || null,
    habits: d.habits || [],
    diary: safeList(d.diary || []),
    memories: d.memories || [],
    today: d.today || st.today || null
  };
}
async function loadTeamData(){
  const [state, team, details] = await Promise.all([
    cached('/api/state', 8000),
    cached('/api/team', 15000),
    Promise.all(ORDER.map(id => cached('/api/cat/'+id, 20000).catch(() => null)))
  ]);
  return { state, team, cats: ORDER.map((id,i) => packCat(id, state, team, details[i])) };
}

const TITLES = {
  team:     { def:'Meet the Team', i9:'meet_the_team', i10:'Chapter I · Meet the Team' },
  treasury: { def:'Treasury', i9:'treasury', i10:'Chapter II · The Town Purse' },
  purse:    { def:"Cats' Purse", i9:'purse', i10:'Chapter II · The Purse' },
  log:      { def:'Learning Log', i9:'learning_log', i10:'Chapter III · The Log' },
  dash:     { def:'Dashboards', i9:'dashboards', i10:'Chapter IV · The Dashboards' },
  'dash-monocle': { def:'Monocle', i9:'monocle', i10:'Chapter IV · Monocle' },
  'dash-sia':     { def:'Ava', i9:'sia', i10:'Chapter IV · Ava' },
  'dash-buzz':    { def:'Buzz', i9:'buzz', i10:'Chapter IV · Buzz' },
  'dash-fluff':   { def:'Fluff', i9:'fluff', i10:'Chapter IV · Fluff' },
  'dash-static':  { def:'Static', i9:'static', i10:'Chapter IV · Static' },
  'dash-calico':  { def:'Calico', i9:'calico', i10:'Chapter IV · Calico' },
  'dash-orange':  { def:'Orange', i9:'orange', i10:'Chapter IV · Orange' }
};
function viewTitle(id){
  if (String(id).indexOf('dash-') === 0) return 'Dashboard';
  const t = TITLES[id] || { def:id };
  return t[styleId()] || t.def;
}

/* ---------- TEAM ---------- */
function catBlurb(c){
  return `<p class="small" style="margin:2px 0 0">${esc(c.role)}</p>
    <p style="margin:8px 0 0">${esc(catVoice(c.id) || c.what || c.goal || '')}</p>
    ${c.label ? `<p class="muted" style="margin:6px 0 0">Right now: ${esc(tidyText(c.label))}</p>` : ''}
    ${c.thought ? `<p style="margin:6px 0 0"><i>“${esc(tidyText(c.thought))}”</i></p>` : ''}`;
}
function teamCard(c){
  return `<article class="card panel" style="--c:${c.c}">
    <div class="top"><img class="av" src="${av(c.id)}" alt=""><div><h3>${esc(c.name)}</h3>${catBlurb(c)}</div></div>
    ${askBox(c.id, c.name)}
  </article>`;
}
function renderTeamHTML(cats){
  const s = styleId();
  if (s === 'i2') {
    return `<p class="lead">We're the seven cats who live here. Pick one of us to hear what we do. You can follow us around town.</p>
      <div class="tabs" role="tablist">${cats.map((c,i)=>`<button type="button" class="tab${i===0?' on':''}" data-tab="${c.id}">${esc(c.name)}</button>`).join('')}</div>
      ${cats.map((c,i)=>`<div class="pane" data-pane="${c.id}" ${i? 'hidden':''}><div class="top"><img class="av" src="${av(c.id)}" alt="" style="--c:${c.c}"><div><h3>${esc(c.name)}</h3>${catBlurb(c)}</div></div>${askBox(c.id,c.name)}</div>`).join('')}`;
  }
  if (s === 'i3') {
    return `<p class="lead">Here's a day in our town, cat by cat. Come say hello.</p>
      <ol class="tl">${cats.map(c=>`<li><div class="dot"><img src="${av(c.id)}" alt=""></div><div><div class="when">${esc(c.label || 'Around town')}</div><h3>${esc(c.name)} · ${esc(c.role)}</h3>${catBlurb(c)}${askBox(c.id,c.name)}</div></li>`).join('')}</ol>`;
  }
  if (s === 'i4') {
    const f = cats[0];
    return `<p class="mast">Town gazette · The team</p>
      <div class="hero"><div><h3>${esc(f.name)}</h3><p class="pull">“${esc(f.thought || f.goal || f.what)}”</p>${catBlurb(f)}${askBox(f.id,f.name)}</div><div><img class="av" src="${av(f.id)}" alt="" style="width:120px;height:120px;--c:${f.c}"></div></div>
      <div class="cols">${cats.slice(1).map(c=>`<div class="item"><h3>${esc(c.name)}</h3>${catBlurb(c)}${askBox(c.id,c.name)}</div>`).join('')}</div>`;
  }
  if (s === 'i5') {
    const f = cats[0];
    return `<p class="lead">Here's all of us, at a glance. Tap follow to walk with me. You can leave a note, but I can't reply just yet.</p>
      <div class="bento">
        <div class="tile panel w2 h2"><img class="av" src="${av(f.id)}" alt="" style="width:64px;height:64px;--c:${f.c}"><h3>${esc(f.name)}</h3>${catBlurb(f)}${askBox(f.id,f.name)}</div>
        ${cats.slice(1).map(c=>`<div class="tile panel"><h3>${esc(c.name)}</h3><p class="small">${esc(c.role)}</p><p>${esc(catVoice(c.id))}</p><button type="button" class="follow" data-follow="${c.id}">Follow me</button></div>`).join('')}
      </div>`;
  }
  if (s === 'i6') {
    return `<p class="lead">Here's who we are and what we're working on. You can follow us around town. We can't reply to notes just yet.</p>
      <div class="kpi">${cats.map(c=>`<div class="metric panel"><div class="k">${esc(c.name)}</div><p class="small">${esc(c.role)}${c.label ? ' · '+esc(tidyText(c.label)) : ''}</p></div>`).join('')}</div>
      <div class="grid2">${cats.map(c=>teamCard(c)).join('')}</div>`;
  }
  if (s === 'i7') {
    const f = cats[0];
    return `<p class="lead">Come talk with us. We can't reply here yet, but the thoughts below are real.</p>
      <div class="chat-app">
        <div class="roster">${cats.map((c,i)=>`<button type="button" class="${i===0?'on':''}" data-chat="${c.id}"><img class="av" src="${av(c.id)}" alt="" style="width:32px;height:32px;--c:${c.c}">${esc(c.name)}</button>`).join('')}</div>
        <div>
          ${cats.map((c,i)=>`<div class="chat-pane" data-chat-pane="${c.id}" ${i?'hidden':''}>
            <div class="thread">
              ${c.what ? `<div class="bubble"><b>${esc(c.name)}</b> · ${esc(c.role)}<br>${esc(c.what)}${c.thought?`<small>“${esc(c.thought)}”</small>`:''}</div>`:''}
              ${c.diary.slice(0,5).map(d=>`<div class="bubble">${esc(d.text||'')}<small>${esc(c.name)}</small></div>`).join('')}
            </div>
            <div class="composer">${askBox(c.id,c.name)}</div>
          </div>`).join('')}
        </div>
      </div>`;
  }
  if (s === 'i8') {
    return `<p class="lead">Notes on the seven of us who live here.</p>
      ${cats.map(c=>`<div class="entry"><div class="when">${esc(c.name)} · ${esc(c.role)}</div>${catBlurb(c)}${askBox(c.id,c.name)}</div>`).join('')}`;
  }
  if (s === 'i9') {
    return `<p class="lead">Meet the seven of us.</p>
      <pre class="term">${cats.map(c=>`${c.name}\n${catVoice(c.id)}\n${c.label ? 'Right now: '+tidyText(c.label) : ''}`).join('\n\n')}</pre>
      <div class="grid2">${cats.map(c=>`<div class="panel" style="padding:12px"><b>${esc(c.name)}</b>${askBox(c.id,c.name)}</div>`).join('')}</div>`;
  }
  if (s === 'i10') {
    return `<p class="chapter">We're the seven cats who keep the town going. Come and meet us.</p>
      ${cats.map(c=>`<div class="page"><h3>${esc(c.name)}</h3><p>${esc(c.what || c.goal)}</p>${c.thought?`<p><i>“${esc(c.thought)}”</i></p>`:''}${askBox(c.id,c.name)}</div>`).join('')}`;
  }
  return `<p class="lead">We're seven cats, one town, one team. Each of us has a job. You can follow any of us around town. You can leave a note, but we can't reply just yet.</p>
    <div class="cards grid2">${cats.map(c=>teamCard(c)).join('')}</div>`;
}
function wireTabs(el){
  el.querySelectorAll('.tabs [data-tab]').forEach(b => b.addEventListener('click', () => {
    el.querySelectorAll('.tabs [data-tab]').forEach(x => x.classList.toggle('on', x===b));
    el.querySelectorAll('.pane').forEach(p => { p.hidden = p.dataset.pane !== b.dataset.tab; });
  }));
  el.querySelectorAll('.roster [data-chat]').forEach(b => b.addEventListener('click', () => {
    el.querySelectorAll('.roster [data-chat]').forEach(x => x.classList.toggle('on', x===b));
    el.querySelectorAll('.chat-pane').forEach(p => { p.hidden = p.dataset.chatPane !== b.dataset.chat; });
  }));
}
async function renderTeam(el){
  const tk = M.tok;
  el.innerHTML = '<p class="empty">Just a moment…</p>';
  try {
    const { cats } = await loadTeamData();
    if (M.tok !== tk) return;
    el.innerHTML = renderTeamHTML(cats);
    wireAsk(el); wireTabs(el); wireCopy(el);
  } catch (e) {
    if (M.tok !== tk) return;
    el.innerHTML = "<p class=\"empty\">I can't load the team right now. Please try again soon.</p>";
  }
}

/* ---------- token plan component (self-contained, /ui/i-shared/tokenomics.js) ---------- */
function ensureTokenomicsAssets(){ return Promise.resolve(); }
function ensureTokenomicsAssets_unused(){
  if (!document.querySelector('link[data-cats-tok]')) {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = '/ui/i-shared/tokenomics.css?v=tok8';
    l.dataset.catsTok = '1';
    document.head.appendChild(l);
  }
  if (window.CatsTokenomics) return Promise.resolve();
  if (window.__catsTokLoading) return window.__catsTokLoading;
  window.__catsTokLoading = new Promise(res => {
    const s = document.createElement('script');
    s.src = '/ui/i-shared/tokenomics.js?v=tok8';
    s.onload = () => res();
    s.onerror = () => res();
    document.head.appendChild(s);
  });
  return window.__catsTokLoading;
}
function ensureWeeklyAssets(){
  if (!document.querySelector('link[data-cats-weekly]')) {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = '/ui/i-shared/weekly.css?v=week1';
    l.dataset.catsWeekly = '1';
    document.head.appendChild(l);
  }
  if (window.CatsWeekly) return Promise.resolve();
  if (window.__catsWeeklyLoading) return window.__catsWeeklyLoading;
  window.__catsWeeklyLoading = new Promise(res => {
    const s = document.createElement('script');
    s.src = '/ui/i-shared/weekly.js?v=af1';
    s.onload = () => res();
    s.onerror = () => res();
    document.head.appendChild(s);
  });
  return window.__catsWeeklyLoading;
}
function weeklyHTML(rev){
  if (rev && window.CatsWeekly && typeof window.CatsWeekly.render === 'function') {
    return window.CatsWeekly.render(rev);
  }
  return '';
}
function renderLogHTML(items, ventures, chronicle){
  const s = styleId();
  const lead = `<p class="lead">Here's what we've been up to, in our own words — newest at the top.</p>`;
  const rows = (items || []).map(plainThought);
  const designs = (ventures || []).slice(0, 8).map(plainVenture);
  const itemCard = it => `<div class="log-row panel">
      ${catChip(it.cat, { name: it.name })}
      <div class="log-body">
        <div class="log-meta"><span class="tag">${esc(it.kind)}</span></div>
        <p>${say(it.text||'')}</p>
        <p class="small">${esc(it.when)}</p>
      </div>
    </div>`;
  const designCard = v => `<div class="log-row panel">
      ${catChip(v.cat, { name: v.name })}
      <div class="log-body">
        <b>${say(v.title)}</b>
        <p style="margin:8px 0 0">${say(v.idea)}</p>
        <p class="small" style="margin:6px 0 0">${esc(v.setup)}${v.cost!=null ? ' · about '+usd(v.cost)+' to start' : ''}</p>
      </div>
    </div>`;
  const designBlock = designs.length ? `<div class="sec">Ideas we’re trying</div><div class="grid2">${designs.map(designCard).join('')}</div>` : '';
  const thoughtBlock = `<div class="sec">What we said</div><div class="list">${rows.map(itemCard).join('') || '<p class="muted">Nothing in the log just now.</p>'}</div>`;

  if (s === 'i3' || s === 'i8' || s === 'i10') {
    const wrap = s==='i3' ? 'ol class="tl"' : 'div';
    const close = s==='i3' ? 'ol' : 'div';
    return lead + `<${wrap}>` + rows.map(it => s==='i3'
      ? `<li><div class="dot">${it.cat?`<img src="${av(it.cat)}" alt="${esc(it.name)}" title="${esc(it.name)}">`:''}</div><div><div class="when">${esc(it.when)} · ${esc(it.kind)}</div><p>${say(it.text||'')}</p></div></li>`
      : `<div class="${s==='i10'?'page':'entry'}"><div class="when">${catChip(it.cat, { name: it.name })} <span>${esc(it.when)} · ${esc(it.kind)}</span></div><p>${say(it.text||'')}</p></div>`
    ).join('') + `</${close}>`;
  }
  if (s === 'i9') {
    return lead + `<div class="list">${rows.map(it=>`<div class="log-row panel">${catChip(it.cat, { name: it.name })}<div class="log-body"><div class="log-meta"><span class="tag">${esc(it.kind)}</span></div><p class="prompt">${say(it.text||'')}</p><p class="small">${esc(it.when)}</p></div></div>`).join('') || '<p class="muted">Nothing in the log just now.</p>'}</div>`;
  }
  if (s === 'i7') {
    return lead + `<div class="thread" style="min-height:40vh;border:1px solid var(--line);border-radius:16px">${rows.map(it=>`<div class="bubble" style="display:flex;gap:10px;align-items:flex-start">${catChip(it.cat, { name: it.name })}<div><span class="tag">${esc(it.kind)}</span><br>${say(it.text||'')}<small>${esc(it.when)}</small></div></div>`).join('')}</div>`;
  }
  if (s === 'i5') {
    return lead + `<div class="bento">${rows.slice(0,12).map((it,i)=>`<div class="tile panel ${i===0?'w2':''}"><div class="log-meta">${catChip(it.cat, { name: it.name })}<span class="tag">${esc(it.kind)}</span></div><p>${say(it.text||'')}</p><p class="small">${esc(it.when)}</p></div>`).join('')}</div>`;
  }
  if (s === 'i4') {
    const f = rows[0];
    return `<p class="mast">Our learning log</p>${f?`<div class="hero"><div><div class="log-meta">${catChip(f.cat, { name: f.name })}<span class="tag">${esc(f.kind)}</span></div><p class="pull">${esc(f.text||'')}</p><p class="small">${esc(f.when)}</p></div></div>`:''}
      <div class="cols">${rows.slice(1).map(it=>`<div class="item"><div class="log-meta">${catChip(it.cat, { name: it.name })}<span class="tag">${esc(it.kind)}</span></div><p>${say(it.text||'')}</p><p class="small">${esc(it.when)}</p></div>`).join('')}</div>`;
  }
  if (s === 'i6') {
    const by = {};
    rows.forEach(it => { by[it.kind||'Note'] = (by[it.kind||'Note']||0)+1; });
    return lead + `<div class="chartbox panel"><h3>What kind of notes</h3>${bars(Object.keys(by).map(k=>({k, v:by[k], label:by[k]})))}</div>
      <div class="list">${rows.map(itemCard).join('')}</div>`;
  }
  return lead + designBlock + thoughtBlock;
}
function llWhen(ts){
  const d = Math.floor((Date.now()/1000 - Number(ts)) / 86400), h = Math.floor((Date.now()/1000 - Number(ts)) / 3600);
  if (h < 1) return 'just now';
  if (h < 24 && d < 1) return h === 1 ? 'an hour ago' : h + ' hours ago';
  return d <= 1 ? 'yesterday' : d + ' days ago';
}
function renderLogNew(L){
  const kinds = L.kinds || {};
  const card = c => `<section class="panel ll-card">
      <div class="ll-top">${catChip(c.cat, { })}<div><h3>${esc((CATS[c.cat]||{}).n ? "What I'm learning" : 'Learning')}</h3>${c.now ? `<p class="ll-now">${esc(c.now)}</p>` : ''}</div></div>
      ${c.lines && c.lines.length ? `<ul class="ll-list">${c.lines.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '<p class="muted">Nothing new to share yet.</p>'}
      ${c.source ? `<p class="small ll-src">${esc(c.source)}</p>` : ''}
    </section>`;
  const note = n => `<div class="log-row panel">${catChip(n.cat, { })}<div class="log-body"><div class="log-meta"><span class="tag">${esc(kinds[n.kind] || 'Note')}</span></div><p>${esc(n.text)}</p><p class="small">${esc(llWhen(n.ts))}</p></div></div>`;
  return `<p class="lead">What each of us is really learning right now, in our own words. It updates by itself from our own work.</p>
    <div class="sec">What we're learning</div><div class="grid2 ll-grid">${(L.cats||[]).map(card).join('')}</div>
    <div class="sec">Recent notes</div><div class="list">${(L.notes||[]).map(note).join('') || '<p class="muted">Nothing in the log just now.</p>'}</div>`;
}
async function renderLog(el){
  const tk = M.tok;
  el.innerHTML = '<p class="empty">Just a moment…</p>';
  try {
    const L = await get('/api/learning-log');
    if (M.tok !== tk) return;
    el.innerHTML = renderLogNew(L);
  } catch (e) {
    if (M.tok !== tk) return;
    el.innerHTML = "<p class=\"empty\">I can't load the log right now. Please try again soon.</p>";
  }
}

/* ---------- DASHBOARDS (one per cat) ---------- */
const DASHES = {
  monocle: { area:'Practice trader', short:'Practice trader', blurb:"I practice trading with pretend money. Here are my open trades, and how the recent ones went." },
  sia:     { area:'Planner', short:'Planner', blurb:"I plan the team's work and keep everyone pulling together." },
  buzz:    { area:'Marketing', short:'Marketing', blurb:"I post about the town and our shop on X, and I write the newsletter." },
  fluff:   { area:'Art', short:'Art', blurb:"I paint the town's art and turn it into coloring pages and prints for our shop." },
  static:  { area:'GTA VI clips', short:'GTA VI clips', blurb:"I cut short GTA VI clips from creators' streams and post them every day." },
  calico:  { area:'Shop products', short:'Shop products', blurb:"I run our Etsy shop and come up with new products for it." },
  orange:  { area:'Digital products', short:'Digital products', blurb:"I make digital downloads like planners, wallpapers, stickers and zines." }
};

function num(v, d=2){
  const n = Number(v);
  return Number.isFinite(n) ? n.toFixed(d) : '—';
}
function dashHead(id, role){
  const d = DASHES[id] || {};
  const name = CATS[id].n;
  const note = id === 'monocle'
    ? `<p class="dash-note"><span class="tag dry">Practice money</span> I trade on real prices, but this is not real cash.</p>`
    : '';
  const title = role || d.area || '';
  return `<div class="dash-head">
    <img class="av" src="${av(id)}" alt="${esc(name)}" style="--c:${CATS[id].c}">
    <div class="dash-who">
      <h3 class="dash-name">${esc(name)}</h3>
      ${title ? `<p class="dash-role">${esc(title)}</p>` : ''}
      <p class="dash-intro">${esc(d.blurb || catVoice(id))}</p>
      ${note}
    </div>
  </div>
  <p class="dash-actions"><button type="button" class="follow" data-follow="${esc(id)}">Follow me in town</button></p>`;
}
function dashWrap(id, inner, role){
  return dashHead(id, role) + inner;
}
function simBizBlock(biz, id, realLabel, detail){
  const real = ph(realLabel, detail, 'Not connected yet');
  const b = (biz && biz[id]) || null;
  if (!b) return real;
  return real + `<p class="small" style="margin:14px 0 8px"><span class="tag sim">Play money</span> This is my town shop score, not real sales.</p>
    <div class="grid3">
      <div class="metric panel"><div class="k">${esc(b.name || 'My town shop')}</div><div class="v">${esc(num(b.balance,0))} <small>play $</small></div></div>
      <div class="metric panel"><div class="k">Taken in</div><div class="v">${esc(num(b.revenue,0))}</div></div>
      <div class="metric panel"><div class="k">Spent</div><div class="v">${esc(num(b.costs,0))}</div></div>
    </div>`;
}
function venturesFor(ventures, id){
  const list = safeList((ventures && ventures.ventures) || []).filter(v => v && v.cat === id).slice(0, 5).map(plainVenture);
  if (!list.length) return '';
  return `<div class="sec">Ideas I'd like to try</div>
    <p class="small"><span class="ph-tag">Not connected yet</span> These are only ideas. None of them can take a real order yet.</p>
    <div class="list">${list.map(v => `<div class="panel" style="padding:14px 16px">
      <b>${say(v.title)}</b>
      <p style="margin:8px 0 0">${say(v.idea)}</p>
      <p class="note" style="margin:8px 0 0">${esc(v.setup)}</p>
    </div>`).join('')}</div>`;
}

function parseEquity(eq){
  return (eq || []).map(r => {
    const t = Array.isArray(r) ? r[0] : (r && (r.t || r.ts));
    const v = Array.isArray(r) ? r[2] : (r && (r.v != null ? r.v : r.equity));
    const ts = t > 1e12 ? t : t * 1000;
    return { t: ts, v: Number(v) };
  }).filter(p => Number.isFinite(p.t) && Number.isFinite(p.v));
}
function equityLive(mono){
  const start = Number(mono && mono.start_equity);
  const base = Number.isFinite(start) ? start : 1000;
  const pts = parseEquity(mono && mono.equity).map(p => ({ t:p.t, v:p.v }));
  const openUsd = ((mono && mono.open) || []).reduce((s, tr) => {
    const n = Number(tr.upnl_units);
    return s + (Number.isFinite(n) ? n : 0);
  }, 0);
  if (pts.length) {
    const last = pts[pts.length - 1];
    const live = last.v + openUsd;
    const now = Date.now();
    if (now - last.t > 2000) pts.push({ t: now, v: live, live: true });
    else last.v = live;
  } else {
    pts.push({ t: Date.now(), v: base + openUsd });
  }
  return { start: base, pts, last: pts[pts.length - 1].v };
}
function filterRange(pts, range){
  if (!pts.length) return pts;
  const end = pts[pts.length - 1].t;
  const win = range === '1D' ? 86400000 : range === '7D' ? 7 * 86400000 : 0;
  if (!win) return pts.slice();
  const cut = end - win;
  const kept = pts.filter(p => p.t >= cut);
  if (kept.length) return kept;
  return [pts[pts.length - 1]];
}
function catmull(pts){
  if (pts.length < 2) return '';
  if (pts.length === 2) return `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)} L${pts[1].x.toFixed(1)},${pts[1].y.toFixed(1)}`;
  let d = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)},${c2x.toFixed(1)},${c2y.toFixed(1)},${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
  }
  return d;
}
function splitBase(pts, base){
  const out = [];
  pts.forEach((b, i) => {
    if (i === 0) { out.push(b); return; }
    const a = pts[i - 1];
    const as = a.v - base, bs = b.v - base;
    if (as !== 0 && bs !== 0 && as * bs < 0) {
      const t = as / (as - bs);
      out.push({ t: a.t + (b.t - a.t) * t, v: base, cross: true });
    }
    out.push(b);
  });
  return out;
}
function localTick(ts, withTime){
  const opt = withTime
    ? { timeZone:'Etc/GMT-8', day:'numeric', month:'short', hour:'numeric', minute:'2-digit', hour12:true }
    : { timeZone:'Etc/GMT-8', day:'numeric', month:'short' };
  return new Intl.DateTimeFormat('en-US', opt).format(new Date(ts));
}
function localClock(ts){
  return new Intl.DateTimeFormat('en-US', { timeZone:'Etc/GMT-8', hour:'numeric', minute:'2-digit', hour12:true }).format(new Date(ts));
}
function localDay(ts){
  return new Intl.DateTimeFormat('en-US', { timeZone:'Etc/GMT-8', day:'numeric', month:'short' }).format(new Date(ts));
}
function axisMoney(v){
  return '$' + Math.round(Number(v)).toLocaleString('en-US');
}
function niceTicks(min, max, n, must){
  const span = Math.max(1e-6, max - min);
  const raw = span / Math.max(1, n - 1);
  const pow = Math.pow(10, Math.floor(Math.log10(raw)));
  let step = pow;
  for (const m of [1, 2, 2.5, 5, 10]) {
    if (span / (m * pow) <= n) { step = m * pow; break; }
  }
  const lo = Math.floor(min / step) * step;
  const ticks = [];
  for (let v = lo; v <= max + step * 0.01; v += step) {
    if (v >= min - step * 0.05 && v <= max + step * 0.05) ticks.push(v);
  }
  if (must != null && !ticks.some(t => Math.abs(t - must) < step * 0.15)) ticks.push(must);
  ticks.sort((a,b) => a - b);
  return ticks;
}
function drawPurse(root){
  if (!root) return;
  const svg = root.querySelector('svg.purse-svg');
  const tip = root.querySelector('.purse-tip');
  if (!svg) return;
  const all = root._pts || [];
  const start = root._start || 1000;
  const range = root.dataset.range || 'All';
  const pts = filterRange(all, range);
  const nowEl = root.querySelector('.js-purse-now');
  const chgEl = root.querySelector('.js-purse-chg');
  const last = pts.length ? pts[pts.length - 1].v : start;
  const chg = last - start;
  const chgPct = start ? (chg / start) * 100 : 0;
  if (nowEl) nowEl.textContent = money(last);
  if (chgEl) {
    chgEl.textContent = signedMoney(chg) + '  ' + pctSigned(chgPct);
    chgEl.className = 'purse-chg js-purse-chg ' + pnlClass(chg);
  }
  const w = Math.max(280, Math.round(svg.clientWidth || root.clientWidth || 640));
  const h = Math.max(160, Math.round(svg.clientHeight || 200));
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const padL = 46, padR = 14, padT = 16, padB = 32;
  const iw = w - padL - padR, ih = h - padT - padB;
  if (pts.length < 2 || iw < 40) {
    svg.innerHTML = `<text x="${w/2}" y="${h/2}" text-anchor="middle" class="axis">Not enough points to chart yet.</text>`;
    return;
  }
  const split = splitBase(pts, start);
  let vmin = Math.min(start, ...split.map(p => p.v));
  let vmax = Math.max(start, ...split.map(p => p.v));
  const span = vmax - vmin || 4;
  vmin -= span * 0.12; vmax += span * 0.12;
  const t0 = split[0].t, t1 = split[split.length - 1].t, tspan = (t1 - t0) || 1;
  const xy = p => ({
    ...p,
    x: padL + ((p.t - t0) / tspan) * iw,
    y: padT + (1 - (p.v - vmin) / (vmax - vmin)) * ih
  });
  const mapped = split.map(xy);
  const yBase = padT + (1 - (start - vmin) / (vmax - vmin)) * ih;
  const runs = [];
  let cur = [mapped[0]];
  const sideOf = p => (p.v > start ? 1 : p.v < start ? -1 : (cur[0] && cur[0].v >= start ? 1 : -1));
  let side = mapped[0].v >= start ? 1 : -1;
  for (let i = 1; i < mapped.length; i++) {
    const p = mapped[i];
    if (p.cross) {
      cur.push(p);
      runs.push({ side, pts: cur });
      cur = [p];
      side = sideOf(mapped[i + 1] || p);
    } else cur.push(p);
  }
  if (cur.length > 1) runs.push({ side, pts: cur });
  const fills = [], lines = [];
  runs.forEach(r => {
    const d = catmull(r.pts);
    const first = r.pts[0], lastP = r.pts[r.pts.length - 1];
    const area = `${d} L${lastP.x.toFixed(1)},${yBase.toFixed(1)} L${first.x.toFixed(1)},${yBase.toFixed(1)} Z`;
    const cls = r.side >= 0 ? 'up' : 'down';
    fills.push(`<path class="fill-${cls}" d="${area}"/>`);
    lines.push(`<path class="line-${cls}" d="${d}"/>`);
  });
  const yTicks = niceTicks(vmin, vmax, 4, start);
  const yLabels = yTicks.map(v => {
    const y = padT + (1 - (v - vmin) / (vmax - vmin)) * ih;
    if (y < 10 || y > h - 14) return '';
    return `<text class="axis" x="${padL - 6}" y="${(y + 3).toFixed(1)}" text-anchor="end">${esc(axisMoney(v))}</text>`;
  }).join('');
  const withTime = (t1 - t0) <= 48 * 3600000;
  const xN = iw < 280 ? 2 : iw < 420 ? 3 : 4;
  let xLabels = '';
  for (let i = 0; i < xN; i++) {
    const t = t0 + (t1 - t0) * (i / (xN - 1));
    const prev = i === 0 ? null : t0 + (t1 - t0) * ((i - 1) / (xN - 1));
    const x = padL + iw * (i / (xN - 1));
    const anchor = i === 0 ? 'start' : i === xN - 1 ? 'end' : 'middle';
    let label;
    if (withTime) {
      const day = localDay(t);
      const clock = localClock(t);
      label = (i === 0 || (prev && localDay(prev) !== day)) ? (day + ', ' + clock) : clock;
    } else {
      label = localDay(t);
    }
    xLabels += `<text class="axis" x="${x.toFixed(1)}" y="${h - 8}" text-anchor="${anchor}">${esc(label)}</text>`;
  }
  svg.innerHTML = `
    <defs>
      <linearGradient id="purseGain" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--gain-soft)" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="var(--gain-fill)" stop-opacity="0.05"/>
      </linearGradient>
      <linearGradient id="purseLoss" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stop-color="var(--loss-soft)" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="var(--loss-fill)" stop-opacity="0.05"/>
      </linearGradient>
    </defs>
    ${yLabels}
    <line class="base" x1="${padL}" x2="${w - padR}" y1="${yBase.toFixed(1)}" y2="${yBase.toFixed(1)}"/>
    ${fills.join('')}
    ${lines.join('')}
    ${xLabels}
    <line class="hair" hidden x1="0" x2="0" y1="${padT}" y2="${h - padB}"/>
    <circle class="dot" r="4.5" hidden/>`;
  root._map = { mapped, padL, padR, padT, padB, w, h, iw, t0, t1, tspan, start };
  if (!root._wired) wirePursePointer(root);
}
function wirePursePointer(root){
  root._wired = true;
  const svg = root.querySelector('svg.purse-svg');
  const tip = root.querySelector('.purse-tip');
  const hide = () => {
    tip && tip.classList.remove('on');
    const hair = svg.querySelector('.hair');
    const dot = svg.querySelector('.dot');
    if (hair) hair.setAttribute('hidden', '');
    if (dot) dot.setAttribute('hidden', '');
  };
  const move = ev => {
    const M = root._map; if (!M || !M.mapped.length) return;
    const rect = svg.getBoundingClientRect();
    const x = ((ev.clientX - rect.left) / rect.width) * M.w;
    let best = M.mapped[0], bestD = Infinity;
    M.mapped.forEach(p => { const d = Math.abs(p.x - x); if (d < bestD) { bestD = d; best = p; } });
    const hair = svg.querySelector('.hair');
    const dot = svg.querySelector('.dot');
    if (hair) { hair.removeAttribute('hidden'); hair.setAttribute('x1', best.x.toFixed(1)); hair.setAttribute('x2', best.x.toFixed(1)); }
    if (dot) {
      dot.removeAttribute('hidden');
      dot.setAttribute('cx', best.x.toFixed(1));
      dot.setAttribute('cy', best.y.toFixed(1));
      dot.setAttribute('class', 'dot ' + pnlClass(best.v - M.start));
    }
    if (tip) {
      const chg = best.v - M.start;
      tip.innerHTML = `${esc(localTick(best.t, true))}<br>${esc(money(best.v))}  <span class="${pnlClass(chg)}">${esc(signedMoney(chg))}</span>`;
      tip.classList.add('on');
      const tx = (best.x / M.w) * rect.width;
      const ty = (best.y / M.h) * rect.height;
      const pad = 56;
      const clamped = Math.min(rect.width - pad, Math.max(pad, tx));
      tip.style.left = clamped + 'px';
      tip.style.top = Math.max(8, ty) + 'px';
    }
  };
  svg.addEventListener('pointermove', move);
  svg.addEventListener('pointerdown', move);
  svg.addEventListener('pointerleave', hide);
  svg.addEventListener('pointercancel', hide);
}
function wirePurse(el){
  const root = el.querySelector('.purse');
  if (!root) return;
  try { root._pts = JSON.parse(root.dataset.eq || '[]'); } catch (_) { root._pts = []; }
  root._start = Number(root.dataset.start) || 1000;
  root.dataset.range = root.dataset.range || 'All';
  root.querySelectorAll('.purse-ranges button').forEach(b => {
    const on = (b.dataset.range || b.textContent.trim()) === root.dataset.range;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.addEventListener('click', () => {
      root.dataset.range = b.dataset.range;
      root.querySelectorAll('.purse-ranges button').forEach(x => {
        const hit = x.dataset.range === root.dataset.range;
        x.classList.toggle('on', hit);
        x.setAttribute('aria-pressed', hit ? 'true' : 'false');
      });
      drawPurse(root);
    });
  });
  const ro = (typeof ResizeObserver !== 'undefined') ? new ResizeObserver(() => drawPurse(root)) : null;
  if (ro) ro.observe(root);
  requestAnimationFrame(() => drawPurse(root));
}
function purseCard(mono){
  const { start, pts, last } = equityLive(mono);
  const chg = last - start;
  const chgPct = start ? (chg / start) * 100 : 0;
  return `<div class="purse panel" data-start="${esc(start)}" data-eq="${esc(JSON.stringify(pts))}">
    <div class="purse-head">
      <div>
        <div class="card-top"><img class="card-av" src="${av('monocle')}" alt=""><h3>Practice purse</h3></div>
        <div class="purse-now js-purse-now">${esc(money(last))}</div>
        <div class="purse-chg js-purse-chg ${pnlClass(chg)}">${esc(signedMoney(chg))}  ${esc(pctSigned(chgPct))}</div>
      </div>
      <div class="purse-ranges" role="tablist" aria-label="Chart range">
        <button type="button" data-range="1D">1D</button>
        <button type="button" data-range="7D">7D</button>
        <button type="button" data-range="All" class="on" aria-pressed="true">All</button>
      </div>
    </div>
    <div class="purse-chart">
      <svg class="purse-svg" role="img" aria-label="Practice purse over time"></svg>
      <div class="purse-tip"></div>
    </div>
  </div>`;
}
function openTradeCard(tr){
  const dollars = tr.upnl_units != null ? tr.upnl_units : null;
  const pct = tr.upnl;
  return `<article class="trade panel" data-open data-id="${esc(tr.id || '')}">
    <div class="trade-top">
      <h3 class="trade-title">${esc(positionTitle(tr, 'open'))}</h3>
      ${pnlBox(dollars, pct)}
    </div>
    <div class="trade-grid">
      <div><div class="k">Entry</div><div class="v js-entry">${esc(priceFmt(tr.entry))}</div></div>
      <div><div class="k">Now</div><div class="v js-mark">${esc(priceFmt(tr.mark))}</div></div>
      <div><div class="k">Size</div><div class="v">${esc(tradeSize(tr))}</div></div>
      <div><div class="k">Opened</div><div class="v">${esc(tr.t_open_real ? localWhen(tr.t_open_real) : '—')}</div></div>
    </div>
    <div class="thesis"><div class="k">${isSell(tr.side) ? 'Why I sold' : 'Why I bought'}</div><p>${esc(thesisFor(tr))}</p></div>
  </article>`;
}
function closedTradeCard(tr){
  const dollars = tr.pnl_units != null ? tr.pnl_units : null;
  const pct = tr.pnl;
  return `<article class="trade closed panel">
    <div class="trade-top">
      <h3 class="trade-title">${esc(positionTitle(tr))}</h3>
      ${pnlBox(dollars, pct)}
    </div>
    <div class="trade-grid">
      <div><div class="k">Entry</div><div class="v">${esc(priceFmt(tr.entry))}</div></div>
      <div><div class="k">Exit</div><div class="v">${esc(priceFmt(tr.exit))}</div></div>
      <div><div class="k">Size</div><div class="v">${esc(tradeSize(tr))}</div></div>
      <div><div class="k">Closed</div><div class="v">${esc(tr.t_closed_real ? localWhen(tr.t_closed_real) : '—')}</div></div>
    </div>
    <div class="thesis"><div class="k">${isSell(tr.side) ? 'Why I sold' : 'Why I bought'}</div><p>${esc(thesisFor(tr))}</p></div>
  </article>`;
}


function ensureMonocleExtraCss(){
  if (document.getElementById('monocle-extra-css')) return;
  const s = document.createElement('style');
  s.id = 'monocle-extra-css';
  s.textContent = `
  .x-mood, .vid-study{padding:16px 18px; margin:0 0 16px; overflow:visible}
  .x-mood h3, .vid-study h3{margin:0 0 4px; font:800 18px/1.25 var(--font-display); color:var(--ink); letter-spacing:-.01em; text-transform:none}
  .x-mood .when, .vid-study .when{margin:0 0 12px; font:600 12.5px/1.3 var(--font-ui); color:var(--mute)}
  .mood-pair{display:grid; grid-template-columns:1fr 1fr; gap:14px 18px; margin:0 0 12px}
  .mood-row{display:flex; flex-direction:column; gap:8px; min-width:0}
  .mood-label{font:800 10.5px/1.2 var(--font-ui); letter-spacing:.1em; text-transform:uppercase; color:var(--mute)}
  .mood-word{font:800 20px/1.2 var(--font-display); color:var(--ink); overflow-wrap:anywhere}
  .mood-word.tone-down{color:#a85a6a; background:none}
  .mood-word.tone-up{color:#2f7a58; background:none}
  .mood-word.tone-flat{color:var(--ink); background:none}
  .mood-gauge{position:relative; height:10px; margin:6px 8px 4px; border-radius:999px;
    background:linear-gradient(90deg,#e8b4c4 0%,#f6efe6 50%,#b8d9c8 100%);
    box-shadow:inset 0 1px 2px #c9a0b833; overflow:visible}
  .mood-gauge i{position:absolute; top:50%; width:16px; height:16px; border-radius:50%;
    background:#fff; border:1px solid #ead6e2; box-shadow:0 1px 4px #c9a0b855;
    transform:translate(-50%,-50%); pointer-events:none}
  .mood-chips{display:flex; flex-wrap:wrap; gap:6px; margin:0 0 12px}
  .mood-chip{display:inline-flex; align-items:center; gap:6px; padding:5px 10px; border-radius:999px;
    border:1px solid var(--line); background:#fff8fc; font:700 12px/1.2 var(--font-ui); color:var(--ink); max-width:100%}
  .mood-chip i{width:8px; height:8px; border-radius:50%; flex:none; background:#c9b8b0}
  .mood-chip.tone-up{background:#eaf6ef; color:#2f7a58}
  .mood-chip.tone-down{background:#fdecee; color:#a85a6a}
  .mood-chip.tone-flat{background:#fff8fc}
  .mood-chip.tone-up i{background:#2f7a58}
  .mood-chip.tone-down i{background:#a85a6a}
  .mood-chip.tone-flat i{background:#c9b8b0}
  .mood-points{margin:0; padding:0 0 0 18px}
  .mood-points li{margin:0 0 7px; line-height:1.45; overflow-wrap:anywhere}
  .mood-points li:last-child{margin-bottom:0}
  .x-mood a, .vid-study a{color:inherit; text-decoration:underline; text-underline-offset:2px}
  .vid-study .journal{margin:0 0 12px; font:600 15px/1.55 var(--font-ui); color:var(--ink); overflow-wrap:anywhere}
  .vid-table{width:100%; overflow:visible}
  .vid-head, .vid-row{display:grid; grid-template-columns:1.4fr .9fr 1.15fr .85fr; gap:8px 12px; align-items:start}
  .vid-head{font:800 10.5px/1.2 var(--font-ui); letter-spacing:.08em; text-transform:uppercase; color:var(--mute); padding:0 0 8px}
  .vid-row{border-top:1px solid var(--line); padding:10px 0; font:600 13.5px/1.4 var(--font-ui); color:var(--ink)}
  .vid-row .nm{font-weight:800}
  .vid-verdict{display:inline-flex; align-items:center; width:max-content; max-width:100%;
    padding:3px 8px; border-radius:999px; font:800 11.5px/1.2 var(--font-ui);
    background:var(--soft2); border:1px solid var(--line); color:var(--ink)}
  .vid-verdict.watch{background:#fff4d6; border-color:#ead8a0; color:#6a5420}
  .vid-verdict.yes{background:var(--gain-fill); border-color:#9ec9b0; color:#21553a}
  .vid-verdict.no{background:#f7eef2; border-color:#ead6e2; color:#7a3d58}
  @media (max-width:760px){
    .x-mood, .vid-study{padding:14px}
    .mood-pair{grid-template-columns:1fr}
    .mood-word{font-size:18px}
    .vid-head{display:none}
    .vid-row{grid-template-columns:1fr auto; grid-template-areas:"name verdict" "win win" "fees fees"; gap:4px 10px; padding:12px 0}
    .vid-row .nm{grid-area:name; min-width:0}
    .vid-row .vd{grid-area:verdict; justify-self:end}
    .vid-row .wr{grid-area:win}
    .vid-row .fee{grid-area:fees}
    .vid-row .wr::before, .vid-row .fee::before{content:attr(data-k) " · "; font:800 10.5px/1.2 var(--font-ui); letter-spacing:.06em; text-transform:uppercase; color:var(--mute)}
  }
  `;
  document.head.appendChild(s);
}
function safeExtUrl(u, hosts){
  try {
    const x = new URL(String(u || ''));
    if (x.protocol !== 'https:') return '';
    const host = x.hostname.replace(/^www\./i, '').toLowerCase();
    return hosts.some(h => host === h || host.endsWith('.' + h)) ? x.href : '';
  } catch (_) { return ''; }
}
function xUrl(u){ return safeExtUrl(u, ['x.com', 'twitter.com']); }
function videoUrl(u){ return safeExtUrl(u, ['youtube.com', 'youtu.be', 'x.com', 'twitter.com']); }
function cleanVoice(s){
  const t = tidyText(s || '');
  return EMAIL_RE.test(t) ? '' : t;
}
function moodTone(n){
  const v = Number(n);
  if (!Number.isFinite(v)) return { cls:'tone-flat', word:'I cannot tell yet', short:'unclear', pos:50 };
  const pos = Math.max(6, Math.min(94, ((v + 1) / 2) * 100));
  if (v <= -0.7) return { cls:'tone-down', word:'Very gloomy', short:'very gloomy', pos };
  if (v <= -0.35) return { cls:'tone-down', word:'A bit gloomy', short:'a bit gloomy', pos };
  if (v <= -0.15) return { cls:'tone-down', word:'A little cautious', short:'cautious', pos };
  if (v < 0.15) return { cls:'tone-flat', word:'In the middle', short:'steady', pos };
  if (v < 0.35) return { cls:'tone-up', word:'A little upbeat', short:'a little upbeat', pos };
  if (v < 0.7) return { cls:'tone-up', word:'Fairly upbeat', short:'upbeat', pos };
  return { cls:'tone-up', word:'Very upbeat', short:'very upbeat', pos };
}
function moodChecked(mood){
  const raw = String((mood && mood.ts_local) || '');
  const m = raw.match(/(\d{1,2}:\d{2})\s*([ap]m)/i);
  if (m) return 'Checked ' + m[1] + m[2].toLowerCase();
  const ts = mood && mood.ts;
  if (!ts) return '';
  const n = ts > 1e12 ? ts : ts * 1000;
  return 'Checked ' + localClock(n).replace(/\s+/g, '').toLowerCase();
}
function moodGauge(label, tone){
  return `<div class="mood-row">
    <div class="mood-copy">
      <div class="mood-label">${esc(label)}</div>
      <div class="mood-word ${tone.cls}">${esc(tone.word)}</div>
    </div>
    <div class="mood-gauge" role="img" aria-label="${esc(label + ': ' + tone.word)}"><i style="left:${Number(tone.pos).toFixed(1)}%"></i></div>
  </div>`;
}
function moodCard(mood){
  if (!mood) {
    return `<div class="x-mood panel" data-mood-card="1">
      <div class="card-top"><img class="card-av" src="${av('monocle')}" alt=""><h3>What X is saying</h3></div>
      <p class="journal" style="margin:0">I have not had a proper look at X yet. I will skim it a few times a day for the wider economy and for crypto.</p>
    </div>`;
  }
  const when = moodChecked(mood);
  const assets = (mood.assets && typeof mood.assets === 'object') ? mood.assets : {};
  const chips = Object.keys(assets).map(k => {
    const t = moodTone(assets[k]);
    return `<span class="mood-chip ${t.cls}"><i></i>${esc(k)} · ${esc(t.short)}</span>`;
  }).join('');
  const pts = (Array.isArray(mood.points) ? mood.points : [])
    .map(p => ({ text: cleanVoice((p && (p.text || p.note)) || ''), url: xUrl(p && p.url) }))
    .filter(p => p.text)
    .slice(0, 5);
  const list = pts.length
    ? `<ul class="mood-points">${pts.map(p => p.url
        ? `<li><a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.text)}</a></li>`
        : `<li>${esc(p.text)}</li>`).join('')}</ul>`
    : '';
  return `<div class="x-mood panel" data-mood-card="1">
    <div class="card-top"><img class="card-av" src="${av('monocle')}" alt=""><h3>What X is saying</h3></div>
    ${when ? `<p class="when">${esc(when)}</p>` : ''}
    <div class="mood-pair">
      ${moodGauge('The wider economy', moodTone(mood.macro))}
      ${moodGauge('Crypto', moodTone(mood.crypto))}
    </div>
    ${chips ? `<div class="mood-chips">${chips}</div>` : ''}
    ${list}
  </div>`;
}
const INDICATOR_NAMES = {};
function plainIndicatorName(row){
  if (row && row.id && INDICATOR_NAMES[row.id]) return INDICATOR_NAMES[row.id];
  const raw = cleanVoice((row && (row.name || row.title)) || '');
  return raw || 'This idea';
}
function winPhrase(rate){
  const n = Number(rate);
  if (!Number.isFinite(n)) return 'I could not tell';
  const k = Math.round(Math.max(0, Math.min(1, n)) * 100);
  return 'Won ' + k + ' in 100';
}
function feesPhrase(pnl){
  const n = Number(pnl);
  if (!Number.isFinite(n)) return 'I could not tell';
  if (n <= -0.25) return 'A clear loss after fees';
  if (n <= -0.08) return 'A small loss after fees';
  if (n < 0.08) return 'About even after fees';
  if (n < 0.25) return 'A small gain after fees';
  return 'A clear gain after fees';
}
function studyVerdict(row, adopted){
  if (adopted) return { cls:'yes', word:"I'm using this" };
  const wr = Number(row && row.win), pnl = Number(row && row.pnl);
  if (Number.isFinite(pnl) && pnl > 0) return { cls:'yes', word:'Looks promising' };
  if (Number.isFinite(wr) && wr >= 0.5) return { cls:'watch', word:'Worth watching' };
  return { cls:'no', word:'Not yet' };
}
function studyRows(study){
  const adopted = new Set((study && study.adopted) || []);
  const videos = (study && Array.isArray(study.videos)) ? study.videos : [];
  if (videos.length) {
    return videos.map(v => {
      const oos = v.out_of_sample || {};
      return { id: v.id, name: plainIndicatorName(v), url: videoUrl(v.url), win: oos.win_rate, pnl: oos.avg_pnl, adopted: adopted.has(v.id) };
    });
  }
  const table = (study && Array.isArray(study.table)) ? study.table.filter(r => r && r.kind === 'video') : [];
  const byId = new Map();
  table.forEach(r => {
    const cur = byId.get(r.id);
    if (!cur || r.timeframe === '15m') {
      const oos = r.out_of_sample || {};
      byId.set(r.id, { id: r.id, name: plainIndicatorName(r), url: videoUrl(r.url), win: oos.win_rate, pnl: oos.avg_pnl, adopted: adopted.has(r.id), _tf: r.timeframe });
    }
  });
  return [...byId.values()];
}
function studyJournal(study){
  const raw = cleanVoice((study && (study.journal || study.lessons)) || '');
  return raw.replace(/^What I learnt from the videos:\s*/i, '').trim();
}
function studyCard(study){
  if (!study) {
    return `<div class="vid-study panel">
      <div class="card-top"><img class="card-av" src="${av('monocle')}" alt=""><h3>What I learnt from the videos</h3></div>
      <p class="journal" style="margin:0">I have not written up the videos yet. I will keep studying and only use what has actually paid me.</p>
    </div>`;
  }
  const journal = studyJournal(study);
  const rows = studyRows(study);
  const table = rows.length ? `<div class="vid-table" role="table" aria-label="How the indicator ideas did">
      <div class="vid-head" role="row"><span>Indicator</span><span>How often it won</span><span>After fees</span><span>My verdict</span></div>
      ${rows.map(r => {
        const v = studyVerdict(r, r.adopted);
        const name = r.url
          ? `<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.name)}</a>`
          : esc(r.name);
        return `<div class="vid-row" role="row">
          <span class="nm" role="cell">${name}</span>
          <span class="wr" role="cell" data-k="How often it won">${esc(winPhrase(r.win))}</span>
          <span class="fee" role="cell" data-k="After fees">${esc(feesPhrase(r.pnl))}</span>
          <span class="vd" role="cell"><span class="vid-verdict ${v.cls}">${esc(v.word)}</span></span>
        </div>`;
      }).join('')}
    </div>` : '';
  return `<div class="vid-study panel">
    <div class="card-top"><img class="card-av" src="${av('monocle')}" alt=""><h3>What I learnt from the videos</h3></div>
    ${journal ? `<p class="journal">${esc(journal)}</p>` : ''}
    ${table || '<p class="muted" style="margin:0">I have not finished a fair test of these ideas yet.</p>'}
  </div>`;
}

function renderMonocleDash(mono, role){
  const s = styleId();
  const sum = (mono && mono.summary) || {};
  const { start, last } = equityLive(mono);
  const pnl = last - start;
  const closed = (mono && mono.closed) || [];
  const open = (mono && mono.open) || [];
  const win = sum.win_rate == null ? '—' : pctRound(sum.win_rate);
  const metrics = s === 'i5' ? `<div class="bento" style="margin:0 0 16px">
      <div class="tile panel w2"><div class="k muted">Profit</div><div class="big num ${pnlClass(pnl)} js-total-pnl">${esc(signedMoney(pnl))}</div><p class="small">I started with ${esc(money(start))}.</p></div>
      <div class="tile panel"><div class="k muted">Wins</div><div class="big">${esc(win)}</div><p class="small">of my closed trades</p></div>
      <div class="tile panel"><div class="k muted">Trades</div><div class="big js-trade-n">${esc(sum.trades ?? closed.length)}</div><p class="small"><span class="js-open-n">${esc(sum.open ?? open.length)}</span> still open</p></div>
    </div>` : `<div class="grid3">
      <div class="metric panel"><div class="k">Profit</div><div class="v num ${pnlClass(pnl)} js-total-pnl">${esc(signedMoney(pnl))}</div><p class="small">Started at ${esc(money(start))}</p></div>
      <div class="metric panel"><div class="k">Wins</div><div class="v">${esc(win)}</div></div>
      <div class="metric panel"><div class="k">Trades</div><div class="v js-trade-n">${esc(sum.trades ?? closed.length)} <small><span class="js-open-n">${esc(sum.open ?? open.length)}</span> open</small></div></div>
    </div>`;
  const by = (mono && mono.by_strategy) || {};
  const strat = Object.keys(by).length ? `<div class="sec">How the ideas did</div>
    ${bars(Object.keys(by).map(k => ({ k: stratName(k), v: Math.abs(by[k].pnl) || 0, label: moneyPhrase(by[k].pnl) })))}` : '';
  ensureMonocleExtraCss();
  const inner = `
    ${metrics}
    ${purseCard(mono)}
    ${moodCard(mono && mono.market_mood)}
    <div class="sec">Still open</div>
    <div class="list js-open-list">${open.length ? open.map(openTradeCard).join('') : '<p class="muted">I don\'t have any open trades right now.</p>'}</div>
    <div class="sec">Recent trades</div>
    <div class="list">${closed.slice(0, 8).map(closedTradeCard).join('') || '<p class="muted">I haven\'t closed a trade yet.</p>'}</div>
    ${studyCard(mono && mono.indicator_study)}
    ${strat}`;
  return dashWrap('monocle', inner, role);
}

let monoPoll = 0;
function stopMonoLive(){ if (monoPoll) { clearInterval(monoPoll); monoPoll = 0; } }
function startMonoLive(el){
  stopMonoLive();
  monoPoll = setInterval(() => refreshMonocle(el), 12000);
}
function updateOpenCard(card, tr){
  const dollars = tr.upnl_units != null ? tr.upnl_units : null;
  const box = card.querySelector('.pnl');
  if (box) box.outerHTML = pnlBox(dollars, tr.upnl);
  const mark = card.querySelector('.js-mark');
  if (mark) mark.textContent = priceFmt(tr.mark);
}
async function refreshMonocle(el){
  if (M.id !== 'dash-monocle' || !el || !el.isConnected) { stopMonoLive(); return; }
  try {
    const mono = await get('/api/monocle');
    if (M.id !== 'dash-monocle' || !el.isConnected) { stopMonoLive(); return; }
    cache['/api/monocle'] = { t: Date.now(), v: mono };
    const open = (mono && mono.open) || [];
    const cards = [...el.querySelectorAll('.trade[data-open]')];
    const ids = open.map(t => String(t.id || '')).join(',');
    const have = cards.map(c => c.dataset.id).join(',');
    if (ids !== have) {
      const y = el.scrollTop;
      const range = (el.querySelector('.purse') || {}).dataset && el.querySelector('.purse').dataset.range;
      el.innerHTML = renderMonocleDash(mono);
      wireAsk(el);
      wirePurse(el);
      if (range) {
        const root = el.querySelector('.purse');
        if (root) {
          root.dataset.range = range;
          root.querySelectorAll('.purse-ranges button').forEach(b => {
            const hit = b.dataset.range === range;
            b.classList.toggle('on', hit);
            b.setAttribute('aria-pressed', hit ? 'true' : 'false');
          });
          drawPurse(root);
        }
      }
      el.scrollTop = y;
      return;
    }
    open.forEach(tr => {
      const card = el.querySelector(`.trade[data-open][data-id="${CSS.escape(String(tr.id || ''))}"]`);
      if (card) updateOpenCard(card, tr);
    });
    const { start, last, pts } = equityLive(mono);
    const pnl = last - start;
    el.querySelectorAll('.js-total-pnl').forEach(n => {
      n.textContent = signedMoney(pnl);
      n.classList.remove('up', 'down');
      const cls = pnlClass(pnl);
      if (cls) n.classList.add(cls);
    });
    const root = el.querySelector('.purse');
    if (root) {
      root._pts = pts;
      root._start = start;
      drawPurse(root);
    }
  } catch (_) {}
}

function renderSiaDash(team, state, economy, role){
  const s = styleId();
  const treas = (team && team.treasury) || {};
  const rails = (team && team.rails) || {};
  const spend = rails.spent_today || {};
  const tok = (team && team.tokenomics) || {};
  const alloc = tok.allocation || [];
  const ledger = safeList(team && team.ledger).slice(0, 10);
  const caps = `<p class="small">Each of us can use up to ${usd(rails.cat_daily_usd ?? 25)} or ${esc(sol(rails.alloc_sol_per_cat_day ?? 0.05))} a day. The whole team can use up to ${usd(rails.team_daily_usd ?? 100)} or ${esc(sol(rails.alloc_sol_team_day ?? 0.25))} a day, and no more than ${esc(rails.alloc_max_treasury_pct_day ?? 10)}% of the purse. We've spent ${usd(spend.usd_team || 0)} today.</p>`;
  const funds = s === 'i5' ? `<div class="bento" style="margin:0 0 16px">
      <div class="tile panel w2"><div class="k muted">Town purse</div><div class="big">${esc(sol(treas.sol))}</div>${walletRow('Address', treas.address)}</div>
      <div class="tile panel"><div class="k muted">Spent today</div><div class="big">${usd(spend.usd_team || 0)}</div></div>
      <div class="tile panel"><div class="k muted">Team cap</div><div class="big">${usd(rails.team_daily_usd ?? 100)}</div><p class="small">${esc(sol(rails.alloc_sol_team_day ?? 0.25))} a day</p></div>
    </div>` : `<div class="grid3">
      <div class="metric panel"><div class="k">Town purse</div><div class="v">${esc(sol(treas.sol))}</div></div>
      <div class="metric panel"><div class="k">Spent today</div><div class="v">${usd(spend.usd_team || 0)}</div></div>
      <div class="metric panel"><div class="k">Team cap</div><div class="v">${usd(rails.team_daily_usd ?? 100)}</div></div>
    </div>`;
  const inner = `
    ${funds}
    <div class="panel" style="padding:14px 16px;margin-top:12px">
      ${walletRow('Town purse', treas.address, treas.sol)}
      <p class="note" style="margin:8px 0 0">${esc(tidyText(treas.note || 'This is the town purse. Its key is not on the server.'))}</p>
    </div>
    <div class="sec">Spending caps</div>
    ${caps}
    <div class="sec">What we've spent</div>
    <div class="list">${ledger.length ? ledger.map(l => `<div class="log-row panel">${catChip(l.to_cat, { name: l.to_cat ? (CATS[l.to_cat]||{}).n : (l.to||'The town') })}<div class="log-body"><p>${esc(tidyText(l.text || ''))}</p><p class="small" style="margin:6px 0 0">${esc(localWhen(l.ts))}</p></div></div>`).join('') : '<p class="muted">We haven\'t spent anything yet.</p>'}</div>`;
  return dashWrap('sia', inner, role);
}

function renderBuzzDash(x, role){
  const s = styleId();
  const xNote = "Our town account isn't connected yet. I write the posts, but they stay here until we go live.";
  const xTot = (x && x.totals) || {};
  const st = (x && x.status) || {};
  const items = (x && x.items) || [];
  const connected = !!(x && x.connected);
  const metrics = s === 'i5' ? `<div class="bento" style="margin:0 0 16px">
      <div class="tile panel"><div class="k muted">Followers</div><div class="big">${x && x.followers != null ? esc(x.followers) : '—'}</div>${connected ? '' : '<span class="ph-tag">Not connected yet</span>'}</div>
      <div class="tile panel"><div class="k muted">How far posts reach</div><div class="big">${xTot.impressions != null ? esc(xTot.impressions) : '—'}</div>${xTot.impressions == null ? '<span class="ph-tag">Not connected yet</span>' : ''}</div>
      <div class="tile panel w2"><div class="k muted">Status</div><div class="big" style="font-size:22px">Not live yet</div><p class="small">${st.posts_today != null ? 'None of today\'s drafts have gone out.' : 'Nothing is going out live.'}</p></div>
    </div>` : `<div class="grid3">
      <div class="metric panel"><div class="k">Followers</div><div class="v">${x && x.followers != null ? esc(x.followers) : '—'}</div></div>
      <div class="metric panel"><div class="k">How far posts reach</div><div class="v">${xTot.impressions != null ? esc(xTot.impressions) : '—'}</div></div>
      <div class="metric panel"><div class="k">Status</div><div class="v" style="font-size:16px">Not live yet</div></div>
    </div>`;
  const inner = `
    ${connected ? '' : ph('Our town account', xNote, 'Not connected yet')}
    <p class="small"><span class="ph-tag">Not connected yet</span> I write the posts, but they stay here until we go live.</p>
    ${metrics}
    <div class="sec">Posts I'd like to share</div>
    <div class="list">${items.length ? items.slice(0,8).map(it => `<div class="panel" style="padding:14px 16px">
      <p style="margin:0">${esc(tidyText(it.text || (it.parts && it.parts[0]) || ''))}</p>
      <p class="small" style="margin:6px 0 0">I would have posted this. It hasn't gone out.${it.ts ? ' '+esc(localWhen(it.ts))+'.' : ''}</p>
    </div>`).join('') : '<p class="muted">I haven\'t drafted a post yet.</p>'}</div>`;
  return dashWrap('buzz', inner, role);
}

function renderVentureDash(id, economy, ventures, role, shops){
  const inner = shops.map(s => simBizBlock((economy && economy.businesses) || {}, id, s[0], s[1])).join('')
    + venturesFor(ventures, id);
  return dashWrap(id, inner, role);
}

async function renderCatDash(el, id){
  const d = DASHES[id];
  if (!d) { el.innerHTML = "<p class=\"empty\">I can't find that page.</p>"; return; }
  const tk = M.tok;
  el.innerHTML = '<p class="empty">Just a moment…</p>';
  try {
    const [team, state, economy, ventures, mono, x] = await Promise.all([
      cached('/api/team', 10000).catch(() => ({})),
      cached('/api/state', 8000).catch(() => ({})),
      cached('/api/economy', 15000).catch(() => ({})),
      cached('/api/ventures', 20000).catch(() => ({})),
      id === 'monocle' ? cached('/api/monocle', 10000) : Promise.resolve(null),
      id === 'buzz' ? cached('/api/x', 15000).catch(() => ({})) : Promise.resolve(null),
      id === 'sia' ? ensureTokenomicsAssets().catch(() => {}) : Promise.resolve()
    ]);
    if (M.tok !== tk) return;
    const role = ((team && team.roles && team.roles[id]) || {}).title || '';
    let html;
    if (id === 'monocle') html = renderMonocleDash(mono, role);
    else if (id === 'sia') html = renderSiaDash(team, state, economy, role);
    else if (id === 'buzz') html = renderBuzzDash(x, role);
    else if (id === 'fluff') html = renderVentureDash('fluff', economy, ventures, role, [
      ['Etsy', "I'd love to sell prints and merch on Etsy. That shop isn't connected yet."],
      ['Print-on-demand', "A print-on-demand shop isn't connected yet."]
    ]);
    else if (id === 'static') html = dashWrap('static', '', role);
    else if (id === 'calico') html = renderVentureDash('calico', economy, ventures, role, [
      ['Newsletter', "I'd like a newsletter. It isn't connected yet, so I can't show sign-ups or opens."],
      ['Affiliate links', "An affiliate programme isn't connected yet."]
    ]);
    else if (id === 'orange') html = renderVentureDash('orange', economy, ventures, role, [
      ['Shopify', "I'd like a Shopify shop. It isn't connected yet, so I can't show real sales."],
      ['Dropshipping', "A dropshipping shop isn't connected yet."],
      ['Web design jobs', "My freelance books aren't connected yet."]
    ]);
    else html = "<p class=\"empty\">I can't find that page.</p>";
    el.innerHTML = html;
    if (id === 'sia' && window.CatsTokenomics && window.CatsTokenomics.hydrate) window.CatsTokenomics.hydrate(el);
    wireTabs(el);
    wireCopy(el);
    wireAsk(el);
    el.querySelectorAll('.track i[data-w]').forEach(i => { i.style.width = (Number(i.dataset.w)||0)*100 + '%'; });
    stopMonoLive();
    if (id === 'monocle') { wirePurse(el); startMonoLive(el); }
  } catch (e) {
    if (M.tok !== tk) return;
    el.innerHTML = "<p class=\"empty\">I can't load this page right now. Please try again soon.</p>";
  }
}

/* ---------- modal + bubbles ---------- */
function comingSoonCard(kind){
  const T = kind === 'treasury'
    ? { h:'The Treasury is coming soon', p:"I'm Ava. The town treasury isn't open to visitors yet. When it is, you'll see how the town's money is looked after, in plain English, and nothing will be hidden. The cats are busy in the shop and around town while we get it ready." }
    : { h:'Adopt-a-cat is coming soon', p:"I'm Ava. One day you might be able to adopt a cat of your own and watch it settle into town. We're still dreaming it up, so there's nothing to buy or sign up for yet." };
  return el => {
    el.innerHTML = '<div class="panel" style="padding:22px 20px;text-align:center;max-width:520px;margin:8px auto">'
      + '<img src="' + av('sia') + '" alt="Ava" width="84" height="84" style="border-radius:50%;object-fit:cover;box-shadow:0 4px 14px rgba(0,0,0,.15)">'
      + '<h3 style="margin:12px 0 6px">' + T.h + '</h3>'
      + '<span class="ph-tag">Coming soon</span>'
      + '<p class="lead" style="margin:12px 0 0">' + T.p + '</p>'
      + '<p class="small" style="margin:12px 0 0">Meanwhile, say hi to the cats in the town. 🐾</p></div>';
  };
}
const VIEWS = {
  team:     { r: el => window.CW_TEAM ? window.CW_TEAM(el) : renderTeam(el) },
    treasury: { r: comingSoonCard('treasury') },
  log:      { r: el => window.CW_LOG ? window.CW_LOG(el) : renderLog(el) }
};
Object.keys(DASHES).forEach(id => { VIEWS['dash-'+id] = { r: el => (window.CW_CARD ? window.CW_CARD(el, id, { follow: followCat, av, name: (CATS[id]||{}).n, color: (CATS[id]||{}).c }) : renderCatDash(el, id)) }; }); window.CW_OPEN = openModal; window.CW_H = { av, CATS, ORDER, followCat };
const modal = $('#modal'), bodyEl = $('#mBody'), titleEl = $('#mTitle');
const M = { id:null, tok:0 };
function openModal(id){
  if (id === 'dash') { openDashBubbles(); return; }
  const v = VIEWS[id]; if (!v) return;
  stopMonoLive();
  M.id = id; M.tok++;
  closeBubbles(true);
  titleEl.textContent = viewTitle(id);
  document.body.classList.add('m-open');
  document.body.dataset.view = id;
  modal.hidden = false; modal.classList.remove('out');
  $('#scrim').setAttribute('aria-hidden','false');
  requestAnimationFrame(() => requestAnimationFrame(() => modal.classList.add('in')));
  v.r(bodyEl);
}
function closeModal(){
  if (!M.id) return;
  stopMonoLive();
  M.id = null; M.tok++;
  modal.classList.remove('in'); modal.classList.add('out');
  document.body.classList.remove('m-open');
  delete document.body.dataset.view;
  setTimeout(() => {
    if (!M.id) { modal.hidden = true; modal.classList.remove('out'); bodyEl.innerHTML = ''; }
    if (!document.body.classList.contains('bub-on')) $('#scrim').setAttribute('aria-hidden','true');
  }, 260);
}

let bubLock = 0;
function setMenuOpen(on){
  const btn = $('#menuBtn');
  if (btn) { btn.setAttribute('aria-expanded', on ? 'true' : 'false'); btn.textContent = on ? '×' : 'Menu'; }
}
function paintDashAvatars(){
  $$('#dashBubbles img[data-av]').forEach(img => {
    const src = av(img.dataset.av);
    if (src && img.getAttribute('src') !== src) img.src = src;
  });
}
function openBubbles(){
  document.body.classList.add('bub-on');
  document.body.classList.remove('bub-dash');
  const box = $('#bubbles'); if (box) box.hidden = false;
  setMenuOpen(true);
  $('#scrim').setAttribute('aria-hidden','false');
  bubLock = Date.now();
}
function openDashBubbles(){
  document.body.classList.add('bub-on', 'bub-dash');
  const main = $('#bubbles'); if (main) main.hidden = false;
  const box = $('#dashBubbles'); if (box) box.hidden = false;
  paintDashAvatars();
  setMenuOpen(true);
  $('#scrim').setAttribute('aria-hidden','false');
  bubLock = Date.now();
}
function backToMainBubbles(){
  document.body.classList.remove('bub-dash');
  const box = $('#dashBubbles');
  setTimeout(() => { if (box && !document.body.classList.contains('bub-dash')) box.hidden = true; }, 320);
  const main = $('#bubbles'); if (main) main.hidden = false;
  setMenuOpen(true);
  bubLock = Date.now();
}
function closeBubbles(keepScrim){
  document.body.classList.remove('bub-on', 'bub-dash');
  setMenuOpen(false);
  const box = $('#bubbles');
  const dash = $('#dashBubbles');
  setTimeout(() => {
    if (!document.body.classList.contains('bub-on')) {
      if (box) box.hidden = true;
      if (dash) dash.hidden = true;
    }
  }, 320);
  if (!keepScrim && !document.body.classList.contains('m-open')) $('#scrim').setAttribute('aria-hidden','true');
}
function toggleBubbles(){
  if (document.body.classList.contains('bub-on')) closeBubbles();
  else openBubbles();
}

function initMenu(){
  const btn = $('#menuBtn');
  if (btn) btn.addEventListener('click', e => { e.stopPropagation(); toggleBubbles(); });
  $$('#bubbles [data-href]').forEach(b => b.addEventListener('click', e => {
    const href = b.getAttribute('data-href') || '';
    if (href.charAt(0) === '/') { e.preventDefault(); location.href = href; }
  }));
  $$('#bubbles [data-m]').forEach(b => b.addEventListener('click', e => {
    e.preventDefault(); e.stopPropagation();
    if (b.dataset.m === 'dash') openDashBubbles();
    else openModal(b.dataset.m);
  }));
  $$('#dashBubbles [data-dash]').forEach(b => b.addEventListener('click', e => {
    e.preventDefault(); e.stopPropagation();
    openModal('dash-'+b.dataset.dash);
  }));
  $$('#dashBubbles [data-back]').forEach(b => b.addEventListener('click', e => {
    e.preventDefault(); e.stopPropagation();
    backToMainBubbles();
  }));
  const scrim = $('#scrim');
  if (scrim) scrim.addEventListener('pointerdown', () => {
    if (Date.now() - bubLock < 50) return;
    if (M.id) closeModal();
    else closeBubbles();
  });
  const cx = $('#mClose'); if (cx) cx.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (M.id) closeModal();
    else if (document.body.classList.contains('bub-dash')) backToMainBubbles();
    else closeBubbles();
  });
  $$('[data-close]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); closeModal(); closeBubbles(); }));
}

function initAvatars(){
  const row = $('#avatars'); if (!row) return;
  const paint = () => {
    row.innerHTML = ORDER.map(id => {
      const c = CATS[id];
      return `<button type="button" data-follow="${id}" title="${c.n}" style="--c:${c.c}"><img src="${av(id)}" alt="${c.n}"><span>${c.n}</span></button>`;
    }).join('');
    /* Avatar row: follow only. view.js owns the click when it is bound. Dashboard opens on a tap of the cat in town. */
    row.querySelectorAll('[data-follow]').forEach(b => b.addEventListener('click', () => {
      if (row._viewBound) return;
      const id = b.dataset.follow;
      if (b.classList.contains('on')) {
        const t = window.__town;
        if (t && typeof t.free === 'function') t.free();
        row.querySelectorAll('button').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
      } else {
        followCat(id);
      }
    }));
    paintDashAvatars();
  };
  paint();
  const wait = setInterval(() => { clearInterval(wait); }, 400);
  setTimeout(() => clearInterval(wait), 12000);
}

/* Menu bubble labels come from /api/team (roles[id].short) so they can't drift; DASHES.short + the HTML are the fallback. */
function syncDashLabels(){
  get('/api/team').then(t => {
    const roles = (t && t.roles) || {};
    $$('#dashBubbles [data-dash]').forEach(b => {
      const r = roles[b.dataset.dash]; if (!r || !r.short) return;
      const lb = b.querySelector('.lb'); if (lb) lb.textContent = tidyText(r.short);
      b.setAttribute('aria-label', tidyText(r.title || r.short) + ' · ' + (b.querySelector('.who')||{}).textContent);
    });
  }).catch(() => {});
}
window.CW_UI = { closeModal, closeBubbles, openModal, openBubbles };
initMenu();
syncDashLabels();
initAvatars();
const h0 = location.hash.slice(1);
if (h0 === 'dash') setTimeout(() => openDashBubbles(), 400);
else if (VIEWS[h0]) setTimeout(() => openModal(h0), 400);
})();
