/* the site header, the same on every inner page as on the home page */
(function(){
  var me=document.currentScript.src, root=me.replace(/site\/neuro-bar\.js.*$/,''), home=root+'index.html';
  /* a click on any link inside the site marks the next page as part of the same visit (file:// pages send no referrer) */
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a&&a.href.indexOf(root)===0)try{sessionStorage.setItem('nn_in',Date.now())}catch(x){}},true);
  var here=location.pathname, act=/\/about\//.test(here)?'about':'work';
  var L=[['work','Work',home+'?page=work'],['about','About',root+'site/about/index.html'],['contact','Contact',home+'?page=contact']];
  var bar=document.createElement('div');bar.className='nbar';
  bar.innerHTML='<a class="lg" href="'+home+'" aria-label="Home"><svg viewBox="93.6 43.4 103.7 81.2"><path d="M169.2,43.4c-18.2-.9-31.6,12-31.6,30v18.1h-14.2c-9.9,0-17.9-8-17.9-17.9v-12.2c0-3.3-2.7-6-6-6h0c-3.3,0-6,2.7-6,6v12.2c0,16.5,13.4,29.9,29.9,29.9h14.2v14.8c0,3.3,2.5,6.2,5.8,6.2s6.2-2.6,6.2-6v-15.1h17.9c16.5,0,29.9-13.4,29.9-29.9h0c0-16-12.3-29.4-28.1-30.2ZM185.3,73.6c0,8.6-4.7,17.9-17.9,17.9h-17.9v-18.1c0-10.8,7.6-18.3,18.4-18,9.5.2,17.3,8.7,17.3,18.2h0Z"/></svg></a>'
   +'<span>Operator: <b>Leon Penkovich</b></span><span class="rl">Role: Problem solver</span>'
   +'<nav class="hl" aria-label="Site">'+L.map(function(l){return '<a href="'+l[2]+'"'+(l[0]===act?' class="on"':'')+'>'+l[1]+'</a>'}).join('')+'</nav>'
   +'<span class="rec">Operating</span><button class="hb" aria-label="Menu" aria-expanded="false"><i></i><i></i></button>';
  document.body.insertBefore(bar,document.body.firstChild);
  var hb=bar.querySelector('.hb');hb.addEventListener('click',function(){hb.setAttribute('aria-expanded',bar.classList.toggle('open'))});
})();
