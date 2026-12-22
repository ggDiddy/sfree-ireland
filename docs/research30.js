(()=>{
 const sets=[{"All studios": [7, 50, 8, 31, 3, 20], "Hacksaw Gaming": [0, 3, 7, 28, 2, 20], "Pragmatic Play": [3, 0, 1, 3, 1, 0], "Push Gaming": [0, 46, 0, 0, 0, 0], "Relax Gaming": [0, 1, 0, 0, 0, 0], "Thunderkick": [4, 0, 0, 0, 0, 0], "Original sample": [3, 4, 8, 31, 3, 20]}, {"All pairs": [3000, 1587, 264], "Same studio": [1065, 584, 200], "Different studios": [1935, 1003, 64], "Multiple values for both": [2685, 1255, 246]}];
 const fmt=n=>n.toLocaleString('en-IE');
 document.querySelectorAll('.plot30').forEach((plot,k)=>{
  const select=plot.querySelector('select'),bars=[...plot.querySelectorAll('.bar30')],report=plot.querySelector('p'),save=plot.querySelector('button');
  let values,total;
  function show(){
   const data=sets[k][select.value];
   values=data.slice(0,bars.length);total=values.reduce((a,b)=>a+b,0);
   bars.forEach((bar,j)=>{
    bar.querySelector('i').style.width=(100*values[j]/total)+'%';
    bar.querySelector('b').textContent=fmt(values[j]);
    bar.title=(100*values[j]/total).toFixed(1)+'%';
   });
   report.textContent=k?fmt(values[1])+' of '+fmt(total)+' pairs ('+(100*values[1]/total).toFixed(1)+'%) reversed order.':
   (total-values[0])+' of '+total+' '+(total===1?'title':'titles')+' with multiple values. '+data[5]+' with a gap of at least 10 percentage points.';
  }
  select.onchange=show;select.parentElement.hidden=false;save.hidden=false;show();
  save.onclick=()=>{
   const canvas=document.createElement('canvas');canvas.width=1600;canvas.height=1000;
   const ctx=canvas.getContext('2d');
   function text(value,x,y,size,weight=700,colour='#16182a'){
    ctx.fillStyle=colour;ctx.font=weight+' '+size+'px Arial, sans-serif';ctx.fillText(value,x,y,1450);
   }
   ctx.fillStyle='#fffdf6';ctx.fillRect(0,0,1600,1000);ctx.fillStyle='#16182a';ctx.fillRect(0,0,1600,226);
   text('SLOTSFREE.IO    /    DECEMBER 2026',72,67,28,700,'#51e4bd');
   text(k?'Slot RTP order at the highest and lowest values':'Distinct RTP values per slot',72,159,57,800,'white');
   text(select.value+'   /   '+fmt(total)+(k?' pairs':total===1?' title':' titles'),72,300,42);
   bars.forEach((bar,i)=>{
    const y=366+i*(440/bars.length);
    text(bar.querySelector('span').textContent,72,y+33,34);
    ctx.fillStyle='#e2e4ec';ctx.fillRect(320,y,1010,44);
    ctx.fillStyle=i===1?'#008267':'#6653bb';ctx.fillRect(320,y,1010*values[i]/total,44);
    text(fmt(values[i]),1370,y+35,36);
   });
   text(report.textContent,72,836,32);
   text('Selected sample of published configurations. No operator-level testing.',72,902,28,400);
   text('Source: www.slotsfree.io/research.html  ·  '+(k?'Pair comparisons':'Title data'),72,954,28);
   const a=document.createElement('a');a.download='SlotsFree-'+(k?'pairs':'RTP')+'-'+select.value.replaceAll(' ','-')+'.png';a.href=canvas.toDataURL();a.click();
  };
 });
 document.querySelectorAll('.copy30').forEach(button=>{
  button.hidden=false;
  button.onclick=async()=>{
   const citation=button.previousElementSibling;
   try{await navigator.clipboard.writeText(citation.textContent);button.textContent='Copied ✓'}
   catch{const r=document.createRange();r.selectNodeContents(citation);const s=getSelection();s.removeAllRanges();s.addRange(r);button.textContent='Text selected · copy manually'}
   setTimeout(()=>button.textContent='Copy citation',3500)
  };
 });
})();
