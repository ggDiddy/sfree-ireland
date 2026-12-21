(()=>{
 const get=id=>document.getElementById('rv'+id);
 const min=get('min'),query=get('query'),studio=get('studio'),download=get('export');
 const choices=Array.from(document.querySelectorAll('.rvchoices button'));
 const bars=Array.from(document.querySelectorAll('.rvline span'));
 const normalize=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
 const rows=Array.from(document.querySelectorAll('.rvrow'),el=>{
  const record=JSON.parse(el.dataset.record);
  const chips=Array.from(el.querySelectorAll('[data-rate]'));
  return {el,record,title:normalize(record.title),chips,result:el.querySelector('.rvresult')};
 });
 let mode='any',selection=[],limit;
 function render(){
  const raw=min.value.trim().replace(',','.');
  const valid=/^\d{1,3}(\.\d{1,2})?$/.test(raw)&&Number(raw)<=100;
  min.setAttribute('aria-invalid',String(!valid));
  get('err').textContent=valid?'':'Enter a percentage from 0 to 100 with up to two decimals.';
  get('summary').hidden=!valid;
  const term=normalize(query.value);
  limit=Math.round(Number(raw)*100);
  selection=[];
  const counts={any:0,all:0,some:0,none:0};
  let single=0;
  for(const row of rows){
   const {el,record,title,chips,result}=row;
   el.hidden=true;
   if(!valid || !title.includes(term) || (studio.value && studio.value!==record.studio))continue;
   let hits=0;
   for(const chip of chips){
    const ok=Number(chip.dataset.rate)>=limit;
    chip.classList.toggle('rvyes',ok);
    chip.setAttribute('aria-label',chip.textContent+(ok?' meets minimum':' below minimum'));
    if(ok)hits++;
   }
   const group=hits===0?'none':hits===chips.length?'all':'some';
   counts.any++;counts[group]++;
   if(group==='all' && chips.length===1) single++;
   if(mode!=='any' && group!==mode)continue;
   result.textContent=chips.length===1?(hits?'Meets · single value':'Below · single value'):hits+' of '+chips.length+' meet';
   el.hidden=false;
   selection.push({...record,minimum_rtp_percent:(limit/100).toFixed(2),values_meeting_minimum:hits,match_group:group,single_value:chips.length===1?'yes':'no'});
  }
  choices.forEach((b,i)=>{
   const key=b.dataset.mode;
   b.querySelector('b').textContent=counts[key];
   b.setAttribute('aria-pressed',String(key===mode));
   if(i)bars[i-1].style.width=100*counts[key]/(counts.any||1)+'%';
  });
  get('note').textContent=single?single+' of '+counts.all+' in “All meet” '+(single===1?'has':'have')+' only one recorded value. Other versions may exist.':'Counts reflect your title and studio filters.';
  get('count').textContent=valid?selection.length+' of '+counts.any+' titles shown':'Check the minimum RTP';
  get('key').textContent=valid?'✓ At least '+(limit/100).toFixed(2)+'% · All listed values shown':'';
  get('empty').hidden=!valid||selection.length>0;
  download.disabled=!selection.length;
  download.textContent='↓ Download CSV ('+selection.length+')';
 }
 for(const field of [query,min,studio])field.addEventListener('input',render);
 studio.addEventListener('change',render);
 for(const b of choices)b.addEventListener('click',()=>{mode=b.dataset.mode;render()});
 get('reset').addEventListener('click',()=>{
  min.value='96';studio.value='';query.value='';mode='any';render();min.focus();
 });
 download.addEventListener('click',()=>{
  if(!selection.length)return;
  const keys=Object.keys(selection[0]);
  const escape=v=>'"'+String(v).replace(/"/g,'""')+'"';
  const lines=[keys.join(','),...selection.map(r=>keys.map(k=>escape(r[k])).join(','))];
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(['\uFEFF',lines.join('\r\n'),'\r\n'],{type:'text/csv;charset=utf-8'}));
  a.download='SlotsFree-RTP-'+(limit/100).toFixed(2)+'-'+mode+'-'+selection.length+'.csv';
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 });
 render();get('panel').hidden=false;download.hidden=false;
})();
