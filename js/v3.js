/* ============ v3.js — product pages, blog, lightbox slider, FAQ, motion polish ============ */
(()=>{
const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const PAGE=document.body.dataset.page||'';
const heatSteps=['Take the pack out of the freezer and read the instructions printed on it.','Heat it in an oven or on a stove, exactly as the pack says — no extra cooking needed.','Serve hot with steamed rice, polao or roti, and enjoy the old home-style taste.'];
const commonFacts=[['Serving style','Heat & Eat — ready to cook'],['Storage','Keep frozen until you are ready to heat'],['Kitchen','Large modern factory'],['Certified','ISO 9001 · ISO 22000 · HACCP'],['Order','WhatsApp or call 01901 927 691 (24/7)']];

/* ---------------- product detail data (edit freely) ---------------- */
const INFO={
'shahi-bati':{bn:'শাহী বাটি',short:'Royal, slow-cooked beef in a rich gravy — all the grandeur of a festive table, without the cooking hassle.',
 chips:['Heat & Eat','Royal recipe','ISO · HACCP'],
 long:['Shahi Bati brings royal flavours to your everyday table. It is made in our certified, modern kitchen with a traditional home-style recipe, then packed and frozen so it reaches you ready to heat.','It is a Booking item: tell us how much you need and we confirm availability and the final price with you on WhatsApp.'],
 uses:['A special family dinner or weekend lunch','Guests arriving at short notice','Festive gatherings and get-togethers'],
 facts:[['Category','Booking (pre-order)'],['Price range','৳550 – ৳1,100 depending on pack size']]},
'vuri-vhuna':{bn:'ভুরি ভুনা',short:'Deeply spiced beef bhuna in the traditional style — slow-fried until the masala clings to every piece.',
 chips:['Heat & Eat','Traditional bhuna','ISO · HACCP'],
 long:['Our Vuri Vhuna (Bhuri Bhuna) is cooked the traditional way, so the flavour tastes like it came from a home kitchen — not a factory. A customer told us the taste is “exactly like a home-cooked meal”.','It is a Booking item: message us with the quantity you want and we confirm the details.'],
 uses:['Quick weekday dinners after a long day','Pairs beautifully with rice, polao or roti','A thoughtful dish to serve guests'],
 facts:[['Category','Booking (pre-order)'],['Price range','৳300 – ৳600 depending on pack size']]},
'kailler-meat':{bn:'কাইল্লার মাংস',short:'The taste of “lost days” — an old village recipe, cooked slowly in large pots with meat oil.',
 chips:['Heat & Eat','Old village recipe','ISO · HACCP'],
 long:['Kaila meat follows an old village recipe. It is cooked slowly in large pots with meat oil, to capture the authentic, rich taste people remember from village feasts and weddings.','It is a Booking item. Tell us how much you need and we confirm availability and the final price.'],
 uses:['Village-feast flavour at home','Perfect with plain rice or khichuri','Gatherings where everyone asks “who cooked this?”'],
 facts:[['Category','Booking (pre-order)'],['Price range','৳700 – ৳1,400 depending on pack size']]},
'set-150':{bn:'সেট মেনু – ১৫০',short:'A complete home-style corporate lunch set — rice, meat, fresh vegetables and bharta — at ৳150 per person.',
 chips:['Corporate lunch','Fresh & hygienic','Per person'],
 long:['Our corporate lunch sets bring a hassle-free, hygienic meal with that traditional homemade feel to your office, meeting or event.','Need it every day? Use the Lunch Subscription on the home page and pick a weekly (5 working days) or monthly (22 working days) plan.'],
 uses:['Office meetings and team lunches','Events and training days','Daily team lunch through our subscription'],
 facts:[['Category','Corporate'],['Price','৳150 per person (was ৳160)']],corp:true},
'set-120':{bn:'সেট মেনু – ১২০',short:'A hassle-free home-style lunch set for teams — rice, meat, vegetables and bharta — at ৳120 per person.',
 chips:['Corporate lunch','Fresh & hygienic','Per person'],
 long:['A lighter-on-the-budget set that keeps the same promise: fresh, hygienic food with the taste of home, delivered for your team.','Planning a regular arrangement? The Lunch Subscription on our home page lets you choose weekly or monthly delivery.'],
 uses:['Daily lunch for small and large teams','Quick catering for meetings','Subscription plans for offices'],
 facts:[['Category','Corporate'],['Price','৳120 per person (was ৳125)']],corp:true}
};
PRODUCTS.forEach(p=>{const i=INFO[p.id];if(!i)return;p.bn=p.bn||i.bn;p.desc=p.desc||i.short;
 i.facts=[...i.facts,...(i.corp?[['Plans','Weekly (5 days) · Monthly (22 days)'],['Certified','ISO 9001 · ISO 22000 · HACCP'],['Order','WhatsApp or call 01901 927 691 (24/7)']]:commonFacts)]});
const mood=[['assets/img/modhumoti_packageing.jpg','Premium packaging'],['assets/img/Cooking.jpg','Cooked in our kitchen'],['assets/img/Cold_Storage.jpg','Cold-chain storage']];

/* ---------------- blog data ---------------- */
const BLOG=[
{slug:'opening-ceremony',title:'Modhumoti Triptir Dhakur Opening Ceremony',date:'April 1, 2026',img:'assets/img/triptir_dhakur_moshiur_rahman.jpg',cat:'Founder',mins:3,
 excerpt:'A new chapter begins — the dream behind Modhumoti Triptir Dhakur, in the Founder’s own words.',
 body:[['p','Every kitchen has a story. For Modhumoti Triptir Dhakur it starts with a simple dream: that everyone, regardless of background, can share a table of safe and nutritious food.'],
 ['h','The promise behind the name'],
 ['p','“Triptir Dhekur” is the happy, satisfied sigh after a really good meal — and that is exactly the feeling we want to create at the end of every meal we make.'],
 ['quote','We prioritize your health and heritage, using authentic recipes and certified hygienic processes.','Moshiur Rahman, CEO & Founder'],
 ['h','Built on trust'],
 ['list',['ISO 9001 and ISO 22000 certified','HACCP certified','A large, modern factory built around hygiene','“Heat & Eat” frozen delicacies and hassle-free corporate lunch']],
 ['tip','Come and say hello','Visit our TD Tehari outlets at Nodda and Kalachadpur, or message us any time on WhatsApp: 01901 927 691.'],
 ['p','Thank you for being part of our first chapter. We are only getting started — and the best meals are always shared.']],tags:['Founder','Opening','Heritage']},
{slug:'kailler-meat',title:'Modhumoti Kailler Meat',date:'April 1, 2026',img:'assets/img/Modhumoti_Kailler_Meat.jpg',cat:'Recipe',mins:3,product:'kailler-meat',
 excerpt:'An old village recipe, cooked slowly in large pots — the taste of “lost days”, ready to heat and eat.',
 body:[['p','Some flavours are hard to find in a busy city: the deep, rich taste of meat cooked slowly in a big pot, the way it was done for village feasts. Our Kaila Meat is made to bring that taste back.'],
 ['h','Why slow cooking matters'],
 ['p','Kaila meat follows an old village recipe. It is cooked slowly in large pots with meat oil, so the spices and the meat have time to become one. There are no shortcuts — only patience.'],
 ['quote','It brought back memories of village weddings.','Nazmur Rahim Raza, Managing Director'],
 ['h','How to enjoy it'],
 ['steps',heatSteps],
 ['tip','Perfect partners','Steamed rice, polao, khichuri or fresh roti — anything that lets the gravy shine.']],tags:['Kaila meat','Heat & Eat','Village recipe']},
{slug:'shahi-bati',title:'Modhumoti Shahi Bati',date:'April 1, 2026',img:'assets/img/Shahi_Bati_Modhumoti.jpg',cat:'Recipe',mins:2,product:'shahi-bati',
 excerpt:'Royal flavours without the cooking hassle — meet our Heat & Eat Shahi Bati.',
 body:[['p','For the modern, busy household we created “Heat & Eat” frozen delicacies — and Shahi Bati is the one that makes a regular evening feel like a celebration.'],
 ['h','Royal taste, zero hassle'],
 ['p','Shahi Bati is prepared in our certified kitchen and packed in premium packaging with clear instructions. All you do is heat it in an oven or on a stove.'],
 ['list',['Ready to cook and hassle-free','Made with hygiene at every step (ISO & HACCP)','Beautiful for family dinners and guests','Booking item — we confirm availability and price on WhatsApp']],
 ['quote','Royal flavours without the cooking hassle.','Modhumoti Triptir Dhekur'],
 ['tip','Serving idea','Serve it in a bowl at the centre of the table with rice or polao. Fresh salad on the side makes it complete.']],tags:['Shahi Bati','Heat & Eat','Booking']},
{slug:'special-food',title:'Modhumoti Special Food',date:'March 30, 2026',img:'assets/img/Modhumoti_Triptir_Dhakkur-5.png',cat:'Corporate',mins:3,product:'set-150',
 excerpt:'Bharta, meat and fresh vegetables — a complete home-style lunch for meetings, teams and events.',
 body:[['p','Lunch at work should not be a headache. Our corporate lunch brings a complete home-style menu — rice, meat, fresh vegetables and bharta — straight to your team.'],
 ['h','Two set menus'],
 ['list',['Set Menu – 120: ৳120 per person','Set Menu – 150: ৳150 per person']],
 ['h','Make it a routine'],
 ['p','Use the Lunch Subscription on our home page to choose a weekly (5 working days) or monthly (22 working days) plan, tell us your team size, and we confirm the schedule.'],
 ['quote','Everyone was impressed — fresh, hygienic and full of home-style taste.','Saira Siddiqui, Director'],
 ['tip','Good to know','Our kitchen is ISO and HACCP certified, so your team eats safe food every day.']],tags:['Corporate lunch','Subscription','Bharta']},
{slug:'business-partners',title:'Invite Modhumoti Business Partners',date:'March 2, 2026',img:'assets/img/Buisness_Partner.jpg',cat:'Partners',mins:2,
 excerpt:'Join the Modhumoti family and bring safe, home-style food to more tables.',
 body:[['p','Good food grows when good people work together. We are inviting business partners to join the Modhumoti family and bring safe, home-style food to more tables.'],
 ['h','Why partner with Modhumoti'],
 ['list',['Certified quality: ISO 9001, ISO 22000 and HACCP','Heat & Eat foods that busy families love','Corporate lunch solutions for offices and events','24/7 support: 01901 927 691']],
 ['h','How to get started'],
 ['steps',['Message us on WhatsApp.','Tell us a little about you and your business.','Our team will get back to you to talk about the next steps.']],
 ['tip','Let’s talk','No long forms — a simple message is enough to begin the conversation.']],tags:['Partners','Business','Join us']},
{slug:'shototai-shofolota',title:'Invite Shototai Shofolota Group',date:'March 1, 2026',img:'assets/img/Shototai_Shofolota.jpg',cat:'Partners',mins:2,
 excerpt:'A warm welcome to the Shototai Shofolota Group — honesty and quality, side by side.',
 body:[['p','We are delighted to welcome the Shototai Shofolota Group to the Modhumoti Triptir Dhekur family.'],
 ['quote','সততাই সফলতা — honesty is the road to success.','Shototai Shofolota'],
 ['h','What we share'],
 ['p','At Modhumoti, honesty shows up in small things: clean kitchens, authentic recipes and food that is exactly what the pack promises. That is the same spirit we see in our new friends.'],
 ['list',['Honest food: authentic recipes, certified hygienic processes','Care for people: health and heritage first','Growing together: more safe tables, more happy meals']],
 ['tip','Stay connected','Follow our Facebook, Instagram and YouTube pages for news from our kitchen and our partners.']],tags:['Group','Partnership','Community']}
];
window.MH_BLOG=BLOG;

/* ---------------- helpers ---------------- */
const priceHTML=p=>p.pr?`${p.old?`<s>${p.old}</s> `:''}${p.pr}`:p.price?`${money(p.price)}<small> / ${p.unit}</small>`:'<small>Ask for price</small>';
const recent=id=>{const r=store.get('mh_recent',[]).filter(x=>x!==id);r.unshift(id);store.set('mh_recent',r.slice(0,8))};
function burst(el){if(reduce||!el)return;const r=el.getBoundingClientRect(),cols=['#f5d327','#ff6a00','#e0245e','#0a8a47'];
 for(let i=0;i<9;i++){const s=document.createElement('i');s.className='spark';s.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;--c:${cols[i%4]}`;document.body.appendChild(s);
  const a=i/9*Math.PI*2,d=26+Math.random()*18;
  s.animate([{transform:'translate(-50%,-50%) scale(0)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d-8}px)) scale(1)`,opacity:1,offset:.45},{transform:`translate(calc(-50% + ${Math.cos(a)*d*1.2}px),calc(-50% + ${Math.sin(a)*d*1.2+18}px)) scale(0)`,opacity:0}],{duration:700,easing:'cubic-bezier(.2,.8,.3,1)'}).onfinish=()=>s.remove()}}
function fly(from,src){if(reduce||!from)return;const cart=qa('a[href="cart.html"].icon-btn').find(e=>e.offsetParent)||q('a[href="cart.html"]');if(!cart)return;
 const a=from.getBoundingClientRect(),b=cart.getBoundingClientRect(),d=document.createElement('div');d.className='fly';d.innerHTML=src?`<img src="${src}" alt="">`:'<i class="bi bi-bag-fill"></i>';document.body.appendChild(d);
 const sx=a.left+a.width/2-24,sy=a.top+a.height/2-24,dx=b.left+b.width/2-24-sx,dy=b.top+b.height/2-24-sy,peak=Math.min(0,dy)-90;d.style.left=sx+'px';d.style.top=sy+'px';
 d.animate([{transform:'translate(0,0) scale(.6,.6)',offset:0},{transform:`translate(${dx*.16}px,${peak*.65}px) scale(1.12,.92)`,offset:.22,easing:'cubic-bezier(.3,0,.7,1)'},{transform:`translate(${dx*.55}px,${peak}px) scale(1,1)`,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(.35,.5)`,offset:1}],{duration:880,easing:'cubic-bezier(.45,.05,.55,.95)'})
 .onfinish=()=>{d.remove();cart.classList.remove('squash');void cart.offsetWidth;cart.classList.add('squash')}}

/* ---------------- override: product card (adds details link) ---------------- */
window.card=function(p){const on=getWish().includes(p.id),href='product.html?p='+p.id;
 return `<div class="col-6 col-lg-4 col-xl-3 rv z" style="--d:${(Math.random()*160)|0}ms"><article class="pcard">
 <div class="pimg" data-view="${p.id}" tabindex="0" role="button" aria-label="Quick view ${p.name}"><img src="${p.img}" alt="${p.name}" loading="lazy"><span class="pcat">${p.cat}</span>${p.sale?'<span class="sale-b">Sale!</span>':''}<span class="peek"><i class="bi bi-eye-fill"></i> Quick view</span></div>
 <button class="wish ${on?'on':''}" data-wish="${p.id}" aria-label="Save ${p.name} to wishlist"><i class="bi bi-heart"></i></button>
 <div class="pbody"><span class="bn">${p.bn}</span><h3><a href="${href}">${p.name}</a></h3><div class="rate" data-rate="${p.id}">${rateHTML(p.id)}</div><p>${p.desc}</p>
 <div class="pfoot"><span class="price">${priceHTML(p)}</span><a class="p-det" href="${href}">Details <i class="bi bi-arrow-right-short"></i></a></div>
 <div class="p-actions"><button class="add" data-add="${p.id}"><i class="bi bi-bag-plus"></i><span>Add</span></button><button class="buy-now" data-buy="${p.id}"><i class="bi bi-lightning-charge-fill"></i><span>Buy now</span></button></div></div></article></div>`};
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('.pimg[data-view]')){e.preventDefault();window.quickView(e.target.dataset.view)}});

/* ---------------- override: small cute quick-view modal ---------------- */
window.quickView=function(id){const p=PRODUCTS.find(x=>x.id===id);if(!p)return;const inf=INFO[id]||{chips:['Heat & Eat','ISO · HACCP']};
 let m=q('#qvModal');if(m&&!m.dataset.v3){bootstrap.Modal.getInstance(m)?.dispose();m.remove();m=null}
 if(!m){m=document.createElement('div');m.className='modal fade';m.id='qvModal';m.tabIndex=-1;m.dataset.v3=1;m.setAttribute('aria-label','Product quick view');
  m.innerHTML=`<div class="modal-dialog modal-dialog-centered"><div class="modal-content mq"><button type="button" class="mq-x" data-bs-dismiss="modal" aria-label="Close"><i class="bi bi-x-lg"></i></button>
  <div class="mq-img"><img alt=""><span class="mq-cat"></span><span class="mq-sale">Sale!</span><svg viewBox="0 0 400 26" preserveAspectRatio="none" aria-hidden="true"><path d="M0 14C60 30 120 0 200 14s140 14 200 0V26H0z"/></svg></div>
  <div class="mq-b"><h3 class="mq-name"></h3><p class="mq-bn"></p><div class="mq-rate"></div><p class="mq-desc"></p><div class="mq-chips"></div><div class="mq-price"></div>
  <div class="mq-row"><div class="mq-qty"><button type="button" data-d="-1" aria-label="Less">−</button><b>1</b><button type="button" data-d="1" aria-label="More">+</button></div><button type="button" class="mq-add"><i class="bi bi-bag-plus-fill"></i> Add to cart</button><button type="button" class="mq-heart" aria-label="Wishlist"><i class="bi bi-heart-fill"></i></button></div>
  <a class="mq-more" href="#">See full details <i class="bi bi-arrow-right"></i></a></div></div></div>`;document.body.appendChild(m)}
 let n=1;const nb=q('.mq-qty b',m),img=q('.mq-img img',m);nb.textContent=1;
 img.src=p.img;img.alt=p.name;q('.mq-cat',m).textContent=p.cat;q('.mq-sale',m).hidden=!p.sale;q('.mq-name',m).textContent=p.name;q('.mq-bn',m).textContent=p.bn||'';q('.mq-rate',m).innerHTML=rateHTML(id);
 q('.mq-desc',m).textContent=p.desc;q('.mq-chips',m).innerHTML=inf.chips.map(c=>`<span>${c}</span>`).join('');q('.mq-price',m).innerHTML=priceHTML(p);q('.mq-more',m).href='product.html?p='+id;
 const heart=q('.mq-heart',m);heart.classList.toggle('on',getWish().includes(id));
 qa('.mq-qty button',m).forEach(b=>b.onclick=()=>{n=Math.max(1,Math.min(99,n+ +b.dataset.d));nb.textContent=n});
 q('.mq-add',m).onclick=()=>{addToCart(id,n);fly(img,p.img);setTimeout(()=>bootstrap.Modal.getInstance(m)?.hide(),420)};
 heart.onclick=()=>{toggleWish(id);heart.classList.toggle('on',getWish().includes(id));if(getWish().includes(id))burst(heart)};
 bootstrap.Modal.getOrCreateInstance(m).show()};

/* ---------------- feedback motion ---------------- */
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-add]');if(a){const host=a.closest('.pcard,.pd-wrap'),im=host&&q('img',host);fly(im||a,im&&im.src);a.classList.remove('done');void a.offsetWidth;a.classList.add('done');const s=q('span',a);if(s&&a.classList.contains('add')){const o=s.textContent;if(o!=='Added!'){s.textContent='Added!';setTimeout(()=>s.textContent=o,1100)}}}
 const w=e.target.closest('[data-wish]');if(w)setTimeout(()=>{if(w.classList.contains('on'))burst(w)},0)},true);
document.addEventListener('invalid',e=>{const t=e.target;t.classList.remove('shake');void t.offsetWidth;t.classList.add('shake');setTimeout(()=>t.classList.remove('shake'),600)},true);

/* ---------------- cute section backgrounds + footer graphics ---------------- */
function decorate(){
 const ic=['bi-heart-fill','bi-stars','bi-leaf-fill','bi-egg-fried','bi-cup-hot-fill','bi-balloon-heart-fill','bi-star-fill','bi-flower1'],col=['#f5a500','#0a8a47','#ff6a00','#e0245e','#0b6b38','#f5d327'];
 qa('.bg-cream').forEach(s=>{if(q('.bgfx',s))return;const f=document.createElement('div');f.className='bgfx';f.setAttribute('aria-hidden','true');
  let h='<b style="--w:150px;--x:-40px;--y:14%;--c:#ffe561;--t:15s"></b><b style="--w:120px;--x:88%;--y:60%;--c:#c9f0c8;--t:18s"></b><b style="--w:90px;--x:46%;--y:-30px;--c:#ffd7a8;--t:13s"></b>';
  for(let i=0;i<12;i++){const x=(i*8.3+4+(i%3)*2)%96,y=8+((i*37)%78),tw=i%3===0;h+=`<i class="bi ${ic[i%ic.length]}${tw?' tw':''}" style="--x:${x}%;--y:${y}%;--s:${16+(i%4)*7}px;--c:${col[i%col.length]};--t:${7+i%5*1.6}s;--dl:-${(i*.9).toFixed(1)}s"></i>`}
  f.innerHTML=h;s.prepend(f)});
 qa('.footer').forEach(ft=>{if(q('.foot-fx',ft))return;const f=document.createElement('div');f.className='foot-fx';f.setAttribute('aria-hidden','true');
  const wave='<svg class="ff-waves" viewBox="0 0 2880 80" preserveAspectRatio="none"><path d="M0 40C240 80 480 0 720 40S1200 80 1440 40C1680 80 1920 0 2160 40S2640 80 2880 40V0H0z"/></svg>';
  const icons=['bi-egg-fried','bi-cup-hot-fill','bi-fire','bi-basket2-fill','bi-fork-knife','bi-cookie','bi-snow2','bi-droplet-half','bi-heart-fill','bi-stars','bi-egg-fried','bi-fire','bi-cup-hot-fill','bi-leaf-fill'];
  let h=wave+wave.replace('class="ff-waves"','class="ff-waves b"')+'<i class="ff-glow g1"></i><i class="ff-glow g2"></i><i class="ff-dots"></i><div class="ff-ring"><img src="assets/logo-mark.png" alt=""></div>';
  h+='<div class="ff-word"><span>MODHUMOTI • TRIPTIR DHEKUR •</span><span>MODHUMOTI • TRIPTIR DHEKUR •</span></div>';
  icons.forEach((c,i)=>{h+=`<i class="bi ${c} ff-ico" style="--x:${(i*7.3+3)%94}%;--s:${20+(i%4)*9}px;--t:${12+(i%5)*2.5}s;--dl:-${(i*1.7).toFixed(1)}s"></i>`});
  f.innerHTML=h;ft.prepend(f)})}

/* ---------------- lightbox slider ---------------- */
let L;
function buildLB(){L=document.createElement('div');L.className='lbx';L.hidden=true;L.setAttribute('role','dialog');L.setAttribute('aria-modal','true');L.setAttribute('aria-label','Photo viewer');
 L.innerHTML='<div class="lbx-bg"></div><i class="lbx-prog"></i><div class="lbx-top"><span class="lbx-count"></span><div><button class="lbx-play" aria-label="Play slideshow"><i class="bi bi-play-fill"></i></button><button class="lbx-x" aria-label="Close"><i class="bi bi-x-lg"></i></button></div></div><button class="lbx-nav prev" aria-label="Previous photo"><i class="bi bi-chevron-left"></i></button><button class="lbx-nav next" aria-label="Next photo"><i class="bi bi-chevron-right"></i></button><div class="lbx-stage"><img alt=""></div><div class="lbx-cap"><b></b><span></span></div><div class="lbx-thumbs"></div>';
 document.body.appendChild(L);return L}
function openLB(items,start,origin){L=L||buildLB();let i=start,timer=null,busy=false,last=null;const img=q('.lbx-stage img',L),prog=q('.lbx-prog',L),play=q('.lbx-play',L);
 q('.lbx-thumbs',L).innerHTML=items.map((it,k)=>`<button data-k="${k}" aria-label="${it.t}"><img src="${it.s}" alt=""></button>`).join('');
 const set=(n,dir,first)=>{if(busy)return;n=(n+items.length)%items.length;const it=items[n];busy=true;img.classList.remove('zoom');
  const swap=()=>{img.src=it.s;img.alt=it.t;const done=()=>{q('.lbx-count',L).textContent=(n+1)+' / '+items.length;q('.lbx-cap b',L).textContent=it.t;q('.lbx-cap span',L).textContent=it.d||'';
    qa('.lbx-thumbs button',L).forEach((b,k)=>b.classList.toggle('on',k===n));q('.lbx-thumbs .on',L)?.scrollIntoView({inline:'center',block:'nearest',behavior:reduce?'auto':'smooth'});
    if(!reduce){if(first&&origin){const o=origin.getBoundingClientRect(),f=img.getBoundingClientRect();if(f.width)img.animate([{transform:`translate(${o.left+o.width/2-f.left-f.width/2}px,${o.top+o.height/2-f.top-f.height/2}px) scale(${Math.max(.1,o.width/f.width)})`,opacity:.4},{transform:'none',opacity:1}],{duration:620,easing:'cubic-bezier(.16,1,.3,1)'})}
     else img.animate([{transform:`translateX(${dir*70}px) scale(.94)`,opacity:0},{transform:'none',opacity:1}],{duration:520,easing:'cubic-bezier(.16,1,.3,1)'})}
    busy=false;i=n;if(timer){prog.classList.remove('run');void prog.offsetWidth;prog.classList.add('run')}};
   img.decode?img.decode().then(done,done):(img.onload=done)};
  if(first||reduce)swap();else img.animate([{transform:'none',opacity:1},{transform:`translateX(${-dir*60}px) scale(.95)`,opacity:0}],{duration:200,easing:'cubic-bezier(.5,0,1,.6)'}).onfinish=swap;
  [items[(n+1)%items.length],items[(n-1+items.length)%items.length]].forEach(x=>{const p=new Image();p.src=x.s})};
 const next=()=>set(i+1,1),prev=()=>set(i-1,-1);
 const stop=()=>{clearInterval(timer);timer=null;prog.classList.remove('run');play.innerHTML='<i class="bi bi-play-fill"></i>'};
 const go=()=>{timer=setInterval(next,3600);prog.classList.remove('run');void prog.offsetWidth;prog.classList.add('run');play.innerHTML='<i class="bi bi-pause-fill"></i>'};
 const close=()=>{stop();L.classList.add('out');setTimeout(()=>{L.hidden=true;L.classList.remove('out');document.body.classList.remove('lbx-open');origin&&origin.focus&&origin.focus({preventScroll:true});cleanup()},260)};
 const key=e=>{if(e.key==='Escape')close();else if(e.key==='ArrowRight'){stop();next()}else if(e.key==='ArrowLeft'){stop();prev()}else if(e.key===' '&&e.target===document.body){e.preventDefault();timer?stop():go()}};
 let sx=null;const pd=e=>{sx=e.clientX},pu=e=>{if(sx===null)return;const dx=e.clientX-sx;sx=null;if(Math.abs(dx)>55&&!img.classList.contains('zoom')){stop();dx<0?next():prev()}};
 const click=e=>{const t=e.target;if(t.closest('.lbx-x')||t===q('.lbx-bg',L))close();else if(t.closest('.prev')){stop();prev()}else if(t.closest('.next')){stop();next()}else if(t.closest('.lbx-play'))timer?stop():go();else if(t.closest('.lbx-thumbs button')){stop();const k=+t.closest('button').dataset.k;set(k,k>i?1:-1)}
  else if(t===img){const r=img.getBoundingClientRect();img.style.setProperty('--zx',((e.clientX-r.left)/r.width*100)+'%');img.style.setProperty('--zy',((e.clientY-r.top)/r.height*100)+'%');img.classList.toggle('zoom')}};
 const mv=e=>{if(!img.classList.contains('zoom'))return;const r=img.getBoundingClientRect();img.style.setProperty('--zx',Math.min(100,Math.max(0,(e.clientX-r.left)/r.width*100))+'%');img.style.setProperty('--zy',Math.min(100,Math.max(0,(e.clientY-r.top)/r.height*100))+'%')};
 function cleanup(){document.removeEventListener('keydown',key);L.removeEventListener('click',click);L.removeEventListener('pointerdown',pd);L.removeEventListener('pointerup',pu);img.removeEventListener('pointermove',mv)}
 document.addEventListener('keydown',key);L.addEventListener('click',click);L.addEventListener('pointerdown',pd);L.addEventListener('pointerup',pu);img.addEventListener('pointermove',mv);
 L.hidden=false;L.classList.remove('out');document.body.classList.add('lbx-open');set(start,1,true);q('.lbx-x',L).focus({preventScroll:true})}
function initLightbox(){
 const bind=(sel,get)=>{const els=qa(sel);if(!els.length)return;els.forEach(el=>el.addEventListener('click',e=>{e.preventDefault();const vis=els.filter(x=>!x.classList.contains('gone'));openLB(vis.map(get),Math.max(0,vis.indexOf(el)),el)}))};
 bind('.gal-item',el=>{const im=q('img',el);return{s:im.currentSrc||im.src,t:el.dataset.t||im.alt,d:el.dataset.d||''}});
 bind('.mosaic a',el=>{const im=q('img',el);return{s:im.currentSrc||im.src,t:el.dataset.t||im.alt,d:'Our certified catering kitchen'}})}
function initGalleryFilter(){const bar=q('.gal-pills2');if(!bar)return;bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;qa('button',bar).forEach(x=>x.classList.toggle('on',x===b));
 qa('.gal-item').forEach((it,k)=>{const show=b.dataset.f==='all'||it.dataset.c===b.dataset.f;it.classList.toggle('gone',!show);if(show){it.classList.add('in');it.classList.remove('pop');void it.offsetWidth;it.style.animationDelay=(k*40)+'ms';it.classList.add('pop')}})})}

/* ---------------- FAQ ---------------- */
function initFaq(){const list=q('#qaList');if(!list)return;const items=qa('.qa',list),sInp=q('#qaSearch'),cnt=q('#qaCount'),empty=q('#qaEmpty');let cat='all';
 const open=(it,on)=>{it.classList.toggle('open',on);q('.qa-q',it).setAttribute('aria-expanded',on);list.classList.toggle('has-open',!!q('.qa.open',list))};
 list.addEventListener('click',e=>{const b=e.target.closest('.qa-q');if(!b)return;const it=b.closest('.qa'),was=it.classList.contains('open');items.forEach(x=>x!==it&&open(x,false));open(it,!was);if(!was&&matchMedia('(max-width:700px)').matches)setTimeout(()=>it.scrollIntoView({behavior:'smooth',block:'nearest'}),300)});
 const apply=()=>{const t=(sInp.value||'').trim().toLowerCase();let n=0;items.forEach(it=>{const ok=(cat==='all'||it.dataset.c===cat)&&(!t||it.textContent.toLowerCase().includes(t));it.classList.toggle('gone',!ok);if(ok)n++});cnt.textContent=n+' question'+(n===1?'':'s');empty.classList.toggle('show',!n)};
 sInp.addEventListener('input',apply);
 q('#qaChips').addEventListener('click',e=>{const b=e.target.closest('.qa-chip');if(!b)return;cat=b.dataset.c;qa('.qa-chip').forEach(x=>x.classList.toggle('on',x===b));apply()});
 q('#qaPop')?.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;sInp.value='';cat='all';qa('.qa-chip').forEach(x=>x.classList.toggle('on',x.dataset.c==='all'));apply();const it=q('#'+b.dataset.go);items.forEach(x=>x!==it&&open(x,false));open(it,true);it.scrollIntoView({behavior:'smooth',block:'center'})});
 apply();const h=location.hash.slice(1);if(h&&q('#'+h,list))setTimeout(()=>q('#'+h+' .qa-q').click(),500);else open(items[0],true)}

/* ---------------- shop extras ---------------- */
function initShopExtras(){if(PAGE!=='shop')return;const sel=q('#sortSel'),orig=window.renderGrid;
 window.renderGrid=function(list,el,msg){const v=sel?sel.value:'def',n=p=>p.price||+(String(p.pr||'').replace(/[^\d–-]/g,'').split(/[–-]/)[0])||0;let l=[...list];
  if(v==='az')l.sort((a,b)=>a.name.localeCompare(b.name));else if(v==='lo')l.sort((a,b)=>n(a)-n(b));else if(v==='hi')l.sort((a,b)=>n(b)-n(a));return orig(l,el,msg)};
 sel&&sel.addEventListener('change',()=>{(q('#shopPills .pill.active')||q('#shopPills .pill'))?.click()});
 const r=store.get('mh_recent',[]).map(id=>PRODUCTS.find(p=>p.id===id)).filter(Boolean);const box=q('#shopRecent');
 if(box&&r.length>0){box.hidden=false;const g=q('.row',box);g.innerHTML=r.slice(0,4).map(window.card).join('');observeReveal(g)}}

/* ---------------- product page ---------------- */
function reviewsBox(id,box){const l=revList(id);box.innerHTML=`<div><h3 class="mb-3">Customer reviews</h3>${l.length?l.map(x=>`<div class="rv-i"><b>${esc(x.n)}</b> <span class="st">${'★'.repeat(x.r)}${'☆'.repeat(5-x.r)}</span><p class="mb-0">${esc(x.t)}</p></div>`).join(''):'<p>Be the first to review this product.</p>'}</div>
 <form><h4 class="mb-1">Write a review</h4><div class="pd-stars" data-v="5">${[1,2,3,4,5].map(n=>`<i class="bi bi-star-fill on" data-s="${n}"></i>`).join('')}</div><input name="n" required maxlength="40" placeholder="Your name"><textarea name="t" required rows="3" maxlength="400" placeholder="How did it taste?"></textarea><button class="btn-amber justify-content-center" type="submit">Post review</button></form>`;
 const st=q('.pd-stars',box),f=q('form',box);st.onclick=e=>{const i=e.target.closest('[data-s]');if(!i)return;st.dataset.v=i.dataset.s;qa('i',st).forEach(x=>x.classList.toggle('on',+x.dataset.s<=+i.dataset.s))};
 f.onsubmit=e=>{e.preventDefault();const all=store.get('mh_rev',{});(all[id]=all[id]||[]).push({n:f.n.value.trim(),r:+st.dataset.v,t:f.t.value.trim()});store.set('mh_rev',all);toast('Thank you for your review!');reviewsBox(id,box);refreshRates();const c=q('#pdRevCount');if(c)c.textContent=revList(id).length}}
function initProduct(){const root=q('#pdRoot');if(!root)return;const id=new URLSearchParams(location.search).get('p'),p=PRODUCTS.find(x=>x.id===id);
 if(!p){root.innerHTML='<div class="empty text-center py-5"><i class="bi bi-search-heart" style="font-size:3rem"></i><h2 class="mt-3">We couldn’t find that product</h2><a class="btn-amber mt-3" href="shop.html">Back to the shop</a></div>';return}
 const inf=INFO[id],href=location.href;document.title=p.name+' | MODHUMOTI TRIPTIR DHEKUR';q('#pdCrumb').textContent=p.name;recent(id);
 const gal=[[p.img,p.name],...mood],rl=revList(id),avg=rl.length?(rl.reduce((s,x)=>s+x.r,0)/rl.length).toFixed(1):null;
 root.innerHTML=`<div class="pd-wrap"><div class="pd-gal rv l"><div class="pd-main" id="pdMain"><img src="${p.img}" alt="${p.name}">${p.sale?'<span class="sale-b">Sale!</span>':''}<span class="pd-cap">${p.name}</span></div>
 <div class="pd-thumbs">${gal.map((g,i)=>`<button type="button" class="${i?'':'on'}" data-i="${i}" aria-label="${g[1]}"><img src="${g[0]}" alt=""></button>`).join('')}</div></div>
 <div class="pd-info rv r"><span class="kicker">${p.cat}</span><h1>${p.name}</h1><p class="pd-bn">${p.bn||''}</p>
 <div class="pd-rate">${avg?`<span>★</span> ${avg} <a href="#reviews" data-tab="rev">(${rl.length} review${rl.length>1?'s':''})</a>`:'<a href="#reviews" data-tab="rev">Be the first to review</a>'}</div>
 <div class="pd-price"><span>${priceHTML(p)}</span>${p.sale?'<em>On sale</em>':''}</div><p class="pd-short">${inf.short}</p>
 <div class="pd-chips">${inf.chips.map(c=>`<span><i class="bi bi-patch-check-fill"></i>${c}</span>`).join('')}</div>
 <div class="pd-buy"><div class="pd-qty"><button type="button" data-d="-1" aria-label="Less">−</button><b id="pdQ">1</b><button type="button" data-d="1" aria-label="More">+</button></div>
 <button class="btn-amber" id="pdAdd"><i class="bi bi-bag-plus"></i> Add to cart</button><button class="btn-ph" id="pdBuy"><i class="bi bi-whatsapp"></i> Order now</button><button class="icon-btn wish ${getWish().includes(id)?'on':''}" data-wish="${id}" aria-label="Save to wishlist" style="position:static"><i class="bi bi-heart"></i></button></div>
 <p class="pd-note"><i class="bi bi-info-circle-fill"></i><span>Fresh stock and pack sizes can change — message us for today’s price and availability. ${inf.corp?'Need it daily? Try our <a href="index.html#subscribe">Lunch Subscription</a>.':''}</span></p>
 <div class="pd-trust"><div><i class="bi bi-patch-check-fill"></i>ISO &amp; HACCP</div><div><i class="bi bi-fire"></i>Heat &amp; Eat</div><div><i class="bi bi-headset"></i>24/7 support</div></div></div></div>
 <div class="pd-tabs rv" id="reviews"><div class="pd-tabbar" role="tablist"><button class="on" data-t="desc">Description</button><button data-t="how">${inf.corp?'How it works':'How to heat'}</button><button data-t="info">Details</button><button data-t="rev">Reviews (<span id="pdRevCount">${rl.length}</span>)</button></div>
 <div class="pd-panel on" data-p="desc">${inf.long.map(t=>`<p>${t}</p>`).join('')}<h4 class="mt-4 mb-3">Great for</h4><ul class="pd-list">${inf.uses.map(u=>`<li><i class="bi bi-check-circle-fill"></i>${u}</li>`).join('')}</ul></div>
 <div class="pd-panel" data-p="how">${inf.corp?'<ol class="pd-steps"><li><b>Choose</b><br>Pick Set Menu 120 or 150.</li><li><b>Tell us</b><br>Share your team size and start date.</li><li><b>Enjoy</b><br>We confirm the schedule and deliver on working days.</li></ol>':`<ol class="pd-steps">${heatSteps.map(s=>`<li>${s}</li>`).join('')}</ol>`}</div>
 <div class="pd-panel" data-p="info"><table class="pd-table"><tbody>${inf.facts.map(f=>`<tr><th>${f[0]}</th><td>${f[1]}</td></tr>`).join('')}</tbody></table></div>
 <div class="pd-panel" data-p="rev"><div class="pd-rev" id="pdRevBox"></div></div></div>
 <div class="pd-more"><div class="d-flex justify-content-between align-items-end flex-wrap gap-3 mb-4"><div><span class="kicker">You may also like</span><h2 class="mt-2 mb-0">More from our kitchen</h2></div><a class="btn-ph" href="shop.html">View all <i class="bi bi-arrow-right"></i></a></div><div class="row g-3 g-lg-4" id="pdRel"></div></div>
 <div class="pd-sticky" id="pdSticky"><span>${p.name}<br><b>${p.pr||(p.price?money(p.price):'Ask price')}</b></span><button type="button" data-add="${id}">Add to cart</button></div>`;
 observeReveal(root);reviewsBox(id,q('#pdRevBox'));
 const rel=PRODUCTS.filter(x=>x.id!==id);q('#pdRel').innerHTML=rel.slice(0,4).map(window.card).join('');observeReveal(q('#pdRel'));
 let n=1;const nb=q('#pdQ');qa('.pd-qty button',root).forEach(b=>b.onclick=()=>{n=Math.max(1,Math.min(99,n+ +b.dataset.d));nb.textContent=n;nb.classList.remove('tick');void nb.offsetWidth;nb.classList.add('tick')});
 q('#pdAdd').addEventListener('click',e=>{addToCart(id,n);const a=e.currentTarget;fly(q('#pdMain img'),p.img);a.classList.remove('done');void a.offsetWidth;a.classList.add('done')});
 q('#pdBuy').onclick=()=>window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Hello Modhumoti Triptir Dhekur, I would like to order:\n• ${p.name}${p.bn?' ('+p.bn+')':''} × ${n}\n\nPlease confirm availability and price.`)}`,'_blank','noopener');
 const main=q('#pdMain'),mi=q('img',main);qa('.pd-thumbs button',root).forEach(b=>b.onclick=()=>{qa('.pd-thumbs button',root).forEach(x=>x.classList.toggle('on',x===b));const g=gal[+b.dataset.i];mi.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(.94)'}],{duration:160}).onfinish=()=>{mi.src=g[0];mi.alt=g[1];q('.pd-cap',main).textContent=g[1];mi.animate([{opacity:0,transform:'scale(1.06)'},{opacity:1,transform:'scale(1)'}],{duration:420,easing:'cubic-bezier(.16,1,.3,1)'})}});
 main.addEventListener('mousemove',e=>{const r=main.getBoundingClientRect();main.style.setProperty('--zx',((e.clientX-r.left)/r.width*100)+'%');main.style.setProperty('--zy',((e.clientY-r.top)/r.height*100)+'%')});main.addEventListener('click',()=>main.classList.toggle('zoom'));main.addEventListener('mouseleave',()=>main.classList.remove('zoom'));
 const tab=t=>{qa('.pd-tabbar button',root).forEach(b=>b.classList.toggle('on',b.dataset.t===t));qa('.pd-panel',root).forEach(x=>x.classList.toggle('on',x.dataset.p===t))};
 qa('.pd-tabbar button',root).forEach(b=>b.onclick=()=>tab(b.dataset.t));qa('[data-tab]',root).forEach(a=>a.onclick=e=>{e.preventDefault();tab(a.dataset.tab);q('#reviews').scrollIntoView({behavior:'smooth'})});
 const st=q('#pdSticky'),buy=q('.pd-buy');if(st&&'IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(en=>st.classList.toggle('show',!en.isIntersecting&&en.boundingClientRect.top<0)),{threshold:0}).observe(buy)}

/* ---------------- blog ---------------- */
const bmeta=b=>`<div class="bl-meta"><span><i class="bi bi-calendar3"></i>${b.date}</span><span><i class="bi bi-clock"></i>${b.mins} min read</span><span><i class="bi bi-person"></i>Modhumoti Team</span></div>`;
function initBlogList(){const root=q('#blogRoot');if(!root)return;const cats=['All',...new Set(BLOG.map(b=>b.cat))];let cur='All';
 const draw=()=>{const l=BLOG.filter(b=>cur==='All'||b.cat===cur),[f,...rest]=l;
  q('#blFeat').innerHTML=f?`<a class="bl-feature rv z" href="blog-post.html?p=${f.slug}"><span class="im"><img src="${f.img}" alt="${f.title}"></span><span class="tx"><span class="bl-tag">${f.cat} · Featured</span><h2>${f.title}</h2>${bmeta(f)}<p class="mb-0">${f.excerpt}</p><span class="btn-amber" style="width:max-content">Read the story <i class="bi bi-arrow-right"></i></span></span></a>`:'';
  q('#blGrid').innerHTML=rest.map((b,i)=>`<div class="col-md-6 col-lg-4 rv" style="--d:${i*80}ms"><article class="blog-card"><a class="bc-img" href="blog-post.html?p=${b.slug}" tabindex="-1" aria-hidden="true"><img src="${b.img}" alt="${b.title}" loading="lazy"><span>${b.cat}</span></a><div class="bc-b"><small class="bc-d"><i class="bi bi-calendar3"></i> ${b.date} · ${b.mins} min read</small><h3>${b.title}</h3><p>${b.excerpt}</p><a class="btn-ph" href="blog-post.html?p=${b.slug}">Continue reading <i class="bi bi-arrow-right"></i></a></div></article></div>`).join('');observeReveal(root)};
 q('#blChips').innerHTML=cats.map(c=>`<button class="qa-chip ${c==='All'?'on':''}" data-c="${c}">${c}</button>`).join('');
 q('#blChips').onclick=e=>{const b=e.target.closest('button');if(!b)return;cur=b.dataset.c;qa('#blChips button').forEach(x=>x.classList.toggle('on',x===b));draw()};draw()}
const blk=b=>{switch(b[0]){case'p':return`<p>${b[1]}</p>`;case'h':return`<h2 id="s${b._i}">${b[1]}</h2>`;
 case'quote':return`<blockquote class="bp-quote"><p>${b[1]}</p><cite>— ${b[2]}</cite></blockquote>`;
 case'list':return`<ul class="bp-list">${b[1].map(x=>`<li><i class="bi bi-check-circle-fill"></i><span>${x}</span></li>`).join('')}</ul>`;
 case'steps':return`<ol class="bp-steps">${b[1].map(x=>`<li>${x}</li>`).join('')}</ol>`;
 case'tip':return`<div class="bp-tip"><i class="bi bi-lightbulb-fill"></i><div><b>${b[1]}</b><p>${b[2]}</p></div></div>`;
 case'img':return`<figure class="bp-fig"><img src="${b[1]}" alt="${b[2]}" loading="lazy"><figcaption>${b[2]}</figcaption></figure>`}return''};
function initPost(){const root=q('#postRoot');if(!root)return;const slug=new URLSearchParams(location.search).get('p'),k=BLOG.findIndex(b=>b.slug===slug),b=BLOG[k];
 if(!b){root.innerHTML='<div class="container py-5 text-center"><h2>Story not found</h2><a class="btn-amber mt-3" href="blog.html">Back to the blog</a></div>';return}
 document.title=b.title+' | MODHUMOTI TRIPTIR DHEKUR';q('#postCrumb').textContent=b.title;let hi=0;b.body.forEach(x=>{if(x[0]==='h')x._i=hi++});
 const heads=b.body.filter(x=>x[0]==='h'),prod=b.product&&PRODUCTS.find(p=>p.id===b.product),prev=BLOG[k-1],next=BLOG[k+1],rel=BLOG.filter(x=>x!==b).slice(0,3),url=encodeURIComponent(location.href);
 root.innerHTML=`<section class="bp-hero"><div class="container"><div class="bp-cover"><img src="${b.img}" alt="${b.title}"><div class="bp-title"><span class="bl-tag">${b.cat}</span><h1>${b.title}</h1>${bmeta(b)}</div></div></div></section>
 <section class="section pt-0"><div class="container"><div class="bp-grid"><aside class="bp-toc rv l"><h4>In this story</h4>${heads.map(h=>`<a href="#s${h._i}">${h[1]}</a>`).join('')||'<a class="on" href="#top">Top</a>'}<div class="bp-share"><a href="https://wa.me/?text=${url}" target="_blank" rel="noopener" aria-label="Share on WhatsApp"><i class="bi bi-whatsapp"></i></a><a href="https://www.facebook.com/sharer/sharer.php?u=${url}" target="_blank" rel="noopener" aria-label="Share on Facebook"><i class="bi bi-facebook"></i></a><button type="button" id="cpLink" aria-label="Copy link"><i class="bi bi-link-45deg"></i></button></div></aside>
 <article class="bp-art rv"><p class="lead">${b.excerpt}</p>${b.body.map(blk).join('')}
 ${prod?`<div class="bp-prod"><img src="${prod.img}" alt="${prod.name}"><div><small>${prod.cat}</small><h4>${prod.name}</h4><span class="price">${priceHTML(prod)}</span></div><a class="btn-amber" href="product.html?p=${prod.id}">View product <i class="bi bi-arrow-right"></i></a></div>`:''}
 <p class="mt-4"><b>Tags:</b> ${b.tags.map(t=>`<span class="mq-chips d-inline"><span>#${t}</span></span> `).join('')}</p>
 <div class="bp-author"><img src="assets/logo-mark.png" alt=""><div><b>Modhumoti Team</b><p class="mb-0">Stories from our kitchen, products and partners. তৃপ্তির সঙ্গে স্বাস্থ্যকর খাবারের প্রতিশ্রুতি।</p></div></div>
 <div class="bp-nav">${prev?`<a href="blog-post.html?p=${prev.slug}"><small>← Previous</small>${prev.title}</a>`:'<span></span>'}${next?`<a href="blog-post.html?p=${next.slug}"><small>Next →</small>${next.title}</a>`:'<span></span>'}</div></article></div>
 <div class="mt-5"><h2 class="mb-4">Keep reading</h2><div class="row g-4">${rel.map(r=>`<div class="col-md-4"><article class="blog-card"><a class="bc-img" href="blog-post.html?p=${r.slug}" tabindex="-1" aria-hidden="true"><img src="${r.img}" alt="${r.title}" loading="lazy"><span>${r.cat}</span></a><div class="bc-b"><small class="bc-d">${r.date} · ${r.mins} min read</small><h3>${r.title}</h3><a class="btn-ph" href="blog-post.html?p=${r.slug}">Read <i class="bi bi-arrow-right"></i></a></div></article></div>`).join('')}</div></div></div></section>`;
 observeReveal(root);
 q('#cpLink')?.addEventListener('click',()=>{navigator.clipboard?.writeText(location.href).then(()=>toast('Link copied','bi-link-45deg'),()=>toast('Copy this page address from your browser'))});
 const links=qa('.bp-toc a[href^="#s"]');if(links.length&&'IntersectionObserver' in window){const io2=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+en.target.id))}),{rootMargin:'-20% 0px -70% 0px'});qa('.bp-art h2').forEach(h=>io2.observe(h))}}

/* ---------------- boot ---------------- */
document.addEventListener('DOMContentLoaded',()=>{decorate();initLightbox();initGalleryFilter();initFaq();initShopExtras();initProduct();initBlogList();initPost();
 if(PAGE==='shop'||PAGE==='home'||PAGE==='product')qa('.rate[data-rate]').forEach(e=>e.innerHTML=rateHTML(e.dataset.rate))});
})();
