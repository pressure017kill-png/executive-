
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
if(toggle&&nav){toggle.addEventListener('click',()=>nav.classList.toggle('open'));}
document.querySelectorAll('main section, .product-row, .service-card, .industry, .gallery-grid figure').forEach(el=>el.classList.add('reveal'));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const form=document.getElementById('enquiryForm');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const msg=`Hello CHANKKLIN, my name is ${d.get('name')}. Business: ${d.get('business')||'Not specified'}. Equipment category: ${d.get('category')}. Requirements: ${d.get('message')||'I would like to discuss my requirements.'}`;window.open('https://wa.me/2348147358028?text='+encodeURIComponent(msg),'_blank','noopener');});}
