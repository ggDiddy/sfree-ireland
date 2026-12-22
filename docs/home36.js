(()=>{
 const search=document.querySelector('.find27 input');
 const buttons=[...document.querySelectorAll('.chips27 button')];
 const studio=document.querySelector('#studio36');
 for(const b of buttons){
  studio.add(new Option(b.textContent,b.dataset.id));
  b.addEventListener('click',()=>{studio.value=b.dataset.id});
 }
 studio.onchange=()=>buttons.find(b=>b.dataset.id===studio.value)?.click();
 window.addEventListener('pageshow',()=>{studio.value=buttons.find(b=>b.getAttribute('aria-pressed')==='true').dataset.id});
 document.querySelector('.jump36 a').addEventListener('click',e=>{
  if(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey||search.closest('[hidden]'))return;
  e.preventDefault();
  if(location.hash!=='#games')location.hash='games';
  document.querySelector('#games').scrollIntoView();
  search.focus({preventScroll:true});
 });
 search.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&!e.isComposing){
   e.preventDefault();search.blur();
   document.querySelector('.results27').scrollIntoView({block:'start'});
  }
 });
})();
