(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* floating food icons inside every inner-page hero */
const food=['bi-egg-fried','bi-cup-hot-fill','bi-fire','bi-basket2-fill','bi-fork-knife','bi-cookie','bi-snow2','bi-droplet-half'];
$$('.page-hero').forEach(h=>{const w=document.createElement('div');w.className='hero-food';w.setAttribute('aria-hidden','true');
 w.innerHTML=[[4,18,54],[16,70,38],[30,20,30],[46,74,56],[60,14,34],[74,66,44],[88,24,52],[94,72,30]].map(([x,y,s],i)=>`<i class="bi ${food[i]}" style="--x:${x}%;--y_:${y}%;--s:${s}px;--t:${6+i%4}s;--dl:-${i*.7}s"></i>`).join('');h.prepend(w)});
/* spotlight follows the pointer on cards */
if(matchMedia('(hover:hover)').matches){document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.pcard,.wy-card,.ab-card,.blog-card,.rvw,.stat,.out-card,.step');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true})}
/* outlets page: one outlet at a time (?o=nodda | kalachadpur) */
const ods=$$('.od');if(ods.length){const tabs=$$('.od-tabs button');
 const show=id=>{if(!ods.some(o=>o.dataset.o===id))id=ods[0].dataset.o;ods.forEach(o=>o.hidden=o.dataset.o!==id);tabs.forEach(b=>b.classList.toggle('on',b.dataset.o===id));return id};
 const q=new URLSearchParams(location.search).get('o')||location.hash.slice(1);show(q);
 tabs.forEach(b=>b.onclick=()=>{const id=show(b.dataset.o);history.replaceState(null,'','outlets.html?o='+id)})}
})();
