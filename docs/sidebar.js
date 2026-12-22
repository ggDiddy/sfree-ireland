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
