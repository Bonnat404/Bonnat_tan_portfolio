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

/* RÉSEAU 3D : nœuds et liens qui réagissent à la souris (remplace le globe) */
(function network(){
  const c=document.getElementById('globe');if(!c)return;
  const ctx=c.getContext('2d'),touch=!matchMedia('(hover: hover)').matches;
  const N=touch?55:110,G={points:N,frame:0,running:false};window.__globe=G;
  const nodes=[];for(let i=0;i<N;i++){const u=Math.random(),v=Math.random(),th=2*Math.PI*u,ph=Math.acos(2*v-1),r=.35+.65*Math.cbrt(Math.random());
    nodes.push({p:[r*Math.sin(ph)*Math.cos(th),r*Math.cos(ph),r*Math.sin(ph)*Math.sin(th)],s:Math.random()});}
  const links=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const a=nodes[i].p,b=nodes[j].p,d=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);if(d<.42)links.push([i,j,d]);}
  const packets=[];function newPacket(){const l=links[Math.random()*links.length|0];return{l,t:0,dir:Math.random()<.5?1:-1,sp:.006+Math.random()*.01};}
  for(let i=0;i<(touch?4:9);i++)packets.push(newPacket());
  let rotY=0,rotX=-.2,tx=0,ty=0,mx=-1e4,my=-1e4,w,h,dpr,R,f,ready=false;
  function size(){dpr=Math.min(window.devicePixelRatio||1,2);w=c.clientWidth;h=c.clientHeight;c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);R=.44*Math.min(w,h)*dpr;f=2.6*R;}
  function proj(v){const cy=Math.cos(rotY),sy=Math.sin(rotY),cx=Math.cos(rotX),sx=Math.sin(rotX);
    const x=v[0]*cy+v[2]*sy,z=-v[0]*sy+v[2]*cy,y=v[1];const y2=y*cx-z*sx,z2=y*sx+z*cx,s=f/(f+z2*R);return[c.width/2+x*R*s,c.height/2-y2*R*s,z2,s];}
  function draw(){
    ctx.clearRect(0,0,c.width,c.height);const P=nodes.map(n=>proj(n.p));
    ctx.lineWidth=dpr;
    for(const[i,j,d]of links){const a=P[i],b=P[j],depth=(2-a[2]-b[2])/4;let al=(1-d/.42)*.55*depth;
      const near=Math.hypot((a[0]+b[0])/2-mx,(a[1]+b[1])/2-my)<120*dpr;if(near)al=Math.min(1,al*3+.15);
      ctx.strokeStyle='rgba(0,255,136,'+al.toFixed(3)+')';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();}
    for(let i=0;i<N;i++){const[x,y,z,s]=P[i],depth=(1-z)/2,pulse=.75+.25*Math.sin(G.t*2+nodes[i].s*6.28);
      const near=Math.hypot(x-mx,y-my)<90*dpr;const r=(near?3.2:2)*s*dpr*pulse;
      ctx.fillStyle=near?'#ffffff':'rgba(0,255,136,'+(.25+.7*depth).toFixed(2)+')';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
      if(near){ctx.strokeStyle='rgba(0,255,136,.35)';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(mx,my);ctx.stroke();}}
    ctx.save();ctx.shadowColor='#00ff88';ctx.shadowBlur=(touch?0:8)*dpr;ctx.fillStyle='#b8ffdc';
    for(const k of packets){const a=P[k.l[0]],b=P[k.l[1]],t=k.dir>0?k.t:1-k.t;ctx.beginPath();ctx.arc(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,2.2*dpr,0,7);ctx.fill();}
    ctx.restore();
  }
  G.t=0;
  function step(dt){const k=(dt||16.67)/16.67;G.t+=dt/1000||.0167;rotY+=.0018*k;rotX+=((-.2+ty)-rotX)*(1-Math.pow(.95,k));
    for(let i=0;i<packets.length;i++){packets[i].t+=packets[i].sp*k;if(packets[i].t>=1)packets[i]=newPacket();}}
  G.step=dt=>step(dt);G.rot=()=>rotY;
  if(!touch){addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();mx=(e.clientX-r.left)*dpr;my=(e.clientY-r.top)*dpr;
      ty=Math.max(-.35,Math.min(.35,((e.clientY-(r.top+r.height/2))/innerHeight)*.7));rotY+=((e.clientX-(r.left+r.width/2))/innerWidth)*.004;if(reduce&&ready)draw();},{passive:true});
    document.addEventListener('mouseout',e=>{if(!e.relatedTarget){mx=my=-1e4;}});}
  let visible=true,raf=0,lastT=0;
  function loop(){const now=performance.now(),dt=lastT?Math.min(100,now-lastT):16.67;lastT=now;G.running=true;step(dt);draw();G.frame++;raf=requestAnimationFrame(tick);}
  function tick(){if(visible&&!document.hidden)loop();else{G.running=false;raf=0;lastT=0;}}
  function start(){if(ready&&!raf&&visible&&!document.hidden&&!reduce)raf=requestAnimationFrame(tick);}
  new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible)start();else G.running=false;}).observe(c);
  document.addEventListener('visibilitychange',start);
  window.addEventListener('resize',()=>{if(ready){size();draw();}});
  const go=()=>{ready=true;size();draw();if(!reduce)start();};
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
  let lt=0;function tick(now){if(!visible||document.hidden){raf=0;lt=0;return;}const k=lt?Math.min(100,now-lt)/16.67:1;lt=now;for(const it of items)it.v=rot(it.v,ax*k,ay*k);render();raf=requestAnimationFrame(tick);}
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
  document.addEventListener('mouseout',e=>{if(!e.relatedTarget)g.classList.remove('on');});
  addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY;g.classList.add('on');if(!raf){last=performance.now();raf=requestAnimationFrame(f);}});
  function f(now){const k=1-Math.pow(.9,Math.min(100,now-last)/16.7);last=now;gx+=(tx-gx)*k;gy+=(ty-gy)*k;g.style.transform='translate3d('+gx.toFixed(1)+'px,'+gy.toFixed(1)+'px,0)';
    raf=(Math.abs(tx-gx)+Math.abs(ty-gy)>.5&&!document.hidden)?requestAnimationFrame(f):0;}
})();

/* CARTES 3D CLIQUABLES : panneau qui sort de la carte (projets, villes du globe) */
const card3d=(function(){
  const wrap=document.getElementById('card3dWrap');if(!wrap)return null;
  const box=document.getElementById('card3d'),kick=box.querySelector('.c3-kick'),title=box.querySelector('.c3-title'),body=box.querySelector('.c3-body');
  let opener=null,timer=0,raf1=0,openedAt=0,downOnWrap=false;
  function open(from,data,origin){
    clearTimeout(timer);cancelAnimationFrame(raf1);opener=from;kick.textContent=data.kicker||'';title.textContent=data.title||'';body.innerHTML=data.html||'';
    const r=origin||(from&&from.getBoundingClientRect());
    wrap.classList.remove('open');wrap.hidden=false;document.body.classList.add('c3-lock');
    box.style.transition='none';box.style.transform='none';const br=box.getBoundingClientRect();box.style.transform='';void box.offsetWidth;box.style.transition='';
    if(r){box.style.setProperty('--ox',(r.left+r.width/2-br.left)+'px');box.style.setProperty('--oy',(r.top+r.height/2-br.top)+'px');}
    openedAt=performance.now();
    raf1=requestAnimationFrame(()=>{raf1=requestAnimationFrame(()=>{raf1=0;if(wrap.hidden)return;wrap.classList.add('open');box.focus({preventScroll:true});});});
  }
  function close(){if(wrap.hidden)return;cancelAnimationFrame(raf1);raf1=0;wrap.classList.remove('open');document.body.classList.remove('c3-lock');
    const back=opener&&opener.tabIndex>=0?opener:null;opener=null;
    timer=setTimeout(()=>{wrap.hidden=true;},reduce?0:380);if(back)back.focus({preventScroll:true});else if(document.activeElement)document.activeElement.blur();}
  wrap.addEventListener('pointerdown',e=>{downOnWrap=e.target===wrap;});
  wrap.addEventListener('click',e=>{if(e.target===wrap&&downOnWrap&&performance.now()-openedAt>400)close();});
  box.querySelector('.c3-x').addEventListener('click',close);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!wrap.hidden)close();
    if(e.key==='Tab'&&!wrap.hidden){const f=[...box.querySelectorAll('a,button')];if(!f.length)return;const a=f[0],z=f[f.length-1],act=document.activeElement;
      const inside=box.contains(act)&&act!==box;
      if(!inside){e.preventDefault();(e.shiftKey?z:a).focus();}
      else if(e.shiftKey&&act===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&act===z){e.preventDefault();a.focus();}}});
  return{open,close,isOpen:()=>!wrap.hidden};
})();

(function projectPanels(){
  if(!card3d)return;
  const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  document.querySelectorAll('.proj-card').forEach(c=>{
    c.setAttribute('role','button');c.tabIndex=0;c.setAttribute('aria-haspopup','dialog');
    const more=document.createElement('span');more.className='proj-more';more.textContent='[ CLIQUER POUR OUVRIR ]';more.setAttribute('aria-hidden','true');c.appendChild(more);
    const show=()=>{const pill=c.querySelector('.proj-pill');const skills=(c.dataset.skills||'').split(',').map(x=>x.trim()).filter(Boolean);
      let h='<p>'+esc(c.querySelector('.proj-desc').textContent.trim())+'</p>';
      if(skills.length)h+='<div class="c3-chips">'+skills.map(s=>'<span>'+esc(s)+'</span>').join('')+'</div>';
      if(pill&&pill.tagName==='A')h+='<a href="'+esc(pill.href)+'" target="_blank" rel="noopener">'+esc(pill.textContent.trim())+'</a>';
      else if(pill)h+='<p>'+esc(pill.textContent.trim())+'</p>';
      card3d.open(c,{kicker:c.querySelector('.proj-num').textContent,title:c.querySelector('.proj-title').textContent,html:h});};
    c.addEventListener('click',e=>{if(e.target.closest('a'))return;show();});
    c.addEventListener('keydown',e=>{if(e.target!==c)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();show();}});
  });
})();

/* MOTS DU NUAGE CLIQUABLES : emmènent là où la compétence apparaît */
(function skillLinks(){
  const box=document.getElementById('skillSphere');if(!box)return;
  const cards=document.querySelectorAll('.proj-card');
  const MAP={'SQLi':0,'XSS':0,'Cryptographie':0,'Metasploit':1,'Nmap / Recon':1,'Linux / Bash':1,'Windows Server':1,'OSINT':2,
    'Burp Suite':3,'IDOR':3,'CSRF':3,'Auth Bypass':3,'RCE':3,'LFI':3,'Path Traversal':3,'Python':'#code','PHP / HTML / CSS':'#experience','CCNA / TCP-IP':'#education'};
  box.addEventListener('click',e=>{const w=e.target.closest('.ws');if(!w)return;const t=MAP[w.textContent];if(t===undefined)return;
    const el=typeof t==='number'?cards[t]:document.querySelector(t);if(!el)return;
    el.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});el.classList.remove('hl');void el.offsetWidth;el.classList.add('hl');
    setTimeout(()=>el.classList.remove('hl'),1700);});
})();

/* HOLOGRAMME : un clic le retourne et montre la carte de contact */
(function holoFlip(){
  const h=document.querySelector('.holo');if(!h)return;const back=h.querySelector('.holo-back');
  function set(on){h.classList.toggle('flipped',on);h.setAttribute('aria-pressed',on?'true':'false');if(on)back.removeAttribute('inert');else back.setAttribute('inert','');}
  h.addEventListener('click',e=>{if(e.target.closest('a'))return;set(!h.classList.contains('flipped'));});
  h.addEventListener('keydown',e=>{if(e.target!==h)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();set(!h.classList.contains('flipped'));}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&h.classList.contains('flipped')&&!(typeof card3d!=='undefined'&&card3d&&card3d.isOpen()))set(false);});
})();

/* curseur maison sur les nouveaux éléments cliquables */
(function cursorHover(){
  const big=()=>{cur2.style.width='50px';cur2.style.height='50px';cur2.style.opacity='.3'},small=()=>{cur2.style.width='30px';cur2.style.height='30px';cur2.style.opacity='.5'};
  document.querySelectorAll('.proj-card,.holo,#card3d a,#card3d button,.holo-back a').forEach(el=>{el.addEventListener('mouseenter',big);el.addEventListener('mouseleave',small);});
  const sp=document.getElementById('skillSphere');if(sp){sp.addEventListener('mouseover',e=>{if(e.target.closest('.ws'))big();});sp.addEventListener('mouseout',e=>{if(e.target.closest('.ws'))small();});}
  window.__cursorBig=big;window.__cursorSmall=small;
})();

/* ATTACK PATH : stations cliquables, suit la section affichée */
(function attackPath(){
  const band=document.getElementById('attack-path');if(!band)return;
  const sts=[...band.querySelectorAll('.ap-st')],packet=band.querySelector('.ap-packet'),floor=band.querySelector('.ap-floor');
  const map=[['#hero',0],['#attack-path',0],['#skills',1],['#projects',2],['#experience',3],['#education',3],['#code',3],['#contact',4]];
  const pads=sts.map(b=>{const p=document.createElement('span');p.className='ap-pad2';p.setAttribute('aria-hidden','true');p.style.cssText=b.getAttribute('style');floor.insertBefore(p,floor.querySelector('.ap-packet'));return p;});
  function light(i){pads.forEach((p,j)=>p.classList.toggle('on',j===i));sts.forEach((b,j)=>{b.classList.toggle('on',j===i);if(j===i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
    const s=sts[i].style;floor.style.setProperty('--px',s.getPropertyValue('--x'));floor.style.setProperty('--py',s.getPropertyValue('--y'));}
  sts.forEach(b=>b.addEventListener('click',()=>{const t=document.querySelector(b.dataset.target);if(t)t.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});}));
  sts.forEach(b=>{b.addEventListener('mouseenter',()=>window.__cursorBig&&window.__cursorBig());b.addEventListener('mouseleave',()=>window.__cursorSmall&&window.__cursorSmall());});
  const vis=new Map();
  const io=new IntersectionObserver(es=>{es.forEach(e=>vis.set(e.target,e.isIntersecting));
    for(const[sel,i]of map){const el=document.querySelector(sel);if(el&&vis.get(el)){light(i);break;}}},{rootMargin:'-40% 0px -55% 0px'});
  map.forEach(([sel])=>{const el=document.querySelector(sel);if(el)io.observe(el);});
  light(0);
})();

/* ARSENAL : un clic sur un outil met en avant sa barre de compétence */
(function arsenal(){
  const box=document.getElementById('arsenal');if(!box)return;
  box.querySelectorAll('.tool').forEach(t=>{
    t.addEventListener('mouseenter',()=>window.__cursorBig&&window.__cursorBig());t.addEventListener('mouseleave',()=>window.__cursorSmall&&window.__cursorSmall());
    t.addEventListener('click',()=>{const name=t.dataset.bar;if(!name)return;
      const bar=[...document.querySelectorAll('.skill-bar')].find(b=>b.querySelector('.bar-name').textContent===name);if(!bar)return;
      bar.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});bar.classList.remove('hl');void bar.offsetWidth;bar.classList.add('hl');setTimeout(()=>bar.classList.remove('hl'),1700);});
  });
})();
