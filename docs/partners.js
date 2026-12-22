(() => {
  'use strict';
  const spot = document.getElementById('partner');
  const partners = window.slotsFreePartners;
  if (!spot || !Array.isArray(partners)) return;
  const grid = document.getElementById('catalogue');
  const slug = document.getElementById('loadGame')?.dataset.key;
  if (!grid && !slug) return;
  const preview = new URLSearchParams(location.search).get('preview') === 'partner';
  const ids = new Set();
  const placement = slug ? slug.replace(/-/g, '_') : 'home';
  const https = value => {
    try {
      const url = new URL(value);
      if (url.protocol === 'https:' && !url.username && !url.password) return url;
    } catch {}
  };
  const make = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  const external = (link, url) => {
    link.href = url.href;
    link.rel = 'sponsored nofollow noopener';
    link.target = '_blank';
  };
  const list = make('div','ad-list37');
  for (const p of partners) {
    if (!p || p.enabled !== true || typeof p.id !== 'string' ||
        !/^[a-z][a-z0-9]{0,31}$/.test(p.id) || ids.has(p.id)) continue;
    if (grid ? p.homepage !== true : !Array.isArray(p.games) || !p.games.includes(slug)) continue;
    const dest = https(p.affiliateUrl);
    if (!dest || typeof p.trackingParam !== 'string' || !/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(p.trackingParam) ||
        typeof p.name !== 'string' || !p.name.trim() || typeof p.description !== 'string' || !p.description.trim()) continue;
    const legacy = p.id === 'goldenplay' && dest.hostname === 'record.gplaynetopartners.com' && p.name === 'GoldenPlay';
    if (p.irelandConfirmed !== true && !(legacy && (grid || slug === 'man-vs-ape'))) continue;
    ids.add(p.id);
    const tracking = legacy ? 'sf_' + placement : 'sf_' + p.id + '_' + placement;
    const card = make('article','ad-card37');
    const logo = make('div','ad-logo37',p.name.slice(0,2).toUpperCase());
    logo.setAttribute('aria-hidden','true');
    if (/^(?:brand\/)?[a-z0-9_-]+\.(?:png|webp|svg|jpe?g)$/i.test(p.logoPath)) {
      const img = new Image();
      img.alt = '';
      img.onload = () => logo.replaceChildren(img);
      img.src = p.logoPath;
    }
    const copy = make('div','ad-copy37');
    copy.append(make('h2','',p.name),make('p','',p.description));
    if (Array.isArray(p.facts) && p.facts.length) {
      const facts=make('div','ad-facts39');
      for(const fact of p.facts)if(typeof fact==='string' && fact.trim())facts.append(make('span','',fact));
      copy.append(facts);
    }
    if (p.regionNote) copy.append(make('p','region39',p.regionNote));
    const links = make('div','ad-links37');
    const action = make('a','btn partner-action','Visit ' + p.name + ' ↗');
    if (preview) action.setAttribute('aria-disabled','true');
    else {
      dest.searchParams.set(p.trackingParam,tracking);
      external(action,dest);
      action.dataset.partnerId = p.id;
      action.dataset.placementId = tracking;
    }
    links.append(action);
    if (/^[a-z0-9-]+\.html$/.test(p.reviewPath)) {
      const review = make('a','ad-review37','Read our ' + p.name + ' review');
      review.href = p.reviewPath;
      links.append(review);
    }
    const terms = https(p.termsUrl);
    if (terms && !preview) {
      const link = make('a','partner-terms','Terms & conditions ↗');
      external(link,terms);
      links.append(link);
    }
    card.append(logo,copy,links);
    list.append(card);
  }
  if (!list.childElementCount) return;
  const title = make('div','ad-label37', (preview ? 'PREVIEW ONLY · ' : '') +
    (list.childElementCount === 1 ? 'ADVERTISEMENT' : 'ADVERTISEMENTS') + ' · 18+');
  const note = make('div','ad-note37');
  const disclosure = make('a','','Affiliate disclosure');
  disclosure.href = 'about.html#disclosure';
  const support = make('a','','Get support');
  support.href = 'support.html';
  note.append('We may earn commission from partner links. ',disclosure,'. Gambling can cause harm. ',support,'.');
  spot.replaceChildren(title,list,note);
  spot.hidden = false;
  if (grid) {
    const cards = [...grid.querySelectorAll('.release')];
    const place = () => {
      const shown = cards.filter(el => !el.hidden);
      spot.hidden = !shown.length;
      if (spot.hidden) return;
      const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
      const next = shown[cols] || null;
      if (spot.nextElementSibling !== next) grid.insertBefore(spot,next);
    };
    if (window.ResizeObserver) new ResizeObserver(place).observe(grid);
    else window.addEventListener('resize',place);
    const observer = new MutationObserver(place);
    for(const card of cards) observer.observe(card,{attributes:true,attributeFilter:['hidden']});
    place();
  }
  if(location.hash === '#partner') requestAnimationFrame(()=>spot.scrollIntoView({block:'center'}));
})();
