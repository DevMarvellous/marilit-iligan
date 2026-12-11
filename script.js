const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(toggle&&nav){
  const closeMenu=()=>{
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
    toggle.setAttribute('aria-label','Open navigation');
  };
  toggle.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
  document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu()});
}
const year=document.getElementById('year');
if(year)year.textContent=new Date().getFullYear();

// Subtle scroll reveals. Content remains visible if motion is reduced or unsupported.
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduceMotion&&'IntersectionObserver' in window){
  const revealTargets=document.querySelectorAll('.section-intro, .testimonial-card, .consult-shell, .result-card, .approach-grid > div, .service-card, .about-grid > div, .closing-inner');
  revealTargets.forEach((element,index)=>{
    element.classList.add('reveal-on-scroll');
    if(element.matches('.testimonial-card,.result-card,.service-card')) element.style.setProperty('--reveal-delay',((index%4)*75)+'ms');
  });
  const revealObserver=new IntersectionObserver((entries,observer)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}
    });
  },{threshold:0.12,rootMargin:'0px 0px -36px 0px'});
  revealTargets.forEach(element=>revealObserver.observe(element));
}
