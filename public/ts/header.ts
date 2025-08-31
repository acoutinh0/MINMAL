
export function initHideOnScroll(){
  let lastY = window.scrollY, ticking=false;
  const header = document.querySelector('.top') as HTMLElement | null;
  if(!header) return;
  const onScroll = ()=>{
    const y = window.scrollY;
    const delta = y - lastY;
    const threshold = 8;
    if(Math.abs(delta)>threshold){
      if(delta>0 && y>10) header.classList.add('hidden');
      else header.classList.remove('hidden');
      lastY = y;
    }
    ticking=false;
  };
  window.addEventListener('scroll', ()=>{ if(!ticking){ requestAnimationFrame(onScroll); ticking=true; } });
}
