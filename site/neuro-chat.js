/* Schedule a meeting: Calendly opens in a window inside the site, from any link or from the chat */
(function(){var M=null,F=null;
    function close(){if(!M)return;M.classList.remove('on');document.documentElement.classList.remove('calon')}
    function open(url){if(!M){M=document.createElement('div');M.id='cal';M.setAttribute('role','dialog');M.setAttribute('aria-modal','true');M.setAttribute('aria-label','Schedule a meeting');
        M.innerHTML='<div class="box"><button class="x" type="button" aria-label="Close">Close ✕</button><iframe title="Schedule a meeting" loading="lazy"></iframe></div>';document.body.appendChild(M);F=M.querySelector('iframe');
        M.addEventListener('click',function(e){if(e.target===M||e.target.closest('.x'))close()});addEventListener('keydown',function(e){if(e.key==='Escape')close()})}
      var src=url+(url.indexOf('?')<0?'?':'&')+'embed_type=Inline&hide_gdpr_banner=1&embed_domain='+encodeURIComponent(location.host||'localhost');if(F.getAttribute('src')!==src)F.setAttribute('src',src);
      document.documentElement.classList.add('calon');requestAnimationFrame(function(){M.classList.add('on')});M.querySelector('.x').focus()}
    window.nnCal=open;
    /* the chat opens Calendly with window.open: show it in the same window instead of a new tab */
    var wo=window.open;window.open=function(u){if(typeof u==='string'&&/calendly\.com/.test(u)){open(u);return null}return wo.apply(window,arguments)};
    document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="calendly.com"]');if(!a)return;e.preventDefault();e.stopPropagation();open(a.href.split('#')[0])},true);
  })();

/* Download CV menu */
(function(){
  function closeAll(x){document.querySelectorAll('.cvd.open').forEach(function(d){if(d!==x){d.classList.remove('open');d.querySelector('.cvt').setAttribute('aria-expanded','false')}})}
  document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('.cvd .cvt');if(t){e.preventDefault();var d=t.parentNode,o=!d.classList.contains('open');closeAll(d);d.classList.toggle('open',o);t.setAttribute('aria-expanded',o);return}
    if(!(e.target.closest&&e.target.closest('.cvd .cvm')))closeAll()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll()});
})();

/* visitor's local city + time in the top bar status (timezone only, no lookup, no permission) */
(function(){
  var city='';try{var tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'';if(tz.indexOf('/')>-1&&!/^Etc\//.test(tz))city=tz.split('/').pop().replace(/_/g,' ')}catch(e){}
  function tick(){var d=new Date(),t=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);
    document.querySelectorAll('.rec').forEach(function(el){el.textContent=city?city+' · '+t:t;el.title='Your local time'})}
  function go(){tick();setTimeout(function(){tick();setInterval(tick,60000)},(60-new Date().getSeconds())*1000)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
