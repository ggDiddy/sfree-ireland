const filters = document.querySelector('.filters');
if (filters) {
  filters.hidden = false;
  filters.querySelectorAll('button').forEach(button => {
    button.onclick = () => {
      filters.querySelector('[aria-pressed=true]').setAttribute('aria-pressed', 'false');
      button.setAttribute('aria-pressed', 'true');
      document.querySelectorAll('#originals .card').forEach(card => {
        const group = Number(card.dataset.game) < 2 ? 'classic' : 'special';
        card.parentElement.hidden = !['all', group].includes(button.dataset.filter);
      });
    };
  });
}

function scores(game, a, b, c) {
  if (game === 3) return a === 3 && c === 3;
  if (game === 2) return a === 2 && b === 2 && c === 2;
  return a === b && b === c;
}

const game = document.querySelector('.play');
if (game) {
  const id = Number(game.dataset.id);
  const names = ['Cherry', 'Diamond', 'Seven', 'Bell'];
  const reels = game.querySelectorAll('img');
  const statusLine = game.querySelector('[role=status]');
  const start = document.querySelector('#start');
  const spin = document.querySelector('#spin');
  const end = document.querySelector('#end');
  let spins = 0, points = 0;
  function session(active) {
    start.hidden = active;
    spin.hidden = end.hidden = !active;
    spins = points = 0;
    statusLine.textContent = '0 spins · 0 points';
    reels.forEach(img => img.src = id + '.svg');
    (active ? spin : start).focus();
  }
  start.onclick = () => session(true);
  end.onclick = () => session(false);
  spin.onclick = () => {
    const result = Array.from(reels, img => {
      const symbol = Math.floor(Math.random() * Number(game.dataset.count));
      img.src = symbol + '.svg';
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        img.animate([{transform:'rotateX(90deg)'},{transform:'rotateX(0)'}],240);
      }
      return symbol;
    });
    if (scores(id, ...result)) points++;
    spins++;
    statusLine.textContent = result.map(i => names[i]).join(' / ') +
      ' — Spins: ' + spins + ' · Points: ' + points;
  };
}

const studios = document.querySelector('.studios');
if (studios) {
  studios.hidden = false;
  const search = studios.querySelector('input');
  const grid = document.querySelector('#catalogue');
  const games = [...grid.querySelectorAll('.release')].map((link,index) => {
    const tile=document.createElement('div');
    tile.className='gameTile release';
    link.classList.remove('release');
    for(const [key,val] of Object.entries(link.dataset)) tile.dataset[key]=val;
    tile.dataset.index=index;
    tile.dataset.month=link.dataset.ref?"Undated":link.querySelector('small').textContent.trim().split(' ').pop();
    tile.dataset.slug=link.dataset.slug||link.getAttribute('href').split('.')[0];
    link.replaceWith(tile);
    tile.append(link);
    return tile;
  });
  const more = document.querySelector('#more');
  const [rates, vol, kind, month, sort, scope] = ['rates','vol','kind','month','sort','scope'].map(id=>document.getElementById(id));  const trigger=document.querySelector('#open27'),box=document.querySelector('#extra27'),active=document.querySelector('.active27'),access=document.querySelector('#access27');
  const advanced=[rates,vol,kind,month,scope,access];
  trigger.onclick=()=>{box.hidden=!box.hidden;trigger.setAttribute('aria-expanded',String(!box.hidden))};
  box.addEventListener('keydown',e=>{if(e.key==='Escape'){trigger.click();trigger.focus()}});
  function update27(){
   const selected=advanced.filter(x=>x.value);
   trigger.querySelector('span').textContent='Filters'+(selected.length?' ('+selected.length+')':'');
   active.hidden=!(selected.length||search.value||sort.selectedIndex||studios.querySelector('[aria-pressed=true]').dataset.id!=='all');
   active.querySelector('span').textContent=selected.map(x=>x.options[x.selectedIndex].textContent).join(' · ');
  }

  for(const name of new Set(games.map(t=>t.dataset.month))) month.add(new Option(name,name));
  let saved=[];
  function reorder(){
    const title = c => c.querySelector('strong').textContent;
    games.sort((a,b)=>{
      const diff = Number(a.dataset.index)-Number(b.dataset.index);
      if(sort.value==='old'||sort.value==='latest'){
        const refs=Number(!!a.dataset.ref)-Number(!!b.dataset.ref);
        if(refs)return refs;
        if(a.dataset.ref)return diff;
        return sort.value==='old'?-diff:diff;
      }
      if(sort.value==='az'||sort.value==='za')return title(a).localeCompare(title(b),'en')*(sort.value==='az'?1:-1);
      return diff;
    });
    grid.append(...games);
    // Let the existing placement observer recalculate the first visible row.
    for(const tile of games) tile.hidden = true;
    resetResults();
  }
  window.addEventListener('sf-saved', e=>{
    saved=e.detail;
    if(scope.value)filterReleases();
  });
  const band = rate => rate < 94 ? 1 : rate < 96 ? 2 : rate < 97 ? 3 : 4;
  let limit = 12;
  const normalise = text => text.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g,' ').trim();
  function filterReleases() {
    const studio = studios.querySelector('[aria-pressed=true]').dataset.id;
    const query = normalise(search.value).replace(/(?:^| )demo$/, '').trim();
    const compactQuery = query.replace(/ /g, '');
    let count = 0;
    for (const card of games) {
      const title = normalise(card.querySelector('strong').textContent);
      const values = card.dataset.rates.split(',').filter(rate => !rates.selectedIndex || band(Number(rate)) === rates.selectedIndex);
      card.querySelector('.metrics span').textContent = values.map(x => x + '%').join(' · ');
      const matched = (!access.value || access.value===(card.dataset.slug==="3-liberty-eagles"?"review":card.dataset.ref?"ref":"demo")) && (!month.value || month.value===card.dataset.month)
        && (!scope.value || saved.includes(card.dataset.slug)) && values.length && (!kind.value || card.dataset.kind === kind.value)
        && (!vol.value || card.dataset.vol.split('|').includes(vol.value)) && (studio === 'all' || card.dataset.studio === studio) && (title.includes(query) || (compactQuery.length >= 4 && title.replace(/ /g, '').includes(compactQuery)));
      if (matched) count++;
      card.hidden = !matched || count > limit;
    }
    document.querySelector('#count').textContent = count
      ? 'Showing ' + Math.min(limit, count) + ' of ' + count + (count === 1 ? ' game' : ' games')
      : 'No matches. Try another combination or clear filters.';
    update27();
    more.hidden = limit >= count;
    more.textContent = 'Show ' + Math.min(12, Math.max(0, count-limit)) + ' more games ↓';
  }
  more.onclick = () => {
    const visible = new Set([...games].filter(card => !card.hidden));
    limit += 12;
    filterReleases();
    const next = [...games].find(card => !card.hidden && !visible.has(card));
    next?.querySelector('a').focus({preventScroll:true});
    next?.scrollIntoView({block:'start'});
  };
  function resetResults() {
    limit = 12;
    filterReleases();
  }
  studios.querySelectorAll('[data-id]').forEach(button => {
    button.onclick = () => {
      studios.querySelector('[aria-pressed=true]').setAttribute('aria-pressed', 'false');
      button.setAttribute('aria-pressed', 'true');
      resetResults();
    };
  });
  for (const select of [rates, vol, kind, month, scope, access]) select.onchange = resetResults;
  studios.querySelector('#resetGames').onclick = () => {
    search.focus({preventScroll:true}); search.value = ''; sort.selectedIndex=0; reorder();
    for (const select of [rates, vol, kind, month, scope, access]) select.selectedIndex = 0;
    studios.querySelector('[data-id="all"]').click();
  };
  sort.onchange = reorder;
  search.oninput = resetResults;
  filterReleases();
}

const math = document.querySelector('#math');
if (math) {
  const money = new Intl.NumberFormat('en-IE', {style:'currency',currency:'EUR'});
  const field = name => math.elements.namedItem(name);
  const preset = new URLSearchParams(location.search).get('rtp');
  if (preset && /^\d{1,3}(\.\d{1,2})?$/.test(preset) && Number(preset) <= 100) {
    field('rtp').value = preset;
  }
  function calculate() {
    const valid = math.checkValidity();
    const rtp = field('rtp').valueAsNumber;
    const total = field('stake').valueAsNumber * field('rounds').valueAsNumber;
    const loss = total * (100 - rtp) / 100;
    const outputs = {total, returned:total-loss, loss, edge:100-rtp};
    for (const [id,value] of Object.entries(outputs)) {
      document.getElementById(id).textContent = valid
        ? (id === 'edge' ? value.toFixed(2)+'%' : money.format(value)) : '—';
    }
    document.querySelector('#warning').textContent = valid
      ? 'All values are mathematical averages.'
      : 'Use 0–100% RTP, €0.01–100,000 per round and 1–1,000,000 whole rounds.';
  }
  math.oninput = calculate;
  math.onsubmit = event => event.preventDefault();
  math.onreset = () => setTimeout(calculate, 0);
  calculate();
}
