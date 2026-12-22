(()=>{
const demo=document.querySelector('#official44').href;


const loadButton = document.querySelector('#loadGame');
const panel = document.querySelector('#panel');
const screenBox = document.querySelector('#screen');
const closeButton = document.querySelector('#unload');
const full = document.querySelector('#enlarge');


if (demo && demo.startsWith('https://')) loadButton.hidden = false;
loadButton.onclick = () => {
  const frame = document.createElement('iframe');
  frame.title = document.querySelector('h1').textContent + ' – official studio page';
  frame.allowFullscreen = true;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.src = demo;
  screenBox.replaceChildren(frame);
  panel.hidden = false;
  loadButton.hidden = true;
  loadButton.setAttribute('aria-expanded', 'true');
  full.hidden = !document.fullscreenEnabled;
  closeButton.focus({preventScroll:true});
  panel.scrollIntoView({block:'start'});
};
closeButton.onclick = () => {
  screenBox.replaceChildren();
  panel.hidden = true;
  loadButton.hidden = false;
  loadButton.setAttribute('aria-expanded','false');
  loadButton.focus();
};
full.onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await panel.requestFullscreen();
  } catch {
    full.hidden = true;
  }
};
document.addEventListener('fullscreenchange', () => {
  full.textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen';
});

})();