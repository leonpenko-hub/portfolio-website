/* Case-study layout prototypes: A (patient chart), B (monitor), C (scan).
   Restructures the existing case-study markup on desktop only. */
(function(){
  var me=document.currentScript, L=me.getAttribute('data-lay');
  var html=document.documentElement; html.classList.add('lay-'+L);
  var page=location.pathname.split('/').slice(-2,-1)[0];
  var tabs=[['a','A · Patient chart'],['b','B · Monitor'],['c','C · Scan']];

  function isMedia(el){
    if(!el||el.nodeType!==1)return false;
    if(el.matches('img.cs-img,.pan-wrap,.cs-split-img-wrap,.browser-frame,.device-view,.wizard-stack,.compare-row'))return true;
    return false;
  }
  function isText(el){return el.matches('.step-label,.step-title,.step-body,.cs-h2,.cs-p,.research-phase-label,.research-list,p,ul,h2,h3')}

  function flattenSplits(root){
    root.querySelectorAll('.cs-split-layout').forEach(function(s){
      var kids=[].slice.call(s.children),frag=document.createDocumentFragment();
      kids.forEach(function(k){
        if(isMedia(k)){frag.appendChild(k);return}
        [].slice.call(k.children).forEach(function(c){frag.appendChild(c)});
      });
      s.replaceWith(frag);
    });
  }

  /* split a container's children into groups of [text..., media...] */
  function groups(box){
    var out=[],cur=null,kids=[].slice.call(box.children);
    kids.forEach(function(k){
      if(isMedia(k)){ if(!cur){cur={t:[],m:[]};out.push(cur)} cur.m.push(k); cur.last='m'; }
      else if(isText(k)){ if(!cur||(cur.last==='m'&&cur.t.some(function(x){return !x.matches('.step-label,.research-phase-label')}))){cur={t:[],m:[]};out.push(cur)} cur.t.push(k); cur.last='t'; }
      else { cur=null; out.push({other:k}); }
    });
    return out;
  }

  var n=0;
  function caption(el){
    var img=el.tagName==='IMG'?el:el.querySelector('img');
    return (img&&img.alt)||'Screen';
  }

  function build(box){
    var gs=groups(box); if(!gs.some(function(g){return g.m&&g.m.length}))return;
    gs.forEach(function(g){
      if(g.other){box.appendChild(g.other);return}
      if(L==='b'){
        if(g.t.length){
          var row=document.createElement('div');row.className='lb-row';
          var meta=document.createElement('div');meta.className='lb-meta';
          var body=document.createElement('div');body.className='lb-body';
          g.t.forEach(function(t){(t.matches('.step-label,.research-phase-label')?meta:body).appendChild(t)});
          row.appendChild(meta);row.appendChild(body);box.appendChild(row);
        }
        g.m.forEach(function(m){
          n++;var mon=document.createElement('div');mon.className='lb-mon';
          mon.innerHTML='<div class="lb-bar"><span><b>'+caption(m)+'</b></span><span>'+page+'</span></div>';
          var in_=document.createElement('div');in_.className='lb-in';in_.appendChild(m);mon.appendChild(in_);box.appendChild(mon);
        });
        return;
      }
      if(!g.m.length){g.t.forEach(function(t){box.appendChild(t)});return}
      var grid=document.createElement('div');grid.className='l'+L+'-grid';
      var side=document.createElement('div');side.className='l'+L+'-side';
      var media=document.createElement('div');media.className='l'+L+'-media';
      g.t.forEach(function(t){side.appendChild(t)});
      if(L==='c'){
        var main=g.m[0];
        var scan=document.createElement('div');scan.className='lc-scan';scan.appendChild(main);
        media.appendChild(scan);
        var body=side.querySelector('.step-body,.cs-p,p:not(.step-label):not(.research-phase-label)');
        if(body&&!body.closest('.research-list')){
          var s=body.textContent.split(/(?<=[.!?])\s+/).filter(function(x){return x.trim().length>20}).slice(0,3);
          if(s.length>1){
            var notes=document.createElement('div');notes.className='lc-notes';
            var im=main.tagName==='IMG'?main:main.querySelector('img'),P=((im&&im.getAttribute('data-pins'))||'').split(';').filter(Boolean).map(function(x){return x.split(',').map(Number)});
            s.forEach(function(x,i){
              notes.insertAdjacentHTML('beforeend','<div class="lc-note"><b>'+(i+1)+'</b><p>'+x+'</p></div>');
              if(P[i])scan.insertAdjacentHTML('beforeend','<span class="lc-pin" style="left:'+P[i][0]+'%;top:'+P[i][1]+'%">'+(i+1)+'</span>');
            });
            body.replaceWith(notes);
          }
        }
        grid.appendChild(side);grid.appendChild(media);box.appendChild(grid);
        if(g.m.length===2){var sc2=document.createElement('div');sc2.className='lc-scan';sc2.style.marginTop='32px';sc2.appendChild(g.m[1]);media.appendChild(sc2)}
        else if(g.m.length>2){
          var th=document.createElement('div');th.className='lc-thumbs';
          g.m.slice(1).forEach(function(m){var d=document.createElement('div');d.appendChild(m);d.insertAdjacentHTML('beforeend','<p class="lc-cap">'+caption(m)+'</p>');th.appendChild(d)});
          box.appendChild(th);
        }
        return;
      }
      g.m.forEach(function(m,i){
        var f=document.createElement('figure');f.appendChild(m);
        f.insertAdjacentHTML('beforeend','<figcaption>'+caption(m)+'</figcaption>');
        media.appendChild(f);
      });
      grid.appendChild(side);grid.appendChild(media);box.appendChild(grid);
    });
  }

  function run(){
    if(innerWidth<900)return;
    document.querySelectorAll('.execution-step,.research-phase').forEach(function(b){flattenSplits(b);build(b)});
    /* section-level splits outside steps */
    document.querySelectorAll('.cs-section').forEach(function(sec){ if(sec.querySelector(':scope>.cs-split-layout')){flattenSplits(sec);build(sec)} });
  }

  var bar=document.createElement('nav');bar.className='lay-tabs';
  bar.innerHTML=tabs.map(function(t){return '<a href="layout-'+t[0]+'.html"'+(t[0]===L?' class="on"':'')+'>'+t[1]+'</a>'}).join('');
  var T=me.hasAttribute('data-tabs');if(T)html.classList.add('has-tabs');
  function go(){if(T)document.body.appendChild(bar);run()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
