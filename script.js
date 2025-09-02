// Light/Dark toggle
    const modeBtn = document.getElementById('modeBtn');
    const root = document.documentElement;
    const LIGHT = {
      bg: '#f7f8fb', soft:'#ffffff', text:'#0a0c10', muted:'#596275', card:'rgba(10,12,16,0.04)', ring:'0 0 0 2px rgba(13,18,28,0.05)', shadow:'0 12px 30px rgba(13,18,28,0.08), 0 2px 8px rgba(13,18,28,0.06)'
    };
    const DARK = {
      bg: '#0b0d10', soft:'#101318', text:'#eef2f7', muted:'#a9b3c7', card:'rgba(255,255,255,0.06)', ring:'0 0 0 2px rgba(255,255,255,0.08)', shadow:'0 10px 30px rgba(0,0,0,0.35), 0 2px 8px rgba(0,0,0,0.2)'
    };
    function setTheme(t){
      for(const [k,v] of Object.entries(t)){
        if(k==='soft') root.style.setProperty('--bg-soft', v);
        else root.style.setProperty(`--${k}`, v);
      }
      localStorage.setItem('theme', t===LIGHT? 'light':'dark');
    }
    modeBtn.addEventListener('click', ()=>{
      const isLight = getComputedStyle(root).getPropertyValue('--bg').trim()==='#f7f8fb';
      setTheme(isLight? DARK : LIGHT);
    });
    // Restore theme
    const saved = localStorage.getItem('theme');
    if(saved) setTheme(saved==='light'? LIGHT: DARK);

    // Year
    document.getElementById('year').textContent = new Date().getFullYear();