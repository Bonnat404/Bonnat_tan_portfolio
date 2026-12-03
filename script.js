/* CURSOR */
const cur=document.getElementById('cur'),cur2=document.getElementById('cur2');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{
  mx=e.clientX;my=e.clientY;
  cur.style.left=mx+'px';cur.style.top=my+'px';
  cur.style.transform='translate(-50%,-50%)';
});
(function loop(){
  rx+=(mx-rx)*.13;ry+=(my-ry)*.13;
  cur2.style.left=rx+'px';cur2.style.top=ry+'px';
  cur2.style.transform='translate(-50%,-50%)';
  requestAnimationFrame(loop);
})();
document.querySelectorAll('a,button').forEach(el=>{
  el.addEventListener('mouseenter',()=>{cur2.style.width='50px';cur2.style.height='50px';cur2.style.opacity='.3'});
  el.addEventListener('mouseleave',()=>{cur2.style.width='30px';cur2.style.height='30px';cur2.style.opacity='.5'});
});

/* PARTICLE NETWORK BG */
const pc=document.getElementById('bgCanvas');
const pctx=pc.getContext('2d');
let W,H,pts=[];
function resize(){
  W=pc.width=window.innerWidth;H=pc.height=window.innerHeight;
  pts=[];
  for(let i=0;i<90;i++)pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,r:Math.random()*1.5+.5});
}
resize();window.addEventListener('resize',resize);
function drawPts(){
  pctx.clearRect(0,0,W,H);
  for(let i=0;i<pts.length;i++){
    const p=pts[i];
    p.x+=p.vx;p.y+=p.vy;
    if(p.x<0||p.x>W)p.vx*=-1;
    if(p.y<0||p.y>H)p.vy*=-1;
    pctx.beginPath();pctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    pctx.fillStyle='rgba(0,255,136,0.6)';pctx.fill();
    for(let j=i+1;j<pts.length;j++){
      const q=pts[j],dx=p.x-q.x,dy=p.y-q.y,d=Math.sqrt(dx*dx+dy*dy);
      if(d<120){
        pctx.beginPath();pctx.moveTo(p.x,p.y);pctx.lineTo(q.x,q.y);
        pctx.strokeStyle='rgba(0,255,136,'+(1-d/120)*.15+')';pctx.lineWidth=.5;pctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawPts);
}
drawPts();

/* MATRIX RAIN */
const mc=document.getElementById('matrixCanvas');
const mctx=mc.getContext('2d');
function mResize(){mc.width=window.innerWidth;mc.height=window.innerHeight;}
mResize();window.addEventListener('resize',mResize);
const cols=Math.floor(window.innerWidth/16);
const drops=Array(cols).fill(1);
const chars='アイウエオカキクケコ01ABCDEF<>{}[]'.split('');
function drawMatrix(){
  mctx.fillStyle='rgba(5,7,10,0.05)';mctx.fillRect(0,0,mc.width,mc.height);
  drops.forEach((y,i)=>{
    const ch=chars[Math.floor(Math.random()*chars.length)];
    mctx.fillStyle=i%3===0?'#00cfff':'#00ff88';
    mctx.font='14px monospace';
    mctx.fillText(ch,i*16,y*16);
    if(y*16>mc.height&&Math.random()>.975)drops[i]=0;
    drops[i]++;
  });
}
setInterval(drawMatrix,60);

/* ROOT-ME COUNTER */
function countUp(el,target,dur){
  let start=0;
  const step=target/(dur/16);
  const t=setInterval(()=>{
    start=Math.min(start+step,target);
    el.innerHTML=Math.floor(start)+'<span class="sfx">pts</span>';
    if(start>=target)clearInterval(t);
  },16);
}
const cntEl=document.getElementById('cnt1');
let cntDone=false;
const cntObs=new IntersectionObserver(entries=>{
  if(entries[0].isIntersecting&&!cntDone){
    cntDone=true;
    setTimeout(()=>countUp(cntEl,11750,2200),600);
  }
},{threshold:.3});
cntObs.observe(cntEl);

/* SCROLL REVEAL */
const ob=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      setTimeout(()=>e.target.classList.add('vis'),parseInt(e.target.dataset.d)||0);
      ob.unobserve(e.target);
    }
  });
},{threshold:.08});
document.querySelectorAll('.rv,.exp-item,.proj-card,.edu-card,.lang-card').forEach((el,i)=>{
  el.dataset.d=(i%4)*120;
  ob.observe(el);
});

/* BAR ANIMATION */
const barOb=new IntersectionObserver(entries=>{
  entries.forEach(en=>{
    if(en.isIntersecting){
      en.target.querySelectorAll('.bar-fill').forEach(b=>{
        setTimeout(()=>{b.style.width=b.dataset.w+'%';},400);
      });
      barOb.unobserve(en.target);
    }
  });
},{threshold:.2});
document.querySelectorAll('section').forEach(s=>barOb.observe(s));

/* ═══════════ UPGRADES ═══════════ */
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* BOOT SCREEN */
(function boot(){
  const box=document.getElementById('boot'),out=document.getElementById('bootLines'),bar=document.getElementById('bootBar');
  const end=()=>{if(box.classList.contains('done'))return;box.classList.add('done');document.body.classList.remove('booting');};
  if(reduce){end();return;}
  let seen=false;try{seen=sessionStorage.getItem('bt_boot')==='1';sessionStorage.setItem('bt_boot','1');}catch(e){}
  const lines=seen?[['> reconnexion à BT_404...',0]]:[['> init BT_404 --mode=cyber',0],['chargement du profil',1],['root-me : 11 750 pts',1],['modules : nmap · burp · metasploit · wireshark',1],['cible : alternance gestion des vulnérabilités',1],['> accès autorisé. bienvenue.',0]];
  const step=seen?250:280;
  lines.forEach((l,i)=>setTimeout(()=>{const d=document.createElement('div');d.textContent=l[0];if(l[1])d.className='ok';out.appendChild(d);bar.style.width=((i+1)/lines.length*100)+'%';},i*step));
  setTimeout(end,lines.length*step+350);
  box.addEventListener('click',end);
  addEventListener('keydown',end,{once:true});
})();

/* SCROLL PROGRESS + BACK TO TOP */
const prog=document.getElementById('prog'),toTop=document.getElementById('toTop');
function onScroll(){const h=document.documentElement,m=h.scrollHeight-h.clientHeight;prog.style.transform='scaleX('+(m>0?h.scrollTop/m:0)+')';toTop.classList.toggle('show',h.scrollTop>600);}
addEventListener('scroll',onScroll,{passive:true});onScroll();
toTop.addEventListener('click',()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'}));

/* TEXT SCRAMBLE (décodage) */
const glyphs='!<>-_\\/[]{}=+*^?#01ABCDEF';
function scramble(el,dur=900){
  const final=el.dataset.final||(el.dataset.final=el.textContent);
  if(reduce){el.textContent=final;return;}
  const t0=performance.now();
  (function f(t){const k=Math.min(1,(t-t0)/dur);const n=Math.floor(final.length*k);
    el.textContent=final.slice(0,n)+final.slice(n).replace(/[^\s·]/g,()=>glyphs[Math.floor(Math.random()*glyphs.length)]);
    if(k<1)requestAnimationFrame(f);else el.textContent=final;})(t0);
}
/* hero sub: décodage après l'intro */
const heroSub=document.querySelector('.hero-sub');
if(heroSub){heroSub.dataset.final=heroSub.textContent;const go=()=>setTimeout(()=>scramble(heroSub,1100),1200);
  const wait=setInterval(()=>{if(!document.body.classList.contains('booting')){clearInterval(wait);go();}},60);}

/* hero tag: machine à écrire */
const heroTag=document.querySelector('.hero-tag');
if(heroTag&&!reduce){const full=heroTag.textContent;heroTag.textContent='';heroTag.classList.add('caret');
  const wait2=setInterval(()=>{if(!document.body.classList.contains('booting')){clearInterval(wait2);let i=0;const ty=setInterval(()=>{heroTag.textContent=full.slice(0,++i);if(i>=full.length)clearInterval(ty);},28);}},60);}

/* titres de section : décodage + ligne de scan à l'apparition */
const shObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target.querySelector('.sh-t');if(t)scramble(t,800);e.target.classList.add('vis');shObs.unobserve(e.target);}}),{threshold:.4});
document.querySelectorAll('.sh').forEach(el=>shObs.observe(el));

/* nuage de tags : vague */
document.querySelectorAll('.tag-cloud').forEach(tc=>{[...tc.children].forEach((c,i)=>c.style.setProperty('--k',i));
  const o=new IntersectionObserver(es=>{if(es[0].isIntersecting){tc.classList.add('vis');o.disconnect();}},{threshold:.3});o.observe(tc);});

/* CARTES : inclinaison 3D + projecteur qui suit la souris */
if(!reduce&&matchMedia('(hover: hover)').matches){
  document.querySelectorAll('.proj-card,.edu-card,.lang-card').forEach(card=>{
    const sp=document.createElement('div');sp.className='spot';card.appendChild(sp);card.classList.add('tilt');
    card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      card.style.setProperty('--mx',x*100+'%');card.style.setProperty('--my',y*100+'%');
      if(card.classList.contains('vis')){card.classList.add('tilting');card.style.setProperty('--tf','perspective(800px) rotateX('+((.5-y)*8).toFixed(2)+'deg) rotateY('+((x-.5)*10).toFixed(2)+'deg) translateY(-6px)');}});
    card.addEventListener('mouseleave',()=>{card.classList.remove('tilting');});
  });
}

/* économie de batterie : on fige les canvas quand l'onglet est caché */
document.addEventListener('visibilitychange',()=>{document.querySelectorAll('canvas').forEach(c=>c.style.visibility=document.hidden?'hidden':'visible');});


/* ONGLETS DE CODE + COPIER */
document.querySelectorAll('.code-tab').forEach(t=>t.addEventListener('click',()=>{
  const k=t.dataset.k;
  document.querySelectorAll('.code-tab').forEach(x=>{const on=x===t;x.classList.toggle('on',on);x.setAttribute('aria-selected',on);});
  document.querySelectorAll('.code-pane').forEach(p=>p.classList.toggle('on',p.dataset.k===k));
}));
document.querySelectorAll('.code-copy').forEach(b=>b.addEventListener('click',()=>{
  const code=b.closest('.code-pane').querySelector('code').innerText;
  const ok=()=>{b.textContent='✓ COPIÉ';b.classList.add('done');setTimeout(()=>{b.textContent='⧉ COPIER';b.classList.remove('done');},1600);};
  if(navigator.clipboard)navigator.clipboard.writeText(code).then(ok).catch(()=>{});
}));

/* GLOBE 3D : sphère de points + arcs d'attaque (sans librairie) */
(function globe(){
  const c=document.getElementById('globe');if(!c)return;
  const ctx=c.getContext('2d'),touch=!matchMedia('(hover: hover)').matches;
  const N=touch?380:900,G={points:N,arcs:0,frame:0,running:false};window.__globe=G;
  const pts=[];for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),t=i*2.399963;pts.push([Math.cos(t)*r,y,Math.sin(t)*r]);}
  const CITY={paris:[48.86,2.35],phnom:[11.56,104.92],ny:[40.71,-74],london:[51.5,-.12],moscow:[55.75,37.62],beijing:[39.9,116.4],sao:[-23.55,-46.63],sydney:[-33.87,151.2],lagos:[6.52,3.38],singapore:[1.35,103.82]};
  const keys=Object.keys(CITY);
  const vec=([la,lo])=>{const a=la*Math.PI/180,b=lo*Math.PI/180;return[Math.cos(a)*Math.cos(b),Math.sin(a),-Math.cos(a)*Math.sin(b)];};
  const arcs=[];
  function newArc(fixed){let a='paris',b='phnom';if(!fixed){a=keys[Math.random()*keys.length|0];do{b=keys[Math.random()*keys.length|0];}while(b===a);}
    return{p:vec(CITY[a]),q:vec(CITY[b]),t:-Math.random()*1.2,fixed};}
  arcs.push(newArc(true));for(let i=0;i<5;i++)arcs.push(newArc(false));G.arcs=arcs.length;
  function slerp(p,q,t){const d=Math.acos(Math.min(1,p[0]*q[0]+p[1]*q[1]+p[2]*q[2])),s=Math.sin(d)||1,a=Math.sin((1-t)*d)/s,b=Math.sin(t*d)/s,h=1+.25*Math.sin(Math.PI*t);
    return[(a*p[0]+b*q[0])*h,(a*p[1]+b*q[1])*h,(a*p[2]+b*q[2])*h];}
  let rotY=-.6,vel=0;const rotX=-.35,cx=Math.cos(rotX),sx=Math.sin(rotX);
  let w,h,dpr,R,f;
  function size(){dpr=window.devicePixelRatio||1;w=c.clientWidth;h=c.clientHeight;c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);R=.42*Math.min(w,h)*dpr;f=2.2*R;}
  function proj(v){const cy=Math.cos(rotY),sy=Math.sin(rotY);let x=v[0]*cy+v[2]*sy,z=-v[0]*sy+v[2]*cy,y=v[1];
    const y2=y*cx-z*sx,z2=y*sx+z*cx;const s=f/(f+z2*R);return[c.width/2+x*R*s,c.height/2-y2*R*s,z2,s];}
  function draw(){
    ctx.clearRect(0,0,c.width,c.height);
    const g=ctx.createRadialGradient(c.width/2,c.height/2,R*.2,c.width/2,c.height/2,R*1.15);g.addColorStop(0,'rgba(0,255,136,.06)');g.addColorStop(1,'rgba(0,255,136,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(c.width/2,c.height/2,R*1.15,0,7);ctx.fill();
    for(const p of pts){const[x,y,z,s]=proj(p);const a=z>0?.14:.45+.55*(-z);ctx.fillStyle='rgba(0,255,136,'+a.toFixed(2)+')';
      const r=1.7*s*dpr;ctx.fillRect(x-r/2,y-r/2,r,r);}
    ctx.save();ctx.shadowColor='#00ff88';ctx.shadowBlur=10*dpr;ctx.lineCap='round';
    for(const A of arcs){if(A.t<0)continue;const head=Math.min(A.t/1.6,1);ctx.lineWidth=2.2*dpr;
      for(let k=0;k<24;k++){const t0=head-.35+k*.35/24;if(t0<0)continue;const[x1,y1,z1]=proj(slerp(A.p,A.q,t0)),[x2,y2]=proj(slerp(A.p,A.q,Math.min(head,t0+.35/24)));
        ctx.strokeStyle='rgba(0,255,136,'+((k/24)*(z1>.15?.25:1)).toFixed(2)+')';ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();}
      if(A.t>1.6){const k=(A.t-1.6)/.6,[x,y,z]=proj(A.q);if(z<.15){ctx.strokeStyle='rgba(0,255,136,'+(1-k).toFixed(2)+')';ctx.beginPath();ctx.arc(x,y,(3+14*k)*dpr,0,7);ctx.stroke();}}
      const[x0,y0,z0]=proj(A.p);if(z0<.15){ctx.fillStyle='#00ff88';ctx.beginPath();ctx.arc(x0,y0,2.5*dpr,0,7);ctx.fill();}}
    ctx.restore();
  }
  function step(){for(let i=0;i<arcs.length;i++){arcs[i].t+=1/60;if(arcs[i].t>2.2)arcs[i]=newArc(arcs[i].fixed);}
    if(!drag){rotY+=.0025+vel;vel*=.95;}}
  let drag=false,lx=0;
  if(!touch){c.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;c.classList.add('drag');c.setPointerCapture(e.pointerId);});
    c.addEventListener('pointermove',e=>{if(!drag)return;const d=(e.clientX-lx)*.006;rotY+=d;vel=d*.3;lx=e.clientX;if(reduce)draw();});
    const up=()=>{drag=false;c.classList.remove('drag');};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);}
  let visible=true,raf=0,ready=false;
  function loop(){G.running=true;step();draw();G.frame++;raf=requestAnimationFrame(tick);}
  function tick(){if(visible&&!document.hidden)loop();else{G.running=false;raf=0;}}
  function start(){if(ready&&!raf&&visible&&!document.hidden&&!reduce)raf=requestAnimationFrame(tick);}
  new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible)start();else G.running=false;}).observe(c);
  document.addEventListener('visibilitychange',start);
  window.addEventListener('resize',()=>{if(ready){size();draw();}});
  const go=()=>{ready=true;size();arcs.forEach(A=>A.t=Math.max(A.t,0)+Math.random()*1.2);draw();if(!reduce)start();};
  if(document.body.classList.contains('booting')){const wt=setInterval(()=>{if(!document.body.classList.contains('booting')){clearInterval(wt);go();}},80);}else go();
})();

/* SKILL SPHERE : nuage de mots en 3D qui suit la souris */
(function sphere(){
  const box=document.getElementById('skillSphere');if(!box)return;
  const words=[...new Set([...document.querySelectorAll('.bar-name, .tc')].map(e=>e.textContent.trim()))];
  const n=words.length,items=words.map((w,i)=>{const el=document.createElement('span');el.className='ws';el.textContent=w;box.appendChild(el);
    const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),t=i*2.399963;return{el,v:[Math.cos(t)*r,y,Math.sin(t)*r],w:0};});
  let ax=.004,ay=.004,visible=false,raf=0;
  if(!reduce&&matchMedia('(hover: hover)').matches)box.parentElement.addEventListener('mousemove',e=>{const b=box.getBoundingClientRect();
    const dx=(e.clientX-(b.left+b.width/2))/b.width,dy=(e.clientY-(b.top+b.height/2))/b.height;
    ay=Math.max(-.02,Math.min(.02,dx*.03));ax=Math.max(-.02,Math.min(.02,-dy*.03));});
  function rot(v,a,b){const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
    let[x,y,z]=v;const y1=y*ca-z*sa,z1=y*sa+z*ca;return[x*cb+z1*sb,y1,-x*sb+z1*cb];}
  function render(){const R=Math.min(box.clientWidth,320)/2*.78,f=R*4;
    for(const it of items){const[x,y,z]=it.v,s=f/(f+z*R);if(!it.w)it.w=it.el.offsetWidth;
      it.el.style.transform='translate3d('+(x*R*s-it.w/2).toFixed(1)+'px,'+(-y*R*s-7).toFixed(1)+'px,0) scale('+s.toFixed(3)+')';
      it.el.style.opacity=(.25+.75*(1-(z+1)/2)).toFixed(2);it.el.style.zIndex=String(Math.round(100-z*50));}}
  function tick(){if(!visible||document.hidden){raf=0;return;}for(const it of items)it.v=rot(it.v,ax,ay);render();raf=requestAnimationFrame(tick);}
  render();
  if(reduce)return;
  new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible&&!raf)raf=requestAnimationFrame(tick);}).observe(box);
  document.addEventListener('visibilitychange',()=>{if(visible&&!document.hidden&&!raf)raf=requestAnimationFrame(tick);});
})();

/* SECTIONS 3D : bascule à l'entrée + parallaxe des titres */
(function sections3d(){
  if(reduce)return;
  const secs=[...document.querySelectorAll('section')].filter(s=>s.id!=='hero');
  secs.forEach(s=>s.classList.add('s3d'));
  const sweep=()=>secs.forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.92)s.classList.add('in');});
  const o=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target);}});sweep();},{threshold:.08});
  secs.forEach(s=>o.observe(s));
  const heads=[...document.querySelectorAll('.sh-t')];let ticking=false;
  addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{ticking=false;sweep();
    heads.forEach(h=>{const r=h.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
      h.style.transform='translate3d(0,'+(((r.top+r.height/2)-innerHeight/2)*-.06).toFixed(1)+'px,0)';});});},{passive:true});
})();

/* MAGNET + GLOW : boutons attirés par la souris, halo vert qui suit le curseur */
(function magnetGlow(){
  if(reduce||!matchMedia('(hover: hover)').matches)return;
  document.querySelectorAll('.btn').forEach(b=>{
    b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();
      const dx=Math.max(-8,Math.min(8,(e.clientX-(r.left+r.width/2))*.25)),dy=Math.max(-8,Math.min(8,(e.clientY-(r.top+r.height/2))*.25));
      b.style.translate=dx.toFixed(1)+'px '+dy.toFixed(1)+'px';});
    b.addEventListener('mouseleave',()=>{b.style.translate='';});
  });
  const g=document.getElementById('glow');if(!g)return;
  let gx=innerWidth/2,gy=innerHeight/2,tx=gx,ty=gy,raf=0,last=0;
  addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY;g.classList.add('on');if(!raf){last=performance.now();raf=requestAnimationFrame(f);}});
  function f(now){const k=1-Math.pow(.9,Math.min(100,now-last)/16.7);last=now;gx+=(tx-gx)*k;gy+=(ty-gy)*k;g.style.transform='translate3d('+gx.toFixed(1)+'px,'+gy.toFixed(1)+'px,0)';
    raf=(Math.abs(tx-gx)+Math.abs(ty-gy)>.5&&!document.hidden)?requestAnimationFrame(f):0;}
})();
