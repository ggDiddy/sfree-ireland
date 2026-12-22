(()=>{
 const form=document.querySelector('#lookup38'),q=form.querySelector('input'),kind=form.querySelector('select'),list=document.querySelector('.rows38'),count=document.querySelector('#total38');
 const clean=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
 const rows=Array.from(list.children,r=>[r,clean(r.querySelector('a').textContent),clean(r.querySelector('small').textContent)]);
 function filter(){
  let total=0;const needle=clean(q.value);
  for(const [el,title,studio] of rows){
   el.hidden=(!!kind.value && el.dataset.kind!==kind.value)||(!title.includes(needle)&&!studio.includes(needle));
   if(!el.hidden)total++;
  }
  count.textContent=total?total+' of '+rows.length+' listings':'No matches. Check the title or clear the filters.';
  list.hidden=!total;list.scrollTop=0;
 }
 form.hidden=false;
 form.oninput=filter;form.onchange=filter;form.onsubmit=e=>{e.preventDefault();filter();if(!list.hidden)list.focus()};
 form.onreset=()=>{setTimeout(filter,0);q.focus()};
 window.addEventListener('pageshow',filter);filter();
})();
