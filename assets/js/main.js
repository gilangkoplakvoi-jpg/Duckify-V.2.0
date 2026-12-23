/* Duckify – ganti tema, salin SHA-256, deteksi perangkat */
(function(){
  var root=document.documentElement;
  try{var t=localStorage.getItem('lura-theme');if(t==='light'||t==='dark')root.dataset.theme=t;}catch(e){}
  document.getElementById('theme').addEventListener('click',function(){
    var n=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=n;
    document.querySelector('meta[name=theme-color]').content=n==='dark'?'#0d0d0e':'#ede9e1';
    try{localStorage.setItem('lura-theme',n);}catch(e){}
  });
  var ic=document.getElementById('ic'),ok=document.getElementById('ok'),h=document.getElementById('hash');
  function done(){ic.style.display='none';ok.style.display='block';setTimeout(function(){ic.style.display='block';ok.style.display='none';},1600);}
  function fb(){try{var r=document.createRange();r.selectNodeContents(h);var s=getSelection();s.removeAllRanges();s.addRange(r);document.execCommand('copy');done();}catch(e){}}
  document.getElementById('copy').addEventListener('click',function(){
    try{navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(h.textContent.trim()).then(done,fb):fb();}catch(e){fb();}
  });
  if(!/Android/i.test(navigator.userAgent))document.getElementById('web').style.display='block';
})();
