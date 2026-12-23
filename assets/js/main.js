/* Duckify – ganti tema, salin SHA-256, deteksi perangkat */
(function(){
  var root=document.documentElement;
  try{var t=localStorage.getItem('lura-theme');if(t==='light'||t==='dark')root.dataset.theme=t;}catch(e){}
  document.getElementById('theme').addEventListener('click',function(){
    var n=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=n;
    document.querySelector('meta[name=theme-color]').content=n==='dark'?'#0b123a':'#93caf2';
    try{localStorage.setItem('lura-theme',n);}catch(e){}
  });

  /* Pemandangan: tinggi mengikuti dasar hero, bintang dan kunang-kunang dibuat dari kode (posisi tetap, tidak acak tiap muat) */
  (function(){
    var hero=document.querySelector('.hero'),rootEl=document.documentElement;
    function size(){
      if(!hero)return;
      var b=hero.getBoundingClientRect().bottom+window.pageYOffset;
      rootEl.style.setProperty('--scene-h',Math.round(b)+'px');
    }
    size();
    window.addEventListener('resize',size);
    window.addEventListener('load',size);
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(size);
    if(window.ResizeObserver&&hero)new ResizeObserver(size).observe(hero);
    var seed=17;function rnd(){seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;}
    var st=document.getElementById('stars'),fl=document.getElementById('flies'),i,el;
    for(i=0;i<46&&st;i++){
      el=document.createElement('i');el.className='star'+(rnd()<.18?' big':'')+(rnd()<.25?' warm':'');
      el.style.left=Math.floor(rnd()*98)+'%';el.style.top=Math.floor(rnd()*94)+'%';
      el.style.animationDelay=(-rnd()*4).toFixed(2)+'s';el.style.animationDuration=(2.4+rnd()*3).toFixed(2)+'s';
      st.appendChild(el);
    }
    for(i=0;i<7&&fl;i++){
      el=document.createElement('i');el.className='fly';
      el.style.left=(6+rnd()*86).toFixed(1)+'%';el.style.top=Math.floor(20+rnd()*80)+'px';
      el.style.animationDelay=(-rnd()*9).toFixed(2)+'s,'+(-rnd()*2).toFixed(2)+'s';
      el.style.animationDuration=(7+rnd()*6).toFixed(1)+'s,'+(1.8+rnd()*1.6).toFixed(1)+'s';
      fl.appendChild(el);
    }
  })();
  var ic=document.getElementById('ic'),ok=document.getElementById('ok'),h=document.getElementById('hash');
  function done(){ic.style.display='none';ok.style.display='block';setTimeout(function(){ic.style.display='block';ok.style.display='none';},1600);}
  function fb(){try{var r=document.createRange();r.selectNodeContents(h);var s=getSelection();s.removeAllRanges();s.addRange(r);document.execCommand('copy');done();}catch(e){}}
  document.getElementById('copy').addEventListener('click',function(){
    try{navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(h.textContent.trim()).then(done,fb):fb();}catch(e){fb();}
  });
  if(!/Android/i.test(navigator.userAgent))document.getElementById('web').style.display='block';
})();
