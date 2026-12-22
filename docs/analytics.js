(() => {
  'use strict';
  const id = 'G-KRDZJLXHH1';
  const flag = 'ga-disable-' + id;
  const key = 'sf.analytics.v1';
  const lifetime = 180 * 86400000;
  const settings = document.getElementById('cookieSettings');
  if (!settings || document.getElementById('sfConsent')) return;
  const banner = document.createElement('section');
  banner.id = 'sfConsent';
  banner.setAttribute('aria-labelledby','sfConsentTitle');
  banner.hidden = true;
  banner.innerHTML = `<h2 id="sfConsentTitle"><svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><path d="M22 13A9 9 0 0 1 13 4L13 2A11 11 0 1 0 24 13Z" stroke="currentColor" stroke-width="2" fill="#ffe284"/><circle cx="8" cy="11" r="1.7"/><circle cx="14" cy="18" r="1.7"/><circle cx="20" cy="6" r="2" fill="#008365"/></svg>Analytics cookies</h2>
  <p>May we use Google Analytics to measure visits, demo use and partner clicks? You can change your choice in Cookie settings at any time. <a href="about.html#analytics">Privacy details</a></p>
  <div><button type="button" data-choice="no">Decline</button><button type="button" data-choice="yes">Accept analytics</button></div>`;
  document.body.append(banner);
  settings.hidden = false;
  const buttons = banner.querySelectorAll('button');
  const game = document.querySelector('#gameTools')?.dataset.slug;
  let active = false, started = false, choice, expires = 0, pending;
  window[flag] = true;
  function read() {
    try {
      const row = JSON.parse(localStorage.getItem(key));
      if (row && ['yes','no'].includes(row.value) && row.until > Date.now()) return row;
    } catch {}
    return {};
  }
  function send(name, data={}) {
    if (active && expires > Date.now()) window.gtag('event',name,{...data,send_to:id});
  }
  function start() {
    if (started) return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('js',new Date());
    window.gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,
      cookie_expires:15552000,cookie_update:false,send_page_view:true});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
    if (game) send('game_view',{game_id:game});
  }
  function clearCookies(){
    for(const name of ['_ga','_ga_'+id.slice(2)]) {
      for(const domain of ['', '; Domain='+location.hostname,'; Domain=slotsfree.io']){
        document.cookie=name+'=; Max-Age=0; Path=/'+domain;
      }
    }
  }
  function apply(row) {
    choice = row.value;
    expires = row.until || 0;
    banner.hidden = !!choice;
    for(const b of buttons) b.setAttribute('aria-pressed',String(b.dataset.choice===choice));
    active = choice === 'yes';
    window[flag] = !active;
    if (active) start();
    else {
      clearTimeout(pending);
      if (started) window.gtag('consent','update',{analytics_storage:'denied'});
      clearCookies();
      if (started) location.reload();
    }
  }
  settings.onclick = () => {banner.hidden=false; buttons[0].focus();};
  for(const b of buttons) b.onclick = () => {
    const row={value:b.dataset.choice,until:Date.now()+lifetime};
    try {localStorage.setItem(key,JSON.stringify(row));} catch {}
    apply(row);
  };
  window.addEventListener('storage',e=>{if(!e.key||e.key===key)apply(read());});
  window.addEventListener('pageshow',e=>{if(e.persisted)apply(read());});
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden && active && Date.now()>=expires)apply(read());
  });
  document.addEventListener('click',e=>{
    if(!active)return;
    const link=e.target.closest('a.partner-action[href]');
    if(link && !link.hasAttribute('aria-disabled') && link.protocol==='https:'){
      const placementId = link.dataset.placementId || (game ? 'sf_' + game.replace(/-/g,'_') : 'sf_home');
      send('affiliate_click',{partner_id:link.dataset.partnerId || "goldenplay",partner_domain:link.hostname,placement:game?'game':'home',game_id:game||'none',placement_id:placementId});
    }
    if(game && e.target.closest('a[aria-describedby="studioHint"]'))
      send('studio_page_open',{game_id:game});
    const button=e.target.closest('button');
    if(!button)return;
    if(game && (button.id==='loadGame'||button.id==='start'))
      send('demo_start',{game_id:game,demo_type:button.id==='start'?'original':'studio_request'});
    if(button.dataset.save && button.getAttribute('aria-pressed')==='true')
      send('add_favourite',{game_id:button.dataset.save});
    if(button.id==='third') compare();
    if(button.id==='resetGames' || button.closest('#finder') && button.type==='reset')clearTimeout(pending);
  });
  function compare(){
    const values=Array.from(document.querySelectorAll('.choice select'),x=>x.value);
    if(values.length>=2 && new Set(values).size===values.length)
      send('compare_slots',{slot_count:values.length,slot_1:values[0],slot_2:values[1],slot_3:values[2]||'none'});
  }
  document.addEventListener('change',e=>{if(e.target.matches('.choice select'))compare();});
  document.querySelector('.studios input[type=search], #finder input[type=search]')?.addEventListener('input',e=>{
    clearTimeout(pending);
    if(active && e.target.value.trim().length>=2)
      pending=setTimeout(()=>{
        const finder = !!e.target.closest('#finder');
        const count = finder ? document.querySelectorAll('.row16:not([hidden])').length :
          Number(document.getElementById('count')?.textContent.match(/of (\d+)/)?.[1] || 0);
        send('game_search',{search_surface:finder?'finder':'home',result_count:count});
      },800);
  });
  apply(read());
})();
