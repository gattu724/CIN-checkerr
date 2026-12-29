(function(){
  const key='cinlens.theme';
  let theme='dark';
  try { const saved=localStorage.getItem(key); if(saved==='light'||saved==='dark') theme=saved; } catch(e) {}
  const root=document.documentElement;
  function apply(value){
    theme=value; root.dataset.theme=value;
    const btn=document.getElementById('themeToggle');
    if(btn){btn.setAttribute('aria-pressed',String(value==='dark'));btn.title=value==='dark'?'Switch to light theme':'Switch to dark theme';btn.setAttribute('aria-label',btn.title);btn.querySelector('.theme-label').textContent=value==='dark'?'Light mode':'Dark mode';}
  }
  apply(theme);
  document.addEventListener('DOMContentLoaded',()=>{apply(theme);document.getElementById('themeToggle').addEventListener('click',()=>{apply(theme==='dark'?'light':'dark');try{localStorage.setItem(key,theme)}catch(e){}});});
})();
