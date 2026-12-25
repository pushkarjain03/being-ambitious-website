/* Being Ambitious — original cinematic motion system. No external runtime. */
(() => {
  'use strict';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const desktop=matchMedia('(min-width: 768px) and (pointer: fine)');
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  // Wheel easing uses actual document scroll, not a translated virtual page.
  // Touch, keyboard, nested scroll containers and native anchors remain native.
  let wheelFrame=0, goal=0, pos=0, last=0;
  const stop=()=>{if(wheelFrame)cancelAnimationFrame(wheelFrame);wheelFrame=0;last=0;};
  function tick(now){
    const dt=clamp((now-(last||now-16))/1000,.001,.05);last=now;
    goal=clamp(goal,0,Math.max(0,document.documentElement.scrollHeight-innerHeight));
    pos+=(goal-pos)*(1-Math.exp(-10*dt));
    if(Math.abs(goal-pos)<.65){scrollTo({top:goal,behavior:'instant'});stop();return;}
    scrollTo({top:pos,behavior:'instant'});wheelFrame=requestAnimationFrame(tick);
  }
  function nested(target,dy){
    for(let el=target instanceof Element?target:null;el&&el!==document.body;el=el.parentElement){
      if(el.matches('input,textarea,select,[contenteditable=true], [role=dialog], .ba-nav nav.open'))return true;
      if(/auto|scroll/.test(getComputedStyle(el).overflowY)&&el.scrollHeight>el.clientHeight+2){
        if(dy<0&&el.scrollTop>1||dy>0&&el.scrollTop+el.clientHeight<el.scrollHeight-1)return true;
      }
    }
    return false;
  }
  addEventListener('wheel',e=>{
    if(!desktop.matches||reduced.matches||e.ctrlKey||e.metaKey||e.shiftKey||e.defaultPrevented||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.deltaY||nested(e.target,e.deltaY))return;
    if(document.querySelector('.ba-nav nav.open')||document.body.style.overflow==='hidden')return;
    if(!e.cancelable)return;
    e.preventDefault();
    if(!wheelFrame){goal=pos=scrollY;last=0;}
    const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);
    goal=clamp(goal+delta,0,Math.max(0,document.documentElement.scrollHeight-innerHeight));
    if(!wheelFrame)wheelFrame=requestAnimationFrame(tick);
  },{passive:false});
  ['pointerdown','touchstart','keydown','pagehide','hashchange','resize'].forEach(type=>addEventListener(type,stop,{passive:true}));
  reduced.addEventListener?.('change',stop);desktop.addEventListener?.('change',stop);

  // Three small, live canvas scenes, sharing a single frame loop.
  const cards=[...document.querySelectorAll('[data-ba-capability]')];
  if(!cards.length)return;
  const states=[];
  let frame=0,prev=0;
  const rng=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{
    entries.forEach(e=>{const s=states.find(s=>s.card===e.target);if(s)s.visible=e.isIntersecting;});wake();
  },{rootMargin:'60px'}):null;
  for(const card of cards){
    const canvas=card.querySelector('canvas'),ctx=canvas?.getContext('2d');
    if(!ctx)continue;
    const kind=card.dataset.baCapability, random=rng(3821+states.length*171);
    const pts=Array.from({length:kind==='creative'?260:kind==='commerce'?144:220},(_,i)=>{
      const a=random()*Math.PI*2, z=random()*2-1, r=Math.cbrt(random()), h=Math.sqrt(1-z*z);
      return {x:Math.cos(a)*r*h,y:z*r,z:Math.sin(a)*r*h,a:random()*6.283,k:random(),i};
    });
    const links=[];
    if(kind==='growth'){
      for(let i=0;i<pts.length;i++){
        const p=pts[i], near=[];
        for(let j=i+1;j<pts.length;j++){
          const q=pts[j],dist=Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z);
          if(dist<.27)near.push([j,dist]);
        }
        near.sort((a,b)=>a[1]-b[1]).slice(0,3).forEach(v=>links.push([i,v[0]]));
      }
    }
    const s={card,canvas,ctx,kind,pts,links,visible:!observer,w:1,h:1,dpr:1,hover:0,target:0,x:0,y:0,tx:0,ty:0,t:0};
    states.push(s);
    function resize(){
      const w=canvas.clientWidth,h=canvas.clientHeight;
      if(!w||!h)return;
      s.w=w;s.h=h;s.dpr=Math.min(devicePixelRatio||1,1.75);
      canvas.width=Math.round(w*s.dpr);canvas.height=Math.round(h*s.dpr);
      ctx.setTransform(s.dpr,0,0,s.dpr,0,0);draw(s,0);wake();
    }
    card.addEventListener('pointerenter',()=>{if(desktop.matches)s.target=1;wake();});
    card.addEventListener('pointerleave',()=>{s.target=0;s.tx=s.ty=0;wake();});
    card.addEventListener('pointermove',e=>{if(!desktop.matches)return;const r=canvas.getBoundingClientRect();s.tx=clamp((e.clientX-r.left)/r.width-.5,-.5,.5);s.ty=clamp((e.clientY-r.top)/r.height-.5,-.5,.5);},{passive:true});
    card.addEventListener('focusin',()=>{s.target=1;wake();});
    card.addEventListener('focusout',()=>{s.target=0;wake();});
    if('ResizeObserver' in window)new ResizeObserver(resize).observe(canvas);
    observer?.observe(card);resize();
  }
  function draw(s,dt){
    const {ctx,w,h,kind,pts}=s;
    const k=1-Math.exp(-5*dt);s.hover+=(s.target-s.hover)*k;s.x+=(s.tx-s.x)*k;s.y+=(s.ty-s.y)*k;
    if(!reduced.matches)s.t+=dt;
    const t=s.t,hover=s.hover,scale=Math.min(w*.42,h*.56);
    ctx.clearRect(0,0,w,h);ctx.lineWidth=.65;
    const rotate=(x,y,z)=>{
      const a=t*.10+s.x*.72,b=.24+s.y*.55;
      const xx=x*Math.cos(a)+z*Math.sin(a), zz=z*Math.cos(a)-x*Math.sin(a);
      const yy=y*Math.cos(b)-zz*Math.sin(b), depth=y*Math.sin(b)+zz*Math.cos(b);
      const f=1/(1-depth*.24);
      return [w*.5+xx*scale*f,h*.49+yy*scale*f,f,depth];
    };
    let projected=[];
    if(kind==='commerce'){
      // Intersecting architectural lattice planes with softly travelling highlights.
      const n=12;
      const map=(i,j,plane)=>{
        let x=(i/(n-1)-.5)*1.9,y=(j/(n-1)-.5)*1.45,z=(plane-.5)*.70;
        x+=.045*Math.sin(y*4+t*.65);y+=.035*Math.cos(x*5+t*.5);
        return rotate(x,y,z);
      };
      for(let plane=0;plane<2;plane++){
        ctx.strokeStyle=`rgba(220,213,205,${.15+hover*.19})`;
        ctx.beginPath();
        for(let i=0;i<n;i++){
          for(let j=0;j<n;j++){
            const p=map(i,j,plane);
            j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);
          }
          for(let j=0;j<n;j++){
            const p=map(j,i,plane);
            j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);
          }
        }
        ctx.stroke();
        for(let i=0;i<n;i++)for(let j=0;j<n;j++){
          const p=map(i,j,plane),light=(Math.sin(i*.7+j*.8-t*1.1)+1)/2;
          ctx.fillStyle=`rgba(240,226,216,${.18+light*.27+hover*.15})`;ctx.fillRect(p[0],p[1],.9,.9);
        }
      }
      ctx.strokeStyle=`rgba(218,78,45,${.25+hover*.35})`;ctx.beginPath();
      for(let i=0;i<n;i+=3)for(let j=0;j<n;j+=3){const a=map(i,j,0),b=map(i,j,1);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);}ctx.stroke();
    } else {
      projected=pts.map(p=>{
        if(kind==='growth'){
          const drift=.035*Math.sin(t*.75+p.a);
          return rotate(p.x*(1+hover*.10)+drift,p.y+drift,p.z);
        }
        const a=p.a+t*.18,z=p.y*1.5, radius=(.22+.47*p.k)*(1+.18*Math.sin(t*.6+z*5));
        return rotate(Math.cos(a+z*2.4)*radius,z*.68,Math.sin(a+z*2.4)*radius);
      });
      if(kind==='growth'){
        ctx.strokeStyle=`rgba(215,205,197,${.16+hover*.22})`;ctx.beginPath();
        for(const [i,j] of s.links){const a=projected[i],b=projected[j];ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);}
        ctx.stroke();
      }else{
        ctx.strokeStyle=`rgba(218,78,45,${.17+hover*.2})`;ctx.beginPath();
        for(let i=1;i<projected.length;i++)if(i%3===0){const a=projected[i-1],b=projected[i];if(Math.hypot(a[0]-b[0],a[1]-b[1])<scale*.40){ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);}}
        ctx.stroke();
      }
      projected.forEach((p,i)=>{
        const a=.22+pts[i].k*.40+hover*.22, r=(.55+pts[i].k*1.0)*p[2];
        ctx.fillStyle=i%13===0?`rgba(235,106,69,${a})`:`rgba(239,232,226,${a})`;
        ctx.beginPath();ctx.arc(p[0],p[1],r,0,6.283);ctx.fill();
      });
    }
  }
  function run(now){
    frame=0;
    if(document.hidden)return;
    const dt=reduced.matches?0:clamp((now-(prev||now-16))/1000,0,.05);prev=now;
    for(const s of states)if(s.visible)draw(s,dt);
    if(!reduced.matches&&states.some(s=>s.visible))frame=requestAnimationFrame(run);
  }
  function wake(){if(!frame&&!document.hidden){prev=0;frame=requestAnimationFrame(run);}}
  document.addEventListener('visibilitychange',wake);reduced.addEventListener?.('change',wake);wake();
})();
