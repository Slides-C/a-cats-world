"""Team pivot meeting (MEM-48). Real AI only: every line comes from a cat's own brain (its own provider) with its own research notes.
Billed to a separate one-time ledger (not the $10/day team cap): <dir>/meeting_spend.json, hard stop $10 per cat counting its research spend.
Attached to Collab by attach(Collab). Never touches brain budget/pacing code."""
import os, re, json, time, threading, traceback

PER_CAT_CAP = 9.90
ORDER = ['sia', 'buzz', 'static', 'calico', 'fluff', 'orange', 'monocle']

MEET_RULES = (
    "\nThis is the one-time TEAM PIVOT MEETING. The team is trying to find where to pivot toward REAL income (so far: one $3.27 shop sale, clip views but no payouts, almost no reach on X). "
    "Speak from your own research notes and the real numbers; do not invent facts. Be concrete: a number, a name, a first step. Disagree politely when you see a real problem. "
    "Never use the words kill, profit, invest or guarantee: say 'stop rule' for a stop condition. No links. No stealth, proxy, fake-account or ban-evasion ideas. "
    "Anything that costs money is a REQUEST for the team to approve, never something we just do. Static only posts confirmed GTA clips and never promotes the shop; Buzz handles promotion.")
MEET_MONO = (" You are Monocle: write NO numbers, dollar amounts or percentages at all, and nothing about trading. Talk about teaching, education and sharing lessons about patience and learning from mistakes.")


def attach(C):
    # ------------------------------------------------------------------ low level
    def _mdir(self): return getattr(self, '_meet_dir', '/opt/cats-pivot-20261129')

    def _spend_path(self): return os.path.join(self._mdir(), 'meeting_spend.json')

    def _spent(self, cid):
        tot = 0.0
        try: tot += float(json.load(open(os.path.join(self._mdir(), 'spend_%s.json' % cid))).get('spent_usd') or 0)
        except Exception: pass
        try: tot += float((json.load(open(self._spend_path())).get('by_cat') or {}).get(cid) or 0)
        except Exception: pass
        return tot

    def _log_spend(self, cid, usd, prov, label, usage):
        with self.m:
            try: d = json.load(open(self._spend_path()))
            except Exception: d = {'by_cat': {}, 'calls': []}
            d['by_cat'][cid] = round(float(d['by_cat'].get(cid) or 0) + usd, 6)
            d['total_usd'] = round(sum(d['by_cat'].values()), 6)
            d['calls'].append({'cat': cid, 'provider': prov, 'label': label, 'usd': round(usd, 6), 'tokens': usage, 'ts_utc': time.strftime('%Y-%m-%d %H:%M:%S', time.gmtime())})
            json.dump(d, open(self._spend_path(), 'w'), indent=1)

    def _ask_out(self, cid, user, max_tokens=700, label='meeting'):
        """One JSON call on the cat's own provider, billed to the pivot ledger. None when blocked or failed."""
        b = self.brain
        if not b or b.killed(): return None
        if self._spent(cid) >= PER_CAT_CAP:
            self.log('meeting: HARD STOP, cat at $10', cid); return None
        import brain as BR
        prov = b._prov(cid)
        if not b._pkey(prov): return None
        from collab import SYS, SYS_MONO, NAMES
        sysm = SYS.format(name=NAMES[cid]) + MEET_RULES + (SYS_MONO + MEET_MONO if cid == 'monocle' else '')
        if prov == 'claude': max_tokens = max(max_tokens, 1200)
        body = {'model': b._pmodel(prov), 'messages': [{'role': 'system', 'content': sysm}, {'role': 'user', 'content': user}],
                'response_format': {'type': 'json_object'}, 'max_tokens': int(max_tokens), 'temperature': 0.6}
        gap = time.time() - self.last_call
        if gap < 3: time.sleep(3 - gap)
        self.last_call = time.time()
        r = None
        for attempt in range(2):
            try:
                r = b._post(body) if prov == 'xai' else b._post_alt(body, prov); break
            except Exception as e:
                self.log('meeting: call failed', cid, prov, type(e).__name__, str(e)[:120])
                if attempt == 0 and prov == 'claude' and 'empty reply' in str(e).lower(): body['max_tokens'] = 2400; continue
                time.sleep(8) if attempt == 0 else None
        if not r: return None
        u = r.get('usage') or {}
        pin = int(u.get('prompt_tokens', 0)); pout = int(u.get('completion_tokens', 0)); cached = int((u.get('prompt_tokens_details') or {}).get('cached_tokens', 0) or 0)
        try: usd = b._usd(prov, pin, cached, pout)
        except Exception: usd = (pin * 3e-6 + pout * 10e-6)
        self._log_spend(cid, usd, prov, label, {'in': pin, 'out': pout})
        try:
            txt = r['choices'][0]['message']['content']; m = re.search(r'\{.*\}', txt, re.S)
            try: raw = json.loads(m.group(0) if m else txt)
            except Exception: raw = BR.repair_json(txt)
            return raw if isinstance(raw, dict) else None
        except Exception: return None

    def _mfield(self, cid, v, n):
        if isinstance(v, (list, tuple)): v = '; '.join(str(x) for x in v)
        if isinstance(v, dict): v = '; '.join('%s' % x for x in v.values())
        if not v: return None
        return self._clean(cid, str(v), n)

    def _digest(self, cid):
        try: t = open(os.path.join(self._mdir(), 'raw_%s.md' % cid)).read()
        except Exception: return ''
        t = t.split('## Cited sources')[0]
        p1, _, p2 = t.partition('## Pass 2')
        def tail(x, n):
            i = x.rfind('FINAL SUMMARY')
            return x[i:i + n] if i >= 0 else x[-n:]
        return (tail(p1, 2200) + ('\n--- after the audit pass ---\n' + p2.strip()[:2400] if p2.strip() else ''))[:5200]

    # ------------------------------------------------------------------ the meeting
    def _meeting_ready(self, d):
        return all(os.path.exists(os.path.join(d, 'raw_%s.md' % c)) for c in ORDER)

    def _ask_field_retry(self, cid, user, need, max_tokens, label):
        """Ask; if a needed field gets dropped by the text filter, ask once more with a reminder."""
        for attempt in range(2):
            out = self._ask_out(cid, user + ('' if attempt == 0 else "\nIMPORTANT: your last answer used a word the public filter blocks. Rephrase without these words: kill, profit, invest, guarantee, trading, token, coin, crypto, wallet, and no links or numbers-with-$ signs for Monocle."), max_tokens, label)
            if out and all(out.get(k) for k in need): 
                return out
        return out

    def run_meeting(self, d, force=False):
        from collab import NAMES
        w = self.w; mid = os.path.basename(d.rstrip('/'))
        if any(m.get('id') == mid for m in self.st.get('meetings', [])) and not force: return
        self._meet_dir = d
        self.log('meeting: start', mid)
        cats = [c for c in ORDER]
        dig = {c: self._digest(c) for c in cats}
        rec = {'id': mid, 'ts': int(time.time()), 'rounds': {}, 'models': {}}
        for c in cats: rec['models'][c] = self.brain._prov(c)
        with w.lock: bases = {c: self.ctx(c, with_team=False) for c in cats}
        # --- round 1: findings
        pp = os.path.join(d, 'meeting_partial.json')
        try: part = json.load(open(pp))
        except Exception: part = {}
        r1 = dict(part.get('r1') or {}); had1 = bool(r1)
        for c in cats:
            if had1: break
            user = ("CONTEXT: " + json.dumps(bases[c], ensure_ascii=False) + "\nYOUR RESEARCH NOTES (from your own deep research):\n" + dig[c] +
                    "\nTASK: report to the team meeting. Give your single most useful finding, the one move you propose the team makes (who should do it), what you need from a teammate, and your stop rule for it.\n"
                    "JSON: {\"finding\":\"<=260 chars, concrete\",\"proposal\":\"<=220 chars, one move with a first step\",\"needs\":\"<=150 chars: what you need and from whom\",\"stop_rule\":\"<=150 chars: when we stop it\"}")
            out = self._ask_field_retry(c, user, ['finding', 'proposal'], 700, 'r1')
            if not out: self.log('meeting: no round1 from', c); continue
            item = {'finding': self._mfield(c, out.get('finding'), 300), 'proposal': self._mfield(c, out.get('proposal'), 260),
                    'needs': self._mfield(c, out.get('needs'), 180), 'stop_rule': self._mfield(c, out.get('stop_rule'), 180)}
            if not item['finding'] and not item['proposal']: continue
            r1[c] = item
            with w.lock, self.m:
                if item['finding']: w.th(c, 'chat', "Team meeting, my finding: " + item['finding'], 'ai', to='all', kind='meeting')
                if item['proposal']: w.th(c, 'chat', "Team meeting, I propose: " + item['proposal'], 'ai', to='all', kind='meeting')
                self.st.setdefault('meetings_live', {})[mid] = {'r1': r1}; self._save()
        rec['rounds']['findings'] = r1
        part['r1'] = r1; json.dump(part, open(pp, 'w'))
        if len(r1) < 4: self.log('meeting: too few findings', len(r1)); return
        pub1 = json.dumps({NAMES[c]: v for c, v in r1.items()}, ensure_ascii=False)
        # --- round 2: debate
        r2 = dict(part.get('r2') or {})
        for c in cats:
            if c not in r1 or part.get('r2'): continue
            user = ("CONTEXT: " + json.dumps(bases[c], ensure_ascii=False) + "\nWHAT EVERYONE SAID IN ROUND 1: " + pub1 +
                    "\nTASK: debate. Which teammate's proposal do you back most and why (it must fit real numbers)? Challenge ONE proposal (even your own) that looks weak, risky or too slow, naming the cat. Say what you will change in your own plan after hearing the others.\n"
                    "JSON: {\"back\":\"<=170 chars: cat name + why\",\"challenge\":\"<=210 chars: cat name + the real problem\",\"change\":\"<=170 chars: what you change in your plan\"}")
            out = self._ask_field_retry(c, user, ['back', 'challenge'], 650, 'r2')
            if not out: continue
            item = {'back': self._mfield(c, out.get('back'), 200), 'challenge': self._mfield(c, out.get('challenge'), 240), 'change': self._mfield(c, out.get('change'), 200)}
            if not any(item.values()): continue
            r2[c] = item
            with w.lock, self.m:
                for k, lab in (('back', 'I back'), ('challenge', 'My challenge'), ('change', 'I will change')):
                    if item[k]: w.th(c, 'chat', "Team meeting, %s: %s" % (lab, item[k]), 'ai', to='all', kind='meeting')
        rec['rounds']['debate'] = r2
        part['r2'] = r2; json.dump(part, open(pp, 'w'))
        # --- round 3: the plan (Ava drafts, everyone answers, Ava finalizes)
        pub2 = json.dumps({NAMES[c]: v for c, v in r2.items()}, ensure_ascii=False)
        schema = ("JSON: {\"summary\":\"<=320 chars: the joint plan in plain words\","
                  "\"jobs\":[{\"owner\":\"<cat id: sia|buzz|static|calico|fluff|orange|monocle>\",\"what\":\"<=170 chars\",\"experiment\":\"<=190 chars: what we test, with a number to hit\",\"days\":<int 1-30>,\"stop_rule\":\"<=150 chars\"}],"
                  "\"stop_doing\":\"<=200 chars\",\"asks\":[{\"ask\":\"<=140 chars\",\"usd\":<number or 0>}]}  Give exactly one job per cat (7 jobs). Use ids sia, buzz, static, calico, fluff, orange, monocle for owner.")
        user = ("CONTEXT: " + json.dumps(bases['sia'], ensure_ascii=False) + "\nROUND 1: " + pub1 + "\nROUND 2: " + pub2 +
                "\nTASK: you are the meeting's note-taker. Merge it into ONE joint plan for the next 2 weeks: who does what, the experiment with a number to hit, and a stop rule per job. Prefer ideas several cats backed, "
                "respect the challenges, keep Static GTA-only with no shop promo, keep Buzz on promotion, keep Monocle on teaching/education (no trading talk). Money requests go in asks (the team approves them). " + schema)
        raw_plan = self._ask_out('sia', user, 6000, 'plan')
        plan = self._norm_plan(raw_plan)
        if not plan:
            self.log('meeting: no plan; raw=', json.dumps(raw_plan, ensure_ascii=False)[:700] if raw_plan else None); return
        acc = {}
        pj = json.dumps(plan, ensure_ascii=False)
        for c in cats:
            if c == 'sia': continue
            mine = [j for j in plan['jobs'] if j['owner'] == c]
            user = ("CONTEXT: " + json.dumps(bases[c], ensure_ascii=False) + "\nTHE DRAFT PLAN: " + pj + "\nYOUR JOB IN IT: " + json.dumps(mine, ensure_ascii=False) +
                    "\nTASK: accept or amend. If your job is wrong for your strengths or real tools, say how to fix it.\nJSON: {\"accept\":true|false,\"say\":\"<=150 chars to the team\",\"amend\":\"<=190 chars: the exact change you want, or empty\"}")
            out = self._ask_out(c, user, 450, 'accept')
            if not out: continue
            a = {'accept': bool(out.get('accept')) if not isinstance(out.get('accept'), str) else out['accept'].lower().startswith('t'),
                 'say': self._mfield(c, out.get('say'), 180), 'amend': self._mfield(c, out.get('amend'), 220)}
            acc[c] = a
            with w.lock, self.m:
                if a['say']: w.th(c, 'chat', "Team meeting, on the plan: " + a['say'], 'ai', to='all', kind='meeting')
        rec['rounds']['accept'] = acc
        amends = {NAMES[c]: a['amend'] for c, a in acc.items() if a.get('amend')}
        if amends:
            user = ("CONTEXT: " + json.dumps(bases['sia'], ensure_ascii=False) + "\nYOUR DRAFT: " + pj + "\nTEAMMATE AMENDMENTS: " + json.dumps(amends, ensure_ascii=False) +
                    "\nTASK: produce the FINAL plan, applying amendments that make sense and keeping the rest. " + schema)
            fin = self._norm_plan(self._ask_out('sia', user, 6000, 'plan_final'))
            if fin: plan = fin
        have = {j['owner'] for j in plan['jobs']}
        for c in cats:   # a cat the note-taker skipped keeps its own proposal as its job
            it = r1.get(c)
            if c not in have and it and it.get('proposal'):
                plan['jobs'].append({'owner': c, 'what': it['proposal'], 'experiment': (it.get('finding') or it['proposal'])[:220], 'days': 14, 'stop_rule': it.get('stop_rule') or ''})
        rec['plan'] = plan
        self._apply_plan(rec, plan, acc)
        with self.m:
            self.st['meetings'] = [m for m in self.st.get('meetings', []) if m.get('id') != rec['id']]
            self.st.setdefault('meetings', []).append(rec); del self.st['meetings'][:-5]
            self.st.get('meetings_live', {}).pop(mid, None); self._save()
        try: json.dump(rec, open(os.path.join(d, 'meeting_record.json'), 'w'), indent=1, ensure_ascii=False)
        except Exception: pass
        self.log('meeting: done', mid)

    def _norm_plan(self, p):
        if not isinstance(p, dict): return None
        jobs = []
        seen = set()
        for j in (p.get('jobs') or []):
            if not isinstance(j, dict): continue
            o = self._cid(j.get('owner'))
            if not o or o in seen: self.log('meeting: job skipped owner', j.get('owner')); continue
            what = self._mfield(o, j.get('what'), 190); exp = self._mfield(o, j.get('experiment'), 220); stop = self._mfield(o, j.get('stop_rule') or j.get('kill_criterion'), 170)
            if not what or not exp: self.log('meeting: job dropped', o, bool(what), bool(exp), str(j.get('what'))[:60], '|', str(j.get('experiment'))[:80]); continue
            try: days = max(1, min(30, int(j.get('days') or 14)))
            except Exception: days = 14
            jobs.append({'owner': o, 'what': what, 'experiment': exp, 'days': days, 'stop_rule': stop or ''}); seen.add(o)
        if len(jobs) < 4: return None
        summ = self._mfield('sia', p.get('summary'), 360)
        asks = []
        for a in (p.get('asks') or []):
            if isinstance(a, dict) and a.get('ask'):
                t = self._mfield('sia', a['ask'], 160)
                try: u = float(a.get('usd') or 0)
                except Exception: u = 0.0
                if t: asks.append({'ask': t, 'usd': round(u, 2)})
        return {'summary': summ or '', 'jobs': jobs, 'stop_doing': self._mfield('sia', p.get('stop_doing'), 220) or '', 'asks': asks[:6]}

    def _apply_plan(self, rec, plan, acc):
        from collab import NAMES
        w = self.w; now = time.time()
        with w.lock, self.m:
            if plan['summary']:
                w.th('sia', 'strategy', "Team plan agreed: " + plan['summary'], 'ai', kind='strategy', verdict='team')
                w.feed('sia', "The team meeting agreed a joint plan: " + plan['summary'][:220], 'goal', 'ai')
                try: w.chron(w.s, w.s['W'], "Team meeting: " + plan['summary'][:200], 'event', 'sia')
                except Exception as e: self.log('meeting: chron', type(e).__name__)
            for j in plan['jobs']:
                c = j['owner']
                line = "%s's job: %s. Test: %s%s" % (NAMES[c], j['what'], j['experiment'], (". Stop rule: " + j['stop_rule']) if j['stop_rule'] else '')
                w.th(c, 'strategy', line[:600], 'ai', kind='strategy', verdict='team')
                try: w.add_cat_lesson(c, ("Team plan, my job: %s. Test: %s" % (j['what'], j['experiment']))[:230], 'ai', kind='strategy')
                except Exception as e: self.log('meeting: lesson', type(e).__name__)
                st = self.st['strategies'].get(c)
                if st:
                    st['test'] = j['experiment'][:280]; st['team_job'] = {'what': j['what'], 'days': j['days'], 'stop_rule': j['stop_rule'], 'since': now}
                    st['reviewed'] = now
            # every cat takes one lesson away from the others' findings
            for c, r in (rec['rounds'].get('debate') or {}).items():
                if r.get('change'):
                    try: w.add_cat_lesson(c, "After the meeting: " + r['change'], 'ai', kind='shared')
                    except Exception: pass
            self.st['team_plan'] = {'id': rec['id'], 'ts': int(now), 'summary': plan['summary'], 'jobs': {j['owner']: j for j in plan['jobs']}, 'stop_doing': plan['stop_doing']}
            self._save()
        # speech bubbles for cats that are awake (short)
        with w.lock:
            for j in plan['jobs']:
                c = w.s['cats'][j['owner']]
                try:
                    from collab import _bubble
                    if w.awake(c) and self._public_ok(j['owner'], j['what']): w.event(c, 'say', say=_bubble("My job: " + j['what']))
                except Exception: pass

    def team_brief(self, cid):
        tp = (self.st.get('team_plan') or {})
        if not tp: return None
        j = (tp.get('jobs') or {}).get(cid)
        out = {'plan': (tp.get('summary') or '')[:260]}
        if j: out['your_job'] = ("%s | test: %s | stop rule: %s" % (j['what'], j['experiment'], j.get('stop_rule') or 'n/a'))[:340]
        return out

    for f in (_mdir, _spend_path, _spent, _log_spend, _ask_out, _mfield, _digest, _meeting_ready, _ask_field_retry, run_meeting, _norm_plan, _apply_plan, team_brief):
        setattr(C, f.__name__, f)
