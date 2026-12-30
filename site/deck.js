/* the case pages are built in a different shape for phones (<821), mid widths (<900) and desktop;
   when the window crosses one of those lines, rebuild by reloading, keeping the reader near the same place */
(function(){
  function mode(){return (innerWidth<821?'p':innerWidth<900?'m':'d')}
  var m0=mode(),t;
  try{var k='nn_cf_pos:'+location.pathname,v=sessionStorage.getItem(k);if(v){sessionStorage.removeItem(k);v=+v;var go=function(n){var sc=window.__cfScroll;if(sc&&sc.scrollHeight>sc.clientHeight){sc.scrollTop=v*(sc.scrollHeight-sc.clientHeight)}else if(n<40)setTimeout(function(){go(n+1)},100)};setTimeout(function(){go(0)},600)}}catch(e){}
  addEventListener('resize',function(){clearTimeout(t);t=setTimeout(function(){if(mode()===m0)return;
    try{var sc=window.__cfScroll;if(sc)sessionStorage.setItem('nn_cf_pos:'+location.pathname,String(sc.scrollTop/Math.max(1,sc.scrollHeight-sc.clientHeight)))}catch(e){}
    location.reload()},300)});
})();
/* Case-study deck: folder, slides, rail, motion. Shared by case pages. */

(function(){
  function go(){
    var w=document.querySelector('body>.wrap');if(!w)return;
    /* keep a Desktop/Mobile toggle and its views together as one media unit */
    document.querySelectorAll('.device-toggle').forEach(function(t){var set=document.createElement('div');set.className='device-set';t.parentNode.insertBefore(set,t);set.appendChild(t);var n=set.nextElementSibling;while(n&&n.classList.contains('device-view')){var nx=n.nextElementSibling;set.appendChild(n);n=nx}});
    document.documentElement.classList.add('folder');
    var NAME=(document.querySelector('.cs-brand')||{}).firstChild?document.querySelector('.cs-brand').firstChild.textContent.trim():'';
    var IND='';document.querySelectorAll('.cs-meta-item').forEach(function(m){var l=m.querySelector('.cs-meta-label');if(l&&/industry/i.test(l.textContent))IND=m.querySelector('.cs-meta-value').textContent.split('·')[0].trim()});
    var cf=document.createElement('div');cf.className='cf';
    cf.innerHTML='<div class="cf-tab"><span><b>Case file</b> · '+NAME+'</span><span>01</span></div><div class="cf-meta"><span>'+IND+'</span><i><span></span></i><em style="font-style:normal" class="cf-pct">0%</em></div><div class="cf-scroll"></div>';
    cf.insertAdjacentHTML('beforeend','<i class="cf-diag"></i>');w.parentNode.insertBefore(cf,w);cf.querySelector('.cf-scroll').appendChild(w);var bk=w.querySelector('.cs-back');if(bk){bk.classList.add('cf-back');document.body.insertBefore(bk,cf)}
    var sc=cf.querySelector('.cf-scroll'),bar=cf.querySelector('.cf-meta i span'),pct=cf.querySelector('.cf-pct');
    function upd(){var m=sc.scrollHeight-sc.clientHeight,v=m>0?sc.scrollTop/m:0;bar.style.width=(v*100)+'%';pct.textContent=Math.round(v*100)+'%'}
    sc.addEventListener('scroll',upd,{passive:true});upd();
    window.__cfScroll=sc;
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();


(function(){
  function wrap(nodes,parent,before){if(!nodes.length)return null;var d=document.createElement('div');d.className='cf-slide';parent.insertBefore(d,before||null);nodes.forEach(function(n){d.appendChild(n)});return d}
  function build(){
    var sc=window.__cfScroll;if(!sc)return;
    if(innerWidth<821){ /* phones and tablets: one long scroll, the tab still names the stage you are in */
      var tabN=document.querySelector('.cf-tab span:last-child'),secs=[].slice.call(sc.querySelectorAll('.cs-body>.cs-section')),hero=sc.querySelector('.cs-hero');
      var mup=function(){var y=sc.scrollTop+sc.clientHeight*.35,n='Intro';secs.forEach(function(s){var t=s.querySelector('.cs-section-title');if(t&&s.offsetTop-sc.offsetTop<=y)n=t.textContent.trim()});if(tabN){tabN.className='cf-n';tabN.textContent=n}};
      sc.addEventListener('scroll',mup,{passive:true});mup();return}
    var hero=sc.querySelector('.cs-hero');if(hero){var d=document.createElement('div');d.className='cf-slide';hero.parentNode.insertBefore(d,hero);d.appendChild(hero)}
    sc.querySelectorAll('.cs-body>.cs-section').forEach(function(sec){
      var kids=[].slice.call(sec.children),groups=[],cur=[];
      kids.forEach(function(k){
        if(k.matches('hr.cs-divider')){if(cur.length)groups.push(cur);cur=[];return}
        if(k.matches('.research-phase,.execution-step')){if(cur.length)groups.push(cur);groups.push([k]);cur=[];return}
        cur.push(k)});
      if(cur.length)groups.push(cur);
      /* a group holding only a section header / short intro joins the next one */
      for(var i=0;i<groups.length-1;i++){var g=groups[i],tall=g.reduce(function(a,n){return a+n.offsetHeight},0);
        if(tall<240){groups[i+1]=g.concat(groups[i+1]);groups.splice(i,1);i--}}
      groups.forEach(function(g){wrap(g,sec)});
    });
    var foot=sc.querySelector('.cs-nav-footer');if(foot&&!foot.closest('.cf-slide')){var last=[foot];var n=foot.nextElementSibling;while(n){last.push(n);n=n.nextElementSibling}wrap(last,foot.parentNode,foot)}
    /* one text+screen pair per slide */
    [].slice.call(sc.querySelectorAll('.cf-slide')).forEach(function(sl){
      var gs=[].slice.call(sl.querySelectorAll('.lc-grid'));if(gs.length<2)return;var after=sl;
      gs.slice(1).forEach(function(g){var ns=document.createElement('div');ns.className='cf-slide';var lab=sl.querySelector('.step-label');if(lab)ns.appendChild(lab.cloneNode(true));
        var n=g;var nodes=[];while(n&&!(n!==g&&n.classList&&n.classList.contains('lc-grid'))){nodes.push(n);n=n.nextElementSibling}
        nodes.forEach(function(x){ns.appendChild(x)});after.parentNode.insertBefore(ns,after.nextSibling);after=ns});
    });
    /* one main screen per slide: extra screens get their own slide */
    [].slice.call(sc.querySelectorAll('.cf-slide')).forEach(function(sl){
      var media=sl.querySelector('.lc-media');if(!media)return;var scans=[].slice.call(media.querySelectorAll(':scope>.lc-scan'));if(scans.length<2)return;
      var side=sl.querySelector('.lc-side'),after=sl;
      scans.slice(1).forEach(function(scn){
        var ns=document.createElement('div');ns.className='cf-slide';var g=document.createElement('div');g.className='lc-grid';var sd=document.createElement('div');sd.className='lc-side';
        side.querySelectorAll('.step-label,.research-phase-label,.step-title,h2,h3').forEach(function(x){if(!x.closest('.lc-notes'))sd.appendChild(x.cloneNode(true))});
        var im=scn.querySelector('img');if(im&&im.alt)sd.insertAdjacentHTML('beforeend','<p class="cf-cap">'+im.alt+'</p>');
        var md=document.createElement('div');md.className='lc-media';scn.style.marginTop='0';md.appendChild(scn);g.appendChild(sd);g.appendChild(md);ns.appendChild(g);
        after.parentNode.insertBefore(ns,after.nextSibling);after=ns});
    });
    var slides=[].slice.call(sc.querySelectorAll('.cf-slide')),tot=slides.length,num=document.querySelector('.cf-tab span:last-child');
    slides.forEach(function(sl){var inn=document.createElement('div');inn.className='cf-in';while(sl.firstChild)inn.appendChild(sl.firstChild);sl.appendChild(inn)});
    function fit(){var av=sc.clientHeight-96;slides.forEach(function(sl,si){var inn=sl.firstChild;inn.style.zoom=1;if(si===0)return;var z=1;for(var k=0;k<4;k++){var h=inn.getBoundingClientRect().height;if(h<=av+2)break;z=Math.max(.92,z*av/h);inn.style.zoom=z}})}
    sc.querySelectorAll('img').forEach(function(im){if(!im.complete)im.addEventListener('load',function(){clearTimeout(window.__cfT);window.__cfT=setTimeout(fit,150)})});
    /* side rail: one icon per stage, like the home page */
    var IC={intro:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 13h7M9 17h5"/>',
      background:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 7.5v.5"/>',
      problem:'<path d="M12 3 2.5 20h19z"/><path d="M12 10v4"/><path d="M12 17v.5"/>',
      research:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.4-4.4"/>',
      insight:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
      execution:'<rect x="3" y="4" width="18" height="14"/><path d="M3 8h18M8 21h8"/>',
      success:'<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>'};
    function stageOf(sl){if(sl.querySelector('.cs-hero'))return 'Intro';var sec=sl.closest('.cs-section');var t=sec&&sec.querySelector('.cs-section-title');return t?t.textContent.trim():null}
    function iconOf(n){n=(n||'').toLowerCase();return n.indexOf('intro')>-1?IC.intro:n.indexOf('background')>-1?IC.background:n.indexOf('problem')>-1?IC.problem:n.indexOf('research')>-1?IC.research:n.indexOf('insight')>-1?IC.insight:n.indexOf('execution')>-1?IC.execution:IC.success}
    var stages=[],stOf=[];
    slides.forEach(function(sl,i){var n=stageOf(sl);if(!n){stOf[i]=stages.length-1;return}var last=stages[stages.length-1];if(!last||last.name!==n)stages.push({name:n,sl:sl});stOf[i]=stages.length-1});
    var rail=document.createElement('nav');rail.className='cf-rail';
    stages.forEach(function(st){var a=document.createElement('a');a.href='#';a.setAttribute('aria-label',st.name);a.innerHTML='<svg viewBox="0 0 24 24">'+iconOf(st.name)+'</svg><span>'+st.name+'</span>';
      a.addEventListener('click',function(e){e.preventDefault();sc.scrollTo({top:st.sl.offsetTop,behavior:'smooth'})});rail.appendChild(a)});
    sc.parentNode.appendChild(rail);var ra=[].slice.call(rail.children);
    function fh(){sc.style.setProperty('--fh',sc.clientHeight+'px');fit()}fh();addEventListener('resize',fh);if(document.fonts)document.fonts.ready.then(fit);
    function pad(x){return String(x).padStart(2,'0')}
    function upd(){var y=sc.scrollTop+sc.clientHeight*.4,k=0;slides.forEach(function(s,i){if(s.offsetTop<=y)k=i});var g=stOf[k];if(num)num.innerHTML='<span class="cf-n">'+(stages[g]?stages[g].name:'')+'</span>';ra.forEach(function(r,i){r.classList.toggle('on',i===g);r.classList.toggle('done',i<g)})}
    sc.addEventListener('scroll',upd,{passive:true});upd();
    setTimeout(function(){document.querySelectorAll('.pan-wrap').forEach(function(w){var i=w.querySelector('.pan-img'),zi=w.querySelector('[id$=zoom-in]'),zo=w.querySelector('[id$=zoom-out]');if(zi&&zo){zi.click();zo.click()}})},300);
    addEventListener('keydown',function(e){if(['ArrowDown','PageDown','ArrowUp','PageUp',' '].indexOf(e.key)<0)return;var y=sc.scrollTop,dir=(e.key==='ArrowUp'||e.key==='PageUp'||(e.key===' '&&e.shiftKey))?-1:1,t=null;
      slides.forEach(function(s){var o=s.offsetTop;if(dir>0&&o>y+4&&t===null)t=o;if(dir<0&&o<y-4)t=o});if(t!==null){e.preventDefault();sc.scrollTo({top:t,behavior:'smooth'})}});
  }
  function go(){setTimeout(build,0)}
  if(document.readyState==='complete')go();else addEventListener('load',go);
})();


(function(){
  function start(){
    var sc=window.__cfScroll;if(!sc||!sc.querySelector('.cf-slide')){return setTimeout(start,100)}
    if(innerWidth<821||matchMedia('(prefers-reduced-motion: reduce)').matches){sc.querySelectorAll('.cf-slide').forEach(function(s){s.classList.add('in')});return}
    var slides=[].slice.call(sc.querySelectorAll('.cf-slide'));
    slides.forEach(function(sl){var i=0;sl.querySelectorAll('.lc-side>*,.cs-h2,.cs-section-header,.cs-p,.research-list,.ux-card,.problem-pair,.metric,.metric-card,.cs-hero>*,.lc-scan,.cs-intro-img-wrap,.cs-split-img-wrap,.lc-thumbs>div').forEach(function(e){e.setAttribute('data-d',Math.min(5,i++))})});
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in');else if(e.intersectionRatio===0)e.target.classList.remove('in')})},{root:sc,threshold:[0,.35]});
    slides.forEach(function(s){io.observe(s)});
    /* parallax: images drift against the scroll */
    var px=[].slice.call(sc.querySelectorAll('.lc-scan>img:not(.pan-img),.problem-pair-img,.cs-intro-img,.cs-split-img:not(.pan-img),.ux-card-img'));
    px.forEach(function(e){e.classList.add('cf-px')});
    var tick=false;
    function run(){tick=false;var H=sc.clientHeight,top=sc.getBoundingClientRect().top;
      px.forEach(function(e){var r=e.getBoundingClientRect(),c=(r.top+r.height/2-top-H/2)/H;if(c<-1.2||c>1.2)return;
        var amp=e.classList.contains('problem-pair-img')?70:e.classList.contains('cs-intro-img')?60:40;e.style.transform='translate3d(0,'+(c*-amp).toFixed(1)+'px,0)'})}
    sc.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(run)}},{passive:true});run();
  }
  if(document.readyState==='complete')setTimeout(start,50);else addEventListener('load',function(){setTimeout(start,50)});
})();
