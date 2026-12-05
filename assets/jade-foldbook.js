/* V8.9 / Jade Reverie foldout artist's book. Presentation-only, source nodes are moved not rewritten. */
(()=>{'use strict';
const jadeIndex=ROWS.findIndex(r=>r.id==='jade-reverie');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const prefersMotion=()=>!reduced.matches&&document.documentElement.dataset.spMotion!=='off';
const escText=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function icon(){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5.5c5.5-2 9-.4 9 1.2v13c0-1.6-3.5-3.2-9-1.2zM21 5.5c-5.5-2-9-.4-9 1.2v13c0-1.6 3.5-3.2 9-1.2z"/><path d="M5.5 9.2c2.2-.6 3.7-.4 5 .2M18.5 9.2c-2.2-.6-3.7-.4-5 .2"/></svg>'}
function pageMarkup(r){
 const cover=image(r.images[0].key,r.title+' · 作品封面');
 return `<section class="jfb-book" data-jfb-book aria-label="悬翠数字作品册">
  <div class="jfb-cover" data-jfb-cover>
   <div class="jfb-cover-art">${cover}</div>
   <div class="jfb-cover-paper">
    <span class="jfb-cover-series">THE LIVING ARCHIVE / ARTIST'S FOLIO</span>
    <span class="jfb-cover-rule" aria-hidden="true"></span>
    <h2>${escText(r.title)}</h2>
    <p class="jfb-cover-en">${escText(r.en)}</p>
    <div class="jfb-cover-meta">${escText(r.series)}　·　${escText(r.year)}<br>${escText(r.kind)}</div>
    <button class="jfb-cover-open" type="button" data-jfb-open aria-expanded="false" aria-controls="jfb-pages">${icon()}<span>展开作品册</span></button>
    <span class="jfb-cover-hint">打开封面，向内翻阅作品与材料档案</span>
    <span class="jfb-cover-stamp" aria-hidden="true">ZJ</span>
   </div>
  </div>
  <div class="jfb-pages" id="jfb-pages" role="region" aria-label="悬翠作品册内容" tabindex="-1" hidden>
   <div class="jfb-toolbar">
    <span class="jfb-toolbar-label">JADE REVERIE　/　DIGITAL ARTIST'S FOLIO</span>
    <nav class="jfb-nav" aria-label="作品册章节">
     <button type="button" data-jfb-jump="jfb-object" aria-current="location">01 作品整体</button>
     <button type="button" data-jfb-jump="jfb-materials">02 材料细节</button>
     <button type="button" data-jfb-jump="jfb-text">03 创作原文</button>
    </nav>
    <button class="jfb-close" type="button" data-jfb-close>合上作品册 ×</button>
   </div>
   <div class="jfb-spread">
    <section class="jfb-page jfb-page--object" id="jfb-object" data-jfb-page="object">
     <div class="jfb-page-kicker">01 / THE OBJECT</div><h3 class="jfb-page-title">作品整体</h3>
     <div class="jfb-page-content" data-jfb-object></div>
     <div class="jfb-page-foot"><span>JADE REVERIE</span><span>01 / 03</span></div>
    </section>
    <section class="jfb-page jfb-page--materials" id="jfb-materials" data-jfb-page="materials">
     <div class="jfb-page-kicker">02 / MATERIAL STUDIES</div><h3 class="jfb-page-title">材料细节</h3>
     <div class="jfb-page-content" data-jfb-materials></div>
     <div class="jfb-page-foot"><span>DETAILS FROM THE ORIGINAL IMAGE</span><span>02 / 03</span></div>
    </section>
    <section class="jfb-page jfb-page--text" id="jfb-text" data-jfb-page="text">
     <div class="jfb-page-kicker">03 / THE TEXT</div><h3 class="jfb-page-title">创作原文</h3>
     <div class="jfb-page-content" data-jfb-text></div>
     <div class="jfb-page-foot"><span>作品记录 · 2026</span><span>03 / 03</span></div>
    </section>
   </div>
   <p class="jfb-status" aria-live="polite" data-jfb-status>作品册已展开</p>
  </div>
 </section>`;
}
function mount(){
 const article=document.querySelector('#detailbody .workfolio');
 if(!article||article.dataset.jfbMounted==='true')return;
 const showcase=article.querySelector('#lw-showcase');
 const stage=showcase?.querySelector('.lw-wear-stage');
 const stageImage=stage?.querySelector('.lw-stage-image');
 const stageText=stage?.querySelector('.lw-stage-text');
 const materials=showcase?.querySelector('.lw-materials');
 const marker=article.querySelector('#lw-original');
 const wearable=article.querySelector('.wearable-spread');
 const copy=wearable?.querySelector('.wearable-copy .workcopy');
 const originalLabel=copy?.querySelector('.text-label');
 const originalParagraph=copy?.querySelector('.workparagraph');
 const seriesReturn=copy?.querySelector('.series-return');
 const continuation=article.querySelector('.series-continuation');
 if(!stageImage||!materials||!originalParagraph)return;
 article.dataset.jfbMounted='true';
 article.classList.add('jfb-article');
 // The folio cover is the main title; remove the earlier exhibition kicker to avoid a duplicate header.
 article.querySelector('.lw-exhibit-kicker')?.remove();
 const r=ROWS[jadeIndex];
 const shell=document.createElement('div');
 shell.innerHTML=pageMarkup(r);
 const book=shell.firstElementChild;
 const objectSlot=book.querySelector('[data-jfb-object]');
 const materialSlot=book.querySelector('[data-jfb-materials]');
 const textSlot=book.querySelector('[data-jfb-text]');
 // Move existing, source-backed nodes into the folio; do not duplicate or rewrite the source images.
 objectSlot.append(stageImage);
 if(stageText){
  const kicker=stageText.querySelector(':scope > span');
  if(kicker)kicker.textContent='OBJECT NOTE / 物件观察';
  objectSlot.append(stageText);
 }
 materialSlot.append(materials);
 if(materials){
  const mk=materials.querySelector('.lw-heading > span');
  const mt=materials.querySelector('.lw-heading h3');
  const mp=materials.querySelector('.lw-heading p');
  if(mk)mk.textContent='DETAILS FROM THE ORIGINAL IMAGE';
  if(mt)mt.textContent='原作品图局部';
  if(mp)mp.textContent='以下细节均从悬翠原作品照片裁切而来，用于近看构件与材料关系。';
 }
 if(marker){
  const note=marker.querySelector('p');
  if(note)note.textContent='以下保留作品的原始创作文字；作品细读见前一折。';
  textSlot.append(marker);
 }
 if(originalLabel)textSlot.append(originalLabel);
 textSlot.append(originalParagraph);
 // The editorial copy is already present in the object note. Keep the original wording once.
 if(seriesReturn)textSlot.append(seriesReturn);
 // Replace the earlier exhibition nav and duplicate single-image spread with the book.
 article.querySelector('.lw-local-nav')?.remove();
 showcase?.remove();
 wearable?.remove();
 const head=article.querySelector('.workhead');
 head?.after(book);
 if(continuation){
  const holder=document.createElement('div');holder.className='jfb-series';holder.append(continuation);book.after(holder);
 }
 const open=book.querySelector('[data-jfb-open]'),pages=book.querySelector('#jfb-pages');
 open?.addEventListener('click',()=>{
  pages.hidden=false;
  book.classList.add('is-open');
  open.setAttribute('aria-expanded','true');
  book.querySelector('[data-jfb-status]').textContent='作品册已展开，共三折：作品整体、材料细节、创作原文。';
  setTimeout(()=>{const first=book.querySelector('[data-jfb-jump]');first?.focus({preventScroll:true});const modal=document.getElementById('detail');if(modal)modal.scrollTop=0;const body=document.getElementById('detailbody');if(body)body.scrollTop=0;},prefersMotion()?360:0);
 });
 book.querySelector('[data-jfb-close]')?.addEventListener('click',()=>{
  book.classList.remove('is-open');
  open?.setAttribute('aria-expanded','false');
  pages.hidden=true;
  book.querySelector('[data-jfb-status]').textContent='作品册已合上。';
  open?.focus({preventScroll:true});
 });
 book.querySelectorAll('[data-jfb-jump]').forEach(btn=>btn.addEventListener('click',()=>{
  const target=document.getElementById(btn.dataset.jfbJump);
  target?.scrollIntoView({behavior:prefersMotion()?'smooth':'instant',block:'start'});
  book.querySelectorAll('[data-jfb-jump]').forEach(x=>x.removeAttribute('aria-current'));
  btn.setAttribute('aria-current','location');
 }));

}
const prior=openRecord;
openRecord=function(i){prior(i);if(i===jadeIndex)requestAnimationFrame(mount)};
if(document.getElementById('detail')?.open&&typeof currentRecord==='number'&&currentRecord===jadeIndex)mount();
})();
