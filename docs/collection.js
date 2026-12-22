(() => {
const titles = {"10-flaming-bisons": ["10 Flaming Bisons", "covers/10-flaming-bisons.webp", "Push Gaming", "10-flaming-bisons.html"], "3-liberty-eagles": ["3 Liberty Eagles", "covers/3-liberty-eagles.webp", "Push Gaming", "3-liberty-eagles.html"], "3-magic-pots": ["3 Magic Pots", "covers/3-magic-pots.webp", "Push Gaming", "3-magic-pots.html"], "bait-n-bank": ["Bait 'n' Bank", "covers/bait-n-bank.webp", "Push Gaming", "bait-n-bank.html"], "bamboo-ways": ["Bamboo Ways", "covers/bamboo-ways.webp", "Push Gaming", "bamboo-ways.html"], "big-bam-book": ["Big Bam-book", "covers/big-bam-book.webp", "Push Gaming", "big-bam-book.html"], "big-bamboo-2": ["Big Bamboo 2", "covers/big-bamboo-2.webp", "Push Gaming", "big-bamboo-2.html"], "big-bite": ["Big Bite", "covers/big-bite.webp", "Push Gaming", "big-bite.html"], "big-bite-push-ways": ["Big Bite Push Ways", "covers/big-bite-push-ways.webp", "Push Gaming", "big-bite-push-ways.html"], "candy-blast": ["Candy Blast", "covers/candy-blast.webp", "Push Gaming", "candy-blast.html"], "cats-of-olympuss": ["Cats of Olympuss", "covers/cats-of-olympuss.webp", "Push Gaming", "cats-of-olympuss.html"], "diamonds-4-the-win": ["Diamonds 4 The Win", "covers/diamonds-4-the-win.webp", "Push Gaming", "diamonds-4-the-win.html"], "dj-cat": ["DJ Cat", "covers/dj-cat.webp", "Push Gaming", "dj-cat.html"], "dj-fox": ["DJ Fox", "covers/dj-fox.webp", "Push Gaming", "dj-fox.html"], "dragon-hopper": ["Dragon Hopper", "covers/dragon-hopper.webp", "Push Gaming", "dragon-hopper.html"], "esqueleto-explosivo": ["Esqueleto Explosivo", "covers/esqueleto-explosivo.webp", "Thunderkick", "esqueleto-explosivo.html"], "esqueleto-explosivo-2-reborn": ["Esqueleto Explosivo 2 – Reborn", "covers/esqueleto-explosivo-2-reborn.webp", "Thunderkick", "esqueleto-explosivo-2-reborn.html"], "fang-city": ["Fang City", "covers/fang-city.webp", "Push Gaming", "fang-city.html"], "fire-pig-push-ways": ["Fire Pig Push Ways", "covers/fire-pig-push-ways.webp", "Push Gaming", "fire-pig-push-ways.html"], "happy-bamboo": ["Happy Bamboo", "covers/happy-bamboo.webp", "Push Gaming", "happy-bamboo.html"], "hearts-highway": ["Hearts Highway", "covers/hearts-highway.webp", "Push Gaming", "hearts-highway.html"], "henry-the-ape": ["Henry The Ape", "covers/henry-the-ape.webp", "Push Gaming", "henry-the-ape.html"], "iron-phoenix": ["Iron Phoenix", "covers/iron-phoenix.webp", "Push Gaming", "iron-phoenix.html"], "jaguar-drop": ["Jaguar Drop", "covers/jaguar-drop.webp", "Push Gaming", "jaguar-drop.html"], "jiggy-s-pot-o-gold": ["Jiggy’s Pot O’ Gold", "covers/jiggy-s-pot-o-gold.webp", "Push Gaming", "jiggy-s-pot-o-gold.html"], "masked-mayhem": ["Masked Mayhem", "covers/masked-mayhem.webp", "Push Gaming", "masked-mayhem.html"], "mystery-of-the-nile": ["Mystery of the Nile", "covers/mystery-of-the-nile.webp", "Push Gaming", "mystery-of-the-nile.html"], "olympus-unleashed": ["Olympus Unleashed", "covers/olympus-unleashed.webp", "Push Gaming", "olympus-unleashed.html"], "pink-elephants": ["Pink Elephants", "covers/pink-elephants.webp", "Thunderkick", "pink-elephants.html"], "pink-elephants-2-reborn": ["Pink Elephants 2 – Reborn", "covers/pink-elephants-2-reborn.webp", "Thunderkick", "pink-elephants-2-reborn.html"], "power-paws": ["Power Paws", "covers/power-paws.webp", "Push Gaming", "power-paws.html"], "power-vault": ["Power Vault", "covers/power-vault.webp", "Push Gaming", "power-vault.html"], "razor-shark-jackpots": ["Razor Shark Jackpots", "covers/razor-shark-jackpots.webp", "Push Gaming", "razor-shark-jackpots.html"], "razor-ways": ["Razor Ways", "covers/razor-ways.webp", "Push Gaming", "razor-ways.html"], "red-hot-multipliers": ["Red Hot Multipliers", "covers/red-hot-multipliers.webp", "Push Gaming", "red-hot-multipliers.html"], "regal-knights": ["Regal Knights", "covers/regal-knights.webp", "Push Gaming", "regal-knights.html"], "retro-sweets": ["Retro Sweets", "covers/retro-sweets.webp", "Push Gaming", "retro-sweets.html"], "retroverse": ["RetroVerse", "covers/retroverse.webp", "Push Gaming", "retroverse.html"], "samurai-s-katana": ["Samurai's Katana", "covers/samurai-s-katana.webp", "Push Gaming", "samurai-s-katana.html"], "sea-of-spirits": ["Sea of Spirits", "covers/sea-of-spirits.webp", "Push Gaming", "sea-of-spirits.html"], "shamrock-saints": ["Shamrock Saints", "covers/shamrock-saints.webp", "Push Gaming", "shamrock-saints.html"], "tarot-treasures": ["Tarot Treasures", "covers/tarot-treasures.webp", "Push Gaming", "tarot-treasures.html"], "the-grand-show": ["The Grand Show", "covers/the-grand-show.webp", "Push Gaming", "the-grand-show.html"], "the-great-banker": ["The Great Banker", "covers/the-great-banker.webp", "Push Gaming", "the-great-banker.html"], "tricky-treats": ["Tricky Treats", "covers/tricky-treats.webp", "Push Gaming", "tricky-treats.html"], "vegas-vault": ["Vegas Vault", "covers/vegas-vault.webp", "Push Gaming", "vegas-vault.html"], "viva-lock-vegas": ["Viva Lock Vegas", "covers/viva-lock-vegas.webp", "Push Gaming", "viva-lock-vegas.html"], "wild-swarm-2": ["Wild Swarm 2", "covers/wild-swarm-2.webp", "Push Gaming", "wild-swarm-2.html"], "wild-swarm-3-chocolate-eggs": ["Wild Swarm 3 Chocolate Eggs", "covers/wild-swarm-3-chocolate-eggs.webp", "Push Gaming", "wild-swarm-3-chocolate-eggs.html"], "wild-swarm-triple-hive": ["Wild Swarm Triple Hive", "covers/wild-swarm-triple-hive.webp", "Push Gaming", "wild-swarm-triple-hive.html"],
 "man-vs-ape": [
  "Man vs Ape",
  "cover-man-vs-ape.webp",
  "Pragmatic Play"
 ],
 "donny-dough-og": [
  "Donny Dough OG",
  "cover-donny-dough-og.webp",
  "Hacksaw Gaming"
 ],
 "eclipse-princess": [
  "Eclipse Princess",
  "cover-eclipse-princess.webp",
  "Hacksaw Gaming"
 ],
 "fender-bender-clusterbreaker": [
  "Fender & Bender ClusterBreaker",
  "cover-fender-bender-clusterbreaker.webp",
  "Relax Gaming"
 ],
 "great-great-ghosts": [
  "Great Great Ghosts",
  "cover-great-great-ghosts.webp",
  "Pragmatic Play"
 ],
 "hacked-hand-of-anubis": [
  "HACKED Hand of Anubis",
  "cover-hacked-hand-of-anubis.webp",
  "Hacksaw Gaming"
 ],
 "genie-triple-wish": [
  "Genie Triple Wish!",
  "cover-genie-triple-wish.webp",
  "Pragmatic Play"
 ],
 "red-hot-chili-clovers": [
  "Red Hot Chili Clovers",
  "cover-red-hot-chili-clovers.webp",
  "Hacksaw Gaming"
 ],
 "le-santa-hold-win": [
  "Le Santa Hold & Win",
  "cover-le-santa-hold-win.webp",
  "Hacksaw Gaming"
 ],
 "big-bass-cluster-catch": [
  "Big Bass Cluster Catch",
  "cover-big-bass-cluster-catch.webp",
  "Pragmatic Play"
 ],
 "hellmageddon": [
  "Hellmageddon",
  "cover-hellmageddon.webp",
  "Hacksaw Gaming"
 ],
 "sweet-bonanza-xmas-2500": [
  "Sweet Bonanza Xmas 2500",
  "cover-sweet-bonanza-xmas-2500.webp",
  "Pragmatic Play"
 ],
 "skybound-bail2win": [
  "Skybound Bail2Win",
  "cover-skybound-bail2win.webp",
  "Hacksaw Gaming"
 ],
 "starlight-princess-pop": [
  "Starlight Princess POP",
  "cover-starlight-princess-pop.webp",
  "Pragmatic Play"
 ],
 "le-gift-grabber": [
  "Le Gift Grabber",
  "cover-le-gift-grabber.webp",
  "Hacksaw Gaming"
 ],
 "xmas-guardians-megaways": [
  "Xmas Guardians Megaways",
  "cover-xmas-guardians-megaways.webp",
  "Pragmatic Play"
 ],
 "croco-clover": [
  "Croco Clover",
  "cover-croco-clover.webp",
  "Hacksaw Gaming"
 ],
 "ghost-vision": [
  "Ghost Vision",
  "cover-ghost-vision.webp",
  "Hacksaw Gaming"
 ],
 "double-mummy-s-jewels-1000": [
  "Double Mummy’s Jewels 1000",
  "cover-double-mummy-s-jewels-1000.webp",
  "Pragmatic Play"
 ],
 "buried-by-night": [
  "Buried by Night",
  "cover-buried-by-night.webp",
  "Hacksaw Gaming"
 ],
 "le-clubber": [
  "Le Clubber",
  "cover-le-clubber.webp",
  "Hacksaw Gaming"
 ],
 "epic-sixsixsix": [
  "Epic SixSixSix",
  "cover-epic-sixsixsix.webp",
  "Hacksaw Gaming"
 ],
 "coffee-dealer": [
  "Coffee Dealer",
  "cover-coffee-dealer.webp",
  "Hacksaw Gaming"
 ],
 "the-jade-path-hold-win": [
  "The Jade Path Hold & Win",
  "cover-the-jade-path-hold-win.webp",
  "Hacksaw Gaming"
 ],
 "wicked-grin": [
  "Wicked Grin",
  "cover-wicked-grin.webp",
  "Hacksaw Gaming"
 ],
 "demonic-dolls": [
  "Demonic Dolls",
  "cover-demonic-dolls.webp",
  "Hacksaw Gaming"
 ],
 "le-vampire": [
  "Le Vampire",
  "cover-le-vampire.webp",
  "Hacksaw Gaming"
 ],
 "dr-zappo": [
  "Dr Zappo",
  "cover-dr-zappo.webp",
  "Hacksaw Gaming"
 ],
 "fist-of-destruction-megamultiplier": [
  "Fist of Destruction Megamultiplier",
  "cover-fist-of-destruction-megamultiplier.webp",
  "Hacksaw Gaming"
 ],
 "le-bandit-hold-win": [
  "Le Bandit Hold & Win",
  "covers/le-bandit-hold-win.jpg",
  "Hacksaw Gaming"
 ],
 "great-game-serengeti": [
  "Great Game Serengeti",
  "covers/great-game-serengeti.jpg",
  "Hacksaw Gaming"
 ],
 "minted-mike": [
  "Minted Mike",
  "covers/minted-mike.jpg",
  "Hacksaw Gaming"
 ],
 "arizona-james-and-the-lost-relics": [
  "Arizona James and The Lost Relics",
  "cover-arizona-james-and-the-lost-relics.webp",
  "Hacksaw Gaming"
 ],
 "epic-ze-zeus": [
  "Epic Ze Zeus",
  "covers/epic-ze-zeus.jpg",
  "Hacksaw Gaming"
 ],
 "max-win-machine": [
  "Max Win Machine",
  "covers/max-win-machine.jpg",
  "Hacksaw Gaming"
 ],
 "le-sortudo": [
  "Le Sortudo",
  "covers/le-sortudo.jpg",
  "Hacksaw Gaming"
 ],
 "supreme-zeus": [
  "Supreme Zeus",
  "covers/supreme-zeus.jpg",
  "Hacksaw Gaming"
 ],
 "marlin-masters-og": [
  "Marlin Masters OG",
  "covers/marlin-masters-og.jpg",
  "Hacksaw Gaming"
 ],
 "lead-for-lunch": [
  "Lead for Lunch",
  "covers/lead-for-lunch.jpg",
  "Hacksaw Gaming"
 ],
 "le-prechaun": [
  "Le Prechaun",
  "covers/le-prechaun.jpg",
  "Hacksaw Gaming"
 ],
 "grug-make-fire": [
  "Grug Make Fire",
  "covers/grug-make-fire.jpg",
  "Hacksaw Gaming"
 ],
 "death-becomes-you": [
  "Death Becomes You",
  "covers/death-becomes-you.jpg",
  "Hacksaw Gaming"
 ],
 "nitro-nights": [
  "Nitro Nights",
  "covers/nitro-nights.jpg",
  "Hacksaw Gaming"
 ],
 "great-game-rockies": [
  "Great Game Rockies",
  "covers/great-game-rockies.jpg",
  "Hacksaw Gaming"
 ],
 "le-football-fan": [
  "Le Football Fan",
  "covers/le-football-fan.jpg",
  "Hacksaw Gaming"
 ],
 "le-hooligan": [
  "Le Hooligan",
  "covers/le-hooligan.jpg",
  "Hacksaw Gaming"
 ],
 "3-cursed-chests-hold-win": [
  "3 Cursed Chests: Hold & Win",
  "cover-3-cursed-chests-hold-win.webp",
  "Hacksaw Gaming"
 ],
 "red-rascal": [
  "Red Rascal",
  "covers/red-rascal.jpg",
  "Hacksaw Gaming"
 ],
 "sand-and-ashes": [
  "Sand and Ashes",
  "covers/sand-and-ashes.jpg",
  "Hacksaw Gaming"
 ],
 "magic-piggy-og": [
  "Magic Piggy OG",
  "covers/magic-piggy-og.jpg",
  "Hacksaw Gaming"
 ],
 "cherry-pop": [
  "Cherry Pop",
  "0.svg",
  "SlotsFree original"
 ],
 "diamond-rush": [
  "Diamond Rush",
  "1.svg",
  "SlotsFree original"
 ],
 "seven-club": [
  "Seven Club",
  "2.svg",
  "SlotsFree original"
 ],
 "golden-bell": [
  "Golden Bell",
  "3.svg",
  "SlotsFree original"
 ]
};
const key = 'slotsfree.library.1';
const one = selector => document.querySelector(selector);
const empty = () => ({saved:[], recent:[], enabled:false});
const valid = list => Array.isArray(list) ? [...new Set(list.filter(id => typeof id === 'string' && Object.hasOwn(titles,id)))] : [];
function read() {
  try {
    const value = JSON.parse(localStorage.getItem(key)) || {};
    const enabled = value.enabled === true;
    return {saved:valid(value.saved),recent:enabled ? valid(value.recent).slice(0,12) : [],enabled};
  } catch { return empty(); }
}
function write(value) {
  try { localStorage.setItem(key,JSON.stringify(value)); }
  catch { alert('Browser storage is unavailable. Check your site settings.'); }
  sync();
}
function heart(id, full=false) {
  const button = document.createElement('button');
  button.type='button';
  button.className=full?'saveFull':'saveHeart';
  button.dataset.save=id;
  button.onclick=()=>{
    const value=read();
    value.saved=value.saved.includes(id)?value.saved.filter(x=>x!==id):[id,...value.saved];
    write(value);
  };
  return button;
}
const shelf=one('#shelf');
function render(value) {
  const recent = location.hash==='#recent';
  const ids = recent ? value.recent : value.saved;
  const title = recent?'Recently viewed':'Favourites';
  document.querySelectorAll('[data-list],.shelfTabs a').forEach(a=>{
    if(a.hash===(recent?'#recent':'#favourites')) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  one('#listTitle').textContent=title+' ('+ids.length+')';
  one('#historyToggle').hidden=!recent;
  one('#historyToggle input').checked=value.enabled;
  one('#clearList').hidden=!ids.length;
  one('#shelfNote').textContent=ids.length?'Only visible in this browser.':recent?
    (value.enabled?'Open a game page to see it here.':'Viewing history is off.'):'Tap the heart on any game to save it here.';
  shelf.replaceChildren();
  for(const id of ids){
    const [name,src,studio]=titles[id];
    const tile=document.createElement('div');
    tile.className='gameTile';
    tile.innerHTML='<a class="card"><div class="cover"><img alt="" loading="lazy"></div><div class="info"><small></small><strong></strong></div></a>';
    tile.querySelector('a').href=titles[id][3]||id+'.html';
    tile.querySelector('img').src=src;
    tile.querySelector('small').textContent=studio;
    tile.querySelector('strong').textContent=name;
    tile.append(heart(id));
    shelf.append(tile);
  }
}
function sync() {
  const value=read();
  if(shelf) render(value);
  document.querySelectorAll('[data-save]').forEach(button=>{
    const id=button.dataset.save, saved=value.saved.includes(id);
    button.setAttribute('aria-pressed',String(saved));
    button.setAttribute('aria-label','Favourite: '+titles[id][0]);
    button.title=saved?'Remove from favourites':'Save to favourites';
    button.textContent=button.className==='saveFull'?(saved?'♥ Saved':'♡ Save game'):(saved?'♥':'♡');
  });
  window.dispatchEvent(new CustomEvent('sf-saved',{detail:value.saved}));
}
if(shelf){
  one('#historyToggle input').onchange=e=>{
    const value=read(); value.enabled=e.target.checked;
    if(!value.enabled) value.recent=[];
    write(value);
  };
  one('#clearList').onclick=()=>{
    const field=location.hash==='#recent'?'recent':'saved';
    if(confirm(field==='recent'?'Clear viewing history?':'Remove all favourites?')) write({...read(),[field]:[]});
  };
  window.addEventListener('hashchange',sync);
}
document.querySelectorAll('.gameTile:not(#shelf .gameTile)').forEach(tile=>{
  const id=tile.dataset.slug||tile.querySelector('a').getAttribute('href').split('.')[0];
  if(Object.hasOwn(titles,id)) tile.append(heart(id));
});
const tools=one('#gameTools');
if(tools){
  const id=tools.dataset.slug;
  tools.append(heart(id,true));
  const value=read();
  if(value.enabled) write({...value,recent:[id,...value.recent.filter(x=>x!==id)].slice(0,12)});
}
window.addEventListener('storage',sync);
window.addEventListener('pageshow',sync);
sync();
})();
