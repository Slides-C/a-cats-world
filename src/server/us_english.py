"""US English for anything public the cats write (29 Nov 2026): titles, briefs, tags, plans and thoughts.
us(s) converts common UK spellings to US spellings, keeping capitalization (Cosy -> Cozy, COLOUR -> COLOR)."""
import re
UK_US = {'colour': 'color', 'colours': 'colors', 'coloured': 'colored', 'colouring': 'coloring', 'colourful': 'colorful', 'colourway': 'colorway', 'colourways': 'colorways',
         'favourite': 'favorite', 'favourites': 'favorites', 'favour': 'favor', 'flavour': 'flavor', 'flavours': 'flavors',
         'organise': 'organize', 'organised': 'organized', 'organiser': 'organizer', 'organisers': 'organizers', 'organising': 'organizing', 'organisation': 'organization',
         'centre': 'center', 'centres': 'centers', 'behaviour': 'behavior', 'behaviours': 'behaviors', 'grey': 'gray', 'licence': 'license',
         'personalise': 'personalize', 'personalised': 'personalized', 'customise': 'customize', 'customised': 'customized', 'prioritise': 'prioritize',
         'recognise': 'recognize', 'realise': 'realize', 'practise': 'practice', 'practising': 'practicing', 'travelling': 'traveling', 'labelled': 'labeled',
         'labelling': 'labeling', 'cancelled': 'canceled', 'jewellery': 'jewelry', 'catalogue': 'catalog', 'programme': 'program', 'honour': 'honor',
         'humour': 'humor', 'neighbour': 'neighbor', 'neighbourhood': 'neighborhood', 'cosy': 'cozy', 'cosier': 'cozier', 'cosiest': 'coziest',
         'cosiness': 'coziness', 'maths': 'math', 'summarise': 'summarize', 'theatre': 'theater', 'analyse': 'analyze', 'analysed': 'analyzed',
         'apologise': 'apologize', 'memorise': 'memorize', 'visualise': 'visualize', 'learnt': 'learned', 'optimise': 'optimize', 'optimised': 'optimized',
         'minimise': 'minimize', 'maximise': 'maximize', 'categorise': 'categorize', 'storey': 'story', 'pyjamas': 'pajamas', 'mould': 'mold', 'gaol': 'jail',
         'stocking filler': 'stocking stuffer', 'stocking fillers': 'stocking stuffers'}
_RE = re.compile(r"\b(" + '|'.join(sorted(map(re.escape, UK_US), key=len, reverse=True)) + r")\b", re.I)
def _rep(m):
    w = m.group(0); t = UK_US.get(w.lower())
    if not t: return w
    if w.isupper() and len(w) > 1: return t.upper()
    return t[0].upper() + t[1:] if w[0].isupper() else t
def us(s):
    if not isinstance(s, str) or not s: return s
    return _RE.sub(_rep, s)
def us_deep(x):
    if isinstance(x, str): return us(x)
    if isinstance(x, list): return [us_deep(v) for v in x]
    if isinstance(x, dict): return {k: us_deep(v) for k, v in x.items()}
    return x
