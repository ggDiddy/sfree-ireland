(()=>{
 const step=document.querySelector('#step35'), label=document.querySelector('#label35');
 const rows=[...document.querySelectorAll('.result35')].map(el=>[el,el.dataset.values.split(',').map(Number)]);
 const bin=(v,d)=>Math.floor((v+Math.floor(d/2))/d)*d;
 const fmt=(n,d=1)=>(n/100).toFixed(d===1?2:d===10?1:0)+'%';
 function show(){
  const d=Number(step.value),n=Number(label.value);
  let count=0;
  for(const [el,vs] of rows){
   const selected=vs.filter(v=>bin(v,d)===n);
   el.hidden=!selected.length;
   if(!el.hidden){count++;el.querySelector('b').textContent=selected.map(v=>fmt(v)).join(' · ')}
  }
  document.querySelector('#count35').textContent=count+' of '+rows.length+' games match '+fmt(n,d)+(d===1?' exactly.':' after rounding.');
  document.querySelector('.list35').scrollTop=0;
 }
 function refresh(){
  const d=Number(step.value);
  const values=[...new Set(rows.flatMap(([,vs])=>vs.map(v=>bin(v,d))))].sort((a,b)=>a-b);
  const prev=bin(Number(label.value||9600),d);
  label.replaceChildren(...values.map(v=>new Option(fmt(v,d),v)));
  label.value=values.includes(prev)?prev:9600;
  show();
 }
 step.onchange=refresh;label.onchange=show;
 document.querySelector('#reset35').onclick=()=>{step.value='1';label.value='9600';refresh()};
 refresh();document.querySelector('#controls35').hidden=false;
})();
