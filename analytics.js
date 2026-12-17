/* ============================================================
   GOOGLE ANALYTICS 4: PEGA AQUÍ TU ID DE MEDICIÓN (formato G-XXXXXXXXXX)
   Es el ÚNICO sitio donde hay que ponerlo. Vacío = no se carga nada de Google.
   ============================================================ */
const GA_ID = "G-1N73E09XLG";
(()=>{
if(window.__ga)return;window.__ga=1;
const KEY='ga-consent',ok=()=>/^G-[A-Z0-9]{6,}$/.test(GA_ID);let loaded=false,last={k:'',t:0};
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
window.track=(n,p)=>{if(!loaded)return;const k=n+JSON.stringify(p||{}),t=Date.now();if(k===last.k&&t-last.t<600)return;last={k,t};gtag('event',n,p||{})};
window.trackPage=()=>window.track('page_view',{page_location:location.href,page_title:document.title,page_path:location.pathname+location.hash});
function load(){if(loaded||!ok())return;loaded=true;window['ga-disable-'+GA_ID]=false;
 gtag('consent','update',{analytics_storage:'granted'});
 gtag('js',new Date());gtag('config',GA_ID,{send_page_view:false,anonymize_ip:true,allow_google_signals:false});
 const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.appendChild(s);window.trackPage()}
function stop(){window['ga-disable-'+GA_ID]=true;if(loaded)gtag('consent','update',{analytics_storage:'denied'})}
const st=document.createElement('style');st.textContent='#ck{position:fixed;left:12px;right:12px;bottom:12px;z-index:90;background:#2b1252;color:#fbf4ff;border:1px solid #8a6fc0;border-radius:12px;padding:12px 16px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;font:14px/1.4 system-ui,sans-serif}#ck a{color:#4fe6ff}#ck button{padding:8px 18px;border-radius:30px;border:2px solid #4fe6ff;background:none;color:#fbf4ff;cursor:pointer;font:inherit;font-weight:700}#ck button.y{background:#ff5fa8;border-color:#ff5fa8;color:#1a0b33}#ck span{flex:1 1 260px}';document.head.appendChild(st);
function banner(){if(document.getElementById('ck'))return;const d=document.createElement('div');d.id='ck';d.setAttribute('role','dialog');d.setAttribute('aria-label','Cookies');
 d.innerHTML=ok()?'<span>Usamos Google Analytics para medir visitas, solo si lo aceptas. Los anuncios de Google se gestionan con su propio mensaje de consentimiento. <a href="/legal-cookies.html">Más info</a></span><button class="y" data-a="1">Aceptar</button><button data-a="0">Rechazar</button>':'<span>Esta web no usa cookies de seguimiento. <a href="/legal-cookies.html">Más info</a></span><button class="y" data-a="2">Entendido</button>';
 d.onclick=e=>{const b=e.target.closest('button');if(!b)return;const v=b.dataset.a;if(v==='1'){set(KEY,'granted');load()}else{set(KEY,v==='0'?'denied':'info');if(v==='0')stop()}d.remove();document.body.classList.remove('has-ck')};
 document.body.appendChild(d);document.body.classList.add('has-ck')}
window.cookieSettings=banner;
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;
 if(a.hasAttribute('data-ck')){e.preventDefault();banner();return}
 if(a.hasAttribute('download'))track('descarga',{archivo:a.getAttribute('href')});
 else if(/^mailto:/i.test(a.href))track('contacto_email',{pagina:location.pathname});
 else if(/^https?:/.test(a.href)&&a.host!==location.host)track('clic_externo',{url:a.href});
 else if(a.closest('nav'))track('menu_clic',{destino:a.getAttribute('href')})},true);
const init=()=>{const c=get(KEY);if(ok()&&c==='granted')load();else if(ok()&&c===null)banner()};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
