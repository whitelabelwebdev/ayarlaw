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
  /* Hero video: custom play button */
  var hv=document.querySelector('.hero-video');
  if(hv){var v=hv.querySelector('video'),pb=hv.querySelector('.hero-play');
    if(v&&pb){pb.addEventListener('click',function(){v.controls=true;v.play();hv.classList.add('playing')});
      v.addEventListener('pause',function(){if(v.currentTime===0||v.ended){hv.classList.remove('playing');v.controls=false}});}}
  var tt=document.createElement('button');tt.className='to-top';tt.type='button';tt.setAttribute('aria-label','Back to top');
  tt.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  tt.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});document.body.appendChild(tt);
  window.addEventListener('scroll',function(){tt.classList.toggle('show',window.scrollY>700)},{passive:true});
})();
