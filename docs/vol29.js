(()=>{
 const el=id=>document.getElementById(id),seed=el('seed'),rounds=el('rounds'),slider=el('point29'),svg=el('chart29');
 const money=c=>(c<0?'−':'')+'€'+(Math.abs(c)/100).toFixed(2);
 const rng=s=>()=>{s=(s+0x6d2b79f5)>>>0;let t=Math.imul(s^(s>>>15),1|s);t^=t+Math.imul(t^(t>>>7),61|t);return ((t^(t>>>14))>>>0)/4294967296};
 let data=[],n,id;
 function model(s,threshold,pay){
  const next=rng(s),net=[0],returns=[0];let streak=0,longest=0,hits=0;
  for(let i=1;i<=n;i++){
   const value=next()<threshold?pay:0;
   if(value){hits++;streak=0}else longest=Math.max(longest,++streak);
   returns.push(value);net.push(net[i-1]+value-100);
  }
  return {net,returns,longest,hits,total:hits*pay};
 }
 function inspect(){
  const i=+slider.value;
  el('at29').textContent=i;
  el('inspect29').textContent='A '+money(data[0].net[i])+' · B '+money(data[1].net[i])+' · Expected '+money(-4*i);
  slider.setAttribute('aria-valuetext','Round '+i+' of '+n+', '+el('inspect29').textContent);
  const marker=el('cursor29');marker.setAttribute('transform','translate('+i*(svg.viewBox.baseVal.width-63)/n+' 0)');
 }
 function chart(){
  const w=Math.max(230,svg.clientWidth),h=svg.clientHeight,x=i=>51+i*(w-63)/n;
  const values=[...data[0].net,...data[1].net,-4*n],low=Math.min(...values),high=Math.max(...values);
  const step=[50,100,200,500,1000,2000,5000,10000,20000,50000,100000,500000].find(v=>v>=(high-low)/5);
  const min=Math.floor(low/step)*step,max=Math.ceil(high/step)*step,y=v=>14+(max-v)*(h-43)/(max-min);
  svg.setAttribute('viewBox','0 0 '+w+' '+h);
  let html='';
  for(let v=min;v<=max;v+=step)html+='<path stroke="'+(v?'#e1e2e8':'#989baa')+'" d="M51 '+y(v)+'H'+(w-12)+'"/><text x="44" y="'+(y(v)+4)+'" text-anchor="end">'+v/100+'</text>';
  for(let j=0;j<=4;j++){const i=Math.round(n*j/4);html+='<text x="'+x(i)+'" y="'+(h-7)+'" text-anchor="'+(j===4?'end':'middle')+'">'+i+'</text>'}
  for(const k of [1,0])html+='<polyline stroke="'+(k?'#7033bf':'#007764')+'" stroke-linejoin="round" fill="none" stroke-width="2.2" points="'+data[k].net.map((v,i)=>x(i)+','+y(v)).join(' ')+'"/>';
  html+='<path stroke="#16182a" stroke-dasharray="6 4" stroke-width="2" d="M51 '+y(0)+'L'+x(n)+' '+y(-4*n)+'"/><path id="cursor29" stroke="#16182a" opacity=".55" d="M51 7V'+(h-26)+'"/>';
  svg.innerHTML=html;inspect();
 }
 function display(){
  if(!/^\d{1,10}$/.test(seed.value.trim())||+seed.value>4294967295){el('err29').textContent='Enter a whole sample ID from 0 to 4294967295. The previous chart is still shown.';seed.focus();return}
  id=+seed.value;n=+rounds.value;seed.value=id;
  el('err29').textContent='';el('msg29').textContent='';
  data=[model(id,.8,120),model((id+2654435769)>>>0,.04,2400)];
  el('label29').textContent=n+' rounds · ID '+id;
  slider.max=n;slider.value=n;
  const stats=[['Total staked',()=>money(n*100)],['Total returned',m=>money(m.total)],['Net result',m=>money(m.net[n])],['Observed RTP',m=>(m.total/n).toFixed(2)+'%'],['Paying rounds',m=>m.hits],['Longest zero run',m=>m.longest]];
  el('stats29').innerHTML=stats.map(([k,fn])=>'<tr><th scope="row">'+k+'</th>'+data.map(m=>'<td>'+fn(m)+'</td>').join('')+'</tr>').join('');
  el('summary29').textContent='After '+n+' rounds the expected net result is '+money(-4*n)+' per game. The two samples finish '+money(Math.abs(data[0].net[n]-data[1].net[n]))+' apart.';
  chart();
 }
 const link=()=>location.origin+location.pathname+'?n='+n+'&seed='+id;
 function run(){display();if(!el('err29').textContent)history.replaceState(null,'',link())}
 function load(){
  const q=new URLSearchParams(location.search);
  rounds.value=['10','50','100','500','1000'].includes(q.get('n'))?q.get('n'):'100';
  seed.value=/^\d{1,10}$/.test(q.get('seed'))&&+q.get('seed')<=4294967295?q.get('seed'):'42';
  display()
 }
 el('run29').onclick=run;seed.onkeydown=e=>{if(e.key==='Enter')run()};
 el('new29').onclick=()=>{seed.value=(id+1)>>>0;run()};
 rounds.onchange=run;slider.oninput=inspect;
 el('reset29').onclick=()=>{rounds.value=100;seed.value=42;run()};
 el('share29').onclick=async()=>{const url=link();try{await navigator.clipboard.writeText(url);el('msg29').textContent='Sample link copied.'}catch{el('msg29').textContent=url}};
 el('csv29').onclick=()=>{
  const rows=['sample_id,round,stake_eur,a_return_eur,b_return_eur,a_net_eur,b_net_eur,expected_net_eur'];
  for(let i=1;i<=n;i++)rows.push([id,i,'1.00',...[data[0].returns[i],data[1].returns[i],data[0].net[i],data[1].net[i],-4*i].map(v=>(v/100).toFixed(2))].join(','));
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([rows.join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='SlotsFree-volatility-'+id+'-'+n+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 };
 document.querySelectorAll('.tickets').forEach((box,k)=>{for(let i=0;i<100;i++){const dot=document.createElement('span');if(i<(k?4:80))dot.className='pay29';box.append(dot)}});
 document.querySelector('.lab').hidden=false;load();window.addEventListener('popstate',load);window.addEventListener('resize',chart);
})();
