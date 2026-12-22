(()=>{
 const el=id=>document.getElementById(id+'40'),form=el('filters'),q=el('q'),studio=el('s'),kind=el('k'),next=el('next'),csv=el('csv');
 const rows=[...document.querySelectorAll('.t40 tbody tr')],table=rows[0].closest('table');
 const name=r=>r.querySelector('th a').textContent,brand=r=>r.querySelector('th small').textContent;
 const game=new URLSearchParams(location.search).get('game'),chosen=rows.find(r=>r.dataset.game===game);
 let results,limit,exact=chosen;
 if(chosen)q.value=name(chosen);
 function render(){
  const visible=new Set(results.slice(0,limit));
  rows.forEach(r=>r.hidden=!visible.has(r));
  table.hidden=csv.disabled=!results.length;
  next.hidden=limit>=results.length;
  el('count').textContent=results.length?'Showing '+visible.size+' of '+results.length+(results.length===1?' game':' games'):kind.value==='2'?'No differing values for the selected games.':'No matches. Try another title or reset the filters.';
 }
 function filter(){
  limit=12;
  const text=q.value.trim().toLowerCase();
  results=rows.filter(r=>(exact?r===exact:name(r).toLowerCase().includes(text))&&(!studio.value||brand(r)===studio.value)&&(!kind.value||r.dataset.kind===kind.value));
  render();
 }
 function clearGame(){
  exact=null;
  if(location.search.includes('game='))history.replaceState(null,'',location.pathname+location.hash);
 }
 form.onsubmit=e=>e.preventDefault();
 form.oninput=e=>{if(e.target===q)clearGame();filter()};
 form.onreset=()=>{clearGame();setTimeout(filter,0)};
 next.onclick=()=>{const first=results[limit];limit+=12;render();first?.querySelector('a').focus({preventScroll:true})};
 csv.onclick=()=>{
  const header=['Game','Studio','2026-12-18 RTP (%)','2026-12-21 RTP (%)','Comparison','Studio URL','Other reference','Notes'];
  const data=results.map(r=>{
   const c=r.cells,links=c[3].querySelectorAll('a');
   return [name(r),brand(r),...[1,2].map(i=>c[i].textContent.replaceAll(' · ',' | ').replaceAll('%','')),c[3].querySelector('strong').textContent,links[0].href,links[1]?.href||'',c[3].lastChild.nodeType===3?c[3].lastChild.textContent:''];
  });
  const str=[header,...data].map(line=>line.map(v=>'"'+v.replaceAll('"','""')+'"').join(',')).join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',str],{type:'text/csv;charset=utf-8'}));a.download='SlotsFree-RTP-18-21-Dec-2026.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 };
 form.hidden=csv.hidden=false;filter();
})();
