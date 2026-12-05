/* Additive integration; no existing route, data or version string is changed. */
(function(){
 const previousRender=render,previousOpen=openRecord;
 function addHome(){if(current==='home'){const host=document.querySelector('.v88-actions');if(host&&!host.querySelector('.artifact-entry'))host.insertAdjacentHTML('beforeend','<a class="quiet artifact-entry" href="artifact-preview.html">悬翠 · 收藏卡样稿 ↗</a>')}}
 render=function(){previousRender();addHome()};
 openRecord=function(i){previousOpen(i);if(ROWS[i]?.id!=='jade-reverie')return;const host=document.querySelector('#detailbody .workfolio');if(host&&!host.querySelector('.artifact-detail-section'))host.insertAdjacentHTML('beforeend','<section class="artifact-detail-section"><h3>数字收藏卡 · 样稿</h3><p>独立展示形式；幻想设定仍为草案。</p><a href="artifact-preview.html">探索悬翠收藏卡 ↗</a></section>')};
 addHome();
 /* An existing deep link may have opened before this extension initialized. */
 if(document.querySelector('#detail').open&&ROWS[currentRecord]?.id==='jade-reverie'){const host=document.querySelector('#detailbody .workfolio');if(host&&!host.querySelector('.artifact-detail-section'))host.insertAdjacentHTML('beforeend','<section class="artifact-detail-section"><h3>数字收藏卡 · 样稿</h3><p>独立展示形式；幻想设定仍为草案。</p><a href="artifact-preview.html">探索悬翠收藏卡 ↗</a></section>')}
})();
