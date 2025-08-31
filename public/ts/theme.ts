
export function initThemeToggle(){
  const root = document.documentElement;
  const saved = localStorage.getItem('minmal-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const setTheme = (isDark:boolean)=>{ root.classList.toggle('dark', isDark); localStorage.setItem('minmal-theme', isDark ? 'dark':'light'); };
  setTheme(saved ? saved==='dark' : prefersDark);
  const sw = document.querySelector('[role="switch"]') as HTMLElement | null;
  if(!sw) return;
  const sync = ()=> sw.setAttribute('aria-checked', root.classList.contains('dark') ? 'true':'false');
  const toggle = ()=>{ setTheme(!root.classList.contains('dark')); sync(); };
  sync();
  sw.addEventListener('click', toggle);
  sw.addEventListener('keydown', (e:KeyboardEvent)=>{ if(e.key===' '||e.key==='Enter'){ e.preventDefault(); toggle(); } });
}
