/* Progressive enhancement */
(() => {
  'use strict';
  const root=document.documentElement;
  root.classList.add('js-ready');
  const toggle=document.querySelector('.theme-toggle');
  const updateTheme=()=>{if(toggle){const dark=root.dataset.theme==='dark';toggle.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');toggle.title=dark?'Switch to light theme':'Switch to dark theme';}};
  updateTheme();
  toggle?.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('tf-portfolio-theme',root.dataset.theme);}catch(_){}updateTheme();});
  const bar=document.querySelector('.reading-progress span');
  const progress=()=>{const total=document.documentElement.scrollHeight-innerHeight;if(bar)bar.style.width=`${total>0?Math.min(100,Math.max(0,scrollY/total*100)):0}%`;};
  addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);progress();
  const filters=[...document.querySelectorAll('[data-filter]')];
  const entries=[...document.querySelectorAll('.artifact-grid .artifact-entry')];
  const count=document.querySelector('.filter-count');
  filters.forEach(button=>button.addEventListener('click',()=>{const key=button.dataset.filter;let shown=0;filters.forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});entries.forEach(entry=>{entry.hidden=key!=='all'&&entry.dataset.category!==key;if(!entry.hidden)shown++;});if(count)count.textContent=`Showing ${shown} artifact${shown===1?'':'s'}`;progress();}));
  // Scroll and hero animations
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  if(!reduce.matches && 'IntersectionObserver' in window && 'animate' in Element.prototype){
    const observer=new IntersectionObserver(records=>{records.forEach(record=>{if(record.isIntersecting){record.target.animate([{opacity:.35,transform:'translateY(13px)'},{opacity:1,transform:'translateY(0)'}],{duration:440,easing:'cubic-bezier(.2,.75,.2,1)'});observer.unobserve(record.target);}});},{threshold:.06});
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
    const hero=document.querySelector('.hero-copy');hero?.animate([{opacity:.5,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:560,easing:'ease-out'});
  }
  // Bootstrap navigation fallback
  if(!window.bootstrap){document.querySelector('.navbar-collapse')?.classList.add('show');}
})();
