(function(){
  var b=document.body;
  var burger=document.querySelector('.burger'),close=document.querySelector('.nav-close');
  if(burger)burger.addEventListener('click',function(){b.classList.toggle('nav-open')});
  if(close)close.addEventListener('click',function(){b.classList.remove('nav-open')});
  document.querySelectorAll('.nav button.nav-link, .nav .arrow').forEach(function(t){
    t.addEventListener('click',function(e){
      if(window.innerWidth>1180&&t.tagName!=='BUTTON')return;
      e.preventDefault();var li=t.closest('li');
      document.querySelectorAll('.nav>li.open').forEach(function(o){if(o!==li)o.classList.remove('open')});
      li.classList.toggle('open');
    });
  });
  document.querySelectorAll('.faq-q').forEach(function(q){
    q.addEventListener('click',function(){
      var it=q.closest('.faq-item'),open=it.classList.toggle('open');
      q.setAttribute('aria-expanded',open?'true':'false');
    });
  });
  var rv=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    rv.forEach(function(el){io.observe(el)});
  }else{rv.forEach(function(el){el.classList.add('in')})}
  /* Hero video: thumbnail cover with play button */
  var hv=document.querySelector('.hero-video');
  if(hv){var v=hv.querySelector('video'),cv=hv.querySelector('.hero-cover');
    if(v&&cv){cv.addEventListener('click',function(){v.controls=true;v.preload='auto';hv.classList.add('playing');var p=v.play();if(p&&p.catch)p.catch(function(){})});
      v.addEventListener('ended',function(){hv.classList.remove('playing');v.controls=false;v.currentTime=0});}}
  /* Review pop-up: short Google reviews, one at a time, on every page */
  var rp=document.querySelector('.rev-pop'),RV=window.AYAR_REVIEWS||[];
  if(rp&&RV.length){
    var ri=0,rt,stopped=false;try{stopped=sessionStorage.getItem('ayarRevPop')==='off'}catch(e){}
    var showRev=function(){if(stopped)return;var r=RV[ri%RV.length];ri++;
      rp.querySelector('.rev-pop-txt').textContent='\u201C'+r.t+'\u201D';
      rp.querySelector('.rev-pop-name').textContent=r.n;rp.querySelector('.rev-pop-av').textContent=r.n.charAt(0);
      rp.hidden=false;requestAnimationFrame(function(){rp.classList.add('show')});
      rt=setTimeout(function(){rp.classList.remove('show');rt=setTimeout(showRev,9000)},7000);};
    rp.addEventListener('mouseenter',function(){clearTimeout(rt)});
    rp.addEventListener('mouseleave',function(){if(!stopped){clearTimeout(rt);rt=setTimeout(function(){rp.classList.remove('show');rt=setTimeout(showRev,9000)},3000)}});
    rp.querySelector('.rev-pop-x').addEventListener('click',function(){stopped=true;clearTimeout(rt);rp.classList.remove('show');try{sessionStorage.setItem('ayarRevPop','off')}catch(e){}});
    if(!stopped)rt=setTimeout(showRev,5000);
  }
  var sh=document.querySelector('.home .site-header');
  if(sh){var onS=function(){sh.classList.toggle('scrolled',window.scrollY>40)};window.addEventListener('scroll',onS,{passive:true});onS();}
  var tt=document.createElement('button');tt.className='to-top';tt.type='button';tt.setAttribute('aria-label','Back to top');
  tt.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  tt.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});document.body.appendChild(tt);
  window.addEventListener('scroll',function(){tt.classList.toggle('show',window.scrollY>700)},{passive:true});
})();
