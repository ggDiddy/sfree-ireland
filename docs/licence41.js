(()=>{
 const get=id=>document.getElementById(id+'41'),q=get('query'),type=get('type'),form=get('form'),more=get('more'),examples=get('examples'),status=get('status');
 const tidy=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
 const list=[...get('results').children].map(el=>({el,text:[...el.querySelectorAll('h3,p,b')].filter(e=>e.textContent!=='No trading name listed').map(e=>tidy(e.textContent))}));
 let matches,limit;
 function render(){
  const show=new Set(matches.slice(0,limit));
  list.forEach(row=>row.el.hidden=!show.has(row));
  more.hidden=limit>=matches.length;
  status.textContent=matches.length?'Showing '+show.size+' of '+matches.length+' · Betting only. Casino status unverified.':type.value==='Remote Gaming'?'This snapshot contains no remote gaming entries. Check the latest official register above.':'No match in this selection. Try the company name, check the filter or use the official register above.';
 }
 function filter(){
  const key=tidy(q.value);
  matches=list.filter(r=>(!type.value||type.value===r.el.dataset.type)&&(!q.value.trim()||key&&r.text.some(field=>field.includes(key))));
  limit=6;render();
 }
 const param=new URLSearchParams(location.search).get('brand');
 for(const b of examples.querySelectorAll('button')){
  if(b.textContent.toLowerCase().replaceAll(' ','-')===param)q.value=b.textContent;
  b.onclick=()=>{q.value=b.textContent;type.value='';clear();filter()};
 }
 function clear(){if(location.search.includes('brand='))history.replaceState(null,'',location.pathname+location.hash)}
 form.oninput=()=>{clear();filter()};
 form.onsubmit=e=>{e.preventDefault();filter()};
 form.onreset=()=>{clear();setTimeout(filter,0)};
 more.onclick=()=>{const item=matches[limit].el;limit+=6;render();item.tabIndex=-1;item.focus({preventScroll:true})};
 form.hidden=examples.hidden=false;filter();
})();
