(()=>{
 const desktop=document.querySelector('#desktop-rail'),rail=desktop.querySelector('.rail'),drawer=document.querySelector('#drawer'),toggle=document.querySelector('.compact-head button');
 const mobile=matchMedia('(max-width:1199px)');
 const nav=rail.querySelector('nav'), groups=[...nav.querySelectorAll('details')];
 groups.forEach(d=>d.addEventListener('toggle',()=>{if(d.open)for(const other of groups)if(other!==d)other.open=false}));
 function mark(){
   const page=location.pathname.split('/').pop()||'index.html';
   if(!['index.html','my-games.html','slot-rtp-versions.html'].includes(page))return;
   const dest=page+(page==='index.html'?(['#games','#originals'].includes(location.hash)?'#games':''):page==='my-games.html'?(location.hash==='#recent'?'#recent':'#favourites'):location.hash==='#records'?'#records':'');
   for(const a of nav.querySelectorAll('a')){
    a.removeAttribute('aria-current');a.classList.remove('section27');
    if(a.getAttribute('href')===dest.replace(/^index\.html/, './')){
     a.setAttribute('aria-current',dest.includes('#')?'location':'page');
     const d=a.closest('details'); if(d)d.open=true;
     else groups.forEach(g=>g.open=false);
    }
   }
 }
 mark();window.addEventListener('hashchange',mark);
 if(!drawer.showModal)return;
 function arrange(){
  if(drawer.open)drawer.close();
  (mobile.matches?drawer:desktop).append(rail);
 }
 toggle.onclick=()=>{drawer.showModal();toggle.setAttribute('aria-expanded','true');rail.scrollTop=0;rail.querySelector('.rail-head button').focus({preventScroll:true})};
 drawer.addEventListener('close',()=>toggle.setAttribute('aria-expanded','false'));
 drawer.addEventListener('click',e=>{if(e.target===drawer||e.target.closest('.rail-head button,a'))drawer.close()});
 mobile.addEventListener('change',arrange);arrange();document.documentElement.classList.add('js-rail');
})();

// Keyboard and touch shortcut for long pages.
(()=>{
 const page=document.querySelector('main');
 if(!page)return;
 const btn=document.createElement('button');
 btn.id='toTop39';btn.type='button';btn.hidden=true;
 btn.title='Back to top';btn.setAttribute('aria-label','Back to top');
 btn.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11l7-7 7 7M12 5v15"/></svg>';
 document.body.append(btn);
 const compact=matchMedia('(max-width:1199px)');
 let pending=false;
 function update(){
  pending=false;
  const hide=!compact.matches || scrollY<Math.min(420,innerHeight*.65);
  if(btn.hidden!==hide)btn.hidden=hide;
  if(hide)return;
  const r=btn.getBoundingClientRect();
  if(!r.width)return;
  const top=r.top+(btn.classList.contains('lift39')?62:0);
  const x=r.left+r.width/2;
  const overlap=[top-4,top+22,top+48].some(y=>document.elementsFromPoint(x,y).some(el=>el.closest('.saveHeart,.partner-action,#more,#resetGames,button[type=submit]')));
  btn.classList.toggle('lift39',overlap);
 }
 function queue(){if(!pending){pending=true;requestAnimationFrame(update)}}
 btn.onclick=()=>{
  if(!page.hasAttribute('tabindex'))page.tabIndex=-1;
  page.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 };
 window.addEventListener('scroll',queue,{passive:true});
 window.addEventListener('resize',queue);window.addEventListener('pageshow',queue);update();
})();
