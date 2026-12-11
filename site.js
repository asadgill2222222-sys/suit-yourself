const menu=document.querySelector('#menu');
const toggle=document.querySelector('.toggle');
const items=[...menu.querySelectorAll('button,a')];
toggle.addEventListener('click',()=>{
  menu.showModal();
  toggle.setAttribute('aria-expanded','true');
  items[0].focus();
});
items[0].addEventListener('click',()=>menu.close());
menu.addEventListener('close',()=>{
  toggle.setAttribute('aria-expanded','false');
  toggle.focus();
});
menu.addEventListener('keydown',event=>{
  if(event.key!=='Tab') return;
  const end=items.length-1;
  if(document.activeElement===items[event.shiftKey?0:end]){
    event.preventDefault();
    items[event.shiftKey?end:0].focus();
  }
});
const chat=document.querySelector('.float');
const hero=document.querySelector('.hero');
const primary=document.querySelector('.closing .primary');
function updateChat(){
  const box=primary.getBoundingClientRect();
  chat.inert=chat.hidden=hero.getBoundingClientRect().bottom>0 || (box.top<innerHeight && box.bottom>0);
}
const observer=new IntersectionObserver(updateChat);
[hero,primary].forEach(el=>observer.observe(el));
const cover=document.querySelector('[data-wide-alt]');
if(cover){
  const wide=matchMedia('(min-width:800px)');
  const describe=()=>cover.alt=wide.matches?cover.dataset.wideAlt:cover.dataset.mobileAlt;
  wide.addEventListener('change',describe);
  describe();
}
