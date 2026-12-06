/* A Cats World · one panel at a time (tidy-up 21 Nov 2026).
   Menu, cat cards / sheets, the eye (view) panel, the follow picker and the help note:
   opening any one of them always closes whichever was open before. */
(function(){'use strict';
var B=document.body;
function ui(){return window.CW_UI||{}}
function isMenu(){return B.classList.contains('bub-on')}
function isModal(){return B.classList.contains('m-open')}
function isView(){return B.classList.contains('view-on')}
function pick(){return document.getElementById('eyePick')}
function isPick(){var p=pick();return !!(p&&!p.hidden)}
function closeView(){if(!isView())return;B.classList.remove('view-on');var vb=document.getElementById('viewBtn');if(vb){vb.setAttribute('aria-expanded','false');vb.classList.toggle('on',B.classList.contains('cin')||B.classList.contains('fp'))}}
function closePick(){var p=pick();if(p)p.hidden=true}
function closeMenu(){if(isMenu()&&ui().closeBubbles)ui().closeBubbles(isModal())}
function closeModal(){if(isModal()&&ui().closeModal)ui().closeModal()}
function closeNote(){var n=document.getElementById('cwb');if(n)n.classList.add('cw-off')}
var closers={menu:closeMenu,modal:closeModal,view:closeView,pick:closePick};
function state(){return {menu:isMenu(),modal:isModal(),view:isView(),pick:isPick()}}
var prev=state(),busy=false;
function sync(){
  if(busy)return;var now=state(),opened=null;
  for(var k in now){if(now[k]&&!prev[k]){opened=k}}
  if(opened){busy=true;try{for(var k2 in closers){if(k2!==opened&&now[k2])closers[k2]()}}finally{busy=false}}
  B.classList.toggle('pick-on',isPick());
  prev=state();
}
new MutationObserver(sync).observe(B,{attributes:true,attributeFilter:['class']});
function watchPick(){var p=pick();if(p&&!p._cwObs){p._cwObs=1;new MutationObserver(sync).observe(p,{attributes:true,attributeFilter:['hidden']})}}
/* The eye button refuses to open while the menu or a sheet is open, so close those first (capture runs before its own handler). */
document.addEventListener('click',function(e){
  var t=e.target;if(!t||!t.closest)return;watchPick();
  if(t.closest('#viewBtn')){if(isMenu()||isModal()){busy=true;closeMenu();closeModal();busy=false;prev=state()}closePick()}
  else if(t.closest('#snapBtn')){closeMenu();closeView();closePick()}
  else if(t.closest('#menuBtn')){closeView();closePick()}
  else if(t.closest('#avatars')){closeMenu();closeModal();closeView()}
},true);
setTimeout(watchPick,1500);setTimeout(watchPick,5000);
})();
