/* The real archive remains ROWS/IMAGES; this overlay contains only card-specific additions. */
const ARTIFACT_OVERLAYS = Object.freeze({
 'jade-reverie': {
  themeColor:'#164c4b', // card-local color sampled conceptually from teal leaf elements, not a VI token
  materials:['黑色编织帽体','蓝绿色叶形饰片','银色金属构件','珠链与垂坠配饰'],
  sigil:{id:'leaf-thread-study-01',status:'draft',label:'叶形与穿线 · 候选符号'},
  fantasy:{universe:'Qiling',relicId:'R001',series:'万物觉醒 / Origin Series',element:null,ability:'形态转换',originStory:null,awakeningStatus:'初次觉醒',awakeningVideo:null,alternateForms:[],status:'draft',cardLine:'万物皆有尚未显现的形态。'},
  mediaAssets:[]
 }
});
function getArtifact(id){
 const r=ROWS.find(row=>row.id===id),o=ARTIFACT_OVERLAYS[id];
 if(!r||!o)return null;
 return {id:r.id,slug:r.id,title:r.title,englishTitle:r.en,year:r.year,category:r.kind,series:r.series||'',coverImage:IMAGES[(r.images[0]||r.cover||{}).key],detailUrl:'index.html#work/'+encodeURIComponent(r.id),description:r.original||r.desc,materials:o.materials||[],themeColor:o.themeColor,sigil:o.sigil||null,mediaAssets:o.mediaAssets||[],fantasy:o.fantasy||null};
}
