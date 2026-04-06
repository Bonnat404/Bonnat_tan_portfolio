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
    setTimeout(()=>countUp(cntEl,7025,2200),600);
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