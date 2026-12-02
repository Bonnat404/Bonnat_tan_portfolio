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
