
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
if(toggle&&nav){toggle.addEventListener('click',()=>nav.classList.toggle('open'));}
document.querySelectorAll('main section, .product-row, .service-card, .industry, .gallery-grid figure').forEach(el=>el.classList.add('reveal'));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const form=document.getElementById('enquiryForm');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const msg=`Hello CHANKKLIN, my name is ${d.get('name')}. Business: ${d.get('business')||'Not specified'}. Equipment category: ${d.get('category')}. Requirements: ${d.get('message')||'I would like to discuss my requirements.'}`;window.open('https://wa.me/2348147358028?text='+encodeURIComponent(msg),'_blank','noopener');});}


// Homepage-only welcome screen: replay on every fresh visit; swipe up or tap to enter.
(()=>{
  const splash=document.getElementById('introSplash');
  if(!splash)return;
  const enter=document.getElementById('introEnter');
  let startY=null, dismissed=false;
  const dismiss=()=>{
    if(dismissed)return;
    dismissed=true;
    splash.classList.add('is-leaving');
    document.body.classList.remove('intro-active');
    window.setTimeout(()=>splash.remove(),1100);
  };
  enter?.addEventListener('click',dismiss);
  splash.addEventListener('touchstart',e=>{
    if(e.touches.length===1)startY=e.touches[0].clientY;
  },{passive:true});
  splash.addEventListener('touchend',e=>{
    if(startY===null)return;
    const delta=startY-e.changedTouches[0].clientY;
    if(delta>45)dismiss();
    startY=null;
  },{passive:true});
  splash.addEventListener('wheel',e=>{if(e.deltaY>10)dismiss();},{passive:true});
  splash.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key==='ArrowUp'||e.key===' ')dismiss();});
  splash.setAttribute('tabindex','0');
})();
