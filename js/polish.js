(()=>{const $$=(s,r=document)=>[...r.querySelectorAll(s)];
$$('.tilt').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(800px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-6px)`});c.addEventListener('mouseleave',()=>c.style.transform='')});
if(matchMedia('(hover:hover)').matches){const g=document.createElement('div');g.className='cursor-glow';document.body.appendChild(g);addEventListener('mousemove',e=>{g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'},{passive:true})}
$$('.hero-panel,.page-hero').forEach(h=>{const f=document.createElement('div');f.className='float-dots';f.innerHTML=[[60,'8%','20%',6],[34,'88%','14%',5],[90,'75%','70%',7],[26,'30%','85%',4]].map(([s,x,t,d])=>`<i style="--s:${s}px;--x:${x};--t:${t};--d:${d}s"></i>`).join('');h.prepend(f)});
})();

// Mobile product rails: one card in view, gently advance only while idle.
(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduce || !matchMedia('(max-width: 767.98px)').matches) return;
 ['#shopGrid','#wishGrid','#cartSuggest'].forEach(sel=>{
  const rail=document.querySelector(sel); if(!rail) return;
  let timer=null, paused=false;
  const cards=()=>[...rail.children].filter(x=>x.offsetWidth>0);
  const stop=()=>{paused=true;clearInterval(timer)};
  const start=()=>{paused=false;clearInterval(timer);timer=setInterval(()=>{
   const items=cards(); if(items.length<2||paused||document.hidden) return;
   const current=Math.round(rail.scrollLeft/(items[0].getBoundingClientRect().width+12));
   const next=(current+1)%items.length;
   rail.scrollTo({left:items[next].offsetLeft-rail.offsetLeft,behavior:'smooth'});
  },4200)};
  ['touchstart','pointerdown','focusin'].forEach(ev=>rail.addEventListener(ev,stop,{passive:true}));
  ['touchend','pointerup','focusout'].forEach(ev=>rail.addEventListener(ev,()=>{clearTimeout(rail._resume);rail._resume=setTimeout(start,3500)},{passive:true}));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)clearInterval(timer);else if(!paused)start()});
  start();
 });
})();
