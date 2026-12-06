/* A Cats World · shared feed tidy-up (Nov 28, 2026). Used by the Live feed, Learning Logs and Monocle's trade notes.
   CWClean.text(s)  -> tidy string, or null when the line is filler, cut off or empty
   CWClean.list(items, keyFn) -> items with repeats removed (same cat + same words)
   CWClean.reason(s) -> a trade note, or null when it is just life chatter */
(function(){'use strict';
if(window.CWClean)return;
var FILLER=/^(?:[A-Z][a-z]+|The team) (?:is|was) (?:thinking|pondering|musing) about\b|^(?:thinking|pondering)\b|^(?:hmm+|zzz+)\b/i;
var CHATTER=/\b(?:chatting|talking) (?:with|to)\b|\b(?:energy|tired|sleepy|nap(?:ping)?|hungry|tummy|snack|stretch(?:ing)?|yawn)\b/i;
function norm(s){return String(s==null?'':s).replace(/\s+/g,' ').trim()}
function research(s){
  /* never show raw search strings: 'Looked up "x y -z site:foo":' -> 'Did some research:' */
  return s.replace(/^(?:Looked up|Searched(?: the web)? for|Researched)\s*[\u201c"'][^\u201d"']{1,200}[\u201d"']\s*[:\-\u2013\u2014.]?\s*/i,'Did some research: ')
          .replace(/^(?:Looked up|Searched(?: the web)? for)\s+[^:]{1,160}:\s*/i,'Did some research: ')
          .replace(/^Did some research:\s*$/,'');
}
function cut(s){
  if(!/(?:\u2026|\.\.\.)\s*$/.test(s))return s;
  var body=s.replace(/(?:\u2026|\.\.\.)\s*$/,'');
  var m=body.match(/^[\s\S]*[.!?](?=["\u201d\u2019)]?(?:\s|$))["\u201d\u2019)]?/);
  if(m&&m[0].trim().length>=25)return m[0].trim();
  return null;
}
var BIZ=/\b(?:clips?|zines?|designs?|products?|shop|etsy|gumroad|canva|printful|pinterest|campaigns?|pins?|trades?|trading|build|sales?|sold|research|posters?|stickers?|planners?|wallpapers?|coloring|collab|overlays?|templates?|newsletter|posts?|listings?|market|prints?|art|paint(?:ing)?|customers?|buyers?|revenue|prices?)\b/i;
var NEEDS=/\b(?:hungry|hunger|tummy|snacks?|eat(?:ing)?|ate|energy (?:at|is|was|low|high|levels?)|low energy|social (?:at|is|was|low|need|energy|level|score)|lift(?:ed)? my (?:mood|social)|lonely|feel(?:ing)? (?:a bit |so |kind of |really )?(?:isolated|lonely|tired|sleepy|drained|hungry)|(?:boost|recharge|raise|refill) (?:my |our |her |his )?(?:social )?energy|my mood|mood (?:at|is|was|boost))\b/i;
var LIFE=/\b(?:energy|tired|sleepy|nap|sleep|rest|head(?:ing)? home|hungry|hunger|tummy|snack|fish(?:ing)?|fountain|chill(?:ing)?|hang(?:ing|out)?|friends|crew|social)\b/i;
function text(s,opt){
  s=norm(s);if(!s)return null;
  if(FILLER.test(s))return null;
  s=s.replace(/^Day \d+(?:\s+(?:early|morning|afternoon|evening|night|late))?\s*[:.,\-\u2013]\s*/i,'').replace(/\b(?:on|from|per|since)\s+(?:my\s+)?Day \d+\b\s*/gi,'').replace(/\bSia\b/g,'Ava');
  if(LIFE.test(s)&&!BIZ.test(s))return null;
  if(NEEDS.test(s))return null;
  var raw=/^(?:Looked up|Searched)/i.test(s);
  s=research(s);if(!s)return null;
  if(raw&&!/[.!?]["\u201d\u2019)]?$/.test(s)){var m=s.match(/^[\s\S]*[.!?](?=\s)/);s=m&&m[0].length>40?m[0]:null;if(!s)return null}
  s=cut(s);if(!s)return null;
  s=s.replace(/\bNaN%?/g,'').replace(/\s{2,}/g,' ').trim();
  if(s.length<8)return null;
  return s.charAt(0).toUpperCase()+s.slice(1);
}
function key(s){return norm(s).toLowerCase().replace(/[^a-z0-9 ]+/g,'').slice(0,90)}
function list(items,kf){var seen={};return (items||[]).filter(function(x){var k=kf?kf(x):key(x&&x.text);if(!k)return true;if(seen[k])return false;seen[k]=1;return true})}
function reason(s){s=norm(s).replace(/^I(?:'m| am) (?:chatting|talking|hanging out) with [A-Z][a-z]+(?: and [A-Z][a-z]+)?(?:,| but| and)?\s*/,'').replace(/^(?:I am|I'm) near the fountain with friends(?:,| and)?\s*/i,'');s=text(s);if(!s)return null;if(CHATTER.test(s)&&!/\b(?:price|trend|setup|support|resistance|breakout|rejection|momentum|chart|funding|signal|level|long|short|risk|stop)\b/i.test(s))return null;return s}
window.CWClean={text:text,list:list,reason:reason,key:key};
})();
