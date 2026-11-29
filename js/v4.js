/* ===== v4.js — final polish layer (loads last) ===== */
(()=>{
const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,mob=()=>matchMedia('(max-width:767.98px)').matches;
const PAGE=document.body.dataset.page||'';

/* ---------- product options: EDIT prices / weights / extras here ---------- */
const SIZES={
 'shahi-bati':[['Small bowl','~500 g',550],['Medium bowl','~1 kg',800],['Large bowl','~2 kg',1100]],
 'vuri-vhuna':[['Small pack','~250 g',300],['Medium pack','~500 g',450],['Large pack','~1 kg',600]],
 'kailler-meat':[['Small pack','~500 g',700],['Medium pack','~1 kg',1050],['Large pack','~2 kg',1400]]};
const ADD_MEAT=[['Extra gravy',30],['Steamed rice (1 plate)',40],['Polao (1 plate)',80],['Fresh salad',20]];
const ADD_SET=[['Extra bharta',25],['Borhani',30],['Fresh salad',15],['Sweet (1 pc)',20]];
const RM_MEAT=['Less oil','Less spicy','No green chili','No fried onion'];
const RM_SET=['No chili','Less oil','No salad','No bharta'];
const isSet=id=>/^set-/.test(id);
const optText=o=>[o.size,o.add&&o.add.length?'+ '+o.add.join(', '):'',o.rm&&o.rm.length?'Without: '+o.rm.join(', '):'',o.note?'Note: '+o.note:''].filter(Boolean).join(' · ');
const priceH=p=>p.pr?`${p.old?`<s>${p.old}</s>`:''}${p.pr}`:p.price?`${money(p.price)}<small> / ${p.unit}</small>`:'<small>Ask for price</small>';

/* ---------- 1. realistic loader ---------- */
const LD=q('.site-loader'),core=LD&&q('.lx-core');
if(core){
 const fl=(cx,b,w,h,f)=>`<path class="fl" fill="url(#${f})" d="M${cx-w} ${b}C${cx-w} ${b-h*.45} ${cx-w*.3} ${b-h*.6} ${cx} ${b-h}C${cx+w*.3} ${b-h*.6} ${cx+w} ${b-h*.45} ${cx+w} ${b}Z"/>`;
 const xs=[78,104,130,156,182],hs=[44,60,74,60,44];
 let outer='',mid='',inn='',st='',em='';
 xs.forEach((x,i)=>{outer+=fl(x,236,17,hs[i]+16,'f1');mid+=fl(x,236,12,hs[i]+2,'f2')});[104,130,156].forEach((x,i)=>inn+=fl(x,236,7,[34,48,34][i],'f3'));
 for(let i=0;i<6;i++)st+=`<circle class="st" cx="${108+i*9}" cy="82" r="${9+i%3*3}" style="--dl:${-i*.45}s;--dx:${(i%2?1:-1)*(10+i*3)}px"/>`;
 for(let i=0;i<9;i++)em+=`<circle class="em" cx="${86+i*11}" cy="${200-i%3*8}" r="${1.6+i%3*.6}" style="--dl:${-i*.2}s;--dx:${(i%2?1:-1)*(8+i*3)}px"/>`;
 core.classList.add('v4');
 core.insertAdjacentHTML('beforeend',`<svg class="lx4" viewBox="0 0 260 250" aria-hidden="true"><defs>
 <linearGradient id="f1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff4d00"/><stop offset="1" stop-color="#ff9d00" stop-opacity=".85"/></linearGradient>
 <linearGradient id="f2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff8a00"/><stop offset="1" stop-color="#ffd23a"/></linearGradient>
 <linearGradient id="f3" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffe45c"/><stop offset="1" stop-color="#fffbe0"/></linearGradient>
 <linearGradient id="pt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a3f0b"/><stop offset=".3" stop-color="#e9a23b"/><stop offset=".55" stop-color="#c0791c"/><stop offset="1" stop-color="#6a3408"/></linearGradient>
 <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6c453"/><stop offset="1" stop-color="#b86f14"/></linearGradient>
 <radialGradient id="gw"><stop offset="0" stop-color="#ff7a00" stop-opacity=".75"/><stop offset="1" stop-color="#ff7a00" stop-opacity="0"/></radialGradient>
 <clipPath id="md"><circle cx="130" cy="146" r="27"/></clipPath>
 <filter id="tb" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".02 .06" numOctaves="2" result="n"><animate attributeName="baseFrequency" dur="1.3s" values=".02 .06;.035 .09;.02 .06" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="7"/></filter></defs>
 <ellipse class="glow" cx="130" cy="236" rx="120" ry="22" fill="url(#gw)"/>
 <g class="emb">${em}</g>
 <g filter="url(#tb)">${outer}${mid}${inn}</g>
 <rect x="62" y="228" width="136" height="9" rx="4" fill="#3a2a14"/>
 <path d="M58 118C54 168 82 190 130 190S206 168 202 118Z" fill="url(#pt)"/>
 <path d="M44 128q-16 0-16 14M216 128q16 0 16 14" stroke="#7a3f0b" stroke-width="7" fill="none" stroke-linecap="round"/>
 <ellipse cx="130" cy="118" rx="73" ry="10" fill="#a8640f"/><ellipse cx="130" cy="117" rx="64" ry="7" fill="#3a1f05"/>
 <circle cx="130" cy="146" r="30" fill="#fff" opacity=".96"/><image href="assets/logo-mark.png" x="103" y="119" width="54" height="54" clip-path="url(#md)" preserveAspectRatio="xMidYMid slice"/>
 <path d="M70 130C74 160 90 178 118 184" stroke="#fff" stroke-opacity=".28" stroke-width="5" fill="none" stroke-linecap="round"/>
 <g class="lid"><path d="M66 116C66 82 194 82 194 116Z" fill="url(#lg)"/><ellipse cx="130" cy="116" rx="64" ry="6" fill="#a8640f"/><circle cx="130" cy="87" r="7" fill="#7a3f0b"/><path d="M84 106C96 92 116 88 130 88" stroke="#fff" stroke-opacity=".5" stroke-width="4" fill="none" stroke-linecap="round"/></g>
 <g>${st}</g></svg>`);
 const bar=q('.lx-bar i',LD);let loaded=false,t0=performance.now(),w=0;
 addEventListener('load',()=>loaded=true,{once:true});
 (function tick(t){if(LD.classList.contains('done')||!bar)return;const target=loaded?100:88*(1-Math.exp(-(t-t0)/650));w+=(target-w)*.12;bar.style.width=w.toFixed(1)+'%';requestAnimationFrame(tick)})(t0);
}

/* ---------- 2. page transition ---------- */
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target||a.hasAttribute('download'))return;
 const h=a.getAttribute('href');if(!h||/^(#|mailto:|tel:|https?:|javascript:)/.test(h)||h.split('#')[0]===''||reduce)return;
 e.preventDefault();document.body.classList.add('pt-out');setTimeout(()=>location.href=a.href,220)});
addEventListener('pageshow',e=>{if(e.persisted)document.body.classList.remove('pt-out')});

/* ---------- 3. auto-scroll rails ---------- */
function auto(el,{every=3200,mobOnly=false,arrows=false}={}){
 let hold=false,resume,vis=false;const kids=()=>qa(':scope>*',el).filter(k=>k.offsetWidth);
 const step=()=>{const k=kids();return k.length>1?k[1].offsetLeft-k[0].offsetLeft:0};
 const go=d=>{const s=step();if(!s)return;const max=el.scrollWidth-el.clientWidth;let x=el.scrollLeft+d*s;if(d>0&&el.scrollLeft>=max-6)x=0;else if(d<0&&el.scrollLeft<=6)x=max;el.scrollTo({left:x,behavior:'smooth'})};
 const pause=()=>{hold=true;clearTimeout(resume);resume=setTimeout(()=>hold=false,3500)};
 ['pointerdown','touchstart','wheel','focusin'].forEach(v=>el.addEventListener(v,pause,{passive:true}));
 el.addEventListener('mouseenter',()=>{hold=true;clearTimeout(resume)});el.addEventListener('mouseleave',()=>{clearTimeout(resume);resume=setTimeout(()=>hold=false,600)});
 if('IntersectionObserver'in window)new IntersectionObserver(es=>vis=es[0].isIntersecting,{threshold:.35}).observe(el);else vis=true;
 if(!reduce)setInterval(()=>{if(hold||!vis||document.hidden||(mobOnly&&!mob()))return;go(1)},every);
 if(arrows){const w=document.createElement('div');w.className='rail-wrap';el.before(w);w.appendChild(el);
  w.insertAdjacentHTML('beforeend','<button class="rail-nav p" type="button" aria-label="Previous"><i class="bi bi-chevron-left"></i></button><button class="rail-nav n" type="button" aria-label="Next"><i class="bi bi-chevron-right"></i></button>');
  q('.rail-nav.p',w).onclick=()=>{pause();go(-1)};q('.rail-nav.n',w).onclick=()=>{pause();go(1)};
  el.insertAdjacentHTML('afterend','<div class="rail-prog"><i></i></div>');const bar=q('i',el.nextElementSibling);
  const up=()=>{const m=el.scrollWidth-el.clientWidth||1,f=Math.min(1,Math.max(0,el.scrollLeft/m)),wd=Math.max(.15,el.clientWidth/el.scrollWidth);bar.style.width=wd*100+'%';bar.style.transform=`translateX(${f*(1/wd-1)*100}%)`};
  el.addEventListener('scroll',up,{passive:true});addEventListener('resize',up);setTimeout(up,300)}
}
const hg=q('#homeGrid');if(hg)auto(hg,{every:3200,arrows:true});
const bp=q('.bp');
[q('.wy .row'),q('.steps'),q('.mosaic'),bp&&bp.closest('.row')].filter(Boolean).forEach(el=>{el.classList.add('m-rail');auto(el,{every:3400,mobOnly:true})});

/* ---------- 4. card: tap text/price area → details ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('.pcard .pbody');if(!b||e.target.closest('a,button,[data-add],[data-buy],[data-wish]'))return;const a=q('h3 a',b);if(a)location.href=a.href});

/* ---------- 5. ratings ---------- */
const mine=id=>(store.get('mh_rev',{})[id]||[]).find(x=>x.n==='You'&&!x.t);
function qrate(el,id,label){const cur=(mine(id)||{}).r||0;el.innerHTML=`<span>${label}</span>`+[1,2,3,4,5].map(i=>`<i class="bi bi-star-fill${i<=cur?' on':''}" data-s="${i}"></i>`).join('');
 el.onclick=e=>{const s=e.target.closest('[data-s]');if(!s)return;const r=+s.dataset.s,all=store.get('mh_rev',{}),l=(all[id]||[]).filter(x=>!(x.n==='You'&&!x.t));l.push({n:'You',r,t:''});all[id]=l;store.set('mh_rev',all);
  qrate(el,id,label);refreshRates();const pr=q('.pd-rate');if(pr&&PAGE==='product')pr.innerHTML=rateHTML(id)+' <a href="#reviews">Reviews</a>';toast(`Thanks! You rated ${r} ★`,'bi-star-fill')}}

/* ---------- 6. quick-view modal (no scrolling, fits any screen) ---------- */
window.quickView=function(id){const p=PRODUCTS.find(x=>x.id===id);if(!p)return;let m=q('#qv4');
 if(!m){m=document.createElement('div');m.className='modal fade';m.id='qv4';m.tabIndex=-1;m.setAttribute('aria-label','Product quick view');
  m.innerHTML=`<div class="modal-dialog modal-dialog-centered"><div class="modal-content q4"><button type="button" class="q4-x" data-bs-dismiss="modal" aria-label="Close"><i class="bi bi-x-lg"></i></button>
  <div class="q4-img"><img alt=""><span class="q4-cat"></span><span class="q4-sale">Sale!</span></div>
  <div class="q4-b"><h3 class="q4-name"></h3><p class="q4-bn"></p><div class="q4-rate"></div><div class="q4-star"></div><p class="q4-desc"></p><div class="q4-price"></div>
  <div class="q4-row"><div class="q4-qty"><button type="button" data-d="-1" aria-label="Less">−</button><b>1</b><button type="button" data-d="1" aria-label="More">+</button></div><button type="button" class="q4-add"><i class="bi bi-bag-plus-fill"></i> Add</button><button type="button" class="q4-heart" aria-label="Wishlist"><i class="bi bi-heart-fill"></i></button></div>
  <a class="q4-more" href="#">See full details &amp; options →</a></div></div></div>`;document.body.appendChild(m)}
 let n=1;const nb=q('.q4-qty b',m),img=q('.q4-img img',m);nb.textContent=1;img.src=p.img;img.alt=p.name;
 q('.q4-cat',m).textContent=p.cat;q('.q4-sale',m).hidden=!p.sale;q('.q4-name',m).textContent=p.name;q('.q4-bn',m).textContent=p.bn||'';q('.q4-bn',m).hidden=!p.bn;
 const rt=q('.q4-rate',m);rt.dataset.rate=id;rt.innerHTML=rateHTML(id);q('.q4-desc',m).textContent=p.desc;q('.q4-price',m).innerHTML=priceH(p);q('.q4-more',m).href='product.html?p='+id;
 qrate(q('.q4-star',m),id,'Rate this');
 const heart=q('.q4-heart',m);heart.classList.toggle('on',getWish().includes(id));
 qa('.q4-qty button',m).forEach(b=>b.onclick=()=>{n=Math.max(1,Math.min(99,n+ +b.dataset.d));nb.textContent=n});
 q('.q4-add',m).onclick=()=>{addToCart(id,n,null,true);setTimeout(()=>bootstrap.Modal.getInstance(m)?.hide(),380)};
 heart.onclick=()=>{toggleWish(id);heart.classList.toggle('on',getWish().includes(id))};
 bootstrap.Modal.getOrCreateInstance(m).show()};

/* ---------- 7. addToCart with options ---------- */
let PD=null;
window.addToCart=function(id,qty=1,opt,plain){const p=PRODUCTS.find(x=>x.id===id);if(!p)return;
 const o=opt||(!plain&&PD&&PD.id===id?PD.get():null),c=getCart(),it=c.find(x=>x.id===id),n=o?o.qty:qty;
 if(it){it.qty+=n;if(o){it.opt=o.opt;it.each=o.each}else if(plain){}}else c.push(o?{id,qty:n,opt:o.opt,each:o.each}:{id,qty:n});
 store.set('ph_cart',c);updateBadges(true);toast(`${p.name} added to your cart`,'bi-bag-check-fill')};
const _rc=window.renderCart;
window.renderCart=function(){_rc();const box=q('#cartLines');if(!box)return;const cart=getCart().filter(i=>PRODUCTS.some(p=>p.id===i.id)),P=i=>PRODUCTS.find(p=>p.id===i.id);
 cart.forEach(it=>{if(!it.each)return;const p=P(it),line=q(`[data-line="${it.id}"]`,box);if(!line)return;
  if(it.opt)q('h3',line).insertAdjacentHTML('afterend',`<small class="cl-opt">${esc(optText(it.opt))}</small>`);
  const t=`<div class="cl-total">${money(it.each*it.qty)}</div>`,ct=q('.cl-total',line);ct?ct.outerHTML=t:q('.cl-side',line).insertAdjacentHTML('beforeend',t);
  const pr=q('.cl-price',line);if(pr)pr.innerHTML=`<b>${money(it.each)}</b><em> / ${p.unit}</em>`});
 if(cart.length&&cart.every(i=>i.each||P(i).price)){const tot=cart.reduce((a,i)=>a+(i.each||P(i).price)*i.qty,0);['sumSub','sumTotal','barTotal'].forEach(k=>{const e=document.getElementById(k);if(e)e.textContent=money(tot)})}};
window.buildOrderMessage=function(){const cart=getCart().filter(i=>PRODUCTS.some(p=>p.id===i.id)),P=i=>PRODUCTS.find(p=>p.id===i.id),v=s=>(q(s)?.value||'').trim();
 const lines=cart.map(i=>{const p=P(i);return `• ${p.name}${p.bn?' ('+p.bn+')':''} × ${i.qty}`+(i.opt?'\n   '+optText(i.opt).split(' · ').join('\n   '):'')+(i.each?` — ${money(i.each*i.qty)}`:'')}).join('\n');
 const priced=cart.every(i=>i.each||P(i).price),tot=cart.reduce((a,i)=>a+(i.each||P(i).price||0)*i.qty,0);
 return `Hello Modhumoti Triptir Dhekur, I would like to order:\n${lines}\n\n${priced?'Total: '+money(tot)+'\n':''}Name: ${v('#oName')}\nPhone: ${v('#oPhone')}\nDelivery address: ${v('#oArea')}${v('#oNote')?'\nNote: '+v('#oNote'):''}\n\nPlease confirm availability and price.`};

/* ---------- 8. product page: size / extras / remove / note / live total ---------- */
function initPD(){if(PAGE!=='product')return;const root=q('#pdRoot'),id=new URLSearchParams(location.search).get('p'),p=PRODUCTS.find(x=>x.id===id),buy=root&&q('.pd-buy',root);if(!p||!buy||q('.pd4',root))return;
 const sizes=SIZES[id]||null,adds=isSet(id)?ADD_SET:ADD_MEAT,rms=isSet(id)?RM_SET:RM_MEAT,S={size:0,add:new Set(),rm:new Set(),note:'',qty:1};
 const html=`<div class="pd4">${sizes?`<div><h5>Choose size <small>(weight &amp; price)</small></h5><div class="pd4-sizes">${sizes.map((s,i)=>`<label><input type="radio" name="sz" value="${i}"${i?'':' checked'}><span><b>${s[0]}</b><em>${s[1]}</em><u>${money(s[2])}</u></span></label>`).join('')}</div></div>`:''}
 <div><h5>Add extras <small>(optional)</small></h5><div class="pd4-list">${adds.map((a,i)=>`<label><input type="checkbox" data-a="${i}"><span>${a[0]}<i>+${money(a[1])}</i></span></label>`).join('')}</div></div>
 <div><h5>Remove / customise <small>(tap to leave out)</small></h5><div class="pd4-chips">${rms.map((r,i)=>`<label><input type="checkbox" data-r="${i}"><span>${r}</span></label>`).join('')}</div></div>
 <div><h5>Special note</h5><textarea rows="2" maxlength="200" placeholder="e.g. deliver before 1 pm"></textarea></div>
 <div class="pd4-total"><span>Total <small id="pd4N"></small></span><b id="pd4T"></b></div></div>`;
 buy.insertAdjacentHTML('beforebegin',html);
 const base=()=>sizes?sizes[S.size][2]:(p.price||0),each=()=>base()+[...S.add].reduce((a,i)=>a+adds[i][1],0),T=q('#pd4T');
 const calc=()=>{const t=each()*S.qty;T.textContent=money(t);T.classList.remove('tick');void T.offsetWidth;T.classList.add('tick');q('#pd4N').textContent='('+S.qty+' × '+money(each())+')'};
 const wrap=q('.pd4',root);
 wrap.addEventListener('change',e=>{const t=e.target;if(t.name==='sz')S.size=+t.value;else if(t.dataset.a!=null)t.checked?S.add.add(+t.dataset.a):S.add.delete(+t.dataset.a);else if(t.dataset.r!=null)t.checked?S.rm.add(+t.dataset.r):S.rm.delete(+t.dataset.r);calc()});
 q('textarea',wrap).oninput=e=>S.note=e.target.value.trim();
 const get=()=>({qty:S.qty,each:each(),opt:{size:sizes?`${sizes[S.size][0]} (${sizes[S.size][1]})`:'',add:[...S.add].map(i=>adds[i][0]),rm:[...S.rm].map(i=>rms[i]),note:S.note}});
 PD={id,get};
 /* rebuild qty + buttons (drops v3 handlers, keeps look) */
 const qty=q('.pd-qty',buy),nq=qty.cloneNode(true);qty.replaceWith(nq);const nb=q('#pdQ',nq);
 qa('button',nq).forEach(b=>b.onclick=()=>{S.qty=Math.max(1,Math.min(99,S.qty+ +b.dataset.d));nb.textContent=S.qty;nb.classList.remove('tick');void nb.offsetWidth;nb.classList.add('tick');calc()});
 const add=q('#pdAdd',buy),na=add.cloneNode(true);na.dataset.add=id;add.replaceWith(na);
 const ob=q('#pdBuy',buy),nbuy=ob.cloneNode(true);ob.replaceWith(nbuy);
 nbuy.onclick=()=>{const g=get(),t=optText(g.opt);window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Hello Modhumoti Triptir Dhekur, I would like to order:\n• ${p.name}${p.bn?' ('+p.bn+')':''} × ${g.qty}${t?'\n   '+t.split(' · ').join('\n   '):''}\n\nTotal: ${money(g.each*g.qty)}\n\nPlease confirm availability and price.`)}`,'_blank','noopener')};
 const sb=q('#pdSticky b');if(sb){const sync=()=>sb.textContent=money(each()*S.qty);wrap.addEventListener('change',sync);qa('button',nq).forEach(b=>b.addEventListener('click',sync))}
 const pr=q('.pd-rate',root);if(pr){pr.insertAdjacentHTML('afterend','<div class="pd4-rate"></div>');qrate(q('.pd4-rate',root),id,'Tap to rate:')}
 calc()}
document.addEventListener('DOMContentLoaded',initPD);
if(document.readyState!=='loading')initPD();

/* ---------- v4.1 ---------- */
/* Details button gets an icon */
const _card=window.card;
window.card=function(p){return _card(p).replace(/Details <i class="bi bi-arrow-right-short"><\/i>/,'<i class="bi bi-info-circle-fill d1"></i>Details<i class="bi bi-arrow-right go"></i>')};
/* heading strip above every cream section */
const CT={'on sale':['bi-fire','আজকের বিশেষ অফার — সীমিত সময়ের জন্য'],'so easy':['bi-stars','সহজ ৩ ধাপে তৃপ্তির স্বাদ'],'blog':['bi-journal-richtext','আমাদের রান্নাঘরের গল্প ও রেসিপি'],'testimonials':['bi-heart-fill','আমাদের গ্রাহকদের ভালোবাসা']};
qa('section.bg-cream').forEach(s=>{const c=q(':scope>.container',s),k=q('.kicker',s);if(!c||!k||q('.cream-top',s))return;const t=CT[k.textContent.trim().toLowerCase()];if(!t)return;
 c.insertAdjacentHTML('afterbegin',`<div class="cream-top rv"><span></span><b><i class="bi ${t[0]}"></i>${t[1]}</b><span></span></div>`)});
/* scroll parallax */
if(!reduce){const px=qa('.partner>img,.fd-arch img,.mosaic a img,.bp .im img,.ol-img img,.bgfx').map(e=>({e,k:e.classList.contains('bgfx')?60:30}));let tk=false;
 const upd=()=>{tk=false;const h=innerHeight;px.forEach(o=>{const r=o.e.parentElement.getBoundingClientRect();if(r.bottom<-120||r.top>h+120)return;o.e.style.setProperty('--py',((((r.top+r.height/2)-h/2)/h)*-o.k).toFixed(1)+'px')})};
 addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd);upd()}
})();
