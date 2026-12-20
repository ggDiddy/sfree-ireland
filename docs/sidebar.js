(() => {
  const desktop = document.querySelector('#desktop-rail');
  const rail = desktop.querySelector('.rail');
  const drawer = document.querySelector('#drawer');
  const toggle = document.querySelector('.compact-head button');
  const mobile = matchMedia('(max-width:1199px)');
  if (!drawer.showModal) return;
  function arrange() {
    if (drawer.open) drawer.close();
    (mobile.matches ? drawer : desktop).append(rail);
  }
  function markHome() {
    const home = rail.querySelector('nav a');
    if (!/\/(index\.html)?$/.test(location.pathname)) return;
    const games = home.nextElementSibling;
    const atGames = location.hash === '#games';
    (atGames ? home : games).removeAttribute('aria-current');
    (atGames ? games : home).setAttribute('aria-current', atGames ? 'location' : 'page');
  }
  toggle.onclick = () => {
    drawer.showModal();
    toggle.setAttribute('aria-expanded','true');
    rail.scrollTop = 0;
    rail.querySelector('button').focus();
  };
  drawer.addEventListener('close', () => toggle.setAttribute('aria-expanded','false'));
  drawer.addEventListener('click', e => {
    if (e.target === drawer || e.target.closest('button,a')) drawer.close();
  });
  mobile.addEventListener('change',arrange);
  window.addEventListener('hashchange',markHome);
  arrange();
  markHome();
  document.documentElement.classList.add('js-rail');
})();
