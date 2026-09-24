const menu=document.querySelector('.mobile-menu');const toggle=document.querySelector('.menu-toggle');const close=document.querySelector('.menu-close');
function setMenu(open){menu.classList.toggle('open',open);menu.setAttribute('aria-hidden',String(!open));toggle.setAttribute('aria-expanded',String(open))}
toggle.addEventListener('click',()=>setMenu(true));close.addEventListener('click',()=>setMenu(false));document.querySelectorAll('.mobile-menu a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
const labels={imoveis:'Casa · Apartamento · Sala comercial · Aposentadoria',veiculos:'Carros · Caminhões · Motos · Equipamentos',servicos:'Viagens · Estudos · Casamento · Bem-estar',motos:'Motos urbanas · Motos de trabalho · Lazer'};
document.querySelectorAll('.tabs button').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.tabs button').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-selected','false')});button.classList.add('active');button.setAttribute('aria-selected','true');document.querySelector('.plan-copy p').textContent=labels[button.dataset.tab]}));
document.body.classList.add('motion-ready');
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('main>section:not(.hero),footer').forEach((section,index)=>{section.style.transitionDelay=`${Math.min(index*35,280)}ms`;observer.observe(section)});
const header=document.querySelector('.site-header');window.addEventListener('scroll',()=>header.classList.toggle('scrolled',window.scrollY>24),{passive:true});
