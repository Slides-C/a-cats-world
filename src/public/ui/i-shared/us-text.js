/* A Cats World: show text in US spelling and US$ (28 Nov 2026, second audit).
   window.CW_US(text) is a display-only filter for mirrored Buzz posts. The posts on X are not changed. */
(function(){"use strict";
var W=[["colourful","colorful"],["colouring","coloring"],["coloured","colored"],["colours","colors"],["colour","color"],["cosiest","coziest"],["cosier","cozier"],["cosily","cozily"],["cosy","cozy"],["favourites","favorites"],["favourite","favorite"],["organising","organizing"],["organised","organized"],["organise","organize"],["tasselled","tasseled"],["neighbours","neighbors"],["neighbour","neighbor"],["centres","centers"],["centre","center"],["licences","licenses"],["licence","license"],["monetised","monetized"],["monetise","monetize"],["realised","realized"],["realise","realize"],["behaviour","behavior"],["catalogue","catalog"],["programme","program"],["whilst","while"],["jewellery","jewelry"],["travelling","traveling"],["grey","gray"],["greys","grays"],["mum","mom"],["mummy","mommy"],["pyjamas","pajamas"],["plough","plow"],["metre","meter"],["litre","liter"],["fibre","fiber"],["theatre","theater"],["labelled","labeled"],["cancelled","canceled"],["personalised","personalized"],["customise","customize"],["customised","customized"],["stylised","stylized"],["summarise","summarize"],["recognise","recognize"],["apologise","apologize"],["analyse","analyze"],["practise","practice"]];
var RE=new RegExp("\\b("+W.map(function(p){return p[0]}).join("|")+")\\b","gi");
var MAP={};W.forEach(function(p){MAP[p[0]]=p[1]});
function fix(w){var r=MAP[w.toLowerCase()];if(!r)return w;if(w===w.toUpperCase()&&w.length>1)return r.toUpperCase();if(w[0]===w[0].toUpperCase())return r[0].toUpperCase()+r.slice(1);return r}
/* Etsy prices were posted in AU$. The shop shows no Etsy price, so the amount is dropped rather than relabeled. */
function money(t){
 t=t.replace(/([.!?]\s+)(?:AU|A)\$\s?\d+(?:\.\d+)?(?:\s+AUD)?\s+on Etsy/g,"$1On Etsy");
 t=t.replace(/\s*,?\s*(?:for |at |only |just )?(?:AU|A)\$\s?\d+(?:\.\d+)?(?:\s+AUD)?/g,"");
 t=t.replace(/\bAUD\s?\d+(?:\.\d+)?/g,"");
 return t.replace(/£\s?(\d)/g,"US$$$1").replace(/€\s?(\d)/g,"US$$$1")}
window.CW_US=function(t){if(t==null)return"";t=String(t);t=money(t);t=t.replace(RE,fix);return t.replace(/[ \t]{2,}/g," ").replace(/\s+([.,!?])/g,"$1")};
})();
