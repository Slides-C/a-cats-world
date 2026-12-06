"""Cat-to-cat collaboration (29 Nov 2026).
Real AI-to-AI conversations and named strategies for the seven cats. Everything a cat says here comes from that cat's own AI
(brain.side_call, billed to its own slice inside the one team cap). No canned text: when the AI is unavailable, over its slice, or the
daily budget is paced out, nothing happens and the cats stay quiet.

What it does
  * on_chat(): when one cat walks over and says something (existing chat/invite action) the listener's own AI answers with its real
    context (role, goal, results, strategy, tips); the asker's AI then takes a lesson away. Short, cheap, 2-3 small calls.
  * run_forever(): a slow background loop. Each cat gets a named strategy (start), reviews it every few hours against real results
    (keep / adapt / switch), and now and then reaches out to a teammate (ask / share / propose), meeting them in town when free.
  * brief(): a short block added to every cat's normal decision so tips from teammates and its own strategy flow into its choices.
Monocle: nothing here is a rule for him. His trading specifics (sizes, entries, exits, setup names, numbers) never
leave the box: his public lines are dropped when they would reveal anything."""
import json, os, re, traceback, time, threading, random, datetime

ROLE = {
 'monocle': "Monocle: black cat who PAPER trades with practice money only and studies how to stay disciplined and patient.",
 'sia': "Ava: Siamese cat, the team's planner and stargazer. Records calm sleep stories and keeps the plan toward the team's real revenue goal.",
 'buzz': "Buzz: tuxedo cat, the town's marketer. Posts about the shop and the town on X, Pinterest, the newsletter and cat reels on TikTok and Instagram.",
 'static': "Static: gray cat who cuts GTA VI clips from creators' streams for paid clipping campaigns (paid per 1,000 views). His accounts post GTA clips only, never shop promos.",
 'calico': "Calico: calico cat who looks after the Etsy shop listings and plans kids' activities and printables.",
 'fluff': "Fluff: white cat artist who paints art, coloring pages and posters for the Etsy and Gumroad shops.",
 'orange': "Orange: orange tabby who makes digital downloads (planners, wallpapers, stickers, zines) and writes the town's letter.",
}
FOCUS = {
 'static': "Static posts fewer, stronger GTA clips that open on the payoff, with hooks that name the streamer and the moment. Most clips earn only a few views; one clip breaking out is what pays.",
 'buzz': "Besides the newsletter and pins, Buzz makes short cat reels and memes that put the cats into current trends, learning which trends fit the cats.",
 'monocle': "Your strategy is about HOW you practice paper trading with discipline: when to wait, when to act, how you review. Describe it in plain words only. It is a note to yourself, never a rule.",
}
NAMES = {'monocle': 'Monocle', 'sia': 'Ava', 'buzz': 'Buzz', 'static': 'Static', 'calico': 'Calico', 'fluff': 'Fluff', 'orange': 'Orange'}
ALIAS = {'ava': 'sia', 'sia': 'sia'}
# poses where a cat can stroll over for a chat without dropping something important
LIGHT = {'wander', 'fountain', 'wallet', 'music', 'terminal', 'read', 'enjoy', 'watch', 'dance'}
KINDS = ('ask', 'share', 'propose')

REVIEW_EVERY_S = 7 * 3600        # strategy review per cat
OUTREACH_GAP_S = 25 * 60         # one proactive message across the whole town
OUTREACH_PER_CAT_DAY = 2
OUTREACH_DAY = 10
REPLY_DAY = 30
REVIEW_DAY_PER_CAT = 3
CALL_GAP_S = 25                  # between any two collab AI calls

SYS = ("You are {name}, one of seven AI cats who together run one online business in 'A Cats World', a cozy cartoon town people watch live. "
       "Reply with ONE JSON object and nothing else.\n"
       "Rules: US English. Warm, short, a little playful, PG, a cat in a children's cartoon but talking about REAL work. Everything you write is public. "
       "Never mention an owner, boss or any person behind the town (say 'the team'). Never mention crypto, coins, tokens, launches, wallets or prices, and never give financial advice. "
       "Never invent numbers or results: use only facts in the context. No links, hashtags or emojis. Avoid the words profit, invest and guarantee. Never mention field names from the context (like what_is_true_now). Say the name Ava, never Sia.\n"
       "Team rules: Static posts confirmed GTA clips only and never promotes the shop. Buzz handles all promotion. The team's goal is real income from our shop, clips and posts.\n"
       "Real collaboration means: ask a teammate for something you truly need, hand over a lesson that helps THEIR work, or propose a small joint project with a clear first step.")
SYS_MONO = (" You are Monocle and your trades are practice money only. NEVER reveal or hint at trade sizes, entries, exits, setup or indicator names, "
            "or any number about your trading. You may share general discipline lessons in plain words (patience, skipping unclear moments, reviewing every loss). These are habits, not rules.")

def _now(): return time.time()
def now_age(p):
    try: return time.time() - os.path.getmtime(p)
    except Exception: return 1e9
def _utc_day(): return datetime.datetime.utcnow().strftime('%Y-%m-%d')

def _bubble(t, n=68):
    t = ' '.join(str(t or '').split())
    if len(t) <= n: return t
    cut = t[:n - 1]; sp = cut.rfind(' ')
    return (cut[:sp] if sp > n * 0.5 else cut).rstrip(' ,;:-') + '…'


class Collab:
    def __init__(self, world, brain, data_dir, log):
        self.w = world; self.brain = brain; self.data = data_dir; self.log = log
        self.path = os.path.join(data_dir, 'collab.json')
        self.force_path = os.path.join(data_dir, 'collab_force.json')
        self.m = threading.RLock()
        self.busy = set(); self.last_call = 0.0; self.last_outreach = 0.0; self.fail_until = {}
        self.st = self._load()

    # ---------------- state ----------------
    def _load(self):
        try: st = json.load(open(self.path))
        except Exception: st = {}
        st.setdefault('strategies', {}); st.setdefault('threads', []); st.setdefault('shared', []); st.setdefault('day', {}); st.setdefault('ver', 1)
        return st

    def _save(self):
        try:
            tmp = self.path + '.tmp'
            with open(tmp, 'w') as f: json.dump(self.st, f, ensure_ascii=False)
            os.replace(tmp, self.path)
        except Exception as e: self.log('collab: save failed', repr(e)[:100])

    def _day(self):
        d = _utc_day(); D = self.st['day'].setdefault(d, {'outreach': 0, 'replies': 0, 'reviews': {}, 'sent': {}, 'calls': 0, 'usd0': None})
        for k in sorted(self.st['day'])[:-5]: del self.st['day'][k]
        return D

    # ---------------- safety / text ----------------
    def _public_ok(self, cid, text):
        """Monocle's words must never carry trading specifics. Everyone else is checked by the brain's own text filter."""
        if cid != 'monocle' or not text: return True
        # Conservative public check for Monocle: no numbers and no trading vocabulary at all.
        if re.search(r'\d', text): return False
        if re.search(r'\b(long|short|longs|shorts|entry|entries|exit|stop|target|size|leverage|setup|indicators?|ema|rsi|macd|bollinger|momentum|breakout|reversion|candles?|funding|perps?|position)\b', text, re.I): return False
        return True

    @staticmethod
    def _fit(t, n):
        if len(t) <= n: return t
        cut = t[:n]
        i = max(cut.rfind('. '), cut.rfind('! '), cut.rfind('? '))
        if i > n * 0.45: return cut[:i + 1]
        sp = cut.rfind(' ')
        return (cut[:sp] if sp > n * 0.5 else cut).rstrip(' ,;:-') + '…'

    def _clean(self, cid, s, n):
        from brain import safe_text
        t = safe_text(s, 500, cid)
        if not t: return None
        t = self._fit(t, n)
        t = re.sub(r'#\w+', '', t).strip()
        if not t or not self._public_ok(cid, t): return None
        return t

    def _cid(self, v):
        if not isinstance(v, str): return None
        v = v.strip().lower()
        v = ALIAS.get(v, v)
        return v if v in NAMES else None

    # ---------------- context ----------------
    def _results(self, cid, c, n=4):
        if cid == 'monocle':
            desk = getattr(self.w, 'desk', None)   # the private paper desk shares only plain-English results
            try: return [str((desk.public(self.w) or {}).get('note') or '')[:170]] if desk else []
            except Exception: return []
        return [x['text'][:170] for x in (c.get('lessons') or []) if x.get('kind') == 'result'][-n:]

    def _builds(self):
        try:
            if _now() - getattr(self, '_bt', 0) > 600:
                d = json.load(open(os.path.join(self.data, 'cat_build_research_20261128.json'))).get('cats') or {}
                self._bv = {k: str(((v or {}).get('result') or {}).get('build') or '') for k, v in d.items()}; self._bt = _now()
            return self._bv
        except Exception: return {}

    def _public_strategy(self, cid):
        s = (self.st['strategies'] or {}).get(cid)
        if not s: return None
        if s.get('private') or cid == 'monocle':   # Monocle's own words about his approach never go public
            return {'name': s.get('public_name') or 'Patience first', 'plain': s.get('public_plain') or 'Waits for a clear picture, skips unclear moments and reviews every practice trade.', 'test': ''}
        return {'name': s.get('name'), 'plain': s.get('plain'), 'test': s.get('test')}

    def _tips_for(self, cid, n=3):
        out = []
        for x in reversed(self.st['shared']):
            if x.get('to') in (cid, 'all') and x.get('from') != cid:
                out.append("%s: %s" % (NAMES.get(x['from'], x['from']), x['text']))
                if len(out) >= n: break
        return out

    def _talk_for(self, cid, n=3):
        out = []
        for th in reversed(self.st['threads']):
            if cid in (th.get('a'), th.get('b')):
                out.append(' / '.join("%s: %s" % (NAMES.get(l['who'], l['who']), l['text']) for l in th['lines'][:3])[:260])
                if len(out) >= n: break
        return out

    def ctx(self, cid, with_team=True):
        """Compact real context for one cat. Caller must hold world.lock."""
        w = self.w; s = w.s; c = s['cats'][cid]
        d = {'you': ROLE[cid], 'goal': (c.get('goal') or '')[:140], 'right_now': w.label(c)[:60],
             'my_real_results': self._results(cid, c),
             'my_recent_lessons': [x['text'][:150] for x in (c.get('lessons') or []) if x.get('kind') != 'result' and x.get('src') == 'ai'][-3:]}
        bl = self._builds().get(cid) if cid != 'monocle' else None
        if bl: d['my_current_build'] = bl[:170]
        if cid in FOCUS: d['what_is_true_now'] = FOCUS[cid]
        if cid != 'monocle':
            try:
                from real_jobs import TOOLS as _T
                if _T.get(cid): d['tools_I_really_have'] = _T[cid][:230]
            except Exception: pass
        st = self.st['strategies'].get(cid)
        if st: d['my_strategy'] = {'name': st.get('name'), 'plain': st.get('plain'), 'current_test': st.get('test'), 'running_for_hours': round((_now() - st.get('since', _now())) / 3600, 1)}
        if cid in (s.get('econ', {}).get('biz') or {}):
            b = s['econ']['biz'][cid]; d['my_business'] = {'name': b.get('name'), 'what': str(b.get('desc'))[:100]}
        if with_team:
            team = {}
            for o in NAMES:
                if o == cid: continue
                oc = s['cats'][o]; ps = self._public_strategy(o)
                team[NAMES[o]] = {'id': o, 'strategy': (ps['name'] + ': ' + (ps['plain'] or '')[:90]) if ps else 'none yet', 'doing': w.label(oc)[:50],
                                  'awake': bool(w.awake(oc)), 'friendship': int((c['rel'].get(o) or {}).get('score', 0))}
            d['teammates'] = team
        t = self._tips_for(cid)
        if t: d['tips_for_me'] = t
        tk = self._talk_for(cid)
        if tk: d['recent_talk'] = tk
        return d

    def brief(self, cid):
        """A short block for the cat's normal decision (called inside observe, world.lock held)."""
        try:
            st = self.st['strategies'].get(cid); out = {}
            if st: out['my_strategy'] = ("%s: %s" % (st.get('name'), st.get('plain')))[:200] + ((" | testing: " + st['test'])[:150] if st.get('test') else '')
            t = self._tips_for(cid, 3)
            if t: out['tips_from_teammates'] = [x[:170] for x in t]
            tk = [x[:190] for x in self._talk_for(cid, 1)]
            if tk: out['recent_talks'] = tk
            ts = {NAMES[o]: (self._public_strategy(o) or {}).get('name') for o in NAMES if o != cid and self._public_strategy(o)}
            if ts: out['teammates_strategies'] = ts
            try:
                tb = self.team_brief(cid)
                if tb: out['team_plan'] = tb
            except Exception: pass
            out['how'] = ("Your named strategy is your own plan to test, not a rule; adapt it when real results say so. When you chat or invite, bring something real: a question you need answered, "
                          "a lesson that helps their work, or a small joint idea. Use teammate tips when they fit your plan.")
            if cid == 'monocle': out['how'] += " Never share trading specifics; general discipline lessons only."
            return out
        except Exception as e:
            self.log('collab: brief', type(e).__name__); return None

    # ---------------- AI call helper ----------------
    def _ask(self, cid, user, max_tokens=420, kind='collab'):
        """One short JSON call as this cat. Returns dict or None (quiet when the AI is unavailable or over its slice)."""
        b = self.brain
        if not b or not hasattr(b, 'side_call'): return None
        sysm = SYS.format(name=NAMES[cid]) + (SYS_MONO if cid == 'monocle' else '')
        gap = _now() - self.last_call
        if gap < 4: time.sleep(4 - gap)
        self.last_call = _now()
        try:
            out = b.side_call(cid, [{'role': 'system', 'content': sysm}, {'role': 'user', 'content': user}], max_tokens=max_tokens, kind=kind)
        except Exception as e:
            self.log('collab: ai call failed', cid, type(e).__name__); return None
        with self.m:
            self._day()['calls'] = self._day().get('calls', 0) + (1 if out else 0)
        return out if isinstance(out, dict) else None

    # ---------------- strategy ----------------
    def _review(self, cid):
        w = self.w
        with w.lock:
            if not w.awake(w.s['cats'][cid]) and cid != 'monocle': pass
            cx = self.ctx(cid); st = self.st['strategies'].get(cid)
            others = {o: self.st['strategies'][o]['name'] for o in self.st['strategies'] if o != cid}
        if st:
            cx['results_when_this_test_started'] = (st.get('baseline') or [])[:4]
            task = ("TASK: review your strategy. Compare my_real_results now with results_when_this_test_started and judge honestly from real facts only; "
                    "if nothing has changed yet say it is too early. Decide a verdict: keep (carry on with the same test), adapt (same idea, a new twist) or switch (a different strategy). "
                    "Use tips_for_me if they help. If adapting or switching give the new name; if keeping repeat the same name.")
            verd = 'keep|adapt|switch'
        else:
            task = ("TASK: you have no named strategy yet. (Your strategy must be about your own part of the business in what_is_true_now / my_real_results / my_current_build, not about teammates' work.) Invent ONE distinct, named strategy (2 to 4 word name) for your own part of the business that you will test over the next hours. "
                    "It must be different from teammates' strategies: " + json.dumps(others) + ". Say in plain words what you do and why, and the first concrete test and how you will judge it from real results. A test must use things you really can do (tools_I_really_have, your real posting or clipping), never pretend actions.")
            verd = 'start'
        user = ("CONTEXT: " + json.dumps(cx, ensure_ascii=False) + "\n" + task +
                "\nJSON: {\"verdict\":\"" + verd + "\",\"name\":\"<=30 chars\",\"plain\":\"one or two complete sentences, under 200 chars: what I do and why it should work\",\"test\":\"one complete sentence, under 180 chars: the next concrete test and how I will judge it from real results\",\"learned\":\"one complete sentence, under 170 chars: what I learned from my results or from teammates (empty if nothing yet)\"}")
        out = self._ask(cid, user, 520, 'collab_strategy')
        if not out: return False
        v = str(out.get('verdict') or '').lower()
        name = self._clean(cid, out.get('name'), 32); plain = self._clean(cid, out.get('plain'), 320)
        test = self._clean(cid, out.get('test'), 280); learned = self._clean(cid, out.get('learned'), 200) if out.get('learned') else None
        private_flag = False
        if cid == 'monocle':
            # his words would reveal trading specifics: keep them private, show a neutral public line
            raw_name = str(out.get('name') or '')[:32]; raw_plain = str(out.get('plain') or '')[:320]; raw_test = str(out.get('test') or '')[:280]
            if raw_name and raw_plain:
                name, plain, test = raw_name, raw_plain, raw_test; private_flag = True
        if not st:
            if not (name and plain): return False
            if any((n or '').lower() == name.lower() for n in others.values()): self.log('collab: duplicate strategy name', cid, name); return False
        elif v in ('adapt', 'switch'):
            if not (name and plain): return False
            if any((n or '').lower() == name.lower() for n in others.values()): return False
        with w.lock, self.m:
            cur = self.st['strategies'].get(cid)
            c = w.s['cats'][cid]
            changed = (not cur) or v in ('adapt', 'switch')
            if changed:
                rec = {'name': name, 'plain': plain, 'test': test or (cur or {}).get('test') or '', 'since': _now(), 'baseline': self._results(cid, c, 4),
                       'private': private_flag, 'hist': ((cur or {}).get('hist') or [])[-8:]}
                if cur: rec['hist'].append({'ts': int(_now()), 'from': cur.get('name'), 'verdict': v})
                if private_flag or cid == 'monocle':
                    private_flag = True; rec['private'] = True; rec['public_name'] = 'Patience first'; rec['public_plain'] = 'Waits for a clear picture, skips unclear moments and reviews every practice trade.'
                self.st['strategies'][cid] = rec
                label = {'start': 'My strategy', 'adapt': 'I adapted my strategy', 'switch': 'I switched strategies'}.get(v if cur else 'start', 'My strategy')
                if private_flag: pub = "%s: %s. %s" % (label, rec['public_name'], rec['public_plain'])
                else: pub = "%s: %s. %s%s" % (label, name, plain, (" Next test: " + rec['test']) if rec['test'] else '')
                w.th(cid, 'strategy', pub[:600], 'ai', kind='strategy', verdict=v if cur else 'start', strategy=None if cid == 'monocle' else name)
                w.feed(cid, "%s picked a strategy: %s" % (NAMES[cid], (rec['public_name'] if private_flag else name)), 'goal', 'ai')
            else:
                if test: cur['test'] = test
                if learned and not private_flag:
                    w.th(cid, 'strategy', ("Still using %s: %s" % (cur.get('name'), learned))[:600], 'ai', kind='strategy', verdict='keep')
            cur = self.st['strategies'][cid]; cur['reviewed'] = _now()
            D = self._day(); D['reviews'][cid] = D['reviews'].get(cid, 0) + 1
            if learned:
                try: w.add_cat_lesson(cid, learned, 'ai', kind='strategy')
                except Exception as e: self.log('collab: lesson', type(e).__name__)
            self._save()
        self.log('collab: strategy', cid, v, (name or '')[:40])
        return True

    # ---------------- conversations ----------------
    def _deliver_line(self, speaker, listener, text, kind=None, bubble=True):
        """Show one line in town: the speech bubble, the feed, short memories, a tiny friendship bump. Caller holds world.lock."""
        w = self.w; s = w.s; c = s['cats'][speaker]; o = s['cats'][listener]
        if bubble and self._public_ok(speaker, text): w.event(c, 'say', say=_bubble(text))
        if self._public_ok(speaker, text): w.feed(speaker, "%s to %s: “%s”" % (NAMES[speaker], NAMES[listener], text), 'say', 'ai')
        w.mem(c, "I told %s: \"%s\"" % (NAMES[listener], text[:90])); w.mem(o, "%s said to me: \"%s\"" % (NAMES[speaker], text[:90]))
        w.rel(speaker, listener, 2); w.rel(listener, speaker, 2)

    def _record(self, cid, to, text, kind):
        if self._public_ok(cid, text):
            self.w.th(cid, 'chat', "To %s: “%s”" % (NAMES[to], text), 'ai', to=to, kind=kind or 'chat')

    def on_chat(self, sender, listener, line, kind=None):
        """Called (world.lock held) when a cat arrives next to a teammate and speaks. Spawns the reply on a worker thread."""
        if not line or listener == sender: return
        key = (sender, listener)
        with self.m:
            if key in self.busy: return
            D = self._day()
            if D['replies'] >= REPLY_DAY: return
            self.busy.add(key)
        h = self.w.s['cats'][listener].get('heard')
        if isinstance(h, dict): h['collab'] = True      # the town loop waits for the cheap reply instead of a full decision
        threading.Thread(target=self._exchange, args=(sender, listener, line, kind), daemon=True).start()

    def _exchange(self, sender, listener, line, kind):
        w = self.w; ok = False
        try:
            if not kind: kind = 'chat'
            with w.lock:
                cx = self.ctx(listener)
                invited = bool(((w.s['cats'][listener].get('heard') or {}).get('text') or '').startswith('(invite'))
            user = ("CONTEXT: " + json.dumps(cx, ensure_ascii=False) + "\n" + NAMES[sender] + " (" + sender + ") walked over and told you (" + kind + "): \"" + line[:200] + "\"\n"
                    "TASK: answer " + NAMES[sender] + " as yourself, grounded in your real context. Be useful, not just polite: answer the question, react to the lesson with what you will do, or say yes/no to the idea with a concrete first step. "
                    "If you truly learned something worth keeping, put it in learned. If you would take a next step together, put it in commit.\n"
                    "JSON: {\"say\":\"<=110 chars, one or two short sentences spoken to " + NAMES[sender] + "\",\"learned\":\"<=150 chars or empty\",\"commit\":\"<=110 chars or empty\"}")
            out = self._ask(listener, user, 330, 'collab_reply')
            if not out: return
            say = self._clean(listener, out.get('say'), 130)
            if not say: return
            learned = self._clean(listener, out.get('learned'), 200) if out.get('learned') else None
            commit = self._clean(listener, out.get('commit'), 130) if out.get('commit') else None
            with w.lock, self.m:
                lc = w.s['cats'][listener]
                if w.awake(lc): self._deliver_line(listener, sender, say, kind)
                self._record(sender, listener, line, kind); self._record(listener, sender, say, 'reply')
                D = self._day(); D['replies'] += 1
                th = {'t': int(_now()), 'a': sender, 'b': listener, 'kind': kind, 'lines': [{'who': sender, 'text': line[:200]}, {'who': listener, 'text': say}]}
                if commit: th['commit'] = commit
                self.st['threads'].append(th); del self.st['threads'][:-60]
                if learned:
                    try: w.add_cat_lesson(listener, "From %s: %s" % (NAMES[sender], learned) if not learned.lower().startswith(NAMES[sender].lower()) else learned, 'ai', kind='shared')
                    except Exception as e: self.log('collab: lesson', type(e).__name__)
                if kind == 'share' and self._public_ok(sender, line):
                    self.st['shared'].append({'ts': int(_now()), 'from': sender, 'to': listener, 'text': line[:170]}); del self.st['shared'][:-40]
                hh = lc.get('heard')
                if isinstance(hh, dict) and hh.get('from') == sender and not invited: lc['heard'] = None
                self._save()
            ok = True
            # the asker's own AI takes something away (only when the answer carries substance)
            if kind in ('ask', 'propose') or commit:
                self._follow_up(sender, listener, line, say, commit, kind)
        except Exception as e:
            import traceback; self.log('collab: exchange error', ''.join(traceback.format_exception(e))[-400:])
        finally:
            with self.m: self.busy.discard((sender, listener))
            with w.lock:
                hh = w.s['cats'][listener].get('heard')
                if isinstance(hh, dict): hh.pop('collab', None)

    def _follow_up(self, sender, listener, line, reply, commit, kind):
        w = self.w
        with w.lock: cx = self.ctx(sender, with_team=False)
        user = ("CONTEXT: " + json.dumps(cx, ensure_ascii=False) + "\nYou told " + NAMES[listener] + " (" + kind + "): \"" + line[:200] + "\"\n" + NAMES[listener] + " answered: \"" + reply + "\"" +
                ((" and offered: \"" + commit + "\"") if commit else '') +
                "\nTASK: say a short thank-you or next step to " + NAMES[listener] + ", and write what YOU will now do or test differently because of this (one concrete thing), or leave learned empty if nothing changes.\n"
                "JSON: {\"say\":\"<=100 chars\",\"learned\":\"<=150 chars or empty\"}")
        out = self._ask(sender, user, 280, 'collab_followup')
        if not out: return
        say = self._clean(sender, out.get('say'), 120); learned = self._clean(sender, out.get('learned'), 200) if out.get('learned') else None
        with w.lock, self.m:
            if say and w.awake(w.s['cats'][sender]) and w.awake(w.s['cats'][listener]):
                self._deliver_line(sender, listener, say, 'thanks'); self._record(sender, listener, say, 'follow-up')
                th = self.st['threads'][-1] if self.st['threads'] else None
                if th and th.get('a') == sender and th.get('b') == listener: th['lines'].append({'who': sender, 'text': say})
            if learned:
                try: w.add_cat_lesson(sender, learned, 'ai', kind='shared')
                except Exception as e: self.log('collab: lesson', type(e).__name__)
            self._save()

    # ---------------- proactive outreach ----------------
    def _outreach(self, cid, forced_to=None):
        w = self.w
        with w.lock:
            if not w.awake(w.s['cats'][cid]): return False
            cx = self.ctx(cid)
        awake = [v['id'] for v in cx['teammates'].values() if v['awake']]
        if not awake: return False
        if forced_to and self._cid(forced_to) not in awake: return False
        want = ("TASK: decide whether to reach out to ONE awake teammate right now, with something real. Choices: ask (you need something from their work), share (a lesson from your results or strategy that helps THEIR work), "
                "or propose (a small joint project with a clear first step). Look at each teammate's strategy and what they are doing, your results and tips_for_me. "
                "Do not just praise them or describe your own work: hand them something they can use (a trend, a result, a tip, an asset) or ask for something only they can give. If there is nothing worth saying, set to to null. Awake teammates: " + ', '.join(awake) + ".")
        if forced_to: want += " Today you want to talk to " + forced_to + "."
        user = ("CONTEXT: " + json.dumps(cx, ensure_ascii=False) + "\n" + want +
                "\nJSON: {\"to\":\"<teammate id or null>\",\"kind\":\"ask|share|propose\",\"say\":\"<=110 chars, spoken directly to them, specific to real work\"}")
        out = self._ask(cid, user, 300, 'collab_outreach')
        if not out:
            self.log('collab: outreach no AI answer', cid); return False
        to = self._cid(out.get('to')); kind = str(out.get('kind') or '').lower()
        if forced_to and not to: to = self._cid(forced_to)
        say = self._clean(cid, out.get('say'), 130)
        if not to or to == cid or to not in awake or not say or kind not in KINDS:
            self.log('collab: outreach skipped', cid, 'to=%s kind=%s say=%s' % (out.get('to'), kind, 'ok' if say else 'dropped'))
            return False
        with w.lock, self.m:
            c = w.s['cats'][cid]; o = w.s['cats'][to]
            if not (w.awake(c) and w.awake(o)): return False
            D = self._day(); D['outreach'] += 1; D['sent'][cid] = D['sent'].get(cid, 0) + 1
            self.last_outreach = _now()
            meet = (not c.get('pending')) and c.get('arrived') and c.get('act') in LIGHT and not (o.get('pending') and False)
            err = None
            if meet:
                err = w.setup(cid, {'action': 'chat', 'target': to, 'say': say, 'collab_kind': kind})
                if err: meet = False
            if not meet:   # message across town: the exchange starts right away
                self._deliver_line(cid, to, say, kind)
                o['heard'] = {'from': cid, 'text': say, 't': round(w.s['W'], 1), 'collab': True}
                self.on_chat(cid, to, say, kind)
            self._save()
        self.log('collab: outreach', cid, '->', to, kind, 'meet' if meet else 'message')
        return True

    # ---------------- loop ----------------
    def _force(self):
        try:
            f = json.load(open(self.force_path))
            if f.get('meeting') and now_age(self.force_path) < 8 * 3600: f['_keep'] = True    # wait for the research files
            elif f.get('sender') and now_age(self.force_path) < 40 * 60: f['_keep'] = True    # retry until the cats are awake
            else: os.remove(self.force_path)
            return f
        except Exception: return None

    def tick(self):
        w = self.w; b = self.brain
        if not b or b.killed(): return
        if _now() - self.last_call < CALL_GAP_S: return
        with self.m: D = self._day()
        f = self._force()
        if getattr(self, 'meeting_busy', False): return
        if f:
            if f.get('meeting'):
                d = f['meeting'] if isinstance(f['meeting'], str) and f['meeting'].startswith('/') else '/opt/cats-pivot-20261129'
                if not self._meeting_ready(d): return
                try: os.remove(self.force_path)
                except Exception: pass
                self.meeting_busy = True
                def _run():
                    try: self.run_meeting(d, force=bool(f.get('again')))
                    except Exception as e: self.log('meeting: error', ''.join(traceback.format_exception(e))[-600:])
                    finally: self.meeting_busy = False
                threading.Thread(target=_run, daemon=True).start()
                return
            if f.get('reset'):
                with self.m:
                    for r in ([f['reset']] if isinstance(f['reset'], str) else f['reset']):
                        r = self._cid(r)
                        if r: self.st['strategies'].pop(r, None); self.fail_until.pop(r, None)
                    self._save()
                return
            if f.get('review'):
                self._review(self._cid(f['review']) or 'buzz'); return
            if f.get('sender'):
                s_ = self._cid(f['sender'])
                if s_:
                    if self._outreach(s_, forced_to=f.get('to')) and f.get('_keep'):
                        try: os.remove(self.force_path)
                        except Exception: pass
                    return
        cats = list(NAMES)
        # 1) cats with no strategy yet, then reviews that are due
        need = [c for c in cats if c not in self.st['strategies']]
        due = [c for c in cats if c in self.st['strategies'] and _now() - self.st['strategies'][c].get('reviewed', 0) > REVIEW_EVERY_S and D['reviews'].get(c, 0) < REVIEW_DAY_PER_CAT]
        random.shuffle(need); random.shuffle(due)
        for c in need + due:
            if _now() < self.fail_until.get(c, 0): continue
            if b.side_call_ok(cid=c):
                if not self._review(c): self.fail_until[c] = _now() + 20 * 60
                return
        # 2) proactive outreach
        if D['outreach'] >= OUTREACH_DAY or _now() - self.last_outreach < OUTREACH_GAP_S: return
        if len(self.st['strategies']) < 4: return          # let strategies settle first
        with w.lock:
            cands = [c for c in cats if w.awake(w.s['cats'][c]) and D['sent'].get(c, 0) < OUTREACH_PER_CAT_DAY and b.side_call_ok(cid=c)]
        if not cands: return
        # favor the cat that has spoken least
        cands.sort(key=lambda c: (D['sent'].get(c, 0), random.random()))
        self._outreach(cands[0])
        self.last_outreach = max(self.last_outreach, _now() - OUTREACH_GAP_S + 600)   # a no-op attempt retries in ~10 min

    def run_forever(self):
        time.sleep(45)
        while True:
            try: self.tick()
            except Exception as e:
                import traceback; self.log('collab: tick error', ''.join(traceback.format_exception(e))[-500:])
            time.sleep(20)

    # ---------------- public view ----------------
    def public(self):
        with self.m:
            strat = {}
            for cid in NAMES:
                p = self._public_strategy(cid)
                if p: strat[cid] = {'name': p['name'], 'plain': p['plain'], 'test': p.get('test') if cid != 'monocle' else '', 'since_ts': int((self.st['strategies'][cid] or {}).get('since') or 0)}
            th = []
            for t in reversed(self.st['threads'][-20:]):
                lines = [l for l in t['lines'] if self._public_ok(l['who'], l['text'])]
                if len(lines) >= 2: th.append({'ts': t['t'], 'kind': t['kind'], 'a': t['a'], 'b': t['b'], 'lines': lines})
            res = {'strategies': strat, 'conversations': th[:12]}
            try:
                ms = (self.st.get('meetings') or [])[-1:]
                if ms:
                    m = ms[0]; rd = m.get('rounds') or {}
                    res['meeting'] = {'id': m['id'], 'ts': m['ts'], 'models': {c: v for c, v in (m.get('models') or {}).items() if c != 'monocle'},
                                      'findings': {c: v for c, v in (rd.get('findings') or {}).items() if c != 'monocle' or all(self._public_ok('monocle', str(x or '')) for x in v.values())},
                                      'plan': m.get('plan')}
            except Exception: pass
            return res


try:
    from collab_meeting import attach as _attach_meeting
    _attach_meeting(Collab)
except Exception as _e:
    print('collab: meeting module not loaded', repr(_e)[:100])
