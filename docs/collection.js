(() => {
const titles = {"10-flaming-bisons": ["10 Flaming Bisons", "covers/10-flaming-bisons.webp", "Push Gaming", "all-games.html#10-flaming-bisons"], "3-liberty-eagles": ["3 Liberty Eagles", "covers/3-liberty-eagles.webp", "Push Gaming", "all-games.html#3-liberty-eagles"], "3-magic-pots": ["3 Magic Pots", "covers/3-magic-pots.webp", "Push Gaming", "all-games.html#3-magic-pots"], "bait-n-bank": ["Bait 'n' Bank", "covers/bait-n-bank.webp", "Push Gaming", "all-games.html#bait-n-bank"], "bamboo-ways": ["Bamboo Ways", "covers/bamboo-ways.webp", "Push Gaming", "all-games.html#bamboo-ways"], "big-bam-book": ["Big Bam-book", "covers/big-bam-book.webp", "Push Gaming", "all-games.html#big-bam-book"], "big-bamboo-2": ["Big Bamboo 2", "covers/big-bamboo-2.webp", "Push Gaming", "all-games.html#big-bamboo-2"], "big-bite": ["Big Bite", "covers/big-bite.webp", "Push Gaming", "all-games.html#big-bite"], "big-bite-push-ways": ["Big Bite Push Ways", "covers/big-bite-push-ways.webp", "Push Gaming", "all-games.html#big-bite-push-ways"], "candy-blast": ["Candy Blast", "covers/candy-blast.webp", "Push Gaming", "all-games.html#candy-blast"], "cats-of-olympuss": ["Cats of Olympuss", "covers/cats-of-olympuss.webp", "Push Gaming", "all-games.html#cats-of-olympuss"], "diamonds-4-the-win": ["Diamonds 4 The Win", "covers/diamonds-4-the-win.webp", "Push Gaming", "all-games.html#diamonds-4-the-win"], "dj-cat": ["DJ Cat", "covers/dj-cat.webp", "Push Gaming", "all-games.html#dj-cat"], "dj-fox": ["DJ Fox", "covers/dj-fox.webp", "Push Gaming", "all-games.html#dj-fox"], "dragon-hopper": ["Dragon Hopper", "covers/dragon-hopper.webp", "Push Gaming", "all-games.html#dragon-hopper"], "esqueleto-explosivo": ["Esqueleto Explosivo", "covers/esqueleto-explosivo.webp", "Thunderkick", "all-games.html#esqueleto-explosivo"], "esqueleto-explosivo-2-reborn": ["Esqueleto Explosivo 2 – Reborn", "covers/esqueleto-explosivo-2-reborn.webp", "Thunderkick", "all-games.html#esqueleto-explosivo-2-reborn"], "fang-city": ["Fang City", "covers/fang-city.webp", "Push Gaming", "all-games.html#fang-city"], "fire-pig-push-ways": ["Fire Pig Push Ways", "covers/fire-pig-push-ways.webp", "Push Gaming", "all-games.html#fire-pig-push-ways"], "happy-bamboo": ["Happy Bamboo", "covers/happy-bamboo.webp", "Push Gaming", "all-games.html#happy-bamboo"], "hearts-highway": ["Hearts Highway", "covers/hearts-highway.webp", "Push Gaming", "all-games.html#hearts-highway"], "henry-the-ape": ["Henry The Ape", "covers/henry-the-ape.webp", "Push Gaming", "all-games.html#henry-the-ape"], "iron-phoenix": ["Iron Phoenix", "covers/iron-phoenix.webp", "Push Gaming", "all-games.html#iron-phoenix"], "jaguar-drop": ["Jaguar Drop", "covers/jaguar-drop.webp", "Push Gaming", "all-games.html#jaguar-drop"], "jiggy-s-pot-o-gold": ["Jiggy’s Pot O’ Gold", "covers/jiggy-s-pot-o-gold.webp", "Push Gaming", "all-games.html#jiggy-s-pot-o-gold"], "masked-mayhem": ["Masked Mayhem", "covers/masked-mayhem.webp", "Push Gaming", "all-games.html#masked-mayhem"], "mystery-of-the-nile": ["Mystery of the Nile", "covers/mystery-of-the-nile.webp", "Push Gaming", "all-games.html#mystery-of-the-nile"], "olympus-unleashed": ["Olympus Unleashed", "covers/olympus-unleashed.webp", "Push Gaming", "all-games.html#olympus-unleashed"], "pink-elephants": ["Pink Elephants", "covers/pink-elephants.webp", "Thunderkick", "all-games.html#pink-elephants"], "pink-elephants-2-reborn": ["Pink Elephants 2 – Reborn", "covers/pink-elephants-2-reborn.webp", "Thunderkick", "all-games.html#pink-elephants-2-reborn"], "power-paws": ["Power Paws", "covers/power-paws.webp", "Push Gaming", "all-games.html#power-paws"], "power-vault": ["Power Vault", "covers/power-vault.webp", "Push Gaming", "all-games.html#power-vault"], "razor-shark-jackpots": ["Razor Shark Jackpots", "covers/razor-shark-jackpots.webp", "Push Gaming", "all-games.html#razor-shark-jackpots"], "razor-ways": ["Razor Ways", "covers/razor-ways.webp", "Push Gaming", "all-games.html#razor-ways"], "red-hot-multipliers": ["Red Hot Multipliers", "covers/red-hot-multipliers.webp", "Push Gaming", "all-games.html#red-hot-multipliers"], "regal-knights": ["Regal Knights", "covers/regal-knights.webp", "Push Gaming", "all-games.html#regal-knights"], "retro-sweets": ["Retro Sweets", "covers/retro-sweets.webp", "Push Gaming", "all-games.html#retro-sweets"], "retroverse": ["RetroVerse", "covers/retroverse.webp", "Push Gaming", "all-games.html#retroverse"], "samurai-s-katana": ["Samurai's Katana", "covers/samurai-s-katana.webp", "Push Gaming", "all-games.html#samurai-s-katana"], "sea-of-spirits": ["Sea of Spirits", "covers/sea-of-spirits.webp", "Push Gaming", "all-games.html#sea-of-spirits"], "shamrock-saints": ["Shamrock Saints", "covers/shamrock-saints.webp", "Push Gaming", "all-games.html#shamrock-saints"], "tarot-treasures": ["Tarot Treasures", "covers/tarot-treasures.webp", "Push Gaming", "all-games.html#tarot-treasures"], "the-grand-show": ["The Grand Show", "covers/the-grand-show.webp", "Push Gaming", "all-games.html#the-grand-show"], "the-great-banker": ["The Great Banker", "covers/the-great-banker.webp", "Push Gaming", "all-games.html#the-great-banker"], "tricky-treats": ["Tricky Treats", "covers/tricky-treats.webp", "Push Gaming", "all-games.html#tricky-treats"], "vegas-vault": ["Vegas Vault", "covers/vegas-vault.webp", "Push Gaming", "all-games.html#vegas-vault"], "viva-lock-vegas": ["Viva Lock Vegas", "covers/viva-lock-vegas.webp", "Push Gaming", "all-games.html#viva-lock-vegas"], "wild-swarm-2": ["Wild Swarm 2", "covers/wild-swarm-2.webp", "Push Gaming", "all-games.html#wild-swarm-2"], "wild-swarm-3-chocolate-eggs": ["Wild Swarm 3 Chocolate Eggs", "covers/wild-swarm-3-chocolate-eggs.webp", "Push Gaming", "all-games.html#wild-swarm-3-chocolate-eggs"], "wild-swarm-triple-hive": ["Wild Swarm Triple Hive", "covers/wild-swarm-triple-hive.webp", "Push Gaming", "all-games.html#wild-swarm-triple-hive"],
 "man-vs-ape": [
  "Man vs Ape",
  "covers/man-vs-ape.png",
  "Pragmatic Play"
 ],
 "donny-dough-og": [
  "Donny Dough OG",
  "covers/donny-dough-og.jpg",
  "Hacksaw Gaming"
 ],
 "eclipse-princess": [
  "Eclipse Princess",
  "covers/eclipse-princess.jpg",
  "Hacksaw Gaming"
 ],
 "fender-bender-clusterbreaker": [
  "Fender & Bender ClusterBreaker",
  "covers/fender-bender-clusterbreaker.png",
  "Relax Gaming"
 ],
 "great-great-ghosts": [
  "Great Great Ghosts",
  "covers/great-great-ghosts.png",
  "Pragmatic Play"
 ],
 "hacked-hand-of-anubis": [
  "HACKED Hand of Anubis",
  "covers/hacked-hand-of-anubis.jpg",
  "Hacksaw Gaming"
 ],
 "genie-triple-wish": [
  "Genie Triple Wish!",
  "covers/genie-triple-wish.png",
  "Pragmatic Play"
 ],
 "red-hot-chili-clovers": [
  "Red Hot Chili Clovers",
  "covers/red-hot-chili-clovers.jpg",
  "Hacksaw Gaming"
 ],
 "le-santa-hold-win": [
  "Le Santa Hold & Win",
  "covers/le-santa-hold-win.jpg",
  "Hacksaw Gaming"
 ],
 "big-bass-cluster-catch": [
  "Big Bass Cluster Catch",
  "covers/big-bass-cluster-catch.png",
  "Pragmatic Play"
 ],
 "hellmageddon": [
  "Hellmageddon",
  "covers/hellmageddon.jpg",
  "Hacksaw Gaming"
 ],
 "sweet-bonanza-xmas-2500": [
  "Sweet Bonanza Xmas 2500",
  "covers/sweet-bonanza-xmas-2500.png",
  "Pragmatic Play"
 ],
 "skybound-bail2win": [
  "Skybound Bail2Win",
  "covers/skybound-bail2win.jpg",
  "Hacksaw Gaming"
 ],
 "starlight-princess-pop": [
  "Starlight Princess POP",
  "covers/starlight-princess-pop.png",
  "Pragmatic Play"
 ],
 "le-gift-grabber": [
  "Le Gift Grabber",
  "covers/le-gift-grabber.jpg",
  "Hacksaw Gaming"
 ],
 "xmas-guardians-megaways": [
  "Xmas Guardians Megaways",
  "covers/xmas-guardians-megaways.png",
  "Pragmatic Play"
 ],
 "croco-clover": [
  "Croco Clover",
  "covers/croco-clover.jpg",
  "Hacksaw Gaming"
 ],
 "ghost-vision": [
  "Ghost Vision",
  "covers/ghost-vision.jpg",
  "Hacksaw Gaming"
 ],
 "double-mummy-s-jewels-1000": [
  "Double Mummy’s Jewels 1000",
  "covers/double-mummy-s-jewels-1000.png",
  "Pragmatic Play"
 ],
 "buried-by-night": [
  "Buried by Night",
  "covers/buried-by-night.jpg",
  "Hacksaw Gaming"
 ],
 "le-clubber": [
  "Le Clubber",
  "covers/le-clubber.jpg",
  "Hacksaw Gaming"
 ],
 "epic-sixsixsix": [
  "Epic SixSixSix",
  "covers/epic-sixsixsix.jpg",
  "Hacksaw Gaming"
 ],
 "coffee-dealer": [
  "Coffee Dealer",
  "covers/coffee-dealer.jpg",
  "Hacksaw Gaming"
 ],
 "the-jade-path-hold-win": [
  "The Jade Path Hold & Win",
  "covers/the-jade-path-hold-win.jpg",
  "Hacksaw Gaming"
 ],
 "wicked-grin": [
  "Wicked Grin",
  "covers/wicked-grin.jpg",
  "Hacksaw Gaming"
 ],
 "demonic-dolls": [
  "Demonic Dolls",
  "covers/demonic-dolls.jpg",
  "Hacksaw Gaming"
 ],
 "le-vampire": [
  "Le Vampire",
  "covers/le-vampire.jpg",
  "Hacksaw Gaming"
 ],
 "dr-zappo": [
  "Dr Zappo",
  "covers/dr-zappo.jpg",
  "Hacksaw Gaming"
 ],
 "fist-of-destruction-megamultiplier": [
  "Fist of Destruction Megamultiplier",
  "covers/fist-of-destruction-megamultiplier.jpg",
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
  "covers/arizona-james-and-the-lost-relics.jpg",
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
  "covers/3-cursed-chests-hold-win.jpg",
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
