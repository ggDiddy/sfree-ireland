(()=>{
 const root=document.querySelector('#compare'), group=root.querySelector('fieldset'), inputs=[...group.querySelectorAll('input')], status=root.querySelector('[role=status]');
 function render(){
  const selected=inputs.filter(i=>i.checked);
  for(const i of inputs){
   for(const cell of root.querySelectorAll('[data-brand="'+i.value+'"]'))cell.hidden=!i.checked;
  }
  root.style.setProperty('--count',selected.length);
  status.textContent=selected.length===2?'Comparing two reviews. Select the third to change the pair.':'Showing all three reviews.';
 }
 group.addEventListener('change',e=>{
  if(inputs.filter(i=>i.checked).length<2){
   e.target.checked=true;
   status.textContent='Keep at least two reviews selected. Add the third before removing another.';
  }else render();
 });
 group.querySelector('button').onclick=()=>{inputs.forEach(i=>i.checked=true);render()};
 group.hidden=false;render();
 window.addEventListener('pageshow',render);
})();
