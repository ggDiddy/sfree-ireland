// SlotsFree.io — public details only. Do not put credentials here.
// The games list controls ad placement only, not operator game availability.
const casinoPartner = {
  enabled: true,
  name: 'GoldenPlay',
  logoPath: 'goldenplay.png',
  description: 'Online casino and sportsbook. Check eligibility and local restrictions on GoldenPlay before registering.',
  affiliateUrl: 'https://record.gplaynetopartners.com/_pWtJLbRqyspQmk4VfOXiD2Nd7ZgqdRLk/1/?pg=1&payload=&cid=',
  termsUrl: '',
  homepage: true,
  games: ['man-vs-ape']
};

(() => {
  const spot = document.querySelector('#partner');
  if (!spot) return;
  const preview = new URLSearchParams(location.search).get('preview') === 'partner';
  const partner = casinoPartner;
  const isHttps = value => {
    try { return new URL(value).protocol === 'https:'; }
    catch { return false; }
  };
  const slug = document.querySelector('#loadGame')?.dataset.key;
  const showHere = slug ? partner.games.includes(slug) : partner.homepage;
  if (!preview && !(partner.enabled && showHere && partner.name.trim() &&
    partner.description.trim() && isHttps(partner.affiliateUrl))) return;

  const label = spot.querySelector('.partner-label');
  const action = spot.querySelector('.partner-action');
  const terms = spot.querySelector('.partner-terms');
  const logo = spot.querySelector('.partner-mark');
  spot.querySelector('h2').textContent = partner.name;
  spot.querySelector('.partner-description').textContent = partner.description;
  action.textContent = 'Visit ' + partner.name + ' ↗';
  logo.textContent = partner.name.slice(0, 2).toUpperCase();
  if (partner.logoPath) {
    const img = new Image();
    img.alt = '';
    img.onload = () => logo.replaceChildren(img);
    img.src = partner.logoPath;
  }
  terms.hidden = preview || !isHttps(partner.termsUrl);
  if (!terms.hidden) terms.href = partner.termsUrl;
  if (preview) {
    label.textContent = 'PREVIEW ONLY · ADVERTISEMENT · 18+';
    action.setAttribute('aria-disabled','true');
  } else {
    // Placement only. Never copy visitor parameters or identifiers.
    const destination = new URL(partner.affiliateUrl);
    const placement = slug ? slug.replace(/-/g, '_') : 'home';
    destination.searchParams.set('payload', 'sf_' + placement);
    action.href = destination.href;
  }
  spot.hidden = false;
  if (!slug) {
    const grid = document.querySelector('#catalogue');
    const cards = [...grid.querySelectorAll('.release')];
    const place = () => {
      const shown = cards.filter(card => !card.hidden);
      spot.hidden = !shown.length;
      const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
      const next = shown[cols];
      if (next) grid.insertBefore(spot,next);
      else grid.append(spot);
    };
    new ResizeObserver(place).observe(grid);
    const observer = new MutationObserver(place);
    for (const card of cards) observer.observe(card, {attributes:true,attributeFilter:['hidden']});
    place();
  }
  if (location.hash === '#partner') requestAnimationFrame(() => spot.scrollIntoView({block:'center'}));
})();
