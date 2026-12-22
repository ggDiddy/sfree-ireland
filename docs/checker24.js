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
   if(!valid || (exact ? record.title!==exact : !title.includes(term)) || (studio.value && studio.value!==record.studio))continue;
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
  const url=new URL(location.href);
  if(url.searchParams.has('game')){url.searchParams.delete('game');history.replaceState(history.state,'',url.href);}
  exact=null;min.value='96';studio.value='';query.value='';mode='any';render();min.focus();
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
 const preset=new Map([["3-cursed-chests-hold-win", "3 Cursed Chests: Hold & Win"], ["arizona-james-and-the-lost-relics", "Arizona James and The Lost Relics"], ["big-bass-cluster-catch", "Big Bass Cluster Catch"], ["buried-by-night", "Buried by Night"], ["coffee-dealer", "Coffee Dealer"], ["croco-clover", "Croco Clover"], ["death-becomes-you", "Death Becomes You"], ["demonic-dolls", "Demonic Dolls"], ["donny-dough-og", "Donny Dough OG"], ["double-mummy-s-jewels-1000", "Double Mummy’s Jewels 1000"], ["dr-zappo", "Dr Zappo"], ["eclipse-princess", "Eclipse Princess"], ["epic-sixsixsix", "Epic SixSixSix"], ["epic-ze-zeus", "Epic Ze Zeus"], ["fender-bender-clusterbreaker", "Fender & Bender ClusterBreaker"], ["fist-of-destruction-megamultiplier", "Fist of Destruction Megamultiplier"], ["genie-triple-wish", "Genie Triple Wish!"], ["ghost-vision", "Ghost Vision"], ["great-game-rockies", "Great Game Rockies"], ["great-game-serengeti", "Great Game Serengeti"], ["great-great-ghosts", "Great Great Ghosts"], ["grug-make-fire", "Grug Make Fire"], ["hacked-hand-of-anubis", "HACKED Hand of Anubis"], ["hellmageddon", "Hellmageddon"], ["le-bandit-hold-win", "Le Bandit Hold & Win"], ["le-clubber", "Le Clubber"], ["le-football-fan", "Le Football Fan"], ["le-gift-grabber", "Le Gift Grabber"], ["le-hooligan", "Le Hooligan"], ["le-prechaun", "Le Prechaun"], ["le-santa-hold-win", "Le Santa Hold & Win"], ["le-sortudo", "Le Sortudo"], ["le-vampire", "Le Vampire"], ["lead-for-lunch", "Lead for Lunch"], ["magic-piggy-og", "Magic Piggy OG"], ["man-vs-ape", "Man vs Ape"], ["marlin-masters-og", "Marlin Masters OG"], ["max-win-machine", "Max Win Machine"], ["minted-mike", "Minted Mike"], ["nitro-nights", "Nitro Nights"], ["red-hot-chili-clovers", "Red Hot Chili Clovers"], ["red-rascal", "Red Rascal"], ["sand-and-ashes", "Sand and Ashes"], ["starlight-princess-pop", "Starlight Princess POP"], ["supreme-zeus", "Supreme Zeus"], ["sweet-bonanza-xmas-2500", "Sweet Bonanza Xmas 2500"], ["the-jade-path-hold-win", "The Jade Path Hold & Win"], ["wicked-grin", "Wicked Grin"], ["xmas-guardians-megaways", "Xmas Guardians Megaways"], ["3-liberty-eagles", "3 Liberty Eagles"], ["viva-lock-vegas", "Viva Lock Vegas"], ["jiggy-s-pot-o-gold", "Jiggy’s Pot O’ Gold"], ["razor-shark-jackpots", "Razor Shark Jackpots"], ["vegas-vault", "Vegas Vault"], ["diamonds-4-the-win", "Diamonds 4 The Win"], ["retroverse", "RetroVerse"], ["big-bamboo-2", "Big Bamboo 2"], ["wild-swarm-3-chocolate-eggs", "Wild Swarm 3 Chocolate Eggs"], ["red-hot-multipliers", "Red Hot Multipliers"], ["the-great-banker", "The Great Banker"], ["bait-n-bank", "Bait 'n' Bank"], ["sea-of-spirits", "Sea of Spirits"], ["happy-bamboo", "Happy Bamboo"], ["tricky-treats", "Tricky Treats"], ["tarot-treasures", "Tarot Treasures"], ["masked-mayhem", "Masked Mayhem"], ["bamboo-ways", "Bamboo Ways"], ["fire-pig-push-ways", "Fire Pig Push Ways"], ["wild-swarm-triple-hive", "Wild Swarm Triple Hive"], ["power-paws", "Power Paws"], ["iron-phoenix", "Iron Phoenix"], ["fang-city", "Fang City"], ["henry-the-ape", "Henry The Ape"], ["regal-knights", "Regal Knights"], ["olympus-unleashed", "Olympus Unleashed"], ["3-magic-pots", "3 Magic Pots"], ["candy-blast", "Candy Blast"], ["big-bite-push-ways", "Big Bite Push Ways"], ["power-vault", "Power Vault"], ["dragon-hopper", "Dragon Hopper"], ["mystery-of-the-nile", "Mystery of the Nile"], ["10-flaming-bisons", "10 Flaming Bisons"], ["jaguar-drop", "Jaguar Drop"], ["cats-of-olympuss", "Cats of Olympuss"], ["big-bam-book", "Big Bam-book"], ["razor-ways", "Razor Ways"], ["the-grand-show", "The Grand Show"], ["retro-sweets", "Retro Sweets"], ["dj-cat", "DJ Cat"], ["samurai-s-katana", "Samurai's Katana"], ["shamrock-saints", "Shamrock Saints"], ["wild-swarm-2", "Wild Swarm 2"], ["big-bite", "Big Bite"], ["hearts-highway", "Hearts Highway"], ["dj-fox", "DJ Fox"], ["esqueleto-explosivo", "Esqueleto Explosivo"], ["pink-elephants", "Pink Elephants"], ["esqueleto-explosivo-2-reborn", "Esqueleto Explosivo 2 – Reborn"], ["pink-elephants-2-reborn", "Pink Elephants 2 – Reborn"]]).get(new URLSearchParams(location.search).get('game'));
 let exact=preset;
 query.addEventListener('input',()=>{if(exact){exact=null;clearGame()}},true);
 function clearGame(){
  const url=new URL(location.href);
  if(url.searchParams.has('game')){url.searchParams.delete('game');history.replaceState(history.state,'',url.href)}
 }
 if(preset){query.value=preset;studio.value='';}
 render();get('panel').hidden=false;download.hidden=false;
})();
