"""Sim economy for A Cats World: hobby businesses, pitches and Monocle's Treasury. SIM CREDITS ONLY, not real money.
Hard rules (code, not AI): the Treasury grants only from realized paper-trading profits (in sim units), max per grant,
max per world day, never a negative balance."""
import random, math

BIZ = {
 'orange': {'name': "Orange's Cosy Zine", 'desc': 'a town zine and a cosy listening corner'},
 'fluff':  {'name': 'Fluff Prints', 'desc': 'prints of her paintings from a gallery stall'},
 'static': {'name': 'Club Static Nights', 'desc': 'ticketed club nights and DJ sets'},
 'calico': {'name': 'Calico Bait & Chess', 'desc': 'fresh fish for the café, bait, and chess lessons'},
 'sia':    {'name': 'Ava Sky Tours', 'desc': 'guided stargazing tours and star-chart prints'},
}
BOOST = {'market_stall': 0.25, 'stage_lights': 0.3, 'fishing_hut': 0.25, 'telescope_upgrade': 0.3, 'mural': 0.15, 'garden': 0.1,
         'chess_pavilion': 0.2, 'signpost': 0.05, 'bench': 0.05, 'lamp': 0.08, 'treehouse': 0.1, 'statue': 0.1, 'bird_feeder': 0.05}
MAX_GRANT = 25
MAX_GRANTS_PER_DAY = 60
UNITS_PER_CREDIT = 1.0  # 1 sim unit of realized paper profit = 1 sim credit
SINK = None  # optional callable(cid, amt, text, W, kind, balance): the permanent per-cat log (ledgerlog.py)

def init(s):
    e = s.setdefault('econ', {})
    e.setdefault('biz', {}); e.setdefault('pitches', []); e.setdefault('grants', []); e.setdefault('granted_total', 0)
    e.setdefault('granted_day', {}); e.setdefault('seq', 0)
    for cid, b in BIZ.items():
        e['biz'].setdefault(cid, {'name': b['name'], 'desc': b['desc'], 'revenue': 0.0, 'costs': 0.0, 'balance': 15.0, 'ledger': []})
    return e

def realized_units(s): return round(sum(t.get('pnl_units', 0) for t in (s.get('trading') or {}).get('closed', [])) + s['econ'].get('realized_archived', 0), 2)

def treasury(s, W):
    e = s['econ']; real = realized_units(s); avail = max(0.0, real * UNITS_PER_CREDIT - e['granted_total'])
    day = str(int(W // 1440)); today = e['granted_day'].get(day, 0)
    return {'realized_profit_units': real, 'granted_total': round(e['granted_total'], 2), 'available': round(avail, 2), 'granted_today': today,
            'room_today': max(0, MAX_GRANTS_PER_DAY - today), 'max_grant': MAX_GRANT, 'max_per_day': MAX_GRANTS_PER_DAY}

def ledger(s, cid, amt, text, W, kind):
    b = s['econ']['biz'].get(cid)
    if not b: return
    amt = round(amt, 2)
    if amt >= 0: b['revenue'] = round(b['revenue'] + amt, 2) if kind == 'revenue' else b['revenue']
    else: b['costs'] = round(b['costs'] - amt, 2)
    b['balance'] = round(max(0.0, b['balance'] + amt), 2)
    b['ledger'].append({'t': round(W, 1), 'amt': amt, 'text': text, 'kind': kind})
    if len(b['ledger']) > 30: del b['ledger'][:len(b['ledger']) - 30]
    if SINK:
        try: SINK(cid, amt, text, W, kind, b['balance'])
        except Exception: pass
    if kind == 'revenue':
        for g in s['econ']['grants']:
            if g['cat'] == cid and not g['reported'] and W < g['window_end']: g['returns'] = round(g['returns'] + amt, 2)

def boost(s, cid):
    m = 1.0
    for st in s['structures']:
        if st['owner'] == cid and st['status'] == 'done': m += BOOST.get(st['kind'], 0.05) * st.get('level', 1)
    return min(2.0, m)

def track(s, cid):
    gs = [g for g in s['econ']['grants'] if g['cat'] == cid]
    rep = [g for g in gs if g['reported']]
    return {'grants': len(gs), 'granted': round(sum(g['amount'] for g in gs), 1), 'reported_roi': round(sum(g['returns'] for g in rep) / max(1, sum(g['amount'] for g in rep)), 2) if rep else None,
            'balance': s['econ']['biz'].get(cid, {}).get('balance'), 'revenue': s['econ']['biz'].get(cid, {}).get('revenue')}

def new_pitch(s, cid, p, W, src):
    e = s['econ']
    if any(x['cat'] == cid and x['status'] == 'pending' for x in e['pitches']): return 'already has a pending pitch'
    try: amt = int(p.get('amount', 10))
    except Exception: amt = 10
    amt = max(3, min(MAX_GRANT, amt))
    e['seq'] += 1
    x = {'id': f"f{e['seq']}", 'cat': cid, 'amount': amt, 'purpose': (p.get('purpose') or 'grow my business')[:140], 'payoff': (p.get('payoff') or '')[:140],
         'item': p.get('item') if p.get('item') else None, 'status': 'pending', 't': round(W, 1), 'src': src, 'reply': None, 'granted': 0}
    e['pitches'].append(x)
    if len(e['pitches']) > 60: del e['pitches'][:len(e['pitches']) - 60]
    return x

def decide_pitch(s, pid, verdict, amount, reason, W, src):
    """Apply Monocle's verdict under hard caps. Returns (pitch, error)."""
    e = s['econ']; x = next((p for p in e['pitches'] if p['id'] == pid and p['status'] == 'pending'), None)
    if not x: return None, 'no such pending pitch'
    verdict = (verdict or '').lower()
    if verdict not in ('approve', 'partial', 'decline'): return None, 'bad verdict'
    tr = treasury(s, W)
    if verdict == 'decline': amount = 0
    else:
        try: amount = int(amount if amount is not None else x['amount'])
        except Exception: amount = x['amount']
        amount = max(0, min(amount, x['amount'], MAX_GRANT, int(tr['available']), tr['room_today']))
        if amount <= 0: verdict = 'decline'; reason = ((reason or '').strip() + ' (Treasury has no realized profit to give right now.)').strip()
        elif amount < x['amount']: verdict = 'partial'
    x['status'] = {'approve': 'approved', 'partial': 'partly funded', 'decline': 'declined'}[verdict]
    x['granted'] = amount; x['reply'] = (reason or '')[:180]; x['t_decided'] = round(W, 1); x['decided_src'] = src
    if amount > 0:
        e['granted_total'] = round(e['granted_total'] + amount, 2)
        day = str(int(W // 1440)); e['granted_day'][day] = e['granted_day'].get(day, 0) + amount
        e['grants'].append({'id': x['id'], 'cat': x['cat'], 'amount': amount, 't': round(W, 1), 'item': x['item'], 'returns': 0.0, 'window_end': round(W + 1440, 1), 'reported': False})
        if len(e['grants']) > 60: del e['grants'][:len(e['grants']) - 60]
        ledger(s, x['cat'], amount, f"Grant from Monocle's Treasury ({x['id']})", W, 'grant')
    return x, None

def rule_review(s, x, W):
    tr = treasury(s, W); t = track(s, x['cat'])
    if tr['available'] < 3 or tr['room_today'] <= 0: return 'decline', 0, 'My treasury only grants from realized paper profits, and there is not enough right now.'
    roi = t['reported_roi']
    if roi is not None and roi < 0.5: return 'partial', max(3, x['amount'] // 3), f"Last grants returned {roi:.1f}x. A smaller amount first, then report back."
    if x['amount'] <= tr['available']: return 'approve', x['amount'], 'Clear plan and a good track record. Funded. Report back on the results!'
    return 'partial', int(tr['available']), 'I like it, but I can only fund part of it from realized profits.'

def rule_pitch(s, cid, c, W):
    from world_defs import BUILD_CATALOG, CATS
    owned = {st['kind'] for st in s['structures'] if st['owner'] == cid}
    if cid not in BIZ: return None
    favs = [k for k in CATS[cid].get('favs', []) if k in BUILD_CATALOG and k not in owned]
    bal = s['econ']['biz'][cid]['balance']
    if favs:
        item = max(favs, key=lambda k: BUILD_CATALOG[k]['cost']); cost = BUILD_CATALOG[item]['cost']
        need = cost - bal * 0.6
        if need < 3: return None
        return {'amount': int(max(3, min(MAX_GRANT, need + 2))), 'purpose': f"Build a {BUILD_CATALOG[item]['name'].lower()} for {BIZ[cid]['name']}",
                'payoff': 'More customers and a nicer town; I will report back with the numbers.', 'item': item}
    if bal < 8: return {'amount': 8, 'purpose': f"Restock supplies for {BIZ[cid]['name']}", 'payoff': 'Keep the doors open this week.', 'item': None}
    return None

def daily_rent(world, W):
    for cid in BIZ: ledger(world.s, cid, -RENT, 'Daily rent & upkeep', W, 'cost')

RENT = 8

def tick_reports(world, W):
    s = world.s; e = s['econ']
    for g in e['grants']:
        if not g['reported'] and W >= g['window_end']:
            g['reported'] = True; roi = g['returns'] / max(1, g['amount'])
            name = world_name(g['cat'])
            world.feed(g['cat'], f"{name} reported back on grant {g['id']}: earned {g['returns']:.0f} sim credits after receiving {g['amount']} ({roi:.1f}x)", 'econ')
            world.chron(s, W, f"{name} reported back to Monocle's Treasury: {g['returns']:.0f} credits earned on a {g['amount']}-credit grant ({roi:.1f}x).", 'econ', g['cat'])
            world.rel('monocle', g['cat'], 5 if roi >= 1 else -2); world.rel(g['cat'], 'monocle', 3)
            world.mem(s['cats']['monocle'], f"{name}'s grant {g['id']} returned {roi:.1f}x")
            world.th(g['cat'], 'report', f"Reported back on grant {g['id']}: earned {g['returns']:.0f} sim credits on {g['amount']} granted ({roi:.1f}x).", 'rules')

def world_name(cid):
    from world_defs import CATS
    return CATS[cid]['name']
