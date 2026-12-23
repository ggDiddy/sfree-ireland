(()=>{
 const controls=document.querySelector('.switch47');
 const buttons=[...controls.children],examples=[...controls.nextElementSibling.children];
 const select=i=>buttons.forEach((b,j)=>{
   b.setAttribute('aria-pressed',String(i===j));examples[j].hidden=i!==j;
 });
 buttons.forEach((b,i)=>b.onclick=()=>select(i));
 select(0);controls.hidden=false;
 const panel=document.querySelector('#panel');
 panel.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&!document.fullscreenElement)document.querySelector('#unload').click();
 });
})();
