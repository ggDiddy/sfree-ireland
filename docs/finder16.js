(() => {
  const form=document.querySelector('#finder');
  if(form){
    const rows=[...document.querySelectorAll('.row16')];
    const clean=t=>t.toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
    const matches=rows.map(row=>clean([...row.querySelectorAll(".identity16, :scope > p, :scope > div:nth-child(3), summary, .rule31 p:first-child")].map(n=>n.textContent).join(" ")));
    const hashRow=()=>rows.find(r=>'#'+r.id===location.hash);
    const apply=()=>{
      let count=0;
      const params=new URLSearchParams(new FormData(form));
      const terms=clean(params.get('q')).split(' ');
      const compact=terms.filter(t=>t!=='demo').join('');
      rows.forEach((row,i)=>{
        row.hidden=!((terms.every(t=>matches[i].includes(t)) || (compact.length>=4 && (!terms.includes('demo') || row.dataset.access!=='Review only') && clean(row.querySelector('h2').textContent).replace(/ /g,'').includes(compact))) &&
          ['access','vol','studio','versions'].every(k=>!params.get(k)||params.get(k)===row.dataset[k]));
        if(!row.hidden) count++;
      });
      document.querySelector('#total16').textContent=count ? count+' of 100 games' : 'No matches. Try a shorter search or clear the filters.';
    };
    function restore(){
      const query=new URLSearchParams(location.search);
      for(const field of form.elements) if(field.name)field.value=query.get(field.name)||'';
      apply();
      const target=hashRow();
      if(target){
        if(['Studio demo','Review only'].includes(target.dataset.access)){
          location.replace(target.querySelector('h2 a').href);
          return;
        }
        if(target.hidden){form.reset();apply()}
        const guide=target.querySelector('.rule31');
        if(guide)guide.open=true;
        target.scrollIntoView({block:'center'});
      }
    }
    function update(){
      const params=new URLSearchParams();
      for(const [key,value] of new FormData(form))if(key!=='q'&&value)params.set(key,value);
      if(location.protocol.startsWith('http'))history.replaceState(null,'',location.pathname+(params.size?'?'+params:''));
      apply();
    }
    form.hidden=false;
    form.addEventListener('input',update);
    form.onsubmit=e=>e.preventDefault();
    form.onreset=()=>queueMicrotask(update);
    window.addEventListener('hashchange',restore);
    restore();
  }
  const studio=document.querySelector('#calStudio');
  if(studio){
    document.querySelector('#calendarFilter').hidden=false;
    studio.onchange=()=>{
      let n=0,first=true;
      for(const group of document.querySelectorAll('.month16')){
        let m=0;
        for(const row of group.querySelectorAll('.date16')){
          row.hidden=!!studio.value && row.dataset.label!==studio.value;
          if(!row.hidden)m++;
        }
        group.hidden=!m;
        group.open=first && m>0;
        if(m)first=false;
        group.querySelector('summary span').textContent=m;
        n+=m;
      }
      document.querySelector('#calCount').textContent=n+(n===1?' slot':' slots');
    };
    studio.onchange();
  }
})();
