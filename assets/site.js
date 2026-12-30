// FullDesk Solutions: motion, demos, package builder and forms. No libraries.
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* services chosen so far, remembered until the tab is closed */
let mem='';
const get=()=>{let v=mem;try{v=sessionStorage.getItem('fd-package')??mem}catch{}return v?v.split(' '):[]};
const put=a=>{mem=[...new Set(a)].join(' ');try{sessionStorage.setItem('fd-package',mem)}catch{}count(true)};
const count=b=>{const n=get().length;$$('.count').forEach(c=>{c.textContent=n;c.hidden=!n;if(b){c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')}})};

/* content saved from the admin panel */
const D=window.FD_DATA,F=window.FDR,root=document.documentElement.dataset.root||'';
const wa=()=>F&&D?F.digits(D.contact.whatsapp)||'919315966837':'919315966837';
function hydrate(r){if(!D||!F)return;
 $$('[data-fd]',r).forEach(n=>{const k=n.dataset.fd;if(n.dataset.rev===D.rev)return;
  if(k==='address'){n.textContent=D.contact.address;return}
  const h=F[k]&&F[k](D,root,{limit:+n.dataset.limit||0,except:n.dataset.except});if(h==null)return;n.innerHTML=h;
  const s=n.closest('[data-hide]');if(s)s.hidden=!h});
 const sheet=/^https:\/\/script\.google\.com\//.test(D.formUrl||'');$$('[data-if]',r).forEach(n=>n.hidden=(n.dataset.if==='sheet')!==sheet);if(sheet)$$('.send .btn',r).forEach(b=>b.textContent='Send enquiry');
 $$('a[href^="https://wa.me/"]',r).forEach(a=>a.href=a.href.replace(/wa\.me\/\d+/,'wa.me/'+wa()));
 const q=new URLSearchParams(location.search),A=$('[data-article]',r),P=$('[data-project]',r);
 if(A){const s=A.dataset.article||q.get('a'),p=F.live(D.posts).find(x=>x.slug===s);if(!A.dataset.article||A.dataset.rev!==D.rev){A.innerHTML=p?F.article(p,root):F.none('This article is not here',['blog.html','See all articles'],root);if(p)document.title=p.title+' | FullDesk Solutions'}
  $$('[data-except]',r).forEach(n=>{if(!n.dataset.except){n.innerHTML=F.posts(D,root,{limit:3,except:s})}})}
 if(P){const p=F.live(D.projects).find(x=>x.slug===(P.dataset.project||q.get('p')));P.innerHTML=p?F.project(p,root):F.none('This project is not here',['work.html','See our work'],root);if(p)document.title=p.title+' | FullDesk Solutions'}}

/* menu: a drawer from the side on phones */
const nav=$('#nav'),menu=$('#menu');
const setMenu=o=>{nav.classList.toggle('on',o);menu.setAttribute('aria-expanded',o);menu.textContent=o?'Close':'Menu';document.documentElement.classList.toggle('locked',o);[$('main'),$('footer'),$('#wa')].forEach(x=>{if(x)x.inert=o});scrim.classList.toggle('on',o)};
const scrim=$('#scrim');scrim.onclick=()=>setMenu(false);
menu.onclick=()=>setMenu(!nav.classList.contains('on'));
nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){setMenu(false);menu.focus()}});
matchMedia('(min-width:961px)').addEventListener('change',()=>setMenu(false));

/* scroll and pointer */
let tick=0;
const onScroll=()=>{tick=0;const h=$('.hero .art');if(h&&scrollY<900)h.style.setProperty('--s',(scrollY/600).toFixed(3));
 const l=$('.lit');if(l&&!l.classList.contains('done')){const r=l.getBoundingClientRect(),sp=$$('span',l),k=(innerHeight*.86-r.top)/(innerHeight*.56),n=Math.round(k*sp.length);sp.forEach((s,i)=>s.classList.toggle('on',i<n));if(k>=1)l.classList.add('done')}};
addEventListener('scroll',()=>{tick=tick||requestAnimationFrame(onScroll)},{passive:true});
if(!calm&&matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{const a=$('.hero .art');if(a&&scrollY<800){a.style.setProperty('--mx',(e.clientX/innerWidth-.5).toFixed(3));a.style.setProperty('--my',(e.clientY/innerHeight-.5).toFixed(3))}},{passive:true});

/* things that move once when they arrive; anything already on screen is left alone */
let seen;
const reveal=root=>{seen?.disconnect();if(calm||!('IntersectionObserver'in window))return;
 seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait','wait2','wait3');seen.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
 const add=(s,c)=>$$(s,root).forEach(x=>{if(x.getBoundingClientRect().top>innerHeight*.95||c==='wait2'){x.classList.add(c);seen.observe(x)}});
 add('.rv','wait');add('.art1','wait2');add('.cta .lines','wait3')};

/* drawings and icons move only while they can be seen */
let playing;
const play=root=>{playing?.disconnect();if(calm||!('IntersectionObserver'in window))return $$('.art1,.ic,.fi',root).forEach(x=>x.classList.add('play'));playing=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('play',e.isIntersecting)));$$('.art1,.ic,.fi',root).forEach(x=>playing.observe(x))};

/* pressed-button groups */
const group=(box,fn)=>box&&box.addEventListener('click',e=>{const b=e.target.closest('button[data-v]');if(!b)return;$$('button',box).forEach(x=>x.setAttribute('aria-pressed',x===b));fn(b.dataset.v)});

function demos(root){const d=$('#demos',root);if(!d)return;
 const tabs=$$('[role=tab]',d),show=t=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;$('#'+x.getAttribute('aria-controls')).hidden=!on});const p=$('#'+t.getAttribute('aria-controls'));p.classList.remove('swap');void p.offsetWidth;p.classList.add('swap')};
 tabs.forEach((t,i)=>{t.onclick=()=>show(t);t.onkeydown=e=>{const m={ArrowRight:1,ArrowLeft:-1}[e.key];if(m){const n=tabs[(i+m+tabs.length)%tabs.length];show(n);n.focus()}}});
 /* 1: website */
 const pic={clinic:'<path fill="#c9b6fb" d="M0 0h320v236H0z"/><path fill="#fff" d="M70 60h180v176H70z"/><path fill="#6f45e6" d="M70 60h180v34H70z"/><path fill="#fff" d="M152 66h16v22h-16zM149 69h22v16h-22z"/><path fill="#c9b6fb" d="M90 112h34v30H90zM143 112h34v30h-34zM196 112h34v30h-34zM90 160h34v30H90zM196 160h34v30h-34z"/><path fill="#240f54" d="M140 166h40v70h-40z"/>',
 cafe:'<path fill="#f6a35c" d="M0 0h320v236H0z"/><path fill="#7a3515" d="M0 182h320v54H0z"/><path fill="#fff" d="M92 92h118v54a42 42 0 0 1-42 42h-34a42 42 0 0 1-42-42z"/><path fill="none" stroke="#fff" stroke-width="13" d="M208 106h16a22 22 0 0 1 0 44h-16"/><path fill="#47200c" d="M104 102h94v14h-94z"/><path fill="none" stroke="#ffe6c7" stroke-width="9" stroke-linecap="round" d="M124 74c-10-14 10-20 0-36M152 74c-10-14 10-20 0-36M180 74c-10-14 10-20 0-36"/>',
 coach:'<path fill="#8fd9b4" d="M0 0h320v236H0z"/><path fill="#07322c" d="M46 40h228v130H46z"/><path fill="none" stroke="#c8f0d9" stroke-width="7" stroke-linecap="round" d="M76 138l40-46 34 26 58-50M206 66h24v24"/><path fill="#ffc65e" d="M64 196h90v16H64z"/><path fill="#fff" d="M70 180h90v16H70z"/><path fill="#0f6a5c" d="M58 212h100v24H58zM226 176h34v60h-34z"/><path fill="#fd8f55" d="M232 140h8v36h-8zM246 148h8v28h-8z"/>',
 shop:'<path fill="#f79ac0" d="M0 0h320v236H0z"/><path fill="#c92d76" d="M66 82h88l10 154H56z"/><path fill="none" stroke="#470b29" stroke-width="8" d="M88 96V66a22 22 0 0 1 44 0v30"/><path fill="#ffc65e" d="M176 118h76l8 118h-92z"/><path fill="none" stroke="#470b29" stroke-width="7" d="M196 130v-24a18 18 0 0 1 36 0v24"/><path fill="#fff" d="M94 140h32v32H94z"/>'};
 const T={clinic:['City Clinic','See a doctor today, without the queue','Choose a time that suits you and get a reminder before your visit.','Book a visit'],cafe:['Corner Café','Fresh coffee, baked this morning','See today’s menu, reserve a table or order ahead on your way.','Reserve a table'],coach:['Bright Classes','Small batches, clear results','Meet the teachers, see the timetable and try one class free.','Try a free class'],shop:['Rang Boutique','New arrivals, every Friday','Browse the collection, check your size and order on WhatsApp.','Shop new arrivals']};
 const m=$('.mini',d),biz=v=>{m.dataset.biz=v;const[b,t,p,c]=T[v];$('.mb',m).textContent=b;$('.mt',m).textContent=t;$('.mp',m).textContent=p;$$('.mc',m).forEach(x=>x.textContent=c);const i=$('.mi',m);i.innerHTML='<svg viewBox="0 0 320 236" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+pic[v]+'</svg>';[i,$('.mh>div',m)].forEach(x=>{x.classList.remove('swap');void x.offsetWidth;x.classList.add('swap')})};
 biz('clinic');group($('[data-pick=biz]',d),biz);group($('[data-pick=dev]',d),v=>m.classList.toggle('tall',v==='tall'));
 /* 2: dashboard */
 const D={shop:[6.2,6,6.6,6.4,6.1,6.3,6,6.5,6.9,8.4,7.6,6.8],web:[1.1,1.3,1.6,1.8,2.3,2.6,3.1,3.5,4.2,6.1,5.4,5],wa:[.6,.8,.9,1.2,1.1,1.6,1.8,2.2,2.4,3.3,3,3.1]};D.all=D.shop.map((x,i)=>x+D.web[i]+D.wa[i]);
 const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],ch=$('.chart',d);
 M.forEach((x,i)=>{const c=el('div'),b=el('i');b.style.setProperty('--i',i);b.style.setProperty('--h',0);c.append(b,el('span',x[0]));c.title=x;ch.append(c)});
 const dash=v=>{const a=D[v],mx=Math.max(...a),s=x=>x.reduce((p,q)=>p+q,0),h1=s(a.slice(0,6)),h2=s(a.slice(6)),g=Math.round((h2/h1-1)*100);[...ch.children].forEach((c,i)=>{$('i',c).style.setProperty('--h',a[i]/mx*100);c.classList.toggle('hi',a[i]===mx)});$('.k1',d).textContent='₹'+s(a).toFixed(1)+' lakh';$('.k2',d).textContent=M[a.indexOf(mx)];$('.k3',d).textContent=(g>=0?'+':'')+g+'%'};
 dash('all');group($('[data-pick=ch]',d),dash);
 /* 3: automation */
 const R=[['3/11/26','gupta traders','12500','03 Nov 2026','Gupta Traders','₹12,500','ok'],['Nov 4','MEHTA & SONS','Rs 8,200/-','04 Nov 2026','Mehta & Sons','₹8,200','ok'],['04.11.2026','Mehta and sons','8200','04 Nov 2026','Mehta & Sons','₹8,200','dup'],['5-11','kiran stores ','15,750.00','05 Nov 2026','Kiran Stores','₹15,750','ok'],['06/11/2026','Anand Clinic','','06 Nov 2026','Anand Clinic','Missing','need']];
 const tb=$('.sheet tbody',d),ml=$('.mail',d),run=$('.run',d);let busy=false,did=false;
 const draw=()=>{tb.replaceChildren(...R.map(r=>{const tr=el('tr');[r[0],r[1],r[2]||'?'].forEach(x=>{const td=el('td');td.append(el('b',x));tr.append(td)});const td=el('td');td.append(el('span','Unchecked','tag'));tr.append(td);return tr}));ml.textContent='5 rows, typed 5 different ways.'};
 const wait=t=>new Promise(r=>setTimeout(r,calm?0:t));draw();
 run.onclick=async()=>{if(busy)return;if(did){did=false;draw();run.textContent='Run the automation';return}busy=true;ml.textContent='Checking each row…';
  for(const[i,tr]of[...tb.rows].entries()){const r=R[i];tr.className='now';await wait(340);[3,4,5].forEach((k,j)=>{const b=el('b',r[k],'swap');tr.cells[j].replaceChildren(b)});$('.tag',tr).textContent={ok:'Clean',dup:'Duplicate',need:'Amount needed'}[r[6]];await wait(260);tr.className=r[6]}
  ml.textContent='Summary email ready: 3 sales, ₹36,450 in total. 1 duplicate removed, 1 amount to confirm.';run.textContent='Start again';did=true;busy=false};
}

function builder(root){const d=$('.pdata',root);if(!d)return;const C=JSON.parse(d.textContent),box=$$('[data-svc]',root),pile=$('.pile',root),K=Object.keys(C.services),col={Build:'#6f45e6',Grow:'#f271b0',Manage:'#fd8f55',Improve:'#ffc65e'},txt={Build:'#fff',Grow:'#240f54',Manage:'#240f54',Improve:'#240f54'};
 const advise=a=>{if(!a.length)return['Your desk is empty','Choose a service to begin.'];
  const sc=C.bundles.map(b=>{const hit=b.set.filter(x=>a.includes(x)).length;return{b,hit,miss:b.set.length-hit,extra:a.length-hit}}),ex=sc.find(s=>!s.miss&&!s.extra);
  const names=l=>l.map(k=>C.services[k].name).join(', ');
  if(ex)return[ex.b.n,'This is exactly our '+ex.b.n+' bundle. '+ex.b.d];
  const full=sc.filter(s=>!s.miss).sort((x,y)=>y.hit-x.hit)[0];
  if(full)return[full.b.n+' and more','Our '+full.b.n+' bundle, with '+names(a.filter(k=>!full.b.set.includes(k)))+' added.'];
  if(a.length>3)return['Business Complete, tailored','You need several parts of the business covered. We would shape one combined plan around these '+a.length+' services.'];
  const near=sc.filter(s=>s.hit&&!s.extra&&s.miss<3).sort((x,y)=>x.miss-y.miss)[0];
  if(near)return[a.length+(a.length>1?' services':' service'),'Add '+names(near.b.set.filter(k=>!a.includes(k)))+' to complete our '+near.b.n+' bundle, or take it as it is.'];
  return[a.length>1?'Your own mix':'One service','We can plan '+(a.length>1?'these together':'this on its own')+' around your requirements.']};
 let old=[];
 const draw=()=>{const a=get().filter(k=>K.includes(k));box.forEach(b=>b.checked=a.includes(b.value));
  const rows=Math.max(2,Math.ceil(a.length/3)),vy=128-(rows-1)*42-10;pile.closest('svg').setAttribute('viewBox','0 '+vy+' 400 '+(212-vy));pile.innerHTML=a.map((k,i)=>{const r=Math.floor(i/3),n=Math.min(3,a.length-r*3),w=108,x=200-(n*(w+6)-6)/2+(i%3)*(w+6)+(r%2?6:-4),y=128-r*42,s=C.services[k];return'<g transform="translate('+x+' '+y+')"><g'+(old.includes(k)?'':' class="drop"')+'><rect width="'+w+'" height="38" rx="9" fill="'+col[s.stage]+'"/><rect x="12" y="12" width="'+(w-46)+'" height="6" rx="3" fill="'+txt[s.stage]+'" opacity=".85"/><rect x="12" y="22" width="'+(w-64)+'" height="5" rx="2.500" fill="'+txt[s.stage]+'" opacity=".5"/><circle cx="'+(w-17)+'" cy="19" r="6" fill="#fff" opacity=".85"/></g></g>'}).join('');old=a;
  const[h,p]=advise(a);$('.ph',root).textContent=h;$('.pt',root).textContent=p;
  const pr=$('.pp1',root);pr.hidden=!a.length;pr.textContent='Your written proposal will confirm the scope and fee.';
  $('.chosen',root).replaceChildren(...a.map(k=>el('li',C.services[k].name,C.services[k].stage.toLowerCase())))};
 box.forEach(b=>b.onchange=()=>{put(b.checked?[...get(),b.value]:get().filter(k=>k!==b.value));draw()});
 $$('.bund [data-set]',root).forEach(b=>b.addEventListener('click',()=>{draw();$('.pg',root).scrollIntoView()}));draw()}

function forms(root){$$('form.enq',root).forEach(f=>{const msg=$('.msg',f);
 if($('.chips',f)){const a=get();$$('.chips input',f).forEach(c=>c.checked=a.includes(c.value))}
 f.onsubmit=e=>{e.preventDefault();const n=f.elements.name,r=f.elements.reach,fail=(x,t)=>{msg.className='msg err';msg.textContent=t;x?.classList.add('bad');x?.setAttribute('aria-invalid','true');x?.focus()};
  [n,r].forEach(x=>{x.classList.remove('bad');x.removeAttribute('aria-invalid')});
  if(!n.value.trim())return fail(n,'Please add your name.');
  const v=r.value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)&&v.replace(/\D/g,'').length<10)return fail(r,'Please add a phone number with at least 10 digits, or a full email address.');
  const val=k=>(f.elements[k]?.value||'').trim();
  const picked=$('.chips',f)?$$('.chips input:checked',f).map(c=>c.nextElementSibling.textContent):$$('.chosen li').map(x=>x.textContent);
  const text=['Hello FullDesk Solutions, I have an enquiry.','Name: '+val('name'),'Contact: '+val('reach'),val('business')&&'Business: '+val('business'),val('kind')&&'Type: '+val('kind'),picked.length&&'Services: '+picked.join(', '),val('note')&&'Details: '+val('note')].filter(Boolean).join('\n');
  if(f.elements.website?.value)return;
  const u='https://wa.me/'+wa()+'?text='+encodeURIComponent(text),b=$('.send .btn',f);
  const done=(h,p,open)=>{const s=el('div',null,'sent swap'),l=el('a',open?'Open WhatsApp':'Also message us on WhatsApp','btn');s.tabIndex=-1;l.href=u;l.target='_blank';l.rel='noopener';s.append(el('h3',h),el('p',p),l);f.replaceChildren(s);s.focus()};
  const viaWa=()=>{window.open(u,'_blank','noopener');done('Press send in WhatsApp','Your message is filled in. We receive it once you send it. If WhatsApp did not open, use the button below.',true)};
  if(!D||!/^https:\/\/script\.google\.com\//.test(D.formUrl||''))return viaWa();
  b.disabled=true;b.textContent='Sending…';msg.textContent='';
  fetch(D.formUrl,{method:'POST',body:JSON.stringify({action:'add',name:val('name'),reach:val('reach'),business:val('business'),kind:val('kind'),services:picked.join(', '),note:val('note')})}).then(x=>x.json()).then(x=>{if(!x.ok)throw 0;put([]);done('Enquiry sent','It has reached us. We will contact you on '+val('reach')+'.',false)}).catch(()=>{b.disabled=false;b.textContent='Send enquiry';done('Send it on WhatsApp instead','We could not save your enquiry just now. Your message is ready in WhatsApp, so nothing is lost.',true)})}})}

function mount(root){count();demos(root);builder(root);forms(root);reveal(root);play(root);onScroll();
 $$('[data-add]',root).forEach(b=>{const s=()=>{const on=get().includes(b.dataset.add);b.setAttribute('aria-pressed',on);b.textContent=on?'Added to my package':'Add to my package'};s();b.onclick=()=>{const a=get();put(a.includes(b.dataset.add)?a.filter(k=>k!==b.dataset.add):[...a,b.dataset.add]);s()}});
 $$('[data-pains]',root).forEach(f=>f.onsubmit=e=>{e.preventDefault();put($$(':checked',f).map(c=>c.value));location.href=f.getAttribute('action')});
 $$('[data-jump]',root).forEach(a=>a.onclick=e=>{e.preventDefault();$(a.getAttribute('href')).scrollIntoView()})}
/* runs before the page's own click handlers */
document.addEventListener('click',e=>{const b=e.target.closest('[data-set]');if(b)put(b.dataset.set.split(' '))},true);
window.FD={mount,hydrate};hydrate(document);mount($('main'));
addEventListener('pageshow',e=>{if(e.persisted){count();builder($('main'))}});
})();
