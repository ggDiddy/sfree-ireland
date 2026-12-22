(()=>{
 const get=id=>document.getElementById(id+'43'),filter=get('filter'),select=filter.querySelector('select'),rows=[...get('rows').children],more=get('more'),copy=get('copy');
 let shown=6;
 function draw(){
  const subset=rows.filter(({dataset:d})=>({all:true,many:+d.count>1,one:+d.count===1,dual:d.dual==='2',blank:d.count==='0'})[select.value]);
  const visible=new Set(subset.slice(0,shown));
  rows.forEach(row=>row.hidden=!visible.has(row));
  more.hidden=shown>=subset.length;
  const n=new Set(subset.map(row=>row.dataset.account)).size;
  filter.querySelector('span').textContent='Showing '+visible.size+' of '+subset.length+' · '+n+(n===1?' account':' accounts')+' in selection';
  return subset;
 }
 select.onchange=()=>{shown=6;draw()};
 more.onclick=()=>{shown+=6;const first=draw()[shown-6];first.tabIndex=-1;first.focus({preventScroll:true})};
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(get('cite').textContent);copy.textContent='Citation copied'}
  catch{const r=document.createRange();r.selectNodeContents(get('cite'));const s=getSelection();s.removeAllRanges();s.addRange(r);copy.textContent='Selected · copy manually'}
 };
 filter.hidden=copy.hidden=false;draw();
})();
