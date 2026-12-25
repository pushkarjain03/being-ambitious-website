/* Being Ambitious — masked, accessible editorial text motion. */
(() => {
  'use strict';
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window) || media.matches) return;
  const main=document.querySelector('main'); if(!main)return;
  const blocked='button,[role="button"],input,textarea,select,svg,script,style,[aria-hidden="true"],.ba-motion-title,.modal,[role="dialog"]';
  const pending=new Set();
  function clean(el){
    el.classList.remove('ba-text-playing','ba-text-pending','ba-text-soft');
    el.querySelectorAll('.ba-reveal-word').forEach(w=>w.replaceWith(document.createTextNode(w.textContent)));
    el.normalize();pending.delete(el);
  }
  function split(el){
    if(el.querySelector('svg,button,input,a') || !el.textContent.trim())return false;
    const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode(n){
      return n.parentElement.closest(blocked)||!n.nodeValue.trim()?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;
    }});
    const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
    let i=0;
    for(const n of nodes){
      const frag=document.createDocumentFragment();
      for(const token of n.nodeValue.split(/(\s+)/)){
        if(!token)continue;
        if(/^\s+$/.test(token)){frag.append(document.createTextNode(token));continue;}
        const mask=document.createElement('span'),ink=document.createElement('span');
        mask.className='ba-reveal-word';ink.className='ba-reveal-ink';
        ink.style.setProperty('--ba-word-delay',`${Math.min(i++,20)*33}ms`);
        ink.textContent=token;mask.append(ink);frag.append(mask);
      }
      n.replaceWith(frag);
    }
    return i>0;
  }
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      const el=entry.target;observer.unobserve(el);
      el.classList.remove('ba-text-pending');el.classList.add('ba-text-playing');
      setTimeout(()=>clean(el),2000);
    }
  },{threshold:0,rootMargin:'0px 0px -8% 0px'});
  for(const el of main.querySelectorAll('h1,h2,h3,p')){
    if(el.closest(blocked)||el.closest('.ba-motion-hero')||!el.textContent.trim())continue;
    if(el.matches('p')){
      if(el.textContent.trim().length<45||el.querySelector('a,button')||el.closest('form,details,.conversation'))continue;
      el.classList.add('ba-text-soft');
    }else if(!split(el))continue;
    el.classList.add('ba-text-pending');pending.add(el);observer.observe(el);
  }
  media.addEventListener?.('change',()=>{if(media.matches){observer.disconnect();[...pending].forEach(clean);}});
  // A browser back/forward restore must never leave hidden headings.
  addEventListener('pageshow',e=>{if(e.persisted)[...pending].forEach(el=>{if(el.getBoundingClientRect().top<innerHeight)clean(el);});});
})();
