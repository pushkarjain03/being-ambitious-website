/* Being Ambitious — original, standalone particle opening. No external runtime. */
(() => {
  'use strict';
  const homeStage = document.getElementById('ba-motion-stage');
  const innerHero = document.querySelector('main > .page-hero, main > .service-hero, main > .portfolio-hero');
  const stage = homeStage || innerHero;
  const hero = homeStage ? stage.querySelector('.ba-motion-hero') : innerHero;
  const internal = !homeStage;
  let canvas = document.getElementById('ba-particles');
  if (!stage || !hero) return;
  if (internal) {
    hero.classList.add('ba-particle-inner');
    document.body.classList.add('ba-motion-inner');
    const layer = document.createElement('div');
    layer.className = 'ba-inner-particle-layer';
    layer.setAttribute('aria-hidden','true');
    canvas = document.createElement('canvas');
    canvas.id = 'ba-particles';
    layer.append(canvas); hero.prepend(layer);
    // Keep light cards, photos, and their captions intact; only the editorial text column is inverted.
    const title = hero.querySelector('h1');
    if (title) {
      const column = title.parentElement;
      column.classList.add('ba-inner-copy');
      for (const element of column.children) {
        if (element.matches('p,h1,h2,h3,.section-label,.kicker,.breadcrumb,.prose-block')) element.classList.add('ba-inner-ink');
      }
      column.querySelectorAll('.text-heading').forEach(el=>{
        if (!el.closest('a.group,.bg-white,.glass,.glass-strong,.premium-card')) el.classList.add('ba-inner-ink');
      });
    }
  }
  if (!canvas) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(pointer: fine)');
  const compact = matchMedia('(max-width: 767px)');
  const clamp = n => Math.max(0, Math.min(1, n));
  const smooth = n => { n = clamp(n); return n * n * (3 - 2 * n); };
  let w = 1, h = 1, dpr = 1, scroll = 0, alpha = 1, visualScroll = 0, visualAlpha = 1;
  let mouse = [0, 0], target = [0, 0], influence = 0, targetInfluence = 0;
  let frame = 0, visible = true, renderer, lastTime = 0;
  let start = performance.now(), elapsed = 0;
  document.body.classList.add('ba-motion-ready');
  function measureScroll() {
    const r = stage.getBoundingClientRect();
    const viewport = canvas.clientHeight || innerHeight;
    scroll = clamp(((internal ? 72 : 0)-r.top) / Math.max(1, hero.offsetHeight * (internal ? .90 : 1.12)));
    alpha = smooth((r.bottom - viewport * .12) / Math.max(1, viewport * .66));
    document.body.classList.toggle('ba-dark-nav', r.top <= 72 && r.bottom > 72);
  }
  function resize() {
    const nextW = Math.max(1, canvas.clientWidth), nextH = Math.max(1, canvas.clientHeight);
    w = nextW; h = nextH;
    dpr = Math.min(devicePixelRatio || 1, w < 700 ? 1.5 : 1.8);
    const pw = Math.round(w*dpr), ph = Math.round(h*dpr);
    if(canvas.width !== pw || canvas.height !== ph){canvas.width=pw;canvas.height=ph;}
    renderer?.resize(); measureScroll();
  }
  // Seeded distribution keeps the shape consistent across redraws.
  function randomGenerator(seed) {
    return () => { seed = (Math.imul(1664525, seed) + 1013904223) >>> 0; return seed / 4294967296; };
  }
  const random = randomGenerator(8137);
  const count = compact.matches ? 5000 : innerWidth < 1024 ? 18000 : 32000;
  const positions = new Float32Array(count * 3), lattice = new Float32Array(count * 2), seeds = new Float32Array(count);
  const columns = Math.ceil(Math.sqrt(count * 1.75)), rows = Math.ceil(count / columns);
  for (let i = 0; i < count; i++) {
    const az = random() * Math.PI * 2, height = random() * 2 - 1;
    const radius = Math.pow(random(), 1 / 3), horizontal = Math.sqrt(1 - height * height);
    positions.set([radius * horizontal * Math.cos(az) * 1.35, radius * height * .77, radius * horizontal * Math.sin(az) * .88], i * 3);
    lattice.set([((i % columns + .5) / columns - .5) * 3.22, ((Math.floor(i / columns) + .5) / rows - .5) * 1.85], i * 2);
    seeds[i] = random();
  }
  const vertex = `
    attribute vec3 aCloud;
    attribute vec2 aGrid;
    attribute float aRandom;
    uniform vec2 uViewport, uMouse;
    uniform float uTime,uProgress,uArrival,uOpacity,uPointer,uPixel,uCompact;
    varying float vOpacity,vTint;
    void main(){
      float a = aRandom;
      float m = smoothstep(0.0,1.0,clamp((uProgress - .16*a)/(.84),0.0,1.0));
      float angle = (.22 + sin(uTime*.13)*.12)*(1.0-m)+uMouse.x*.12*uPointer;
      vec3 p = vec3(aCloud.x*cos(angle)+aCloud.z*sin(angle),aCloud.y,aCloud.z*cos(angle)-aCloud.x*sin(angle));
      vec3 grid = vec3(aGrid.x + aGrid.y*.12, aGrid.y*.79, sin(aGrid.x*2.3 + uTime*.35)*.055);
      p = mix(p,grid,m);
      vec3 outward = normalize(p+vec3(.001));
      p += outward * ((1.0-uArrival)*(1.0+a)*.52 + sin(m*3.14159265)*(.08+.17*a));
      p += outward * sin(uTime*.40+a*6.283)*.022*(1.0-m);
      float aspect = uViewport.x/uViewport.y;
      float fit = min(1.0,aspect/1.08)*mix(.92,.70,uCompact);
      float perspective = 1.0/max(.4,1.0-p.z*.21);
      vec2 point = p.xy*perspective*fit;
      vec2 shift = mix(vec2(aspect>.9 ? .36 : .08,aspect>.9 ? .06 : .03),vec2(aspect*.23,.28),uCompact)*(1.0-m);
      point += shift;
      vec2 cursor = uMouse*vec2(aspect,1.0);
      vec2 delta = point-cursor;
      float push = 1.0-smoothstep(.0,.44,length(delta));
      point += normalize(delta+vec2(.0001))*push*.12*uPointer*(1.0-m);
      gl_Position = vec4(point.x/aspect,point.y,0.0,1.0);
      gl_PointSize = max(1.0,mix(1.20+.52*a,.82+.48*a,uCompact)*uPixel*perspective);
      vOpacity = (.17+.34*a)*uArrival*uOpacity*(1.0-.24*sin(m*3.14159265))*mix(1.0,.76,uCompact);
      vTint = clamp(p.y*.26+.5,0.0,1.0);
    }`;
  const fragment = `
    precision mediump float;
    varying float vOpacity,vTint;
    void main(){
      float r = length(gl_PointCoord-.5);
      if(r>.5) discard;
      float edge = 1.0-smoothstep(.12,.5,r);
      vec3 c = mix(vec3(.42,.37,.34),vec3(.94,.91,.88),vTint);
      gl_FragColor = vec4(c,vOpacity*edge);
    }`;
  function createGL() {
    const gl = canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:false,powerPreference:'default'});
    if (!gl) throw Error('WebGL unavailable');
    function compile(type, source) {
      const s = gl.createShader(type); gl.shaderSource(s,source); gl.compileShader(s);
      if (!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
      return s;
    }
    const program = gl.createProgram();
    gl.attachShader(program,compile(gl.VERTEX_SHADER,vertex)); gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fragment)); gl.linkProgram(program);
    if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    function attribute(name, data, size) {
      const location = gl.getAttribLocation(program,name), buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER,buffer); gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
      gl.enableVertexAttribArray(location); gl.vertexAttribPointer(location,size,gl.FLOAT,false,0,0);
    }
    attribute('aCloud',positions,3); attribute('aGrid',lattice,2); attribute('aRandom',seeds,1);
    const locations = {};
    for(const name of ['uViewport','uMouse','uTime','uProgress','uArrival','uOpacity','uPointer','uPixel','uCompact']) locations[name] = gl.getUniformLocation(program,name);
    gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ONE,gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST);
    gl.clearColor(0,0,0,0);
    canvas.dataset.renderer = 'webgl';
    canvas.addEventListener('webglcontextlost',event=>{event.preventDefault(); switchToFallback();});
    return {resize(){gl.viewport(0,0,canvas.width,canvas.height);}, draw(t,progress,arrival,opacity){
      gl.clear(gl.COLOR_BUFFER_BIT); gl.useProgram(program);
      gl.uniform2f(locations.uViewport,w,h); gl.uniform2f(locations.uMouse,mouse[0],mouse[1]);
      gl.uniform1f(locations.uTime,t); gl.uniform1f(locations.uProgress,progress); gl.uniform1f(locations.uArrival,arrival); gl.uniform1f(locations.uOpacity,opacity); gl.uniform1f(locations.uPointer,influence); gl.uniform1f(locations.uPixel,dpr); gl.uniform1f(locations.uCompact,compact.matches?1:0);
      gl.drawArrays(gl.POINTS,0,count);
    }};
  }
  // Canvas fallback: the same sequence, fewer points, no GPU shader dependency.
  function createFallback() {
    const ctx = canvas.getContext('2d'); if (!ctx) return null;
    canvas.dataset.renderer = 'canvas2d';
    const stride = Math.max(1,Math.ceil(count/(compact.matches?3200:5000)));
    const sampleCount = Math.ceil(count/stride), sampleCols = Math.ceil(Math.sqrt(sampleCount*1.75)), sampleRows = Math.ceil(sampleCount/sampleCols);
    return {resize(){ctx.setTransform(dpr,0,0,dpr,0,0);},draw(t,progress,arrival,opacity){
      ctx.clearRect(0,0,w,h); const aspect=w/h, mobile=compact.matches, fit=Math.min(1,aspect/1.08)*(mobile ? .70 : .92), m=smooth(progress);
      ctx.fillStyle='#ddd7d0';
      for(let i=0;i<count;i+=stride){
        const z=positions[i*3+2], persp=1/(1-z*.18), a=seeds[i];
        const j=Math.floor(i/stride);
        const gx=((j%sampleCols+.5)/sampleCols-.5)*3.22, gy=((Math.floor(j/sampleCols)+.5)/sampleRows-.5)*1.85;
        const angle=(.22+Math.sin(t*.13)*.12)*(1-m)+mouse[0]*.12*influence;
        const rx=positions[i*3]*Math.cos(angle)+z*Math.sin(angle);
        const mm=smooth(clamp((progress-.16*a)/.84));
        let x=(rx*persp*(1-mm)+(gx+gy*.12)*mm)*fit;
        let y=(positions[i*3+1]*persp*(1-mm)+gy*.79*mm)*fit;
        const spread=1+(1-arrival)*.65+Math.sin(m*Math.PI)*.1; x*=spread; y*=spread;
        x+=(mobile ? aspect*.23 : aspect>.9?.36:.08)*(1-m); y+=(mobile ? .28*(1-m) : 0)+Math.sin(t*.4+a*6.28)*.022;
        const dx=x-mouse[0]*aspect, dy=y-mouse[1], distance=Math.hypot(dx,dy);
        if(distance<.44&&distance>.001){const push=(1-distance/.44)*.1*influence*(1-m);x+=dx/distance*push;y+=dy/distance*push;}
        ctx.globalAlpha=(.15+.35*a)*arrival*opacity*(mobile ? .76 : 1); const s=mobile ? .6+.55*a : .8+.8*a;
        ctx.fillRect(w/2+x*h/2,h/2-y*h/2,s,s);
      }
      ctx.globalAlpha=1;
    }};
  }
  function switchToFallback(){
    const replacement=canvas.cloneNode(false);canvas.replaceWith(replacement);canvas=replacement;
    renderer=createFallback();resize();
  }
  try { renderer=createGL(); } catch { switchToFallback(); }
  resize();
  if ('ResizeObserver' in window) new ResizeObserver(()=>{resize();wake();}).observe(stage);
  function render(now){
    frame=0;
    if (!renderer || !visible || document.hidden) return;
    const dt=Math.min(.05,Math.max(.001,(now-(lastTime||now-16))/1000));lastTime=now;
    elapsed+=dt;
    measureScroll();
    const k=1-Math.exp(-5.8*dt);
    visualScroll+=(scroll-visualScroll)*(1-Math.exp(-5.2*dt));
    visualAlpha+=(alpha-visualAlpha)*(1-Math.exp(-6.4*dt));
    mouse[0]+=(target[0]-mouse[0])*k; mouse[1]+=(target[1]-mouse[1])*k;influence+=(targetInfluence-influence)*k;
    const t=reduce.matches?0:elapsed;
    const arrive=reduce.matches?1:1-Math.pow(1-clamp(t/1.9),3);
    renderer.draw(t,reduce.matches?0:visualScroll,arrive,reduce.matches?alpha:visualAlpha);
    if(!reduce.matches)frame=requestAnimationFrame(render);
  }
  function wake(){if(!frame&&visible&&!document.hidden){lastTime=0;frame=requestAnimationFrame(render);}}
  addEventListener('scroll',()=>{if(reduce.matches)wake();},{passive:true});
  addEventListener('resize',()=>{resize();wake();},{passive:true});
  addEventListener('pointermove',e=>{if(!finePointer.matches||reduce.matches)return;const rect=canvas.getBoundingClientRect(); if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom){targetInfluence=0;return;} target=[(e.clientX-rect.left)/w*2-1,1-(e.clientY-rect.top)/h*2];targetInfluence=1;},{passive:true});
  document.addEventListener('pointerleave',()=>{targetInfluence=0;});
  document.addEventListener('visibilitychange',wake);
  if('IntersectionObserver' in window){new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;measureScroll();wake();}).observe(stage);}
  reduce.addEventListener?.('change',wake);
  wake();
})();
