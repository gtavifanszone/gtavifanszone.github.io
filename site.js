/* Leonida Files · núcleo del sitio v2
   Navegación sin recarga (la música no se corta), menús, buscador, portada, mapa, quiz y reproductor. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],M={};
const trk=(n,p)=>window.track&&track(n,p);
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let zp;const zones=()=>zp||(zp=fetch('/zones.json').then(r=>r.json()));
const ls={g(k,d){try{const v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}},s(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const ss={g(k){try{return sessionStorage.getItem(k)}catch(e){return null}},s(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}};
const segOf=p=>(p.slice(1).split(/[-.]/)[0]||'');
let decided=false;const startHero=()=>{decided=true;if(!document.body.classList.contains('gated')){const h=document.querySelector('.hero');h&&h.classList.add('go')}};
const isHome=()=>location.pathname==='/'||location.pathname==='/index.html';
const isBot=/bot|crawl|spider|lighthouse|pagespeed|headless/i.test(navigator.userAgent);
const toast=(t,ms=4200)=>{const e=$('#toast');if(!e)return;e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),ms)};

function active(){const p=location.pathname,seg=p==='/'?'':segOf(p);document.body.classList.toggle('is-home',isHome());
 $$('.mn>li').forEach(li=>{const a=li.querySelector(':scope>a'),on=(a.getAttribute('href')==='/'?'':segOf(a.getAttribute('href')))===seg;li.classList.toggle('cur',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');li.classList.remove('o')});
 $$('.sm a').forEach(a=>a.classList.toggle('here',a.getAttribute('href')===p));$('.hd').classList.remove('open');$('.bg').setAttribute('aria-expanded','false');hdr()}
function hdr(){$('.hd').classList.toggle('sc',scrollY>40)}

/* navegación sin recarga */
async function go(url,push=true){let d;try{const r=await fetch(url);if(!r.ok||!/html/.test(r.headers.get('content-type')||''))throw 0;d=new DOMParser().parseFromString(await r.text(),'text/html');if(!d.querySelector('#app'))throw 0}catch(e){location.href=url;return}
 document.title=d.title;[['meta[name=description]','content'],['link[rel=canonical]','href'],['meta[property="og:title"]','content'],['meta[property="og:image"]','content'],['meta[property="og:description"]','content'],['meta[property="og:url"]','content']].forEach(([s,a])=>{const n=$(s),o=d.querySelector(s);if(n&&o)n.setAttribute(a,o.getAttribute(a))});
 $('#app').replaceWith(document.importNode(d.querySelector('#app'),true));if(push)history.pushState(null,'',url);
 const h=new URL(url,location.href).hash;h&&$(h)?$(h).scrollIntoView():scrollTo(0,0);init(true)}
document.addEventListener('click',e=>{if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey)return;const a=e.target.closest('a');if(!a||a.target||a.hasAttribute('download')||a.hasAttribute('data-ck')||a.origin!==location.origin)return;
 if(!/\/$/.test(a.pathname)&&!/\.html$/.test(a.pathname))return;if(a.pathname===location.pathname&&a.hash)return;e.preventDefault();go(a.href)});
addEventListener('popstate',()=>go(location.href,false));

/* cabecera */
$('.bg').onclick=()=>{const o=$('.hd').classList.toggle('open');$('.bg').setAttribute('aria-expanded',o)};
$$('.ch').forEach(b=>b.onclick=()=>b.parentElement.classList.toggle('o'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('.hd').classList.remove('open');$('#sd').classList.remove('on');$('#lbx').classList.remove('on')}});

/* buscador */
const SD=$('#sd'),sq=$('#sq'),sr=$('#sr');let SI;const norm=t=>t.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
async function openS(){SD.classList.add('on');sq.focus();if(!SI)SI=await fetch('/search.json').then(r=>r.json())}
$('.sb').onclick=openS;document.addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();openS()}});
SD.onclick=e=>{if(e.target===SD||e.target.closest('a'))SD.classList.remove('on')};
sq.oninput=()=>{const q=norm(sq.value.trim());sr.innerHTML=q.length<2||!SI?'':(SI.filter(r=>norm(r.t+' '+r.d).includes(q)).slice(0,30).map(r=>`<a href="${r.u}"><small>${r.k}</small>${r.t}</a>`).join('')||'<p>Sin resultados.</p>')};

/* subir + progreso + cabecera */
const up=$('#up'),rp=$('#rp');up.onclick=()=>scrollTo({top:0,behavior:'smooth'});
addEventListener('scroll',()=>{up.hidden=scrollY<700;hdr();rp.style.width=Math.min(100,100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+'%'},{passive:true});

/* ===== módulos ===== */
M.filter=r=>{$$('.chips button',r).forEach(b=>b.onclick=()=>{$$('.chips button',r).forEach(x=>x.classList.toggle('on',x===b));$$('[data-g]',r).forEach(f=>f.style.display=(b.dataset.f==='all'||f.dataset.g===b.dataset.f)?'':'none')})};
M.cards=()=>{};M.tilt=()=>{};
M.gallery=r=>{const L=$('#lbx'),I=$('img',L),D=$('#dl');let k=0;const imgs=$$('img',r),sh=i=>{k=(i+imgs.length)%imgs.length;I.src=D.href=imgs[k].src;I.alt=imgs[k].alt;L.classList.add('on')};imgs.forEach((im,i)=>{im.tabIndex=0;im.onclick=()=>sh(i);im.onkeydown=e=>e.key==='Enter'&&sh(i)});
 $('#lx').onclick=()=>L.classList.remove('on');$('#lp').onclick=()=>sh(k-1);$('#ln').onclick=()=>sh(k+1);L.onclick=e=>{if(e.target===L)L.classList.remove('on')};document.onkeydown=e=>{if(!L.classList.contains('on'))return;if(e.key==='ArrowRight')sh(k+1);if(e.key==='ArrowLeft')sh(k-1)}};

/* Cabecera de la portada: fotos que se funden, parallax, entrada de palabras */
M.hero=r=>{const im=$$('.bgs img',r);let i=0;if(im.length&&!rm){setInterval(()=>{if(!r.isConnected||document.hidden)return;im[i].classList.remove('on');i=(i+1)%im.length;im[i].classList.add('on')},6500)}
 const bg=$('.bgs',r);if(!rm)addEventListener('scroll',()=>{if(!r.isConnected)return;const y=scrollY;if(y<innerHeight*1.2)bg.style.transform=`translate3d(0,${y*.22}px,0)`},{passive:true});
 if(decided&&!document.body.classList.contains('gated'))r.classList.add('go')};
/* cifras que suben */
M.count=r=>{$$('[data-n]',r).forEach(e=>{const to=+e.dataset.n,suf=e.dataset.s||'';if(rm){e.textContent=to+suf;return}const io=new IntersectionObserver(x=>{if(!x[0].isIntersecting)return;io.disconnect();const t0=performance.now(),d=1400;(function f(t){const p=Math.min(1,(t-t0)/d),v=Math.round(to*(1-Math.pow(1-p,3)));e.textContent=v+suf;if(p<1&&e.isConnected)requestAnimationFrame(f)})(t0)},{threshold:.6});io.observe(e)})};
/* barras de la comparativa */
M.cmp=r=>{const io=new IntersectionObserver(x=>{if(x[0].isIntersecting){r.classList.add('in');io.disconnect()}},{threshold:.25});io.observe(r)};
/* flechas de la tira */
M.strip=r=>{const s=$('.pstrip',r);$$('[data-sc]',r).forEach(b=>b.onclick=()=>s.scrollBy({left:b.dataset.sc*Math.min(320,s.clientWidth*.8),behavior:'smooth'}))};
/* raíl de secciones */
M.rail=r=>{const ids=$$('a',r).map(a=>a.getAttribute('href').slice(1));const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)$$('a',r).forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))})},{rootMargin:'-45% 0px -50% 0px'});ids.forEach(id=>{const s=document.getElementById(id);s&&io.observe(s)})};
/* mapa de la portada con pines */
M.mapx=async r=>{const Z=await zones(),box=$('.mapbox',r),pan=$('.panel',r),zl=$('.zl',r);let pins=[],chips=[];
 function pick(i){const z=Z[i];pins.forEach((p,j)=>p.classList.toggle('on',j===i));chips.forEach((c,j)=>c.classList.toggle('on',j===i));pan.innerHTML=`<span class="bd">${z.t}</span><h3>${z.n}</h3><p>${z.d}</p>`+(z.f?`<a class="btn o" href="${z.f}">Ver ficha</a>`:'');trk('mapa_zona',{zona:z.n,vista:'portada'})}
 Z.forEach((z,i)=>{const p=document.createElement('button');p.className='mp';p.style.left=z.x+'%';p.style.top=z.y+'%';p.setAttribute('aria-label',z.n);p.onclick=()=>pick(i);box.appendChild(p);pins.push(p);
  const c=document.createElement('button');c.textContent=z.n;c.onclick=()=>pick(i);zl.appendChild(c);chips.push(c)});
 pick(Z.findIndex(z=>z.id==='vice')>=0?Z.findIndex(z=>z.id==='vice'):0)};
/* quiz */
M.quiz=r=>{const Q=JSON.parse($('script.qdata',r).textContent),box=$('.qz',r);let i=0,sc=0;
 const share=()=>{const t=`He sacado ${sc}/${Q.length} en el quiz de GTA VI de Leonida Files. ¿Y tú?`,u=location.origin+'/extras-quiz.html';return `<div class="share"><a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(t+' '+u)}">Compartir en WhatsApp</a><a class="btn o" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=${encodeURIComponent(t)}&url=${encodeURIComponent(u)}">Compartir en X</a></div>`};
 function show(){if(i>=Q.length){const msg=sc===Q.length?'Perfecto. Eres de Leonida de toda la vida.':sc>=Q.length*.7?'Muy bien. Conoces el juego.':sc>=Q.length*.4?'No está mal. Hay datos por descubrir.':'Te queda mucho por explorar. Empieza por las noticias.';
   box.innerHTML=`<div class="qres"><p class="qn">Resultado</p><b class="big">${sc}/${Q.length}</b><h3>${msg}</h3><p>Repite el quiz o sigue explorando.</p><button class="btn" id="qr">Repetir el quiz</button><a class="btn o" href="/noticias.html">Ver noticias</a>${share()}</div>`;$('#qr',box).onclick=()=>{i=0;sc=0;show()};trk('quiz_fin',{puntos:sc});return}
  const q=Q[i];box.innerHTML=`<p class="qn">Pregunta ${i+1} de ${Q.length}</p><div class="qb"><i style="width:${i/Q.length*100}%"></i></div><h3>${q.q}</h3><div class="qo">${q.o.map((o,k)=>`<button data-k="${k}">${o}</button>`).join('')}</div><div class="qx" aria-live="polite"></div>`;
  $$('.qo button',box).forEach(b=>b.onclick=()=>{const k=+b.dataset.k;$$('.qo button',box).forEach(x=>x.disabled=true);$$('.qo button',box)[q.a].classList.add('good');if(k===q.a)sc++;else b.classList.add('bad');
   $('.qx',box).innerHTML=`${k===q.a?'<b>Correcto.</b> ':'<b>No era esa.</b> '}${q.e}<br><button class="btn" id="qn" style="margin-top:14px">${i+1<Q.length?'Siguiente':'Ver resultado'}</button>`;$('#qn',box).focus();$('#qn',box).onclick=()=>{i++;show()}})}
 show()};
/* compartir */
M.share=r=>{$$('[data-copy]',r).forEach(b=>b.onclick=async()=>{const u=location.origin+(b.dataset.copy||location.pathname);try{if(navigator.share){await navigator.share({title:document.title,url:u});return}await navigator.clipboard.writeText(u);toast('Enlace copiado')}catch(e){}})};

/* mapa 3D con CSS 3D */
M.map3d=async r=>{const Z=await zones(),box=$('.m3',r),sc=$('.m3s',box),pl=$('.m3p',box),info=$('.mi',r),zl=$('.zl',r);let rx=52,rz=-18,k=1,k0=1,idle=true,pins=[];
 const ap=()=>{sc.style.setProperty('--rx',rx+'deg');sc.style.setProperty('--rz',rz+'deg');sc.style.setProperty('--k',k)};
 const fit=()=>{k0=k=Math.min(box.clientWidth/680,box.clientHeight/820);ap()};
 Z.forEach(z=>{const p=document.createElement('div');p.className='pin';p.style.left=z.x+'%';p.style.top=z.y+'%';p.tabIndex=0;p.setAttribute('role','button');p.setAttribute('aria-label',z.n+', '+z.t);p.innerHTML=`<i class="st"></i><i class="hb" data-n="${z.n}"></i>`;const f=()=>{idle=false;pick(z.id)};p.onclick=e=>{e.stopPropagation();if(!drag)f()};p.onkeydown=e=>e.key==='Enter'&&f();pl.appendChild(p);pins.push(p);
  const b=document.createElement('button');b.textContent=z.n;b.onclick=()=>{idle=false;pick(z.id,true);box.scrollIntoView({behavior:'smooth',block:'center'})};zl.appendChild(b)});
 function pick(id,turn){const i=Z.findIndex(z=>z.id===id),z=Z[i];pins.forEach((p,j)=>p.classList.toggle('on',j===i));info.innerHTML=`<b>${z.n}</b> <span class="bd">${z.t}</span><p>${z.d}</p>`+(z.f?`<p><a class="btn o" href="${z.f}">Ver ficha de la zona</a></p>`:'');if(turn){rx=45;rz=-8;k=Math.max(k,k0*1.5);ap()}trk('mapa_zona',{zona:z.n,vista:'3d'})}
 const set=(a,b,c)=>{idle=false;rx=a;rz=b;k=c*k0;ap();trk('mapa_3d',{vista:c>1?'detalle':'preset'})};
 $$('[data-v]',box).forEach(b=>b.onclick=()=>{const v=b.dataset.v;v==='top'?set(0,0,1):v==='cine'?set(62,-30,1.2):set(52,-18,1)});
 let drag=false,sx=0,sy=0,pt=new Map(),d0=0;
 box.onpointerdown=e=>{if(e.target.closest('.tb'))return;pt.set(e.pointerId,[e.clientX,e.clientY]);sx=e.clientX;sy=e.clientY;drag=false;d0=0;idle=false};
 box.onpointermove=e=>{if(!pt.has(e.pointerId))return;const o=pt.get(e.pointerId);pt.set(e.pointerId,[e.clientX,e.clientY]);
  if(pt.size===1){if(!drag&&Math.hypot(e.clientX-sx,e.clientY-sy)<6)return;if(!drag){drag=true;box.setPointerCapture(e.pointerId)}rz+=(e.clientX-o[0])*.4;rx=Math.max(0,Math.min(75,rx-(e.clientY-o[1])*.3));ap()}
  else if(pt.size===2){const [a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d0){k=Math.max(k0*.6,Math.min(k0*3,k*d/d0));ap()}d0=d;drag=true}};
 box.onpointerup=box.onpointercancel=e=>{pt.delete(e.pointerId);d0=0;setTimeout(()=>drag=false,30)};
 box.addEventListener('wheel',e=>{e.preventDefault();k=Math.max(k0*.6,Math.min(k0*3,k*(e.deltaY<0?1.12:.89)));ap();idle=false},{passive:false});
 addEventListener('resize',fit);fit();
 const q=new URLSearchParams(location.search).get('zona');if(q&&Z.some(z=>z.id===q)){idle=false;pick(q,true)}
 const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;let vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(box);let t=0;
 (function loop(){if(!box.isConnected)return;if(idle&&vis&&!rm&&!document.hidden){t+=.004;rz=-18+Math.sin(t)*14;ap()}requestAnimationFrame(loop)})()};
/* mapa 2D con zoom */
M.map2d=async r=>{const Z=await zones(),MV=$('#mv'),MW=$('#mw'),mm=$('#mm'),MI=$('.mi',r),BW=2805,BH=3840;let s=1,x=0,y=0,min=.1,hd=0,zt=0;
 const ap=()=>{const cw=MV.clientWidth,ch=MV.clientHeight,w=BW*s,h=BH*s;x=w<=cw?(cw-w)/2:Math.min(0,Math.max(cw-w,x));y=h<=ch?(ch-h)/2:Math.min(0,Math.max(ch-h,y));MW.style.transform=`translate(${x}px,${y}px) scale(${s})`;MW.style.setProperty('--z',s)};
 const fit=()=>{min=s=Math.min(MV.clientWidth/BW,MV.clientHeight/BH);x=(MV.clientWidth-BW*s)/2;y=(MV.clientHeight-BH*s)/2;ap()};const lod=()=>{if(!hd){hd=1;mm.src='/mapa-hd.webp'}};
 const zoom=(f,cx=MV.clientWidth/2,cy=MV.clientHeight/2)=>{const n=Math.min(1,Math.max(min,s*f));x=cx-(cx-x)*n/s;y=cy-(cy-y)*n/s;s=n;if(s>min*1.5)lod();ap();clearTimeout(zt);zt=setTimeout(()=>trk('mapa_zoom',{nivel:Math.round(s/min*10)/10}),700)};
 const hb=[];Z.forEach(z=>{const b=document.createElement('button');b.className='hs';b.style.left=z.x+'%';b.style.top=z.y+'%';b.dataset.n=z.n;b.setAttribute('aria-label',z.n);b.onclick=()=>pick(z.id,false);MW.appendChild(b);hb.push(b);const c=document.createElement('button');c.textContent=z.n;c.onclick=()=>pick(z.id,true);$('.zl',r).appendChild(c)});
 function pick(id,fly){const i=Z.findIndex(z=>z.id===id),z=Z[i];hb.forEach((b,j)=>b.classList.toggle('on',j===i));MI.innerHTML=`<b>${z.n}</b> <span class="bd">${z.t}</span><p>${z.d}</p>`+(z.f?`<p><a class="btn o" href="${z.f}">Ver ficha de la zona</a></p>`:'');trk('mapa_zona',{zona:z.n,vista:'2d'});if(fly){lod();s=Math.max(min*2.4,.4);x=MV.clientWidth/2-z.x/100*BW*s;y=MV.clientHeight/2-z.y/100*BH*s;ap()}}
 $$('#mvw [data-z]').forEach(b=>b.onclick=()=>b.dataset.z==='0'?fit():zoom(b.dataset.z>0?1.5:1/1.5));$('#fs').onclick=()=>{const w=$('#mvw');document.fullscreenElement?document.exitFullscreen():w.requestFullscreen&&w.requestFullscreen()};
 document.addEventListener('fullscreenchange',()=>{if(MV.isConnected){MV.style.height=document.fullscreenElement?'100vh':'';setTimeout(fit,80)}});
 MV.addEventListener('wheel',e=>{e.preventDefault();const b=MV.getBoundingClientRect();zoom(e.deltaY<0?1.2:1/1.2,e.clientX-b.left,e.clientY-b.top)},{passive:false});
 const pt=new Map();let d0=0,mv=false,sx=0,sy=0;MV.onpointerdown=e=>{pt.set(e.pointerId,[e.clientX,e.clientY]);sx=e.clientX;sy=e.clientY;mv=false;d0=0};
 MV.onpointermove=e=>{if(!pt.has(e.pointerId))return;const o=pt.get(e.pointerId);pt.set(e.pointerId,[e.clientX,e.clientY]);if(pt.size===1){if(!mv&&Math.hypot(e.clientX-sx,e.clientY-sy)<5)return;if(!mv){mv=true;MV.setPointerCapture(e.pointerId)}x+=e.clientX-o[0];y+=e.clientY-o[1];ap()}else if(pt.size===2){const [a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),bb=MV.getBoundingClientRect();if(d0)zoom(d/d0,(a[0]+b[0])/2-bb.left,(a[1]+b[1])/2-bb.top);d0=d}};
 MV.onpointerup=MV.onpointercancel=e=>{pt.delete(e.pointerId);d0=0};fit();addEventListener('resize',()=>{if(MV.isConnected&&s<=min*1.01)fit()})};


function init(soft){active();$$('[data-mod]').forEach(e=>(e.dataset.mod||'').split(' ').forEach(m=>M[m]&&M[m](e)));if(soft){const ap=$('#app');if(ap.dataset.k)trk('abrir_ficha',{tipo:ap.dataset.k,id:ap.dataset.id});window.trackPage&&trackPage()}}

/* ===== Reproductor integrado: suena al entrar ===== */
const T=[['/musica-01.mp3','Ambient · Monume'],['/musica-02.mp3','Slowed Reverb Dark Trap · IceDavidBeats'],['/musica-03.mp3','Dark 80s Sci-Fi Atmosphere · Universfield']];
const pl=$('#pl'),gate=$('#gate');
const a=new Audio();a.preload='metadata';
let pref=ls.g('mu',null),want=pref!=='0',shuf=ls.g('sh','1')==='1',vol=+ls.g('vo','.45'),q=[],cur=-1,fails=0,pos=0;
let uMute=ls.g('mm','0')==='1',auto=false;a.muted=uMute;a.volume=vol;$('#vo').value=vol;$('#sh').classList.toggle('off',!shuf);
const rnd=n=>Math.floor(Math.random()*n);
function mix(ex){const x=T.map((_,i)=>i).sort(()=>Math.random()-.5);if(ex!==undefined&&x.length>1&&x[0]===ex){const j=1+rnd(x.length-1);[x[0],x[j]]=[x[j],x[0]]}return x}
let last=+ls.g('last','-1'),first=rnd(T.length);if(T.length>1&&first===last)first=(first+1+rnd(T.length-1))%T.length;ls.s('last',first);
function build(start){if(shuf){q=mix(start);q=q.filter(i=>i!==start);q.unshift(start)}else{q=T.map((_,i)=>i);const k=q.indexOf(start);q=q.slice(k).concat(q.slice(0,k))}}
build(first);
function load(){cur=q[pos];a.src=T[cur][0];$('#pn').textContent=T[cur][1]}
function ui(){const on=!a.paused;pl.classList.toggle('on',on);$('#pp').textContent=on?'❚❚':'▶';$('#pp').setAttribute('aria-label',on?'Pausar música':'Reproducir música');const mm=$('#mn');mm.textContent=a.muted?'🔇':'🔊';mm.setAttribute('aria-label',a.muted?'Activar el sonido':'Silenciar la música');mm.title=a.muted?'Activar sonido':'Silenciar';if('mediaSession'in navigator&&cur>=0){navigator.mediaSession.metadata=new MediaMetadata({title:T[cur][1],artist:'Leonida Files'})}}
function play(user){if(!a.src)load();want=true;if(user)ls.s('mu','1');const p=a.play();if(p)p.then(()=>{fails=0;ui()}).catch(()=>{ui()});ui()}
function pause(user){a.pause();if(user){want=false;ls.s('mu','0')}ui()}
function next(d){pos+=d;if(pos>=q.length){q=shuf?mix(cur):T.map((_,i)=>i);pos=0}if(pos<0)pos=q.length-1;load();if(want||!a.paused)a.play().catch(()=>{});ui()}
a.addEventListener('ended',()=>{fails=0;next(1)});
a.addEventListener('error',()=>{fails++;if(fails<T.length)next(1);else{pause();$('#pn').textContent='Música no disponible'}});
a.addEventListener('play',ui);a.addEventListener('pause',ui);
$('#pp').onclick=()=>{const w=a.paused;w?play(true):pause(true);trk('musica',{accion:w?'play':'pausa',cancion:T[cur][1]})};
$('#nx').onclick=()=>{want=true;ls.s('mu','1');next(1);trk('musica',{accion:'siguiente',cancion:T[cur][1]})};
$('#pv').onclick=()=>{want=true;ls.s('mu','1');next(-1)};
$('#sh').onclick=()=>{shuf=!shuf;ls.s('sh',shuf?'1':'0');$('#sh').classList.toggle('off',!shuf);build(cur);pos=0};
$('#vo').oninput=e=>{vol=+e.target.value;a.volume=vol;ls.s('vo',vol)};
function unmute(){auto=false;uMute=false;ls.s('mm','0');a.muted=false;ui()}
$('#mn').onclick=()=>{if(a.muted){unmute();ls.s('mu','1');want=true;if(a.paused)a.play().catch(()=>{})}else{uMute=true;ls.s('mm','1');a.muted=true;ui()}};
load();ui();

/* Los navegadores bloquean el sonido automático. Se intenta al entrar; si lo bloquean,
   la portada muestra una pantalla de entrada (un toque) y el resto de páginas arrancan al primer toque. */
function openGate(){const bg=$('.gbg',gate);bg.style.backgroundImage='url(/galeria-06.webp)';gate.classList.add('on');document.body.classList.add('gated');$('#gin').focus();ss.s('gt','1')}
function closeGate(withMusic){gate.classList.add('out');document.body.classList.remove('gated');setTimeout(()=>{gate.classList.remove('on','out')},700);decided=true;startHero();
 if(withMusic){if(auto||a.muted)unmute();ls.s('mu','1');want=true;if(a.paused)play(true)}else{pause(true)}}
$('#gin').onclick=()=>closeGate(true);$('#gno').onclick=()=>closeGate(false);
function arm(){const f=()=>{removeEventListener('pointerdown',f,true);removeEventListener('keydown',f,true);removeEventListener('touchend',f,true);if(!want||ls.g('mu',null)==='0')return;if(auto)unmute();if(a.paused)play(false)};addEventListener('pointerdown',f,true);addEventListener('keydown',f,true);addEventListener('touchend',f,true)}
/* Alternativa fluida: el navegador permite reproducir en silencio. Se arranca así y el primer toque activa el sonido sin cortar la canción. */
function muted(){if(uMute)return Promise.reject();a.muted=true;auto=true;const t=()=>a.play().then(()=>{ui()});return t().catch(()=>new Promise((ok,no)=>setTimeout(()=>t().then(ok,no),500)))}
if(want&&!isBot){const p=a.play();if(p)p.then(()=>{ui();startHero()}).catch(()=>{
  const fallback=()=>{if(isHome()&&!ss.g('gt')){openGate()}else{arm();toast('Toca la pantalla para activar el sonido');startHero()}};
  muted().then(fallback,()=>{auto=false;a.muted=uMute;ui();fallback()})});else startHero()}else startHero();
init(false);
})();
