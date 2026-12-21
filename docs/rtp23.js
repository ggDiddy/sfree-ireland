(()=>{
 const box=document.querySelector('#pair');
 if(box){
  const read=input=>{const s=input.value.trim().replace(',','.');
   return /^\d{1,3}(\.\d{1,2})?$/.test(s)&&Number(s)<=100?Math.round(Number(s)*100):null};
  function show(){
   const [a,b]=Array.from(box.querySelectorAll('input'),read);
   box.querySelector('output').textContent=a===null||b===null?'Enter two percentages from 0 to 100 with up to two decimals. An unknown value cannot be compared.':a===b?'The displayed figures match. This does not establish identical rules.':'The '+(a>b?'demo':'paid game')+' figure is higher by '+(Math.abs(a-b)/100).toFixed(2)+' percentage points.';
  }
  box.hidden=false;box.addEventListener('input',show);show();
 }
 const filters=document.querySelector('#filters');
 if(filters){
  const rows=Array.from(document.querySelectorAll('.rtrows tbody tr'));
  const list=document.querySelector('.rtrows');
  function filter(){
   const term=filters.querySelector('input').value.trim().toLowerCase();
   const mode=filters.querySelector('select').selectedIndex;
   let count=0;
   for(const row of rows){
    const gap=Number(row.dataset.gap);
    const ok=[true,gap>=10,gap>=9.95&&gap<10,row.dataset.group==='Original',row.dataset.group==='Extension',gap===0][mode];
    row.hidden=!(ok&&row.cells[0].textContent.toLowerCase().includes(term));
    if(!row.hidden) count++;
   }
   list.scrollTop=0;filters.querySelector('output').textContent=count?count+' of '+rows.length+' titles':'No matches. Clear the search or change the filter.';
  }
  filters.hidden=false;filters.addEventListener('input',filter);filters.addEventListener('change',filter);filter();
 }
})();
