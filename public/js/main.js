
// Theme toggle with localStorage + prefers-color-scheme
const root = document.documentElement;
const saved = localStorage.getItem('minmal-theme');
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
function setTheme(isDark){ root.classList.toggle('dark', isDark); localStorage.setItem('minmal-theme', isDark ? 'dark':'light'); }
setTheme(saved ? saved==='dark' : prefersDark);

const switchEl = document.querySelector('[role="switch"]');
if (switchEl){
  switchEl.setAttribute('aria-checked', root.classList.contains('dark') ? 'true' : 'false');
  const toggle = ()=>{
    const v = root.classList.contains('dark');
    setTheme(!v);
    switchEl.setAttribute('aria-checked', !v ? 'true':'false');
  };
  switchEl.addEventListener('click', toggle);
  switchEl.addEventListener('keydown', e=>{
    if (e.key === ' ' || e.key === 'Enter'){ e.preventDefault(); toggle(); }
  });
}

// Header hide on scroll down, show on scroll up
let lastY = window.scrollY;
let ticking = false;
const header = document.querySelector('.top');
function onScroll(){
  const y = window.scrollY;
  const delta = y - lastY;
  const threshold = 8;
  if (Math.abs(delta) > threshold){
    if (delta > 0 && y > 10){ header.classList.add('hidden'); }
    else { header.classList.remove('hidden'); }
    lastY = y;
  }
  ticking = false;
}
window.addEventListener('scroll', ()=>{
  if (!ticking){ window.requestAnimationFrame(onScroll); ticking = true; }
});
