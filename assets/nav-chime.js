/* V8.11 — navigation feedback, adapted from the user's 精灵工作台 pop/boing/burst. */
(()=>{'use strict';
 const top=document.querySelector('header.top');if(!top)return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');let active=[];
 const motion=()=>!reduce.matches&&document.documentElement.dataset.spMotion!=='off';
 function clear(){for(const x of active){x.animation.cancel();x.particle?.remove()}active=[]}
 function remember(animation,particle){const x={animation,particle};active.push(x);animation.finished.catch(()=>{}).finally(()=>{particle?.remove();active=active.filter(a=>a!==x)})}
 function feedback(el){if(!motion()||!el?.isConnected||!el.getClientRects().length)return;clear();
  const r=el.getBoundingClientRect();if(!r.width||!r.height)return;
  const icon=el.querySelector('svg,img')||el;
  remember(icon.animate([{transform:'scale(1)'},{transform:'translateY(1px) scale(.95)',offset:.25},{transform:'translateY(-3px) scale(1.045)',offset:.62},{transform:'none'}],{duration:320,easing:'cubic-bezier(.22,.72,.2,1)'}));
  for(let i=0;i<4;i++){const p=document.createElement('span');p.className='zjs-nav-spark';p.setAttribute('aria-hidden','true');p.style.cssText=`left:${Math.min(innerWidth-7,Math.max(7,r.left+r.width/2+(i-1.5)*9))}px;top:${Math.max(7,r.top+r.height/2-5)}px;background:${i%2?'#c2c5af':'#dfd0a0'}`;document.body.append(p);const dx=(i-1.5)*13,dy=-14-(i%2)*9;remember(p.animate([{opacity:.95,transform:'translate(-50%,-50%) scale(.45)'},{opacity:1,offset:.18},{opacity:0,transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(.15)`}],{duration:380,easing:'ease-out'}),p)}
 }
 top.addEventListener('click',e=>{const el=e.target.closest('#nav button,.site-brand-lockup,.mobile-menu,[data-sp-motion],[data-zr-sound]');if(!el||el.disabled||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  // Navigation is never delayed. Resolve the selected button after render; on mobile it collapses to the menu.
  const nav=el.matches('#nav button');requestAnimationFrame(()=>{const dest=nav?(matchMedia('(max-width:900px)').matches?top.querySelector('.mobile-menu'):top.querySelector('#nav button.active')):el;feedback(dest)})
 },true);
 new MutationObserver(()=>{if(!motion())clear()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-sp-motion']});reduce.addEventListener?.('change',()=>{if(!motion())clear()});document.addEventListener('visibilitychange',()=>{if(document.hidden)clear()});
})();
