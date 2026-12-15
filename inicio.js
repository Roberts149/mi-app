;(function(){
var $=function(i){return document.getElementById(i)},vh=$('vHome'),vb=$('vBrowse'),tabs=$('tabs');
if(!vh||!vb||!tabs||$('mini'))return;
var I={home:'M3 11 12 3l9 8M5 10v10h14V10',tv:'M3 7h18v13H3zM8 2l4 5 4-5M10 11l5 3-5 3z',film:'M3 4h18v16H3zM7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4',series:'M6 8h15v12H6zM3 16V4h14',clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l4 2',heart:'M12 20S3 15 3 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9 2.5C21 15 12 20 12 20z',search:'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM15 15l6 6',layers:'M12 3 2 8l10 5 10-5zM2 13l10 5 10-5',add:'M3 6h13M3 11h13M3 16h7M18 13v8M14 17h8',gear:'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',info:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7v.1'};
var T=[['tv','TV en vivo','Todos los canales','live'],['film','Películas','Tu cine en casa','vod'],['series','Series','Temporadas y capítulos','series'],['clock','Continuar viendo','Donde te quedaste','rec'],['heart','Favoritos','Tus preferidos','fav'],['search','Buscar','Encuentra rápido','q'],['layers','Categorías','Por género','cat'],['add','Agregar listas','Carga tus listas','add']];
var N=[['home','Inicio','','ini']].concat(T,[['gear','Listas y ajustes','','set'],['info','Acerca de','','info']]);
var css='#vBrowse.mnu{padding:0;background:radial-gradient(ellipse at 50% 35%,#3f93db,#1c62ad 60%,#0f427d)}#vBrowse.mnu>:not(#mini){display:none!important}#vBrowse:not(.mnu)>#mini{display:none}'+
'#mini{min-height:100vh;color:#fff;font-family:Oswald,"Arial Narrow",sans-serif;padding-top:env(safe-area-inset-top,0px)}'+
'#mini .mh{position:relative;overflow:hidden;min-height:220px;padding:16px 18px 22px;display:flex;flex-direction:column;justify-content:flex-end;background:#1c62ad url(cascada.jpg) right center/cover;border-bottom:4px solid #ffcb45}'+
'#mini .mh:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#0f427d 4%,#0f427daa 45%,#0f427d00 75%)}'+
'#mini .mr{position:absolute;inset:-100px 0 0 45%;opacity:.3;background:repeating-linear-gradient(90deg,#0000 0 13px,#fff 14px,#0000 15px 31px);-webkit-mask:repeating-linear-gradient(180deg,#0000,#000 50px,#0000 100px);animation:mfall .9s linear infinite}@keyframes mfall{to{transform:translateY(100px)}}'+
'#mini .mb{position:relative}#mini h1{margin:0;font-size:clamp(38px,8vw,78px);line-height:.95;color:#ffcb45;text-shadow:0 3px 0 #a8741a,0 5px 10px #0008}#mini h1 span{display:block;font-size:1.3em;color:#fff;text-shadow:0 3px 0 #8fa6c2,0 5px 10px #0008}'+
'#mini .ms{font-family:"Kaushan Script",cursive;color:#fff0b8;font-size:clamp(18px,3vw,28px);text-shadow:0 2px 6px #000a}'+
'#mini .mc{position:absolute;right:14px;top:12px;text-align:right;background:#0f427db0;border:1px solid #ffcb4588;border-radius:14px;padding:6px 14px;font-size:13px}#mini .mc b{display:block;font-size:23px}'+
'#mini .mm{display:grid;gap:16px;padding:16px}#mini nav{order:2;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;background:#0f427d99;border-radius:18px;padding:8px}'+
'#mini button{background:none;color:#fff;border:0;outline:0;font-weight:400}#mini svg{width:1em;height:1em;fill:none;stroke:#ffcb45;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}'+
'#mini nav button{display:flex;align-items:center;gap:10px;padding:7px 12px;border-radius:10px;font-size:14px}#mini nav svg{font-size:20px}'+
'#mini .mg{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-content:start}'+
'#mini .mt{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:136px;padding:12px 8px;border-radius:18px;background:linear-gradient(165deg,#4aa0e6,#1b5fa8 45%,#103f78);box-shadow:inset 0 0 0 2px #ffcb4599,0 8px 18px #06274f88;transition:transform .15s}'+
'#mini .mt svg{font-size:44px;margin-bottom:6px}#mini .mt b{font-size:18px;text-transform:uppercase}#mini .mt small{color:#fff0b8;font-size:13px}'+
'#mini button:focus,#mini button:active{background:linear-gradient(180deg,#fff0b8,#ffcb45 55%,#e0a21f);color:#0d3566}#mini .mt:focus{transform:scale(1.05);box-shadow:0 0 0 3px #fff,0 0 28px #ffcb45}#mini button:focus *,#mini button:active *{color:#0d3566;stroke:#0d3566}'+
'@media(min-width:720px){#mini .mm{grid-template-columns:200px 1fr}#mini nav{order:0;flex-direction:column;flex-wrap:nowrap;justify-content:flex-start;gap:2px}#mini .mg{grid-template-columns:repeat(4,1fr)}#mini .mt{min-height:165px}}'+
'@media(min-width:720px) and (max-height:600px){#mini .mh{min-height:130px;padding-bottom:10px}#mini h1{font-size:36px}#mini .ms{font-size:16px}#mini nav button{padding:2px 10px;font-size:13px}#mini .mt{min-height:112px}#mini .mt svg{font-size:30px}}'+
'@media(max-width:719px){#mini .mc{position:relative;right:auto;top:auto;align-self:flex-end;margin-bottom:10px;font-size:11px;padding:4px 10px}#mini .mc b{font-size:17px}}.src{flex-wrap:wrap}.src .sp{flex:1 1 100%;min-width:0}.src b{overflow-wrap:anywhere}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Oswald:wght@400;600;700&family=Kaushan+Script&display=swap';document.head.appendChild(f);
function ic(k){return '<svg viewBox="0 0 24 24"><path d="'+I[k]+'"/></svg>'}
var m=document.createElement('div');m.id='mini';
m.innerHTML='<div class="mh"><div class="mr"></div><div class="mc"><b></b><span></span></div><div class="mb"><h1>MRCASCADAS<span>IPTV</span></h1><div class="ms">Tu entretenimiento sin límites</div></div></div><div class="mm"><nav>'+
N.map(function(x){return '<button data-a="'+x[3]+'">'+ic(x[0])+'<span>'+x[1]+'</span></button>'}).join('')+'</nav><div class="mg">'+
T.map(function(x){return '<button class="mt" data-a="'+x[3]+'">'+ic(x[0])+'<b>'+x[1]+'</b><small>'+x[2]+'</small></button>'}).join('')+'</div></div>';
vb.insertBefore(m,vb.firstChild);
var inSec=false,fromHome=true;
function first(){var b=m.querySelector('.mt');if(b)b.focus({preventScroll:true})}
function open(){vb.classList.add('mnu');window.scrollTo(0,0);setTimeout(first,80)}
function tab(t){var b=tabs.querySelector('[data-t="'+t+'"]');if(b)b.click()}
function toLists(then){history.back();if(then)setTimeout(then,350)}
function act(a){
if(a==='ini'){first();return}
if(a==='set'){toLists();return}
if(a==='add'){toLists(function(){$('add').click()});return}
if(a==='info'){var t=$('toast');t.textContent='MRCASCADAS IPTV · Tu televisión, a tu manera';t.classList.add('show');setTimeout(function(){t.classList.remove('show')},2600);return}
history.pushState({v:'browse',sec:1},'');inSec=true;vb.classList.remove('mnu');
if(a==='q'){setTimeout(function(){$('q').focus()},100);return}
if(a==='cat'){tab('live');var n=0,iv=setInterval(function(){var c=$('chips').querySelector('button');if(c){c.focus();clearInterval(iv)}else if(++n>40)clearInterval(iv)},250);return}
tab(a);setTimeout(function(){var b=tabs.querySelector('[data-t="'+a+'"]');if(b)b.focus()},150)}
m.addEventListener('click',function(e){var b=e.target.closest('button');if(b)act(b.getAttribute('data-a'))});
var back=$('back');
if(back){var h=document.createElement('button');h.className='s';h.textContent='🏠 Inicio';h.onclick=function(){if(inSec)history.back();else open()};back.parentNode.insertBefore(h,back.nextSibling)}
window.addEventListener('popstate',function(e){var s=e.state;if(!s||s.v!=='browse')return;if(s.sec){inSec=true;vb.classList.remove('mnu')}else if(inSec){inSec=false;open()}});
function sync(){if(!vh.classList.contains('hidden')){fromHome=true;inSec=false;if(vb.classList.contains('mnu'))vb.classList.remove('mnu')}else if(!vb.classList.contains('hidden')&&fromHome){fromHome=false;open()}}
var ob=new MutationObserver(sync);[vh,vb].forEach(function(v){ob.observe(v,{attributes:true,attributeFilter:['class']})});
function reloj(){var d=new Date();m.querySelector('.mc b').textContent=d.toLocaleTimeString('es-MX',{hour:'numeric',minute:'2-digit',hour12:true});m.querySelector('.mc span').textContent=d.toLocaleDateString('es-MX',{weekday:'short',day:'numeric',month:'short',year:'numeric'})}
reloj();setInterval(reloj,10000);sync();
})();
/* Control remoto en el reproductor: OK muestra botones y las flechas se mueven entre ellos */
;(function(){
var $=function(i){return document.getElementById(i)},pl=$('pl'),vp=$('vPlayer');
if(!pl||!vp)return;
var on=false,tm=0;
var st=document.createElement('style');
st.textContent='#pl.xkb .bar{opacity:1!important}#pl.xkb button:focus,#xpin button:focus,.xfoco:focus{outline:4px solid #fff!important;background:#ffcb45!important;color:#111!important;box-shadow:0 0 20px #ffcb45}';
document.head.appendChild(st);
function vis(n){if(!n.getClientRects().length)return false;var c=getComputedStyle(n);return c.visibility!=='hidden'&&c.opacity!=='0'}
function btns(r){return [].filter.call(r.querySelectorAll('button,input,select'),function(n){return n.getClientRects().length&&!n.disabled})}
function panel(){var l=[].slice.call(document.body.children).concat([].slice.call(vp.children),[].slice.call(pl.children));
for(var i=l.length-1;i>=0;i--){var n=l[i];if(n===pl||/^(app|toast|intro)$/.test(n.id)||n.classList.contains('bar')||/SCRIPT|STYLE|VIDEO/.test(n.tagName))continue;if(vis(n)&&btns(n).length)return n}return null}
function off(){on=false;clearTimeout(tm);pl.classList.remove('xkb');pl.classList.remove('show')}
function keep(){on=true;pl.classList.add('xkb');clearTimeout(tm);tm=setTimeout(function(){off();if(document.activeElement&&pl.contains(document.activeElement))document.activeElement.blur()},7000)}
function move(r,d){var a=btns(r),c=document.activeElement;if(a.indexOf(c)<0){var f=r===pl?$('pq'):a[0];if(f)f.focus();return}
var q=c.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,best=null,s=1e9;
a.forEach(function(n){if(n===c)return;var p=n.getBoundingClientRect(),dx=p.left+p.width/2-x,dy=p.top+p.height/2-y,al=dx*d[0]+dy*d[1];if(al<=4)return;var v=al+Math.abs(d[0]?dy:dx)*2.2;if(v<s){s=v;best=n}});
if(best){best.classList.add('xfoco');best.focus();best.scrollIntoView({block:'nearest'})}}
window.addEventListener('keydown',function(e){
if(vp.classList.contains('hidden')||$('intro')||!$('modal').classList.contains('hidden'))return;
var k=e.key,d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[k],ok=k==='Enter'||k===' ',p=panel();
/* OK del control abre el boton amarillo del Rescate */
if((ok||e.keyCode===23)&&!p&&!on&&!e.repeat&&window.MRC_ya&&window.MRC_ya()){e.preventDefault();e.stopImmediatePropagation();return}
if(!d&&!ok)return;
if(!p&&!on&&d)return;
e.preventDefault();e.stopImmediatePropagation();
if(p){if(d)move(p,d);else{var c=document.activeElement;if(p.contains(c))c.click();else move(p,[0,1])}if(on)keep();return}
if(!on){keep();$('pq').focus();return}
keep();
if(d)move(pl,d);else{var b=document.activeElement;if(pl.contains(b)&&b.tagName==='BUTTON')b.click();else $('pq').focus()}
},true);
new MutationObserver(function(){if(vp.classList.contains('hidden'))off()}).observe(vp,{attributes:true,attributeFilter:['class']});
})();
/* Barra de tiempo en películas y series */
;(function(){
var v=document.getElementById('vid'),bar=document.querySelector('#pl .bar.b');
if(!v||!bar||document.getElementById('xtime'))return;
var st=document.createElement('style');
st.textContent='#pl .bar.b{flex-wrap:wrap}#xtime{order:-1;flex:0 0 100%;color:#ffe9a0;font-weight:700;text-align:center;font-size:17px}#xtime i{display:block;height:8px;margin-top:5px;background:#ffffff45;border-radius:8px;overflow:hidden}#xtime s{display:block;height:100%;width:0;background:#ffcb45}#xtime.no{display:none}';
document.head.appendChild(st);
var el=document.createElement('div');el.id='xtime';el.className='no';el.innerHTML='<span></span><i><s></s></i>';bar.appendChild(el);
function f(n){n=Math.max(0,Math.floor(n));var h=Math.floor(n/3600),m=Math.floor(n%3600/60),s=n%60;return(h?h+':'+(m<10?'0':''):'')+m+':'+(s<10?'0':'')+s}
function up(){var d=v.duration,t=v.currentTime,ok=isFinite(d)&&d>0&&/\/(movie|series)\/|\.(mp4|mkv|avi)(\?|$)/i.test(v.currentSrc||'');
el.classList.toggle('no',!ok);if(!ok)return;
el.querySelector('span').textContent='Va: '+f(t)+'  ·  Falta: '+f(d-t)+'  ·  Total: '+f(d);
el.querySelector('s').style.width=Math.min(100,t/d*100)+'%'}
['timeupdate','durationchange','emptied','loadedmetadata'].forEach(function(n){v.addEventListener(n,up)});
})();
/* Ficha de película con datos de TMDB */
;(function(){
var $=function(i){return document.getElementById(i)},LS=window.localStorage,grid=$('grid'),tabs=$('tabs'),add=$('add');
if(!grid||!tabs||!add)return;
function say(s){var t=$('toast');t.textContent=s;t.classList.add('show');clearTimeout(say.k);say.k=setTimeout(function(){t.classList.remove('show')},2800)}
function key(){return LS.getItem('mrc.tmdb')||''}
function api(q,k,tv){var u='https://api.themoviedb.org/3/search/'+(tv?'tv':'movie')+'?language=es-MX&'+q,o={};
if(k.indexOf('eyJ')===0)o.headers={Authorization:'Bearer '+k};else u+='&api_key='+encodeURIComponent(k);
return fetch(u,o).then(function(r){if(!r.ok)throw new Error(r.status===401?'La clave no es válida':'Error '+r.status);return r.json()})}
var kb=document.createElement('button');kb.className='s';
function lab(){kb.textContent='🎬 Clave TMDB: '+(key()?'puesta':'sin poner')}lab();
kb.onclick=function(){var v=prompt('Pega tu clave API de TMDB (déjalo vacío para quitarla)',key());if(v===null)return;v=v.trim();
if(!v){LS.removeItem('mrc.tmdb');lab();say('Clave quitada');return}
say('Comprobando…');api('query=matrix',v).then(function(){LS.setItem('mrc.tmdb',v);lab();say('Clave correcta ✓')}).catch(function(e){say(e.message)})};
add.parentNode.appendChild(kb);
var st=document.createElement('style');
st.textContent='#xficha{position:fixed;inset:0;z-index:45;overflow:auto;padding:24px 4vw;background:linear-gradient(160deg,#1c62ad,#0b2f5c);color:#fff;display:flex;flex-wrap:wrap;gap:20px;align-content:flex-start;justify-content:center}#xficha img{width:min(60vw,260px);max-height:70vh;object-fit:contain;border-radius:14px;border:3px solid #ffcb45}#xficha div{flex:1 1 280px;max-width:640px}#xficha h2{margin:0 0 6px;color:#ffcb45}#xficha p{font-size:16px}#xficha button{margin:6px 8px 6px 0}#xficha button:focus{outline:4px solid #fff;box-shadow:0 0 20px #ffcb45}#xficha small{display:block;margin-top:14px;opacity:.7;font-size:11px}@media(max-width:600px){#xficha{padding-top:14px;gap:10px}#xficha img{width:42vw}#xficha h2{font-size:21px}}';
document.head.appendChild(st);
var box=null,after=null,pass=false,card=null;
function el(t,x,p){var e=document.createElement(t);if(x)e.textContent=x;if(p)p.appendChild(e);return e}
function show(b){card=b;var tv=tabs.querySelector('.on').dataset.t==='series';var name=(b.querySelector('span')||b).textContent.trim(),y=(name.match(/\((19|20)\d\d\)/)||[''])[0].slice(1,5);
var q=name.replace(/\[[^\]]*\]|\([^)]*\)|\|[^|]*\|/g,' ').replace(/\b(4K|UHD|FHD|HD|1080p|720p|LATINO|CASTELLANO|SUBTITULAD[AO])\b/gi,' ').replace(/^\s*[A-Z]{2}\s*[-:]\s*/,'').replace(/\s+/g,' ').trim();
box=el('section');box.id='xficha';var im=el('img',null,box),d=el('div',null,box),h=el('h2',name,d),m=el('b','',d),p=el('p','Buscando información…',d);
im.alt='';var own=b.querySelector('img');if(own)im.src=own.src;else im.style.display='none';
var go=el('button',tv?'▶ Ver episodios':'▶ Reproducir',d),no=el('button','‹ Volver',d);go.type=no.type='button';no.className='s';d.insertBefore(go,p);d.insertBefore(no,p);
el('small','Datos: TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.',d);
go.onclick=function(){after=function(){pass=true;card.click();pass=false};history.back()};no.onclick=function(){history.back()};
document.body.appendChild(box);history.pushState({v:'browse',sec:1,ficha:1},'');go.focus();
var me=box;api('query='+encodeURIComponent(q)+(y?(tv?'&first_air_date_year=':'&year=')+y:''),key(),tv).then(function(r){if(box!==me)return;var f=r.results&&r.results[0];
if(!f){p.textContent='No encontré información de este título.';return}
h.textContent=f.title||f.name;m.textContent=(f.release_date||f.first_air_date||'').slice(0,4)+(f.vote_average?'  ·  ⭐ '+f.vote_average.toFixed(1)+' / 10':'');
p.textContent=f.overview||'Sin sinopsis en español.';if(f.poster_path){im.src='https://image.tmdb.org/t/p/w342'+f.poster_path;im.style.display=''}}).catch(function(e){if(box===me)p.textContent=e.message})}
grid.addEventListener('click',function(e){var b=e.target.closest('.cm'),t=tabs.querySelector('.on');
if(!b||pass||!key()||!t||!/^(vod|series)$/.test(t.dataset.t))return;e.preventDefault();e.stopPropagation();show(b)},true);
window.addEventListener('popstate',function(){if(!box)return;box.remove();box=null;var f=after;after=null;
setTimeout(function(){if(f)f();else if(card)card.focus()},60)});
window.addEventListener('keydown',function(e){if(!box)return;var k=e.key,a=[].slice.call(box.querySelectorAll('button')),i=a.indexOf(document.activeElement);
if(/^Arrow/.test(k)){a[i===0?1:0].focus()}else if(k==='Enter'||k===' '){if(!e.repeat)(a[i]||a[0]).click()}else if(k==='Escape'){history.back()}else return;
e.preventDefault();e.stopImmediatePropagation()},true);
})();
/* Si una película o serie falla, abrir sola el otro reproductor */
;(function(){
var $=function(i){return document.getElementById(i)},pm=$('pm'),v=$('vid'),vp=$('vPlayer'),tm=0;
if(!pm||!v||!vp)return;
function fallo(){return(pm.textContent||'').indexOf('No se pudo reproducir')===0}
new MutationObserver(function(){clearTimeout(tm);if(!fallo())return;
if(!/\/(movie|series)\/|\.(mp4|mkv|avi)(\?|$)/i.test(v.currentSrc||v.src||''))return;
var n=$('pt').textContent,to=$('toast');to.textContent='Abriendo el otro reproductor…';to.classList.add('show');
tm=setTimeout(function(){to.classList.remove('show');var b=$('bvlc');if(b&&fallo()&&!vp.classList.contains('hidden')&&$('pt').textContent===n)b.click()},2500)
}).observe(pm,{childList:true,characterData:true,subtree:true});
})();
/* Carátulas tamaño póster en películas y series */
;(function(){
var g=document.getElementById('grid'),t=document.getElementById('tabs');
if(!g||!t)return;
var st=document.createElement('style');
st.textContent='#grid.xpost{grid-template-columns:repeat(auto-fill,minmax(140px,1fr))}#grid.xpost .cm{padding:0 0 8px;overflow:hidden;justify-content:flex-start}#grid.xpost .cm img{width:100%;height:auto;aspect-ratio:2/3;object-fit:cover;background:#0d0c08}#grid.xpost .cm span{padding:0 6px}';
document.head.appendChild(st);
new MutationObserver(function(){var a=t.querySelector('.on');g.classList.toggle('xpost',!!a&&/^(vod|series)$/.test(a.dataset.t))}).observe(g,{childList:true});
})();/* Recién agregadas primero y episodios vistos */
;(function(){
var LS=window.localStorage,sheet=document.getElementById('sheet'),v=document.getElementById('vid'),ids=[],orig=JSON.parse;
function fecha(x){return +(x.added||x.last_modified)||0}
JSON.parse=function(t,r){var d=orig.call(JSON,t,r);try{
if(Array.isArray(d)&&d[0]&&(d[0].series_id!=null||(d[0].container_extension&&d[0].stream_type!=='live')))d.sort(function(a,b){return fecha(b)-fecha(a)});
else if(d&&d.episodes){ids=[];Object.keys(d.episodes).sort(function(a,b){return a-b}).forEach(function(k){(d.episodes[k]||[]).forEach(function(p){ids.push(String(p.id))})})}
}catch(e){}return d};
if(!sheet||!v)return;
function clave(){return 'mrc.v.'+LS.getItem('mrc.last')}
function vistos(){try{return orig(LS.getItem(clave()))||{}}catch(e){return {}}}
function marcar(id){try{var o=vistos();o[id]=Date.now();LS.setItem(clave(),JSON.stringify(o))}catch(e){}}
v.addEventListener('loadstart',function(){var m=(v.getAttribute('src')||'').match(/\/series\/.*\/(\d+)\.\w+(\?|$)/);if(m)marcar(m[1])});
var st=document.createElement('style');
st.textContent='.ep.xv:before{content:"✓ ";color:#6dff8a;font-weight:900}.ep.xlast{border:3px solid #ffcb45!important;background:#1b5fa8!important;color:#fff!important}.ep.xlast:after{content:"  ◀ Último visto";color:#ffe9a0}';
document.head.appendChild(st);
new MutationObserver(function(){var h=sheet.querySelector('h4'),a=sheet.querySelectorAll('.ep');
if(!h||h.textContent.indexOf('Temporada')!==0||!a.length||a.length!==ids.length||a[0].dataset.x)return;
var o=vistos(),ult=null,t=0;
[].forEach.call(a,function(b,i){var id=ids[i];b.dataset.x=id;b.addEventListener('click',function(){marcar(id)});
if(o[id]){b.classList.add('xv');if(o[id]>t){t=o[id];ult=b}}});
if(ult){ult.classList.add('xlast');setTimeout(function(){ult.focus();ult.scrollIntoView({block:'center'})},100)}
}).observe(sheet,{childList:true});
})();/* Ficha pro (actores y trailer) y aviso de actualizacion */
;(function(){
var LS=window.localStorage,$=function(i){return document.getElementById(i)},of=window.fetch,V=window.MRC_V;
var st=document.createElement('style');
st.textContent='#xficha p.xi{font-size:14px;margin:6px 0;opacity:.9}#xupd{position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:60;background:#0f427d;color:#fff;border:2px solid #ffcb45;border-radius:16px;padding:12px 16px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;max-width:92vw;box-shadow:0 8px 24px #000a}#xupd span{flex:1 1 100%;font-size:13px;opacity:.85}#xupd button{padding:8px 14px;border:0;border-radius:10px;background:#1b5fa8;color:#fff;font-weight:700}#xupd button:focus{outline:4px solid #fff;background:#ffcb45;color:#111}';
document.head.appendChild(st);
function tm(path){var k=LS.getItem('mrc.tmdb')||'',u='https://api.themoviedb.org/3/'+path,o={};
if(k.indexOf('eyJ')===0)o.headers={Authorization:'Bearer '+k};else u+='&api_key='+encodeURIComponent(k);
return of.call(window,u,o).then(function(r){return r.json()})}
function linea(box,ref,t){if(!t)return;var e=document.createElement('p');e.className='xi';e.textContent=t;ref.parentNode.insertBefore(e,ref.nextSibling);return e}
function extra(id,tv){var box=$('xficha');if(!box)return;
tm((tv?'tv/':'movie/')+id+'?language=es-MX&append_to_response=credits,videos&include_video_language=es,en,null').then(function(d){
if(!d||$('xficha')!==box)return;var p=box.querySelector('p'),go=box.querySelector('button');if(!p||!go)return;
var cr=d.credits||{},cast=(cr.cast||[]).slice(0,6).map(function(x){return x.name}).join(', '),
dir=(cr.crew||[]).filter(function(x){return x.job==='Director'}).slice(0,2).map(function(x){return x.name}).join(', '),
rt=tv?(d.episode_run_time||[])[0]:d.runtime,dur=rt?(rt>=60?Math.floor(rt/60)+' h '+(rt%60)+' min':rt+' min'):'',
inf=[(d.genres||[]).map(function(g){return g.name}).join(', '),dur,tv&&d.number_of_seasons?d.number_of_seasons+' temp.':''].filter(Boolean).join('  ·  ');
var r=p;r=linea(box,r,cast?'Con: '+cast:'')||r;r=linea(box,r,dir?'Dirección: '+dir:'')||r;linea(box,p,inf);
var vs=((d.videos||{}).results||[]).filter(function(x){return x.site==='YouTube'}),
v=vs.filter(function(x){return x.type==='Trailer'&&x.iso_639_1==='es'})[0]||vs.filter(function(x){return x.type==='Trailer'})[0]||vs[0];
if(v){var b=document.createElement('button');b.type='button';b.textContent='🎞️ Tráiler';go.parentNode.insertBefore(b,go.nextSibling);b.onclick=function(){location.href='https://www.youtube.com/watch?v='+v.key}}
}).catch(function(){})}
window.fetch=function(u){var p=of.apply(this,arguments);
try{var m=String(u).match(/themoviedb\.org\/3\/search\/(movie|tv)\?/);
if(m)p.then(function(r){return r.clone().json()}).then(function(j){var f=j&&j.results&&j.results[0];if(f)extra(f.id,m[1]==='tv')}).catch(function(){})}catch(e){}
return p};
function aviso(n,u){var d=document.createElement('div');d.id='xupd';
d.innerHTML='<b>🔔 Nueva versión #'+n+'</b><span>Tienes la #'+V+'. En TV usa tu código de Downloader.</span>';
var a=document.createElement('button'),b=document.createElement('button');a.type=b.type='button';a.textContent='⬇ Descargar';b.textContent='Ahora no';
a.onclick=function(){location.href=u};b.onclick=function(){LS.setItem('mrc.skip',n);d.remove()};
d.appendChild(a);d.appendChild(b);document.body.appendChild(d);a.focus()}
function chequeo(){if(Date.now()-(+LS.getItem('mrc.updt')||0)<6*3600000)return;
of.call(window,'https://api.github.com/repos/Roberts149/mi-app/releases/tags/ultima').then(function(r){return r.json()}).then(function(j){
LS.setItem('mrc.updt',Date.now());var m=/v(\d+)/i.exec(j.name||''),n=m?+m[1]:0,a=(j.assets||[])[0];
if(n>V&&a&&n!==+LS.getItem('mrc.skip'))aviso(n,a.browser_download_url)}).catch(function(){})}
if(V){var c=0,vp=$('vPlayer'),iv=setInterval(function(){if(++c>60)return clearInterval(iv);
if($('intro')||(vp&&!vp.classList.contains('hidden')))return;clearInterval(iv);chequeo()},2000)}
})();
/* Continuar viendo en el inicio y control parental con PIN */
;(function(){
var LS=window.localStorage,$=function(i){return document.getElementById(i)},m=$('mini'),vb=$('vBrowse'),add=$('add'),un=false;
function jget(k){try{return JSON.parse(LS.getItem(k))}catch(e){return null}}
function say(s){var t=$('toast');if(!t)return;t.textContent=s;t.classList.add('show');clearTimeout(say.k);say.k=setTimeout(function(){t.classList.remove('show')},2800)}
/* --- Continuar viendo --- */
if(m&&vb){
var st=document.createElement('style');
st.textContent='#mini .xcv{padding:12px 16px 0}#mini .xcv h2{margin:0 0 8px;font-size:18px;color:#ffcb45;text-transform:uppercase}#mini .xrow{display:flex;gap:10px;overflow-x:auto;padding:4px 4px 8px}#mini .xc{flex:0 0 112px;display:flex;flex-direction:column;align-items:stretch;border-radius:12px;padding:0 0 6px;background:#0f427d;box-shadow:inset 0 0 0 2px #ffcb4588;overflow:hidden;text-align:left}#mini .xc img{width:100%;aspect-ratio:2/3;object-fit:cover;background:#0b2f5c}#mini .xc b{font-size:13px;padding:4px 6px 0;font-weight:600;line-height:1.15;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}#mini .xc small{padding:0 6px;color:#fff0b8;font-size:12px}';
document.head.appendChild(st);
function hms(s){var h=Math.floor(s/3600),n=Math.floor(s%3600/60),c=s%60;return(h?h+':'+(n<10?'0':''):'')+n+':'+(c<10?'0':'')+c}
function lista(){var id=LS.getItem('mrc.last'),o=[];if(!id)return o;var r=jget('mrc.r.'+id)||[],p=jget('mrc.p.'+id)||{};
r.forEach(function(x,i){if(x&&x.t!=='live'&&p[x.k]>0&&o.length<8)o.push({x:x,i:i,s:p[x.k]})});return o}
function abre(i){var t=m.querySelector('.mt[data-a="rec"]');if(!t)return;t.click();var c=$('grid').children[i],b=c&&c.querySelector('.cm');if(b)b.click()}
function pinta(){var old=m.querySelector('.xcv');if(old)old.remove();var L=lista();if(!L.length)return;
var d=document.createElement('div');d.className='xcv';d.innerHTML='<h2>▶ Continuar viendo</h2><div class="xrow"></div>';var row=d.lastChild;
L.forEach(function(o){var b=document.createElement('button');b.type='button';b.className='xc';
if(o.x.l){var im=new Image();im.referrerPolicy='no-referrer';im.onerror=function(){im.remove()};im.src=o.x.l;b.appendChild(im)}
var n=document.createElement('b'),s=document.createElement('small');n.textContent=o.x.n;s.textContent='Desde '+hms(o.s);b.appendChild(n);b.appendChild(s);
b.onclick=function(e){e.stopPropagation();abre(o.i)};row.appendChild(b)});
m.insertBefore(d,m.querySelector('.mm'))}
new MutationObserver(function(){if(vb.classList.contains('mnu'))pinta()}).observe(vb,{attributes:true,attributeFilter:['class']});
if(vb.classList.contains('mnu'))pinta()}
/* --- Control parental con PIN --- */
var RX=/adult|xxx|porn|erotic|\bsex(o|y)?\b|\+\s?18|18\s?\+|\+\s?21|21\s?\+|nsfw|hentai|playboy/;
function adulto(n){return RX.test(String(n||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase())}
function hash(s){var h=5381,i;s='mrc'+s;for(i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return String(h)}
function bloqueado(){return !!LS.getItem('mrc.pin')&&!un}
function cacheOp(fn){try{var q=indexedDB.open('mrc',1);q.onupgradeneeded=function(){q.result.createObjectStore('c')};
q.onsuccess=function(){var cu=q.result.transaction('c','readwrite').objectStore('c').openCursor();cu.onsuccess=function(){var c=cu.result;if(!c)return;if(/^s\d+(live|vod|series)$/.test(c.key))fn(c);c.continue()}}}catch(e){}}
function filtraCache(){cacheOp(function(c){var v=c.value,d=v&&v.d;if(!d||!d.c||!d.i)return;var ad={};
d.c=d.c.filter(function(x){if(adulto(x.name)){ad[x.id]=1;return false}return true});d.i=d.i.filter(function(x){return !ad[x.g]});c.update(v)})}
function borraCache(){cacheOp(function(c){c.delete()})}
var pa=Promise.all.bind(Promise);
Promise.all=function(a){return pa(a).then(function(r){try{
if(bloqueado()&&Array.isArray(r)&&r.length===2&&Array.isArray(r[0])&&Array.isArray(r[1])&&r[0][0]&&r[0][0].category_name!==undefined){
var ad={};r[0]=r[0].filter(function(c){if(adulto(c.category_name)){ad[String(c.category_id)]=1;return false}return true});
r[1]=r[1].filter(function(x){return !ad[String(x.category_id)]})}}catch(e){}return r})};
if(LS.getItem('mrc.pin'))filtraCache();
if(add){var pb=document.createElement('button');pb.className='s';
var lab=function(){pb.textContent=!LS.getItem('mrc.pin')?'🔓 Control parental: sin poner':un?'🔓 Control parental: desbloqueado':'🔒 Control parental: activo'};lab();
pb.onclick=function(){var h=LS.getItem('mrc.pin'),p;
if(!h){p=prompt('Crea un PIN de 4 números para ocultar contenido para adultos');if(p===null)return;p=p.trim();
if(!/^\d{4}$/.test(p)){say('El PIN debe tener 4 números');return}LS.setItem('mrc.pin',hash(p));un=false;filtraCache();say('Control parental activado 🔒')}
else if(!un){p=prompt('Escribe tu PIN para desbloquear');if(p===null)return;if(hash(p.trim())!==h){say('PIN incorrecto');return}un=true;borraCache();say('Desbloqueado hasta cerrar la app 🔓')}
else if(confirm('¿Bloquear de nuevo?\nAceptar = bloquear\nCancelar = cambiar o quitar el PIN')){un=false;filtraCache();say('Bloqueado 🔒')}
else{p=prompt('PIN nuevo de 4 números (déjalo vacío para quitar el control parental)');if(p===null)return;p=p.trim();
if(!p){LS.removeItem('mrc.pin');un=false;borraCache();say('Control parental quitado')}
else if(/^\d{4}$/.test(p)){LS.setItem('mrc.pin',hash(p));un=false;filtraCache();say('PIN cambiado y bloqueado 🔒')}else say('El PIN debe tener 4 números')}
lab()};add.parentNode.appendChild(pb)}
})();
/* Temporizador para dormir */
;(function(){
var $=function(i){return document.getElementById(i)},bar=document.querySelector('#pl .bar.t'),vp=$('vPlayer'),v=$('vid');
if(!bar||!vp||!v||$('xsl'))return;
var b=document.createElement('button');b.id='xsl';b.type='button';b.className='s';b.textContent='😴';bar.appendChild(b);
var op=[15,30,60,90],ci=-1,end=0,tm=0,wn=0,tk=0;
function say(s){var t=$('toast');if(!t)return;t.textContent=s;t.classList.add('show');clearTimeout(say.k);say.k=setTimeout(function(){t.classList.remove('show')},3000)}
function stop(){end=0;clearTimeout(tm);clearTimeout(wn);clearInterval(tk);b.textContent='😴'}
function label(){b.textContent='😴 '+Math.max(0,Math.ceil((end-Date.now())/60000))+' min'}
function fire(){if(!end)return;stop();ci=-1;try{v.pause()}catch(e){}say('😴 Buenas noches');var x=$('px');setTimeout(function(){if(x&&!vp.classList.contains('hidden'))x.click()},1200)}
function set(min){stop();end=Date.now()+min*60000;label();
tk=setInterval(function(){if(end&&Date.now()>=end)fire();else if(end)label()},15000);
wn=setTimeout(function(){say('😴 Se apagará en 1 minuto. Toca 😴 para cambiar el tiempo')},Math.max(0,min-1)*60000);
tm=setTimeout(fire,min*60000);say('😴 Se apagará en '+min+' minutos')}
b.onclick=function(){ci++;if(ci>=op.length){ci=-1;stop();say('😴 Temporizador apagado');return}set(op[ci])};
new MutationObserver(function(){if(vp.classList.contains('hidden')&&end){ci=-1;stop()}}).observe(vp,{attributes:true,attributeFilter:['class']});
})();
/* Busqueda general, parecidas y siguiente episodio */
;(function(){
var LS=window.localStorage,$=function(i){return document.getElementById(i)},v=$('vid'),vp=$('vPlayer'),m=$('mini'),sheet=$('sheet'),of2=window.fetch,ids=[],cur=null;
var st=document.createElement('style');
st.textContent='#xficha .xsim{display:inline-block;margin:4px 6px 4px 0;padding:7px 12px;border-radius:10px;background:#0f427d;border:1px solid #ffcb4588;color:#fff;font-size:14px;cursor:pointer}#xnx{position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:46;display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#0f427d;color:#fff;border:2px solid #ffcb45;border-radius:16px;padding:12px 16px;max-width:92vw;box-shadow:0 8px 24px #000a}#xnx span{flex:1 1 100%;font-weight:700}#xnx button{padding:8px 14px;border:0;border-radius:10px;background:#1b5fa8;color:#fff;font-weight:700}#xnx button:focus{outline:4px solid #fff;background:#ffcb45;color:#111}';
document.head.appendChild(st);
function nz(s,k){s=String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();if(!k)s=s.replace(/\[[^\]]*\]|\([^)]*\)|\|[^|]*\|/g,' ');return s.replace(/[^a-z0-9]+/g,' ').trim()}
function leer(cb){var id=LS.getItem('mrc.last');if(!id||!window.indexedDB)return cb({});
try{var q=indexedDB.open('mrc',1);q.onerror=function(){cb({})};q.onsuccess=function(){try{var os=q.result.transaction('c').objectStore('c'),o={},n=0,ok=function(){if(++n===3)cb(o)};
['live','vod','series'].forEach(function(t){var g=os.get(id+t);g.onsuccess=function(){o[t]=g.result&&g.result.d?g.result.d.i:null;ok()};g.onerror=ok})}catch(e){cb({})}}}catch(e){cb({})}}
function llevar(x,tile){var go=function(){var q=$('q');q.value=x.n;q.dispatchEvent(new Event('input',{bubbles:true}));var n=0,iv=setInterval(function(){
var c=[].filter.call($('grid').querySelectorAll('.cm'),function(b){var s=b.querySelector('span');return s&&s.textContent.trim()===String(x.n).trim()})[0];
if(c){clearInterval(iv);c.click()}else if(++n>25)clearInterval(iv)},150)};
if(tile){var t=m&&m.querySelector('.mt[data-a="'+x.t+'"]');if(!t)return;t.click();setTimeout(go,350)}else go()}
/* --- Busqueda general --- */
function bus(){var add=$('add');if(!add)return;add.click();var s=$('sheet');s.textContent='';
s.innerHTML='<h3>🔎 Búsqueda general</h3><input id="xqq" placeholder="Película, serie o canal…" autocomplete="off"><p class="muted" id="xnt">Cargando…</p><div id="xr"></div>';
var D=null,tm=0,inp=$('xqq');
function pinta(){var r=$('xr');if(!r||!D)return;r.textContent='';var q=nz(inp.value,1);if(q.length<2)return;var w=q.split(' '),tot=0;
[['vod','🎬 Películas'],['series','📺 Series'],['live','📡 Canales']].forEach(function(g){var L=D[g[0]];if(!L)return;
var hit=L.filter(function(o){return w.every(function(k){return o.n.indexOf(k)>=0})});if(!hit.length)return;
hit.sort(function(a,b){return(a.n.indexOf(w[0])===0?0:1)-(b.n.indexOf(w[0])===0?0:1)});
var h=document.createElement('h4');h.textContent=g[1]+' ('+hit.length+')';r.appendChild(h);
hit.slice(0,20).forEach(function(o){var b=document.createElement('button');b.type='button';b.className='ep s';b.textContent=o.x.n;
b.onclick=function(){$('modal').click();setTimeout(function(){llevar(o.x,1)},400)};r.appendChild(b)});tot+=hit.length});
if(!tot){var p=document.createElement('p');p.className='muted';p.textContent='Sin resultados.';r.appendChild(p)}}
leer(function(o){D={};var f=[];[['vod','Películas'],['series','Series'],['live','En vivo']].forEach(function(g){D[g[0]]=o[g[0]]?o[g[0]].map(function(x){return{x:x,n:nz(x.n,1)}}):null;if(!D[g[0]])f.push(g[1])});
var t=$('xnt');if(t)t.textContent=f.length?'Aún no cargo: '+f.join(', ')+'. Entra una vez a ese apartado.':'Escribe para buscar en todo.';pinta()});
inp.oninput=function(){clearTimeout(tm);tm=setTimeout(pinta,200)};inp.focus()}
if(m)m.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||b.getAttribute('data-a')!=='q')return;
var l=[];try{l=JSON.parse(LS.getItem('mrc.s')||'[]')}catch(x){}var s=l.filter(function(x){return x.id===LS.getItem('mrc.last')})[0];
if(!s||s.type!=='x')return;e.stopPropagation();bus()},true);
/* --- Parecidas en la ficha --- */
function sim(id,tv){var box=$('xficha');if(!box)return;var k=LS.getItem('mrc.tmdb')||'',u='https://api.themoviedb.org/3/'+(tv?'tv/':'movie/')+id+'/recommendations?language=es-MX&page=1',o={};
if(k.indexOf('eyJ')===0)o.headers={Authorization:'Bearer '+k};else u+='&api_key='+encodeURIComponent(k);
of2.call(window,u,o).then(function(r){return r.json()}).then(function(d){if($('xficha')!==box)return;
leer(function(c){var L=c[tv?'series':'vod'];if(!L||$('xficha')!==box)return;var N=L.map(function(x){return{x:x,n:' '+nz(x.n)+' '}}),out=[],seen={};
(d.results||[]).forEach(function(r){var t=nz(r.title||r.name);if(t.length<4||out.length>=6)return;var f=N.filter(function(o){return o.n.indexOf(' '+t+' ')>=0})[0];if(f&&!seen[f.x.k]){seen[f.x.k]=1;out.push(f.x)}});
var dv=box.querySelector('div');if(!out.length||!dv)return;var w=document.createElement('div'),h=document.createElement('p');h.className='xi';h.textContent='🎯 Parecidas en tu lista:';w.appendChild(h);
out.forEach(function(x){var s=document.createElement('span');s.className='xsim';s.textContent=x.n;s.onclick=function(){history.back();setTimeout(function(){llevar(x,0)},350)};w.appendChild(s)});
dv.insertBefore(w,dv.querySelector('small'))})}).catch(function(){})}
window.fetch=function(u){var p=of2.apply(this,arguments);try{var mm=String(u).match(/themoviedb\.org\/3\/search\/(movie|tv)\?/);
if(mm)p.then(function(r){return r.clone().json()}).then(function(j){var f=j&&j.results&&j.results[0];if(f)sim(f.id,mm[1]==='tv')}).catch(function(){})}catch(e){}return p};
/* --- Siguiente episodio automatico --- */
var op=JSON.parse;JSON.parse=function(t,r){var d=op.call(JSON,t,r);try{if(d&&d.episodes&&!Array.isArray(d)){ids=[];
Object.keys(d.episodes).sort(function(a,b){return a-b}).forEach(function(k){(d.episodes[k]||[]).forEach(function(p){ids.push(String(p.id))})})}}catch(e){}return d};
if(!v||!vp||!sheet)return;
function sid(){var x=(v.getAttribute('src')||'').match(/\/series\/.*\/(\d+)\.\w+(\?|$)/);return x&&x[1]}
sheet.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.ep'))cur=ids.slice()},true);
new MutationObserver(function(){if(vp.classList.contains('hidden')){cur=null;var x=$('xnx');if(x)x.remove()}}).observe(vp,{attributes:true,attributeFilter:['class']});
function cuenta(t0){var d=document.createElement('div'),n=8,s=document.createElement('span'),a=document.createElement('button'),c=document.createElement('button'),iv;d.id='xnx';
a.type=c.type='button';a.textContent='▶ Ahora';c.textContent='Cancelar';d.appendChild(s);d.appendChild(a);d.appendChild(c);document.body.appendChild(d);
function fin(){clearInterval(iv);d.remove()}function pon(){s.textContent='⏭ Siguiente episodio en '+n+' s'}pon();
iv=setInterval(function(){if($('pt').textContent!==t0||vp.classList.contains('hidden')){fin();return}if(--n<=0){fin();$('pn').click()}else pon()},1000);
a.onclick=function(){fin();$('pn').click()};c.onclick=fin;a.focus()}
v.addEventListener('ended',function(){var id=sid();if(!cur||!id)return;var i=cur.indexOf(id);if(i<0||i>=cur.length-1)return;var t0=$('pt').textContent;
setTimeout(function(){if($('pt').textContent!==t0||vp.classList.contains('hidden')||$('xnx'))return;cuenta(t0)},500)});
})();
/* Filas de favoritos y recien agregadas, nombres limpios y marcar vistos a mano */
;(function(){
var LS=window.localStorage,$=function(i){return document.getElementById(i)},m=$('mini'),vb=$('vBrowse'),g=$('grid'),sheet=$('sheet');
var st=document.createElement('style');
st.textContent='.cm span.xo{display:none}#mini .xc img.lg{aspect-ratio:1;object-fit:contain;padding:10px}#mini .xc{flex-basis:104px}';
document.head.appendChild(st);
function jget(k){try{return JSON.parse(LS.getItem(k))}catch(e){return null}}
function say(s){var t=$('toast');if(!t)return;t.textContent=s;t.classList.add('show');clearTimeout(say.k);say.k=setTimeout(function(){t.classList.remove('show')},2500)}
/* --- Nombres limpios --- */
var R1=/^\s*[|\[]?\s*(?:ES|EN|LAT|LATAM|LATINO|MX|FR|PT|BR|CAST|ESP|SUB|VOS|VOSE|4K|HD|FHD|UHD|MULTI)\s*[|\]:\-–]+\s*/,R2=/\[[^\]]*\]/g,
R3=/\((?:4K|UHD|FHD|HD|1080p|720p|LATINO|CASTELLANO|ESPAÑOL|SUBTITULAD[OA]|DUAL|MULTI|VOSE?)[^)]*\)/gi,R4=/\s*\b(?:4K|UHD|FHD|HD|1080p|720p)\s*$/i;
function limpia(s){var o=String(s||'').trim(),t=o,i;for(i=0;i<3&&R1.test(t);i++)t=t.replace(R1,'');
t=t.replace(R2,' ').replace(R3,' ').replace(R4,'').replace(/\s+/g,' ').trim();return t.length>1?t:o}
if(g)new MutationObserver(function(){[].forEach.call(g.querySelectorAll('.cm'),function(b){if(b.querySelector('.xn'))return;var s=b.querySelector('span');if(!s)return;
var o=s.textContent.trim(),t=limpia(o);if(t===o)return;s.classList.add('xo');var n=document.createElement('span');n.className='xn';n.textContent=t;s.parentNode.insertBefore(n,s.nextSibling)})}).observe(g,{childList:true});
/* --- Filas del inicio --- */
function leer(cb){var id=LS.getItem('mrc.last');if(!id||!window.indexedDB)return cb({});
try{var q=indexedDB.open('mrc',1);q.onerror=function(){cb({})};q.onsuccess=function(){try{var os=q.result.transaction('c').objectStore('c'),o={},n=0,ok=function(){if(++n===2)cb(o)};
['vod','series'].forEach(function(t){var r=os.get(id+t);r.onsuccess=function(){o[t]=r.result&&r.result.d?r.result.d.i:null;ok()};r.onerror=ok})}catch(e){cb({})}}}catch(e){cb({})}}
function llevar(x){var t=m.querySelector('.mt[data-a="'+x.t+'"]');if(!t)return;t.click();setTimeout(function(){var q=$('q');q.value=x.n;q.dispatchEvent(new Event('input',{bubbles:true}));var n=0,iv=setInterval(function(){
var c=[].filter.call(g.querySelectorAll('.cm'),function(b){var s=b.querySelector('span');return s&&s.textContent.trim()===String(x.n).trim()})[0];
if(c){clearInterval(iv);c.click()}else if(++n>25)clearInterval(iv)},150)},350)}
function abreTab(t,i){var b=m.querySelector('.mt[data-a="'+t+'"]');if(!b)return;b.click();var c=g.children[i],k=c&&c.querySelector('.cm');if(k)k.click()}
function fila(cls,titulo,L,fn){var d=document.createElement('div');d.className='xcv '+cls;d.innerHTML='<h2></h2><div class="xrow"></div>';d.firstChild.textContent=titulo;var row=d.lastChild;
L.forEach(function(o,i){var b=document.createElement('button');b.type='button';b.className='xc';
if(o.l){var im=new Image();im.referrerPolicy='no-referrer';im.onerror=function(){im.remove()};if(o.t==='live')im.className='lg';im.src=o.l;b.appendChild(im)}
var n=document.createElement('b');n.textContent=limpia(o.n);b.appendChild(n);b.onclick=function(e){e.stopPropagation();fn(o,i)};row.appendChild(b)});
m.insertBefore(d,m.querySelector('.mm'))}
function pinta(){[].forEach.call(m.querySelectorAll('.xfav,.xnew'),function(e){e.remove()});
var f=jget('mrc.f.'+LS.getItem('mrc.last'))||[];if(f.length)fila('xfav','⭐ Mis favoritos',f.slice(0,12),function(o,i){abreTab('fav',i)});
leer(function(c){var v=c.vod||[],s=c.series||[],L=[],i;for(i=0;i<6;i++){if(v[i])L.push(v[i]);if(s[i])L.push(s[i])}
if(!L.length||m.querySelector('.xnew')||!vb.classList.contains('mnu'))return;fila('xnew','🆕 Recién agregadas',L,function(o){llevar(o)})})}
if(m&&vb){new MutationObserver(function(){if(vb.classList.contains('mnu'))pinta()}).observe(vb,{attributes:true,attributeFilter:['class']});if(vb.classList.contains('mnu'))pinta()}
/* --- Marcar visto o no visto con pulsacion larga --- */
if(sheet){var lt=0,lk=0;
function clave(){return 'mrc.v.'+LS.getItem('mrc.last')}
function alterna(b){var id=b.dataset.x,o=jget(clave())||{};
if(o[id]){delete o[id];b.classList.remove('xv');b.classList.remove('xlast');say('Quitado de vistos')}else{o[id]=Date.now();b.classList.add('xv');say('✓ Marcado como visto')}
try{LS.setItem(clave(),JSON.stringify(o))}catch(e){}}
sheet.addEventListener('touchstart',function(e){var b=e.target.closest&&e.target.closest('.ep');if(!b||!b.dataset.x)return;clearTimeout(lt);lt=setTimeout(function(){lk=Date.now();alterna(b)},650)},{passive:true});
['touchend','touchmove','touchcancel'].forEach(function(n){sheet.addEventListener(n,function(){clearTimeout(lt)},{passive:true})});
sheet.addEventListener('contextmenu',function(e){if(e.target.closest&&e.target.closest('.ep'))e.preventDefault()});
window.addEventListener('click',function(e){if(Date.now()-lk<900&&e.target.closest&&e.target.closest('.ep')){e.stopPropagation();e.preventDefault()}},true)}
})();;(function(){
var $=function(i){return document.getElementById(i)},LS=window.localStorage,mini=$('mini'),g=mini&&mini.querySelector('.mg');
if(!g||$('xbtn'))return;
function key(){return LS.getItem('mrc.tmdb')||''}
function say(s){var t=$('toast');if(!t)return;t.textContent=s;t.classList.add('show');setTimeout(function(){t.classList.remove('show')},2800)}
function get(p){var k=key(),u='https://api.themoviedb.org/3/'+p+(p.indexOf('?')<0?'?':'&')+'language=es-MX',o={};
if(k.indexOf('eyJ')===0)o.headers={Authorization:'Bearer '+k};else u+='&api_key='+encodeURIComponent(k);
return fetch(u,o).then(function(r){if(!r.ok)throw new Error(r.status===401?'La clave TMDB no es válida':'Error '+r.status);return r.json()})}
var st=document.createElement('style');
st.textContent='#xestr{position:fixed;inset:0;z-index:46;overflow:auto;padding:calc(12px + env(safe-area-inset-top,0px)) 3vw 24px;background:linear-gradient(160deg,#1c62ad,#0b2f5c);color:#fff;font-family:Oswald,Arial,sans-serif}#xestr .xt{display:flex;align-items:center;gap:12px}#xestr h2{margin:0;color:#ffcb45}#xestr h4{margin:14px 0 4px;color:#fff0b8}#xestr .xr{display:flex;gap:10px;overflow-x:auto;padding:6px 2px 12px}#xestr .xp{flex:0 0 118px;background:#0f427d;border:0;border-radius:12px;color:#fff;font-size:12px;padding:0 0 6px}#xestr .xp img{display:block;width:100%;aspect-ratio:2/3;object-fit:cover;border-radius:12px 12px 0 0;margin-bottom:4px}#xestr .xb{background:#ffcb45;color:#0d3566;border:0;border-radius:10px;padding:8px 14px;font-weight:700}#xestr .xd{background:#0f427dcc;border:2px solid #ffcb45;border-radius:14px;padding:10px 14px;margin-top:10px}#xestr .xd h3{margin:0;color:#ffcb45}#xestr button:focus{outline:4px solid #fff;box-shadow:0 0 18px #ffcb45}';
document.head.appendChild(st);
var bt=document.createElement('button');bt.className='mt';bt.id='xbtn';bt.type='button';
bt.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg><b>Estrenos</b><small>Populares ahora</small>';
g.appendChild(bt);
mini.addEventListener('click',function(e){if(!e.target.closest('#xbtn'))return;e.stopImmediatePropagation();e.stopPropagation();abrir()},true);
var box=null,after=null;
function el(t,x,p,c){var e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;if(p)p.appendChild(e);return e}
function busca(t){var q=mini.querySelector('.mt[data-a="q"]');if(q)q.click();setTimeout(function(){var i=$('q');if(i){i.value=t;i.dispatchEvent(new Event('input',{bubbles:true}))}},300)}
function abrir(){
if(!key()){say('Primero pon tu clave TMDB en Listas y ajustes');return}
if(box)return;
box=el('section','',document.body);box.id='xestr';
var top=el('div','',box,'xt'),v=el('button','‹ Volver',top,'xb');v.type='button';v.onclick=function(){history.back()};
el('h2','Estrenos y populares',top);
var d=el('div','',box,'xd');d.style.display='none';
function ficha(f){d.innerHTML='';d.style.display='';var n=f.title||f.name||'';
el('h3',n,d);el('b',(f.release_date||f.first_air_date||'').slice(0,4)+(f.vote_average?'  ·  ⭐ '+f.vote_average.toFixed(1)+' / 10':''),d);
el('p',f.overview||'Sin sinopsis en español.',d);
var s=el('button','🔎 Buscar en mis listas',d,'xb');s.type='button';s.onclick=function(){after=function(){busca(n)};history.back()};
box.scrollTop=0;s.focus()}
history.pushState({v:'browse',xe:1},'');v.focus();
[['🔥 Películas en tendencia','trending/movie/week'],['🎬 En cines','movie/now_playing?region=MX'],['📺 Series en tendencia','trending/tv/week'],['🆕 Series al aire','tv/on_the_air']].forEach(function(r){
var h=el('h4',r[0],box),row=el('div','',box,'xr');
get(r[1]).then(function(j){(j.results||[]).slice(0,20).forEach(function(f){if(!f.poster_path)return;var p=el('button','',row,'xp');p.type='button';var im=el('img','',p);im.src='https://image.tmdb.org/t/p/w185'+f.poster_path;im.alt='';el('span',f.title||f.name,p);p.onclick=function(){ficha(f)}})}).catch(function(e){h.textContent=r[0]+' — '+e.message})})}
window.addEventListener('popstate',function(){if(!box)return;box.remove();box=null;var f=after;after=null;if(f)setTimeout(f,80)});
window.addEventListener('keydown',function(e){if(box&&e.key==='Escape')history.back()});
})();;(function(){
var $=function(i){return document.getElementById(i)},tv=false;
if(!$('mini')||!$('tabs'))return;
document.addEventListener('click',function(e){
var p=e.target.closest('#xestr .xp');
if(p){var h=p.parentNode.previousElementSibling;tv=!!h&&/Series/.test(h.textContent);return}
var b=e.target.closest('#xestr .xd .xb');
if(!b)return;
e.stopPropagation();e.preventDefault();
var h3=document.querySelector('#xestr .xd h3'),q=(h3?h3.textContent:'').split(/[:(–-]/)[0].trim(),a=tv?'series':'vod';
history.back();
setTimeout(function(){var m=$('mini').querySelector('button[data-a="'+a+'"]');if(m)m.click();
setTimeout(function(){var i=$('q');if(i){i.value=q;i.dispatchEvent(new Event('input',{bubbles:true}));i.focus()}},700)},250)
},true);
})();;(function(){
var LS=window.localStorage,$=function(i){return document.getElementById(i)},m=$('mini'),box=null,DAT=/^mrc\.(f|r|p|v)\./;
if(!m||!m.querySelector('.mb'))return;
function jget(k,d){try{return JSON.parse(LS.getItem(k))||d}catch(e){return d}}
function say(s){var t=$('toast');if(!t)return;t.textContent=s;t.classList.add('show');setTimeout(function(){t.classList.remove('show')},2800)}
function hash(s){var h=5381,i;s='mrc'+s;for(i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return String(h)}
var P=jget('mrc.profs',null);if(!P||!P.length){P=['Principal','Mamá','Niños'];LS.setItem('mrc.profs',JSON.stringify(P))}
var cur=LS.getItem('mrc.prof');if(P.indexOf(cur)<0){cur=P[0];LS.setItem('mrc.prof',cur)}
var st=document.createElement('style');
st.textContent='#xprof{margin-top:8px;align-self:flex-start;padding:6px 14px;border-radius:14px;background:#0f427db0!important;border:1px solid #ffcb4588!important;font-size:15px}#xpf{position:fixed;inset:0;z-index:48;overflow:auto;padding:calc(16px + env(safe-area-inset-top,0px)) 5vw 24px;background:linear-gradient(160deg,#1c62ad,#0b2f5c);color:#fff;font-family:Oswald,Arial,sans-serif;text-align:center}#xpf h2{color:#ffcb45}#xpf button{display:block;width:min(86vw,360px);margin:10px auto;padding:14px;border-radius:14px;border:2px solid #ffcb4588;background:#0f427d;color:#fff;font-size:20px}#xpf button.on{background:#ffcb45;color:#0d3566;font-weight:700}#xpf button:focus{outline:4px solid #fff;box-shadow:0 0 18px #ffcb45}';
document.head.appendChild(st);
var pb=document.createElement('button');pb.id='xprof';pb.type='button';pb.textContent='👤 '+cur+' ▾';m.querySelector('.mb').appendChild(pb);
m.addEventListener('click',function(e){if(!e.target.closest('#xprof'))return;e.stopImmediatePropagation();e.stopPropagation();abrir()},true);
function ir(to){
if(to===cur){history.back();return}
if(to==='Niños'&&!LS.getItem('mrc.pin')){say('Primero crea el PIN en Listas y ajustes');return}
if(cur==='Niños'&&LS.getItem('mrc.pin')){var p=prompt('PIN para salir del perfil Niños');if(p===null)return;if(hash(p.trim())!==LS.getItem('mrc.pin')){say('PIN incorrecto');return}}
var s={},ks=[],i,k;for(i=0;i<LS.length;i++){k=LS.key(i);if(DAT.test(k))ks.push(k)}
ks.forEach(function(k){s[k]=LS.getItem(k)});
LS.setItem('mrc.pd.'+cur,JSON.stringify(s));
ks.forEach(function(k){LS.removeItem(k)});
var n=jget('mrc.pd.'+to,{});Object.keys(n).forEach(function(k){LS.setItem(k,n[k])});
LS.setItem('mrc.prof',to);location.reload()}
function nuevo(){var n=prompt('Nombre del perfil nuevo');if(n===null)return;n=n.trim().slice(0,14);
if(!n||P.indexOf(n)>=0){say('Nombre vacío o repetido');return}P.push(n);LS.setItem('mrc.profs',JSON.stringify(P));lista()}
function lista(){box.textContent='';var h=document.createElement('h2');h.textContent='¿Quién va a ver?';box.appendChild(h);var f=null,b;
P.forEach(function(n){b=document.createElement('button');b.type='button';b.textContent=(n==='Niños'?'🧒 ':'👤 ')+n+(n===cur?'  ✓':'');if(n===cur){b.className='on';f=b}b.onclick=function(){ir(n)};box.appendChild(b)});
b=document.createElement('button');b.type='button';b.textContent='➕ Perfil nuevo';b.onclick=nuevo;box.appendChild(b);
var c=document.createElement('button');c.type='button';c.textContent='‹ Volver';c.onclick=function(){history.back()};box.appendChild(c);(f||c).focus()}
function abrir(){if(box)return;box=document.createElement('section');box.id='xpf';document.body.appendChild(box);history.pushState({v:'browse',xp:1},'');lista()}
window.addEventListener('popstate',function(){if(box){box.remove();box=null}});
window.addEventListener('keydown',function(e){if(box&&e.key==='Escape')history.back()});
})();;(function(){
var LS=window.localStorage,$=function(i){return document.getElementById(i)},sheet=$('sheet'),op=JSON.parse,cur=null;
if(!sheet)return;
var st=document.createElement('style');
st.textContent='.ep.xn{box-shadow:inset 0 0 0 2px #6dff8a!important}';
document.head.appendChild(st);
function say(s){var t=$('toast');if(!t)return;t.textContent=s;t.classList.add('show');clearTimeout(say.k);say.k=setTimeout(function(){t.classList.remove('show')},3500)}
JSON.parse=function(t,r){var d=op.call(JSON,t,r);try{if(d&&d.episodes&&!Array.isArray(d)){var o=[];
Object.keys(d.episodes).sort(function(a,b){return a-b}).forEach(function(k){(d.episodes[k]||[]).forEach(function(p){o.push(String(p.id))})});cur=o}}catch(e){}return d};
function clave(){return 'mrc.ke.'+LS.getItem('mrc.last')+'.'+cur[0]}
function leer(){try{return op.call(JSON,LS.getItem(clave()))}catch(e){return null}}
new MutationObserver(function(){
var h=sheet.querySelector('h4'),a=sheet.querySelectorAll('.ep');
if(!cur||!cur.length||!h||h.textContent.indexOf('Temporada')!==0||a.length!==cur.length||a[0].dataset.nv)return;
var k=clave(),conocidos=leer(),nuevos=0;
[].forEach.call(a,function(b,i){b.dataset.nv=cur[i]});
if(!conocidos){try{LS.setItem(k,JSON.stringify(cur))}catch(e){}say('🔔 Te avisaré si salen episodios nuevos de esta serie');return}
[].forEach.call(a,function(b){if(conocidos.indexOf(b.dataset.nv)<0){nuevos++;b.classList.add('xn');var s=document.createElement('span');s.textContent='🆕 ';b.insertBefore(s,b.firstChild)}});
if(nuevos)say('🆕 '+nuevos+(nuevos>1?' episodios nuevos':' episodio nuevo'))
}).observe(sheet,{childList:true});
sheet.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.ep.xn');if(!b||!cur)return;
var c=leer()||[];if(c.indexOf(b.dataset.nv)<0){c.push(b.dataset.nv);try{LS.setItem(clave(),JSON.stringify(c))}catch(x){}}b.classList.remove('xn')});
})();;(function(){
var $=function(i){return document.getElementById(i)},pt=$('pt'),vp=$('vPlayer'),pl=$('pl'),bar=document.querySelector('#pl .bar.t'),vid=$('vid');
if(!pt||!vp||!pl||!bar||!vid||$('xe2'))return;
var Cap=window.Capacitor,tk=0,cur=null,cache=[],box=null,re=/^(https?:\/\/[^\/]+)\/live\/([^\/]+)\/([^\/]+)\/(\d+)\.(m3u8|ts)/;
function ve(u){var m=re.exec(String(u||''));if(m)cur={s:m[1],u:decodeURIComponent(m[2]),p:decodeURIComponent(m[3]),id:m[4],t:Date.now()}}
var XO=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(m,u){try{ve(u)}catch(e){}return XO.apply(this,arguments)};
var FF=window.fetch;window.fetch=function(u){try{ve(u&&u.url||u)}catch(e){}return FF.apply(this,arguments)};
var st=document.createElement('style');
st.textContent='#xl2{position:fixed;left:0;right:0;bottom:0;z-index:48;max-height:70vh;overflow:auto;background:#0b2f5c;color:#fff;border-top:3px solid #ffcb45;border-radius:18px 18px 0 0;padding:14px 18px 22px}#xl2 h3{margin:0 0 8px;color:#ffcb45}#xl2 p{margin:8px 0;font-size:15px}#xl2 small{display:block;opacity:.75;font-size:13px}#xl2 button:focus{outline:4px solid #fff;box-shadow:0 0 18px #ffcb45}';
document.head.appendChild(st);
var lin=document.createElement('div');lin.id='xe2';lin.style.cssText='flex:1 0 100%;color:#ffe9a0;font-size:14px';bar.appendChild(lin);
var pb=document.createElement('button');pb.type='button';pb.className='s';pb.textContent='📋 Programación';pb.style.display='none';bar.appendChild(pb);
function h(ms){return new Date(ms).toLocaleTimeString('es-MX',{hour:'numeric',minute:'2-digit',hour12:true})}
function b64(s){try{return decodeURIComponent(escape(atob(s)))}catch(e){return s||''}}
function http(u){var H=Cap&&Cap.Plugins&&Cap.Plugins.CapacitorHttp,f=function(){return fetch(u).then(function(r){return r.text()})};
if(!H)return f();return H.get({url:u,responseType:'text',connectTimeout:15000,readTimeout:30000}).then(function(r){return typeof r.data==='string'?r.data:JSON.stringify(r.data)}).catch(function(){return f()})}
function epg(c,cb){http(c.s+'/player_api.php?username='+encodeURIComponent(c.u)+'&password='+encodeURIComponent(c.p)+'&action=get_short_epg&stream_id='+c.id+'&limit=6').then(function(t){var j=JSON.parse(t),L=(j&&j.epg_listings)||[];
cb(L.map(function(p){return{t:b64(p.title),d:b64(p.description),a:(+p.start_timestamp*1000)||Date.parse(String(p.start).replace(' ','T')),z:(+p.stop_timestamp*1000)||Date.parse(String(p.end).replace(' ','T'))}}).filter(function(p){return p.t&&p.z>Date.now()}))}).catch(function(){cb([])})}
function reset(){tk++;cache=[];lin.textContent='';pb.style.display='none'}
function actualiza(){var n=pt.textContent.trim();
if(vp.classList.contains('hidden')){reset();if(box){box.remove();box=null}return}
if(!n)return;reset();var my=tk,t0=Date.now();
setTimeout(function(){if(my!==tk)return;try{ve(vid.currentSrc);ve(vid.src)}catch(e){}
if(!cur||cur.t<t0)return;
pb.style.display='';epg(cur,function(L){if(my!==tk)return;cache=L;
if(L.length)lin.textContent='Ahora: '+L[0].t+' ('+h(L[0].a)+' a '+h(L[0].z)+')'+(L[1]?'  ·  Sigue: '+L[1].t+' '+h(L[1].a):'')})},2500)}
pb.onclick=function(){if(box)return;box=document.createElement('section');box.id='xl2';
var t=document.createElement('h3');t.textContent='📋 '+pt.textContent;box.appendChild(t);
if(!cache.length){var q=document.createElement('p');q.textContent='Este canal no trae guía de programación.';box.appendChild(q)}
cache.forEach(function(x){var p=document.createElement('p');p.textContent=h(x.a)+' – '+h(x.z)+'   '+x.t;
if(x.d){var s=document.createElement('small');s.textContent=x.d.slice(0,140);p.appendChild(s)}box.appendChild(p)});
var c=document.createElement('button');c.type='button';c.className='s';c.textContent='‹ Cerrar';c.onclick=function(){box.remove();box=null};box.appendChild(c);
document.body.appendChild(box);c.focus()};
new MutationObserver(actualiza).observe(pt,{childList:true,characterData:true,subtree:true});
new MutationObserver(actualiza).observe(vp,{attributes:true,attributeFilter:['class']});
})();;(function(){
var $=function(i){return document.getElementById(i)},LS=window.localStorage,pt=$('pt'),vp=$('vPlayer'),bar=document.querySelector('#pl .bar.t'),vid=$('vid');
if(!pt||!vp||!bar||!vid||$('xg3'))return;
var Cap=window.Capacitor,box=null;
var st=document.createElement('style');
st.textContent='#xl3{position:fixed;left:0;right:0;bottom:0;z-index:48;max-height:70vh;overflow:auto;background:#0b2f5c;color:#fff;border-top:3px solid #ffcb45;border-radius:18px 18px 0 0;padding:14px 18px 22px}#xl3 h3{margin:0 0 8px;color:#ffcb45}#xl3 p{margin:8px 0;font-size:15px}#xl3 small{display:block;opacity:.75;font-size:13px}#xl3 button:focus{outline:4px solid #fff;box-shadow:0 0 18px #ffcb45}';
document.head.appendChild(st);
var pb=document.createElement('button');pb.id='xg3';pb.type='button';pb.className='s';pb.textContent='📅 Programa';bar.appendChild(pb);
function nz(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
function h(ms){return new Date(ms).toLocaleTimeString('es-MX',{hour:'numeric',minute:'2-digit',hour12:true})}
function b64(s){try{return decodeURIComponent(escape(atob(s)))}catch(e){return s||''}}
function http(u){var H=Cap&&Cap.Plugins&&Cap.Plugins.CapacitorHttp,f=function(){return fetch(u).then(function(r){return r.text()})};
if(!H)return f();return H.get({url:u,responseType:'text',connectTimeout:15000,readTimeout:30000}).then(function(r){return typeof r.data==='string'?r.data:JSON.stringify(r.data)}).catch(function(){return f()})}
function buscar(n,cb){var id=LS.getItem('mrc.last'),s=null;
try{s=JSON.parse(LS.getItem('mrc.s')||'[]').filter(function(x){return x.id===id})[0]}catch(e){}
if(!s){cb(null,'No encontré la lista abierta.');return}
if(s.type!=='x'){cb(null,'Esta lista no es Xtream, no trae guía.');return}
var m=/\/live\/[^\/]+\/[^\/]+\/(\d+)\./.exec(String(vid.currentSrc||vid.src||''));
if(m){cb({s:s.server,u:s.user,p:s.pass,id:m[1]});return}
try{var q=indexedDB.open('mrc',1);q.onerror=function(){cb(null,'No pude leer la lista guardada.')};
q.onsuccess=function(){try{var g=q.result.transaction('c').objectStore('c').get(id+'live');
g.onerror=function(){cb(null,'No pude leer los canales guardados.')};
g.onsuccess=function(){var d=g.result&&g.result.d,it=d&&d.i&&d.i.filter(function(x){return nz(x.n)===nz(n)})[0];
if(it)cb({s:s.server,u:s.user,p:s.pass,id:it.id});else cb(null,'No encontré el canal «'+n+'» entre tus canales en vivo.')}}catch(e){cb(null,'Error al buscar el canal.')}}}catch(e){cb(null,'Error al buscar el canal.')}}
function epg(c,cb){http(c.s+'/player_api.php?username='+encodeURIComponent(c.u)+'&password='+encodeURIComponent(c.p)+'&action=get_short_epg&stream_id='+c.id+'&limit=8').then(function(t){var j=JSON.parse(t),L=(j&&j.epg_listings)||[];
cb(L.map(function(p){return{t:b64(p.title),d:b64(p.description),a:(+p.start_timestamp*1000)||Date.parse(String(p.start).replace(' ','T')),z:(+p.stop_timestamp*1000)||Date.parse(String(p.end).replace(' ','T'))}}).filter(function(p){return p.t&&p.z>Date.now()}),'')}).catch(function(e){cb([],'No pude pedir la guía ('+(e&&e.message||'error')+').')})}
function paint(n,L){box.textContent='';var a=document.createElement('h3');a.textContent='📅 '+n;box.appendChild(a);
L.forEach(function(x){var p=document.createElement('p');p.textContent=x.t;if(x.s){var s=document.createElement('small');s.textContent=x.s;p.appendChild(s)}box.appendChild(p)});
var c=document.createElement('button');c.type='button';c.className='s';c.textContent='‹ Cerrar';c.onclick=function(){box.remove();box=null};box.appendChild(c);c.focus()}
pb.onclick=function(){if(box){box.remove();box=null;return}
var n=pt.textContent.trim();box=document.createElement('section');box.id='xl3';document.body.appendChild(box);paint(n,[{t:'Buscando…'}]);
buscar(n,function(c,err){if(!box)return;if(!c){paint(n,[{t:err}]);return}
epg(c,function(L,e2){if(!box)return;if(e2){paint(n,[{t:e2}]);return}
if(!L.length){paint(n,[{t:'Tu proveedor no manda programación para este canal.'}]);return}
paint(n,L.map(function(x){return{t:h(x.a)+' – '+h(x.z)+'   '+x.t,s:x.d?x.d.slice(0,140):''}}))})})};
new MutationObserver(function(){if(vp.classList.contains('hidden')&&box){box.remove();box=null}}).observe(vp,{attributes:true,attributeFilter:['class']});
})();;(function(){
var LS=window.localStorage,$=function(i){return document.getElementById(i)},m=$('mini'),lt=0,lk=0;
if(!m)return;
function jget(k){try{return JSON.parse(LS.getItem(k))}catch(e){return null}}
function say(s){var t=$('toast');if(!t)return;t.textContent=s;t.classList.add('show');clearTimeout(say.k);say.k=setTimeout(function(){t.classList.remove('show')},2500)}
var st=document.createElement('style');
st.textContent='#mini .xc{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}';
document.head.appendChild(st);
function fila(){var d=m.querySelectorAll('.xcv');for(var i=0;i<d.length;i++)if(!d[i].classList.contains('xfav')&&!d[i].classList.contains('xnew'))return d[i];return null}
function claves(){var id=LS.getItem('mrc.last'),o=[];if(!id)return o;var r=jget('mrc.r.'+id)||[],p=jget('mrc.p.'+id)||{};
r.forEach(function(x){if(x&&x.t!=='live'&&p[x.k]>0&&o.length<8)o.push(x.k)});return o}
function quita(b){var f=fila();if(!f||!f.contains(b))return;
var bs=[].slice.call(f.querySelectorAll('.xc')),i=bs.indexOf(b),k=claves()[i],id=LS.getItem('mrc.last');
if(k==null||!id)return;
var p=jget('mrc.p.'+id)||{};delete p[k];try{LS.setItem('mrc.p.'+id,JSON.stringify(p))}catch(e){}
b.remove();say('Quitado de Continuar viendo');if(!f.querySelector('.xc'))f.remove()}
m.addEventListener('touchstart',function(e){var b=e.target.closest&&e.target.closest('.xc');if(!b)return;clearTimeout(lt);
lt=setTimeout(function(){lk=Date.now();quita(b)},650)},{passive:true});
['touchend','touchmove','touchcancel'].forEach(function(n){m.addEventListener(n,function(){clearTimeout(lt)},{passive:true})});
m.addEventListener('contextmenu',function(e){if(e.target.closest&&e.target.closest('.xc'))e.preventDefault()});
window.addEventListener('click',function(e){if(Date.now()-lk<900&&e.target.closest&&e.target.closest('.xc')){e.stopPropagation();e.preventDefault()}},true);
})();;(function(){
var LS=window.localStorage,$=function(i){return document.getElementById(i)},m=$('mini'),lt=0,lk=0,x0=0,y0=0;
if(!m)return;
function jget(k){try{return JSON.parse(LS.getItem(k))}catch(e){return null}}
function say(s){var t=$('toast');if(!t)return;t.textContent=s;t.classList.add('show');clearTimeout(say.k);say.k=setTimeout(function(){t.classList.remove('show')},2500)}
var st=document.createElement('style');
st.textContent='#mini .xc img{pointer-events:none;-webkit-user-drag:none}#mini .xc{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}';
document.head.appendChild(st);
function fila(){var d=m.querySelectorAll('.xcv');for(var i=0;i<d.length;i++)if(!d[i].classList.contains('xfav')&&!d[i].classList.contains('xnew'))return d[i];return null}
function claves(){var id=LS.getItem('mrc.last'),o=[];if(!id)return o;var r=jget('mrc.r.'+id)||[],p=jget('mrc.p.'+id)||{};
r.forEach(function(x){if(x&&x.t!=='live'&&p[x.k]>0&&o.length<8)o.push(x.k)});return o}
function quita(b){var f=fila();if(!f||!f.contains(b))return;
var bs=[].slice.call(f.querySelectorAll('.xc')),i=bs.indexOf(b),k=claves()[i],id=LS.getItem('mrc.last');
if(k==null||!id){say('No pude quitarla, ábrela y ciérrala otra vez');return}
var p=jget('mrc.p.'+id)||{};delete p[k];try{LS.setItem('mrc.p.'+id,JSON.stringify(p))}catch(e){}
b.remove();say('Quitado de Continuar viendo');if(!f.querySelector('.xc'))f.remove()}
m.addEventListener('touchstart',function(e){var b=e.target.closest&&e.target.closest('.xc');if(!b)return;
var t=e.touches[0];x0=t.clientX;y0=t.clientY;clearTimeout(lt);lt=setTimeout(function(){lk=Date.now();quita(b)},500)},{passive:true});
m.addEventListener('touchmove',function(e){var t=e.touches[0];if(Math.abs(t.clientX-x0)>14||Math.abs(t.clientY-y0)>14)clearTimeout(lt)},{passive:true});
m.addEventListener('touchend',function(){clearTimeout(lt)},{passive:true});
m.addEventListener('contextmenu',function(e){if(e.target.closest&&e.target.closest('.xc'))e.preventDefault()});
window.addEventListener('click',function(e){if(Date.now()-lk<900&&e.target.closest&&e.target.closest('.xc')){e.stopPropagation();e.preventDefault()}},true);
})();;(function(){
var LS=window.localStorage,$=function(i){return document.getElementById(i)},m=$('mini');
if(!m||$('xq-st'))return;
function jget(k){try{return JSON.parse(LS.getItem(k))}catch(e){return null}}
function say(s){var t=$('toast');if(!t)return;t.textContent=s;t.classList.add('show');clearTimeout(say.k);say.k=setTimeout(function(){t.classList.remove('show')},2500)}
var st=document.createElement('style');st.id='xq-st';
st.textContent='#mini .xc{position:relative}#mini .xq{position:absolute;top:4px;right:4px;width:30px;height:30px;line-height:28px;text-align:center;border-radius:50%;background:#000c;color:#fff;font-size:16px;font-weight:700;border:1px solid #ffcb45}';
document.head.appendChild(st);
function fila(){var d=m.querySelectorAll('.xcv');for(var i=0;i<d.length;i++)if(!d[i].classList.contains('xfav')&&!d[i].classList.contains('xnew'))return d[i];return null}
function claves(){var id=LS.getItem('mrc.last'),o=[];if(!id)return o;var r=jget('mrc.r.'+id)||[],p=jget('mrc.p.'+id)||{};
r.forEach(function(x){if(x&&x.t!=='live'&&p[x.k]>0&&o.length<8)o.push(x.k)});return o}
function quita(b){var f=fila();if(!f||!f.contains(b))return;
var bs=[].slice.call(f.querySelectorAll('.xc')),i=bs.indexOf(b),k=claves()[i],id=LS.getItem('mrc.last');
if(k==null||!id){say('No pude quitarla, ábrela y ciérrala otra vez');return}
var p=jget('mrc.p.'+id)||{};delete p[k];try{LS.setItem('mrc.p.'+id,JSON.stringify(p))}catch(e){}
b.remove();say('Quitado de Continuar viendo');if(!f.querySelector('.xc'))f.remove()}
function marca(){var f=fila();if(!f)return;[].forEach.call(f.querySelectorAll('.xc'),function(b){if(b.querySelector('.xq'))return;var q=document.createElement('span');q.className='xq';q.textContent='✕';b.appendChild(q)})}
new MutationObserver(marca).observe(m,{childList:true,subtree:true});marca();
window.addEventListener('click',function(e){var q=e.target.closest&&e.target.closest('.xq');if(!q)return;e.stopPropagation();e.preventDefault();quita(q.parentNode)},true);
})();;(function(){
var LS=window.localStorage,$=function(i){return document.getElementById(i)},m=$('mini');
function jget(k){try{return JSON.parse(LS.getItem(k))}catch(e){return null}}
document.addEventListener('click',function(e){
if(!e.target.closest||!e.target.closest('#bvlc'))return;
var id=LS.getItem('mrc.last');if(!id)return;
var r=jget('mrc.r.'+id)||[],x=r[0];if(!x||x.t==='live')return;
var p=jget('mrc.p.'+id)||{};if(p[x.k]>0)return;
p[x.k]=1;try{LS.setItem('mrc.p.'+id,JSON.stringify(p))}catch(err){}
},true);
function rotula(){if(!m)return;[].forEach.call(m.querySelectorAll('.xc small'),function(s){if(s.textContent==='Desde 0:01')s.textContent='▶ En VLC'})}
if(m){new MutationObserver(rotula).observe(m,{childList:true,subtree:true});rotula()}
})();;(function(){
var LS=window.localStorage,$=function(i){return document.getElementById(i)},m=$('mini'),KEY='mrc.p.xext';
function jget(k,d){try{return JSON.parse(LS.getItem(k))||d}catch(e){return d}}
function ext(){return jget(KEY,{})}
function save(o){try{LS.setItem(KEY,JSON.stringify(o))}catch(e){}}
function say(s){var t=$('toast');if(!t)return;t.textContent=s;t.classList.add('show');clearTimeout(say.k);say.k=setTimeout(function(){t.classList.remove('show')},7000)}
function fm(n){n=Math.max(0,Math.round(n));var h=Math.floor(n/60),r=n%60;return h?h+' h '+r+' min':r+' min'}
function limpia(n){return String(n||'').replace(/\[[^\]]*\]|\([^)]*\)|\|[^|]*\|/g,' ').replace(/\b(4K|UHD|FHD|HD|1080p|720p|LATINO|CASTELLANO|SUBTITULAD[AO])\b/gi,' ').replace(/^\s*[A-Z]{2}\s*[-:]\s*/,'').replace(/\s+/g,' ').trim()}
function duracion(a,x){var k=LS.getItem('mrc.tmdb');if(!k||a.d)return;
var tv=x.t==='series',y=(String(x.n).match(/\((19|20)\d\d\)/)||[''])[0].slice(1,5);
function call(p){var u='https://api.themoviedb.org/3/'+p,h={};if(k.indexOf('eyJ')===0)h.headers={Authorization:'Bearer '+k};else u+=(p.indexOf('?')<0?'?':'&')+'api_key='+encodeURIComponent(k);return fetch(u,h).then(function(r){return r.json()})}
call('search/'+(tv?'tv':'movie')+'?language=es-MX&query='+encodeURIComponent(limpia(x.n))+(y?(tv?'&first_air_date_year=':'&year=')+y:'')).then(function(r){var f=r.results&&r.results[0];if(!f)return;
return call((tv?'tv/':'movie/')+f.id+'?language=es-MX').then(function(d){var rt=tv?(d.episode_run_time||[])[0]:d.runtime;if(rt){var o=ext();if(o[a.k]){o[a.k].d=rt;save(o)}}})}).catch(function(){})}
document.addEventListener('click',function(e){
if(!e.target.closest||!e.target.closest('#bvlc'))return;
var id=LS.getItem('mrc.last');if(!id)return;
var x=(jget('mrc.r.'+id,[]))[0];if(!x||x.t==='live')return;
var o=ext(),a=o[x.k];if(!a)a=o[x.k]={k:x.k,n:x.n,b:0,d:0,t:0};
if(!a.t)a.t=Date.now();save(o);duracion(a,x)},true);
function vuelve(){var o=ext(),last=null;
Object.keys(o).forEach(function(k){var a=o[k];if(!a.t)return;var s=(Date.now()-a.t)/60000;a.t=0;
if(s<0.5)return;s=Math.min(s,a.d||240);a.b=a.d?Math.min(a.d,a.b+s):a.b+s;last=a});
save(o);
if(last&&last.b>=1)say('⏱ Llevas ~'+fm(last.b)+(last.d?' · Faltan ~'+fm(last.d-last.b):'')+' (aprox.)')}
document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(vuelve,400)});
window.addEventListener('focus',function(){setTimeout(vuelve,400)});
document.addEventListener('resume',function(){setTimeout(vuelve,400)});
function rot(){if(!m)return;var o=ext(),by={};Object.keys(o).forEach(function(k){by[o[k].n]=o[k]});
[].forEach.call(m.querySelectorAll('.xc'),function(c){var s=c.querySelector('small'),b=c.querySelector('b');if(!s||!b)return;var a=by[b.textContent];
if(!a||!(s.textContent==='▶ En VLC'||s.textContent==='Desde 0:01'||s.textContent.indexOf('▶ ~')===0))return;
var t=a.b>=1?(a.d?'▶ ~'+fm(a.b)+' de '+fm(a.d):'▶ ~'+fm(a.b)):'▶ En VLC';if(s.textContent!==t)s.textContent=t})}
if(m){new MutationObserver(rot).observe(m,{childList:true,subtree:true});rot()}
window.addEventListener('click',function(e){var q=e.target.closest&&e.target.closest('.xq');if(!q)return;
var b=q.parentNode&&q.parentNode.querySelector('b');if(!b)return;var n=b.textContent,o=ext();
Object.keys(o).forEach(function(k){if(o[k].n===n)delete o[k]});save(o)},true);
})();
;(function(){
var LS=window.localStorage,$=function(i){return document.getElementById(i)},add=$('add');
if(!add||$('xrep'))return;
var O=[['auto','Automático'],['nova','Nova'],['just','Just Player'],['vlc','VLC'],['exo','Integrado']];
function cur(){var v=LS.getItem('mrc.player')||'auto',i;for(i=0;i<O.length;i++)if(O[i][0]===v)return i;return 0}
function say(s){var t=$('toast');if(!t)return;t.textContent=s;t.classList.add('show');clearTimeout(say.k);say.k=setTimeout(function(){t.classList.remove('show')},3000)}
var b=document.createElement('button');b.id='xrep';b.type='button';b.className='s';
function lab(){b.textContent='📺 Reproductor: '+O[cur()][1]}
b.onclick=function(){var n=(cur()+1)%O.length;try{LS.setItem('mrc.player',O[n][0])}catch(e){}lab();
say('Reproductor: '+O[n][1]+(n===0?' (TV: Nova, Just Player, VLC · cel: VLC)':O[n][0]==='exo'?' (reproductor propio de la app)':' (si no está instalado, usa otro)'))};
lab();add.parentNode.appendChild(b);
})();
;(function(){
var LS=window.localStorage,$=function(i){return document.getElementById(i)},m=$('mini'),Cap=window.Capacitor,C={},tm=0,run=0;
if(!m||$('xah-st'))return;
var st=document.createElement('style');st.id='xah-st';
st.textContent='#mini .xc small.xah{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;line-height:1.15;font-size:11px}';
document.head.appendChild(st);
function jget(k){try{return JSON.parse(LS.getItem(k))}catch(e){return null}}
function nz(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
function h(ms){return new Date(ms).toLocaleTimeString('es-MX',{hour:'numeric',minute:'2-digit',hour12:true})}
function b64(s){try{return decodeURIComponent(escape(atob(s)))}catch(e){return s||''}}
function http(u){var H=Cap&&Cap.Plugins&&Cap.Plugins.CapacitorHttp,f=function(){return fetch(u).then(function(r){return r.text()})};
if(!H)return f();return H.get({url:u,responseType:'text',connectTimeout:15000,readTimeout:30000}).then(function(r){return typeof r.data==='string'?r.data:JSON.stringify(r.data)}).catch(function(){return f()})}
function lee(cb){var id=LS.getItem('mrc.last');if(!id||!window.indexedDB)return cb(null);
try{var q=indexedDB.open('mrc',1);q.onerror=function(){cb(null)};q.onsuccess=function(){try{var g=q.result.transaction('c').objectStore('c').get(id+'live');g.onerror=function(){cb(null)};g.onsuccess=function(){cb(g.result&&g.result.d?g.result.d.i:null)}}catch(e){cb(null)}}}catch(e){cb(null)}}
function pon(c,txt){var s=c.querySelector('small.xah');if(!s){s=document.createElement('small');s.className='xah';c.appendChild(s)}s.textContent=txt}
function ahora(){var id=LS.getItem('mrc.last'),S=(jget('mrc.s')||[]).filter(function(x){return x.id===id})[0];
if(!S||S.type!=='x')return;
var row=m.querySelector('.xfav .xrow');if(!row||row.dataset.ah)return;row.dataset.ah='1';
var F=(jget('mrc.f.'+id)||[]).slice(0,12),cards=[].slice.call(row.querySelectorAll('.xc')),n=++run;
lee(function(L){var q=[];
F.forEach(function(it,i){if(!it||it.t!=='live'||!cards[i])return;
var f=L&&(L.filter(function(o){return it.k!=null&&o.k===it.k})[0]||L.filter(function(o){return nz(o.n)===nz(it.n)})[0]),sid=it.id||(f&&f.id);
if(!sid)return;var c=C[sid];if(c&&Date.now()-c.t<180000){if(c.x)pon(cards[i],c.x);return}
q.push({c:cards[i],sid:sid})});
(function sig(){if(n!==run||!q.length)return;var o=q.shift();
http(S.server+'/player_api.php?username='+encodeURIComponent(S.user)+'&password='+encodeURIComponent(S.pass)+'&action=get_short_epg&stream_id='+o.sid+'&limit=2').then(function(t){
var j=JSON.parse(t),A=((j&&j.epg_listings)||[]).map(function(p){return{t:b64(p.title),a:(+p.start_timestamp*1000)||Date.parse(String(p.start).replace(' ','T')),z:(+p.stop_timestamp*1000)||Date.parse(String(p.end).replace(' ','T'))}}).filter(function(p){return p.t&&p.z>Date.now()}),p=A[0],x='';
if(p)x=(p.a<=Date.now()?'Ahora: ':'Sigue: ')+p.t+' · hasta '+h(p.z);
C[o.sid]={t:Date.now(),x:x};if(x)pon(o.c,x)}).catch(function(){C[o.sid]={t:Date.now(),x:''}}).then(function(){setTimeout(sig,200)})})()})}
new MutationObserver(function(){clearTimeout(tm);tm=setTimeout(ahora,400)}).observe(m,{childList:true,subtree:true});
ahora();
})();
;(function(){
var LS=window.localStorage;
function jget(k,d){try{return JSON.parse(LS.getItem(k))||d}catch(e){return d}}
document.addEventListener('click',function(e){
if(!e.target.closest||!e.target.closest('#bvlc'))return;
try{
LS.removeItem('mrc.xpos');
var id=LS.getItem('mrc.last');if(!id)return;
var x=(jget('mrc.r.'+id,[]))[0];if(!x||x.t==='live')return;
var a=jget('mrc.p.xext',{})[x.k];
if(!a||a.b<2||(a.d&&a.b>=a.d-3))return;
LS.setItem('mrc.xpos',String(Math.max(0,Math.round((a.b*60-15)*1000))));
}catch(err){}
},true);
})();
;(function(){
var LS=window.localStorage,$=function(i){return document.getElementById(i)},m=$('mini'),g=m&&m.querySelector('.mg'),box=null,after=null,M={};
if(!g||$('xmx-st'))return;
var st=document.createElement('style');st.id='xmx-st';
st.textContent='#xmx{position:fixed;inset:0;z-index:46;overflow:auto;padding:calc(12px + env(safe-area-inset-top,0px)) 4vw 28px;background:linear-gradient(160deg,#1c62ad,#0b2f5c);color:#fff;font-family:Oswald,Arial,sans-serif}#xmx .xt{display:flex;align-items:center;gap:12px}#xmx h2{margin:0;color:#ffcb45}#xmx h4{margin:16px 0 6px;color:#fff0b8}#xmx .xi{font-size:16px;margin:10px 0}#xmx .xb{background:#ffcb45;color:#0d3566;border:0;border-radius:10px;padding:10px 16px;font-weight:700;font-size:16px;margin:4px 6px 4px 0}#xmx .xg{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:10px}#xmx .xg2{display:flex;flex-wrap:wrap}#xmx .xp{background:#0f427d;border:0;border-radius:12px;color:#fff;font-size:12px;padding:0 0 6px}#xmx .xp img{display:block;width:100%;aspect-ratio:2/3;object-fit:cover;border-radius:12px 12px 0 0;margin-bottom:4px;background:#0b2f5c}#xmx .xd{background:#0f427dcc;border:2px solid #ffcb45;border-radius:14px;padding:12px 14px;margin-top:12px}#xmx .xd h3{margin:8px 0 2px;color:#ffcb45}#xmx .xim{width:min(46vw,200px);border-radius:12px;border:3px solid #ffcb45}#xmx .xbig{text-align:center;margin:14px 0}#xmx .xbig span{display:block;font-size:44px;font-weight:700;color:#ffcb45}#xmx .xrk{margin:6px 0;padding:6px 8px;background:#0f427d;border-radius:10px}#xmx .xrk i{display:block;height:6px;border-radius:6px;background:#ffcb45;margin-top:4px}#xmx button:focus{outline:4px solid #fff;box-shadow:0 0 18px #ffcb45}';
document.head.appendChild(st);
function key(){return LS.getItem('mrc.tmdb')||''}
function jget(k,d){try{return JSON.parse(LS.getItem(k))||d}catch(e){return d}}
function say(s){var t=$('toast');if(!t)return;t.textContent=s;t.classList.add('show');clearTimeout(say.k);say.k=setTimeout(function(){t.classList.remove('show')},3000)}
function el(t,x,p,c){var e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;if(p)p.appendChild(e);return e}
function fm(n){n=Math.round(n);var h=Math.floor(n/60);return h?h+' h '+(n%60)+' min':n+' min'}
var PRE=/^\s*(?:es|en|lat|latam|latino|mx|fr|pt|br|cast|esp|sub|vos|vose|4k|hd|fhd|uhd|multi)\s*[-:|]\s*/,TAG=/\[[^\]]*\]|\([^)]*\)|\|[^|]*\|/g,CAL=/\b(?:4k|uhd|fhd|hd|1080p|720p|latino|castellano|dual|multi)\b/g;
function lim(s){var t=String(s||'').replace(TAG,' ').replace(PRE,'').replace(/\s+/g,' ').trim();return t||String(s||'')}
function nz(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(TAG,' ').replace(PRE,'').replace(CAL,' ').replace(/[^a-z0-9]+/g,' ').trim()}
function leer(cb){var id=LS.getItem('mrc.last');if(!id||!window.indexedDB)return cb({});
try{var q=indexedDB.open('mrc',1);q.onerror=function(){cb({})};q.onsuccess=function(){try{var os=q.result.transaction('c').objectStore('c'),o={},n=0,ok=function(){if(++n===2)cb(o)};
['vod','series'].forEach(function(t){var r=os.get(id+t);r.onsuccess=function(){o[t]=r.result&&r.result.d?r.result.d.i:null;ok()};r.onerror=ok})}catch(e){cb({})}}}catch(e){cb({})}}
function get(p){var k=key(),u='https://api.themoviedb.org/3/'+p+(p.indexOf('?')<0?'?':'&')+'language=es-MX',o={};
if(k.indexOf('eyJ')===0)o.headers={Authorization:'Bearer '+k};else u+='&api_key='+encodeURIComponent(k);
return fetch(u,o).then(function(r){if(!r.ok)throw new Error(r.status===401?'La clave TMDB no es válida':'Error '+r.status);return r.json()})}
function indice(L){return(L||[]).map(function(x){return{x:x,n:nz(x.n)}})}
function busca(I,r){var ts=[r.title,r.original_title,r.name,r.original_name].map(nz).filter(function(t){return t.length>=3}),j,f;
for(j=0;j<ts.length;j++){f=I.filter(function(o){return o.n===ts[j]})[0];if(f)return f.x}return null}
function abrirT(x){var t=m.querySelector('.mt[data-a="'+x.t+'"]');if(!t)return;t.click();setTimeout(function(){var q=$('q');q.value=x.n;q.dispatchEvent(new Event('input',{bubbles:true}));var n=0,iv=setInterval(function(){
var c=[].filter.call($('grid').querySelectorAll('.cm'),function(b){var s=b.querySelector('span');return s&&s.textContent.trim()===String(x.n).trim()})[0];
if(c){clearInterval(iv);c.click()}else if(++n>25)clearInterval(iv)},150)},350)}
function panel(tit,fn){if(box)return;box=el('section','',document.body);box.id='xmx';
var top=el('div','',box,'xt'),v=el('button','‹ Volver',top,'xb');v.type='button';v.onclick=function(){history.back()};el('h2',tit,top);
var body=el('div','',box);history.pushState({v:'browse',xe:1},'');v.focus();fn(body)}
function ir(x){after=function(){abrirT(x)};history.back()}
window.addEventListener('popstate',function(){if(!box)return;box.remove();box=null;var f=after;after=null;if(f)setTimeout(f,80)});
window.addEventListener('keydown',function(e){if(box&&e.key==='Escape')history.back()});
/* --- Tendencia en tu lista --- */
function tend(){if(!key()){say('Primero pon tu clave TMDB en Listas y ajustes');return}
panel('🔥 Tendencia en tu lista',function(b){var p=el('p','Buscando…',b,'xi');
leer(function(c){if(!c.vod&&!c.series){p.textContent='Entra primero a Películas o Series para cargar tu lista.';return}
var I={vod:indice(c.vod),series:indice(c.series)};
Promise.all([get('trending/movie/week'),get('movie/popular'),get('trending/tv/week'),get('tv/popular')]).then(function(R){
var out=[],seen={};[['vod',R[0]],['vod',R[1]],['series',R[2]],['series',R[3]]].forEach(function(a){((a[1]||{}).results||[]).forEach(function(r){var x=busca(I[a[0]],r),k=x&&(x.k||x.n);if(x&&!seen[k]){seen[k]=1;out.push({x:x,r:r})}})});
if(!out.length){p.textContent='No encontré en tu lista lo que es tendencia ahora.';return}
p.textContent=out.length+' de lo más popular ya están en tu lista:';
var gr=el('div','',b,'xg');out.slice(0,24).forEach(function(o){var t=el('button','',gr,'xp');t.type='button';
var im=el('img','',t),u=o.r.poster_path?'https://image.tmdb.org/t/p/w185'+o.r.poster_path:o.x.l;im.referrerPolicy='no-referrer';if(u)im.src=u;im.alt='';
el('span',o.r.title||o.r.name,t);t.onclick=function(){ir(o.x)}})}).catch(function(e){p.textContent=e.message})})})}
/* --- Sorpréndeme --- */
var MO=[['😂 Comedia',35],['💥 Acción',28],['👨‍👩‍👧 Familia',10751],['😱 Terror',27],['💘 Romance',10749]];
function mostrar(gid,out){var s=M[gid];out.textContent='';
if(!s||!s.a.length){el('p','No encontré películas de ese ánimo en tu lista.',out,'xi');return}
var o=s.a[s.i%s.a.length],r=o.r,d=el('div','',out,'xd');s.i++;
if(r.poster_path){var im=el('img','',d,'xim');im.src='https://image.tmdb.org/t/p/w342'+r.poster_path;im.alt=''}
el('h3',r.title,d);el('b',(r.release_date||'').slice(0,4)+(r.vote_average?'  ·  ⭐ '+r.vote_average.toFixed(1)+' / 10':''),d);
el('p',r.overview||'Sin sinopsis en español.',d);
var v=el('button','▶ Ver esta',d,'xb'),n=el('button','🎲 Otra',d,'xb');v.type=n.type='button';v.onclick=function(){ir(o.x)};n.onclick=function(){mostrar(gid,out)};v.focus()}
function elige(gid,out){out.textContent='';var p=el('p','Buscando en tu lista…',out,'xi');
if(M[gid]){mostrar(gid,out);return}
leer(function(c){if(!c.vod){p.textContent='Entra primero a Películas para cargar tu lista.';return}
var I=indice(c.vod),ps=[1,2,3,4,5].map(function(n){return get('discover/movie?with_genres='+gid+'&sort_by=popularity.desc&vote_count.gte=300&vote_average.gte=6.5&page='+n)});
Promise.all(ps).then(function(R){var all=[],seen={},i,j,t;
R.forEach(function(q){(q.results||[]).forEach(function(r){var x=busca(I,r),k=x&&(x.k||x.n);if(x&&!seen[k]){seen[k]=1;all.push({x:x,r:r})}})});
for(i=all.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));t=all[i];all[i]=all[j];all[j]=t}
M[gid]={a:all,i:0};mostrar(gid,out)}).catch(function(e){p.textContent=e.message})})}
function sorp(){if(!key()){say('Primero pon tu clave TMDB en Listas y ajustes');return}
panel('🎲 Sorpréndeme',function(b){var kids=LS.getItem('mrc.prof')==='Niños',mo=MO.filter(function(x){return !kids||x[1]===35||x[1]===10751});
el('p','¿Qué ánimo traes?',b,'xi');var row=el('div','',b,'xg2'),out=el('div','',b);
mo.forEach(function(x){var t=el('button',x[0],row,'xb');t.type='button';t.onclick=function(){elige(x[1],out)}})})}
/* --- Mi resumen --- */
function resumen(){panel('🎁 Mi resumen MRCASCADAS',function(b){
var E=jget('mrc.p.xext',{}),A=Object.keys(E).map(function(k){return E[k]}).filter(function(a){return a&&a.b>=1}).sort(function(a,c){return c.b-a.b}),
tot=A.reduce(function(s,a){return s+a.b},0),id=LS.getItem('mrc.last'),V=Object.keys(jget('mrc.v.'+id,{})).length,
F=jget('mrc.f.'+id,[]).filter(function(x){return x&&x.t==='live'}).slice(0,5).map(function(x){return lim(x.n)});
if(!A.length&&!V&&!F.length){el('p','Aún no hay datos. Mira algo con el reproductor y vuelve aquí.',b,'xi');return}
var tx='🎁 Mi resumen MRCASCADAS IPTV\n';
if(A.length){var big=el('div','',b,'xbig');el('span',fm(tot),big);el('small','viendo con el reproductor (desde la 1.81)',big);tx+='⏱ '+fm(tot)+' viendo\n';
el('h4','🏆 Tus más vistos',b);var mx=A[0].b;
A.slice(0,5).forEach(function(a,i){var r=el('div','',b,'xrk');el('span',(i+1)+'. '+lim(a.n)+'  ·  '+fm(a.b),r);el('i','',r).style.width=Math.max(8,a.b/mx*100)+'%';tx+=(i+1)+'. '+lim(a.n)+'\n'})}
if(V){el('h4','📺 Episodios vistos',b);el('p',String(V),b,'xi');tx+='📺 '+V+' episodios vistos\n'}
if(F.length){el('h4','⭐ Tus canales favoritos',b);el('p',F.join(' · '),b,'xi');tx+='⭐ '+F.join(', ')+'\n'}
var s=el('button','📤 Compartir',b,'xb');s.type='button';
s.onclick=function(){if(navigator.share){navigator.share({text:tx}).catch(function(){})}else if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(tx).then(function(){say('Resumen copiado')},function(){say('No se pudo copiar')})}else say('No se pudo compartir')}})}
/* --- Botones del inicio --- */
[['xb1','🔥','Tendencias','En tu lista'],['xb2','🎲','Sorpréndeme','Según tu ánimo'],['xb3','🎁','Mi resumen','Tu tiempo viendo']].forEach(function(a){
var e=el('button','',g,'mt');e.id=a[0];e.type='button';var i=el('span',a[1],e);i.style.cssText='font-size:40px;line-height:1.1;margin-bottom:6px';el('b',a[2],e);el('small',a[3],e)});
m.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#xb1,#xb2,#xb3');if(!b)return;e.stopImmediatePropagation();e.stopPropagation();({xb1:tend,xb2:sorp,xb3:resumen})[b.id]()},true);
})();
;(function(){
var LS=window.localStorage,$=function(i){return document.getElementById(i)};
if($('xlp-st'))return;
var st=document.createElement('style');st.id='xlp-st';
st.textContent='#xmx .xt .xb{padding:6px 12px!important;font-size:15px!important;min-height:0!important;width:auto!important;white-space:nowrap;line-height:1.2}#xmx .xt h2{font-size:22px}#xmx .xcan{white-space:pre-line;font-size:17px;line-height:1.5;margin:6px 0}';
document.head.appendChild(st);
function jget(k,d){try{return JSON.parse(LS.getItem(k))||d}catch(e){return d}}
function limp(s){var t=String(s||'').replace(/\[[^\]]*\]|\([^)]*\)/g,' '),i;
for(i=0;i<2;i++)t=t.replace(/^\s*[^|]{1,22}\|\s*/,'');
t=t.replace(/\b(?:HD|FHD|UHD|4K|SD|CASTELLANO|LATINO|DUAL)\b/gi,' ').replace(/\s+/g,' ').trim();return t||String(s||'').trim()}
function limpia(box){var id=LS.getItem('mrc.last');
[].forEach.call(box.querySelectorAll('.xrk span'),function(s){s.textContent=s.textContent.replace(/\s+(?:CASTELLANO|LATINO|SUBTITULAD[AO]|DUAL)\b/gi,'')});
var h=[].slice.call(box.querySelectorAll('h4')).filter(function(x){return x.textContent.indexOf('canales favoritos')>=0})[0],p=h&&h.nextElementSibling;
if(!p)return;
var F=jget('mrc.f.'+id,[]).filter(function(x){return x&&x.t==='live'}).slice(0,5).map(function(x){return limp(x.n)});
if(F.length){p.className='xcan';p.textContent=F.join('\n')}}
new MutationObserver(function(){var b=$('xmx');if(!b||b.dataset.lp)return;b.dataset.lp='1';limpia(b)}).observe(document.body,{childList:true});
})();
;(function(){
var LS=window.localStorage,$=function(i){return document.getElementById(i)},box=null;
if($('xhi-st'))return;
var st=document.createElement('style');st.id='xhi-st';
st.textContent='#xhi{position:fixed;inset:0;z-index:47;overflow:auto;padding:calc(16px + env(safe-area-inset-top,0px)) 5vw 28px;background:linear-gradient(160deg,#1c62ad,#0b2f5c);color:#fff;font-family:Oswald,Arial,sans-serif}#xhi h2{margin:0 0 6px;color:#ffcb45;font-size:28px}#xhi .xs{font-size:17px;margin:8px 0 14px;line-height:1.4}#xhi .xk{background:#0f427dcc;border:2px solid #ffcb4588;border-radius:14px;padding:10px 14px;margin:10px 0}#xhi .xk b{display:block;color:#ffcb45;font-size:20px;margin-bottom:2px}#xhi .xk span{font-size:16px;line-height:1.4}#xhi .xo{display:block;width:100%;max-width:420px;margin:10px auto;padding:14px;border:0;border-radius:14px;background:#ffcb45;color:#0d3566;font-size:19px;font-weight:700}#xhi .xo.xg{background:#0f427d;color:#fff;border:2px solid #ffcb4588}#xhi button:focus{outline:4px solid #fff;box-shadow:0 0 18px #ffcb45}';
document.head.appendChild(st);
function jget(k,d){try{return JSON.parse(LS.getItem(k))||d}catch(e){return d}}
function el(t,x,p,c){var e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;if(p)p.appendChild(e);return e}
function cerrar(){if(box){box.remove();box=null}try{LS.setItem('mrc.hi','1')}catch(e){}}
function mostrar(){if(box)return;
box=el('section','',document.body);box.id='xhi';
el('h2','👋 ¡Bienvenido a MRCASCADAS IPTV!',box);
el('p','Tu entretenimiento sin límites. Para empezar, sigue estos pasos:',box,'xs');
[['1️⃣ Agrega tu lista','Necesitas una lista IPTV de tu proveedor (Xtream o M3U). Toca "Agregar mi lista" y escribe los datos que te dio.'],
['2️⃣ Instala un reproductor','Para películas y series: en la TV instala Nova Video Player (o Just Player) y en el celular VLC. Los canales en vivo se ven dentro de la app.'],
['3️⃣ Clave TMDB (opcional)','Activa sinopsis, pósters, Tendencias y Sorpréndeme. Es gratis: crea una cuenta en themoviedb.org, ve a Ajustes, API, y pega tu clave en Listas y ajustes, 🎬 Clave TMDB.'],
['4️⃣ Hazla tuya','Perfiles, control parental con PIN, favoritos y tu resumen. Cambia el reproductor en 📺 Reproductor.']].forEach(function(s){var c=el('div','',box,'xk');el('b',s[0],c);el('span',s[1],c)});
el('p','Tu lista es personal: no la compartas, porque tu proveedor puede limitar cuántos aparatos la usan a la vez.',box,'xs');
var a=el('button','➕ Agregar mi lista',box,'xo'),t=el('button','🎬 Abrir TMDB',box,'xo xg'),k=el('button','Entendido',box,'xo xg');
a.type=t.type=k.type='button';
a.onclick=function(){cerrar();var b=$('add');if(b)setTimeout(function(){b.click()},150)};
t.onclick=function(){location.href='https://www.themoviedb.org/settings/api'};
k.onclick=cerrar;a.focus()}
window.addEventListener('keydown',function(e){if(box&&e.key==='Escape')cerrar()});
var ad=$('add');
if(ad&&ad.parentNode){var g=el('button','👋 Guía de inicio',ad.parentNode,'s');g.id='xhg';g.type='button';g.onclick=mostrar}
var l=jget('mrc.s',[]);
if(!LS.getItem('mrc.hi')&&!(Array.isArray(l)&&l.length)){var n=0,iv=setInterval(function(){if(++n>40){clearInterval(iv);return}if($('intro'))return;clearInterval(iv);setTimeout(mostrar,500)},500)}
})();
;(function(){
var LS=window.localStorage,$=function(i){return document.getElementById(i)},m=$('mini'),vb=$('vBrowse'),g=m&&m.querySelector('.mg'),box=null,after=null;
if(!g||$('xpm-st'))return;
var st=document.createElement('style');st.id='xpm-st';
st.textContent='.xhide{display:none!important}#xpm{position:fixed;inset:0;z-index:46;overflow:auto;padding:calc(12px + env(safe-area-inset-top,0px)) 4vw 28px;background:linear-gradient(160deg,#1c62ad,#0b2f5c);color:#fff;font-family:Oswald,Arial,sans-serif}#xpm .xt{display:flex;align-items:center;gap:12px}#xpm h2{margin:0;color:#ffcb45;font-size:22px}#xpm .xi{font-size:16px;margin:10px 0}#xpm .xb{background:#ffcb45;color:#0d3566;border:0;border-radius:10px;padding:8px 14px;font-weight:700;font-size:15px;margin:4px 6px 4px 0;white-space:nowrap}#xpm .xb.g{background:#0f427d;color:#fff;border:1px solid #ffcb4588}#xpm .xw{display:flex;flex-wrap:wrap}#xpm .xr{display:flex;align-items:center;gap:6px;margin:6px 0;padding:6px 8px;background:#0f427d;border-radius:10px}#xpm .xr span{flex:1;font-size:16px}#xpm .xr button{background:#1b5fa8;color:#fff;border:0;border-radius:8px;padding:8px 12px;font-size:16px}#xpm input{width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:2px solid #ffcb45;font-size:16px;margin:6px 0}#xpm button:focus,#xbk button:focus{outline:4px solid #fff;box-shadow:0 0 18px #ffcb45}#xbk{position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:60;background:#0f427d;color:#fff;border:2px solid #ffcb45;border-radius:16px;padding:12px 16px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;max-width:92vw}#xbk b{flex:1 1 100%}#xbk button{padding:8px 14px;border:0;border-radius:10px;background:#1b5fa8;color:#fff;font-weight:700}';
document.head.appendChild(st);
function jget(k,d){try{return JSON.parse(LS.getItem(k))||d}catch(e){return d}}
function say(s){var t=$('toast');if(!t)return;t.textContent=s;t.classList.add('show');clearTimeout(say.k);say.k=setTimeout(function(){t.classList.remove('show')},3000)}
function el(t,x,p,c){var e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;if(p)p.appendChild(e);return e}
function limp(s){var t=String(s||''),i;for(i=0;i<2;i++)t=t.replace(/^\s*[^|]{1,22}\|\s*/,'');t=t.replace(/\b(?:CASTELLANO|LATINO|DUAL)\b/gi,' ').replace(/\s+/g,' ').trim();return t||String(s||'').trim()}
function pais(n){var r=/^\s*([^|]{1,22})\|/.exec(String(n||'')),p=r?r[1].replace(/\[[^\]]*\]/g,'').trim().toUpperCase():'';return p||'OTROS'}
var CN={};function live(cb){var id=LS.getItem('mrc.last');if(!id||!window.indexedDB)return cb(null);try{var q=indexedDB.open('mrc',1);q.onerror=function(){cb(null)};q.onsuccess=function(){try{var r=q.result.transaction('c').objectStore('c').get(id+'live');r.onerror=function(){cb(null)};r.onsuccess=function(){var d=r.result&&r.result.d;CN={};((d&&d.c)||[]).forEach(function(c){CN[c.id]=c.name});cb(d?d.i:null)}}catch(e){cb(null)}}}catch(e){cb(null)}}
function llevar(x){var t=m.querySelector('.mt[data-a="live"]');if(!t)return;t.click();setTimeout(function(){var q=$('q');q.value=x.n;q.dispatchEvent(new Event('input',{bubbles:true}));var n=0,iv=setInterval(function(){var c=[].filter.call($('grid').querySelectorAll('.cm'),function(b){var s=b.querySelector('span');return s&&s.textContent.trim()===String(x.n).trim()})[0];if(c){clearInterval(iv);c.click()}else if(++n>25)clearInterval(iv)},150)},350)}
function panel(tit,fn){if(box)return;box=el('section','',document.body);box.id='xpm';var t=el('div','',box,'xt'),v=el('button','‹ Volver',t,'xb');v.type='button';v.onclick=function(){history.back()};el('h2',tit,t);var b=el('div','',box);history.pushState({v:'browse',xe:1},'');v.focus();fn(b)}
window.addEventListener('popstate',function(){if(!box)return;box.remove();box=null;var f=after;after=null;if(f)setTimeout(f,80)});
window.addEventListener('keydown',function(e){if(box&&e.key==='Escape')history.back()});
function paises(){panel('🌎 Canales por país',function(b){var p=el('p','Cargando…',b,'xi');live(function(L){
if(!L||!L.length){p.textContent='Entra primero a TV en vivo para cargar tus canales.';return}
var G={};L.forEach(function(x){var k=pais(x.n),c;if(k==='OTROS'){c=String(CN[x.g]||'').replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ0-9 ]+/g,' ').replace(/\s+/g,' ').trim().toUpperCase();if(c)k=c}(G[k]=G[k]||[]).push(x)});
Object.keys(G).forEach(function(k){if(k!=='OTROS'&&G[k].length<3){G.OTROS=(G.OTROS||[]).concat(G[k]);delete G[k]}});var K=Object.keys(G).sort(function(a,c){return(a==='OTROS')-(c==='OTROS')||G[c].length-G[a].length}),cur='';
p.textContent='Toca un grupo:';var w=el('div','',b,'xw'),inp=el('input','',b),out=el('div','',b);inp.placeholder='Buscar canal…';inp.style.display='none';
function lista(){out.textContent='';var q=inp.value.toLowerCase().trim(),A=G[cur].filter(function(x){return !q||limp(x.n).toLowerCase().indexOf(q)>=0});
if(!A.length){el('p','Sin resultados.',out,'xi');return}
A.slice(0,60).forEach(function(x){var r=el('div','',out,'xr');el('span',limp(x.n),r);var go=el('button','▶',r);go.type='button';go.onclick=function(){after=function(){llevar(x)};history.back()}});
if(A.length>60)el('p','Mostrando 60 de '+A.length+'. Usa el buscador.',out,'xi')}
K.slice(0,40).forEach(function(k){var c=el('button',k+' ('+G[k].length+')',w,'xb g');c.type='button';c.onclick=function(){cur=k;inp.style.display='';inp.value='';lista()}});
inp.oninput=function(){if(cur)lista()}})})}
/* Ordenar favoritos */
function favs(){panel('⭐ Ordenar favoritos',function(b){var id=LS.getItem('mrc.last'),K='mrc.f.'+id;
if(!id){el('p','Abre primero una lista.',b,'xi');return}
var F=jget(K,[]);if(!F.length){el('p','Aún no tienes favoritos.',b,'xi');return}
after=function(){vb.classList.remove('mnu');vb.classList.add('mnu')};
var bar=el('div','',b,'xw'),a=el('button','🕘 Lo último que viste, primero',bar,'xb'),z=el('button','🔤 A–Z',bar,'xb g'),out=el('div','',b);a.type=z.type='button';
function pinta(){out.textContent='';F.forEach(function(x,i){var r=el('div','',out,'xr');el('span',(x.t==='live'?'📡 ':x.t==='series'?'📺 ':'🎬 ')+limp(x.n),r);
var u=el('button','▲',r),d=el('button','▼',r);u.type=d.type='button';
u.onclick=function(){if(i>0){var t=F[i-1];F[i-1]=F[i];F[i]=t;guarda(i-1,1)}};
d.onclick=function(){if(i<F.length-1){var t=F[i+1];F[i+1]=F[i];F[i]=t;guarda(i+1,2)}}})}
function guarda(fi,fb){try{LS.setItem(K,JSON.stringify(F))}catch(e){}pinta();var q=fi!=null&&out.children[fi];if(q&&q.children[fb])q.children[fb].focus()}
a.onclick=function(){var R=jget('mrc.r.'+id,[]);function pos(x){var i;for(i=0;i<R.length;i++)if(R[i]&&x.k!=null&&R[i].k===x.k)return i;return 1e6}
F=F.map(function(x,i){return{x:x,i:i,p:pos(x)}}).sort(function(s,c){return s.p-c.p||s.i-c.i}).map(function(o){return o.x});guarda();say('Ordenados por lo último que viste')};
z.onclick=function(){F.sort(function(s,c){return limp(s.n).localeCompare(limp(c.n),'es')});guarda();say('Ordenados de A a Z')};
pinta()})}
/* Recordatorio de copia de seguridad (usa el boton de copia que ya tiene la app) */
function esCopia(b){var t=b.textContent||'';return b.id!=='xbkb'&&!b.closest('#xbk')&&/copia|respaldo/i.test(t)&&!/restaur|import|cargar|abrir/i.test(t)}
function btnCopia(){var a=document.querySelectorAll('button'),i;for(i=0;i<a.length;i++)if(esCopia(a[i]))return a[i];return null}
function sello(){try{LS.setItem('mrc.bk',String(Date.now()))}catch(e){}}
function copia(){var b=btnCopia();if(!b){say('No encontré el botón de copia. Búscalo en Listas y ajustes');return}sello();b.click()}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button');if(b&&esCopia(b))sello()},true);
function aviso(){if($('xbk')||!jget('mrc.s',[]).length)return;var d=+LS.getItem('mrc.bk')||0;if(!d){sello();return}
var n=Math.floor((Date.now()-d)/864e5);if(n<7||Date.now()-(+LS.getItem('mrc.bks')||0)<864e5)return;
var x=el('div','',document.body);x.id='xbk';el('b','💾 Hace '+n+' días sin copia de seguridad',x);var a=el('button','Hacer copia',x),c=el('button','Más tarde',x);a.type=c.type='button';
a.onclick=function(){x.remove();copia()};c.onclick=function(){try{LS.setItem('mrc.bks',String(Date.now()))}catch(e){}x.remove()};a.focus()}
var cn=0,vp=$('vPlayer'),iv=setInterval(function(){if(++cn>60)return clearInterval(iv);if($('intro')||$('xhi')||(vp&&!vp.classList.contains('hidden')))return;clearInterval(iv);setTimeout(aviso,4000)},2000);
/* Botones: inicio y ajustes */
var e1=el('button','',g,'mt');e1.id='xpa';e1.type='button';var ic=el('span','🌎',e1);ic.style.cssText='font-size:40px;line-height:1.1;margin-bottom:6px';el('b','Por país',e1);el('small','Canales agrupados',e1);
m.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('#xpa');if(!b)return;ev.stopImmediatePropagation();ev.stopPropagation();paises()},true);
var ad=$('add');if(ad&&ad.parentNode){var f1=el('button','⭐ Ordenar favoritos',ad.parentNode,'s'),c1=el('button','💾 Hacer copia ahora',ad.parentNode,'s');f1.type=c1.type='button';c1.id='xbkb';f1.onclick=favs;c1.onclick=copia}
/* Nombres limpios en TV en vivo */
var gr=$('grid'),tb=$('tabs');
if(gr&&tb)new MutationObserver(function(){var t=tb.querySelector('.on');if(!t||t.dataset.t!=='live')return;
[].forEach.call(gr.querySelectorAll('.cm'),function(b){var o=b.querySelector('span:not(.xn)');if(!o)return;var c=limp(o.textContent),n=b.querySelector('.xn');
if(!n){n=document.createElement('span');n.className='xn';o.parentNode.insertBefore(n,o.nextSibling)}
if(n.textContent!==c)n.textContent=c;o.classList.add('xo')})}).observe(gr,{childList:true});
/* Quitar el boton repetido de programacion */
var bt=document.querySelector('#pl .bar.t');
function dup(){if(bt)[].forEach.call(bt.querySelectorAll('button'),function(b){if(/Programaci/.test(b.textContent))b.classList.add('xhide')})}
dup();if(bt)new MutationObserver(dup).observe(bt,{childList:true});
})();
;(function(){
var LS=window.localStorage,$=function(i){return document.getElementById(i)},m=$('mini');
if(!m||$('xvs-st'))return;
var st=document.createElement('style');st.id='xvs-st';
st.textContent='#mini .xc.xvista{opacity:.6}';
document.head.appendChild(st);
function ext(){try{return JSON.parse(LS.getItem('mrc.p.xext'))||{}}catch(e){return {}}}
function marca(){var o=ext(),by={};Object.keys(o).forEach(function(k){by[o[k].n]=o[k]});
[].forEach.call(m.querySelectorAll('.xc'),function(c){var s=c.querySelector('small'),b=c.querySelector('b');if(!s||!b)return;var a=by[b.textContent];
if(!a||!a.d||a.b<a.d-3||s.textContent==='✓ Vista')return;
if(!(s.textContent==='▶ En VLC'||s.textContent.indexOf('▶ ~')===0))return;
s.textContent='✓ Vista';c.classList.add('xvista')})}
new MutationObserver(marca).observe(m,{childList:true,subtree:true});marca();
})();
;(function(){
var $=function(i){return document.getElementById(i)},m=$('mini');
if(!m||m.dataset.xcl)return;m.dataset.xcl='1';
function limp(s){var t=String(s||''),i;for(i=0;i<2;i++)t=t.replace(/^\s*[^|]{1,22}\|\s*/,'');t=t.replace(/\b(?:CASTELLANO|LATINO|DUAL)\b/gi,' ').replace(/\s+/g,' ').trim();return t||String(s||'').trim()}
function lim(){[].forEach.call(m.querySelectorAll('.xfav .xc b,.xnew .xc b'),function(b){var x=b.textContent,t=limp(x);if(t!==x)b.textContent=t})}
new MutationObserver(lim).observe(m,{childList:true,subtree:true});lim();
})();
;(function(){
var LS=window.localStorage,$=function(i){return document.getElementById(i)},m=$('mini'),vp=$('vPlayer'),pt=$('pt'),vid=$('vid'),vb=$('vBrowse'),bar=document.querySelector('#pl .bar.t');
if(!m||!vp||!pt||!vid||!vb||!bar||m.dataset.xr3)return;m.dataset.xr3='1';
function jget(k,d){try{return JSON.parse(LS.getItem(k))||d}catch(e){return d}}
function say(s){var t=$('toast');if(!t)return;t.textContent=s;t.classList.add('show');clearTimeout(say.k);say.k=setTimeout(function(){t.classList.remove('show')},2500)}
function limp(s){var t=String(s||''),i;for(i=0;i<2;i++)t=t.replace(/^\s*[^|]{1,22}\|\s*/,'');t=t.replace(/\b(?:CASTELLANO|LATINO|DUAL)\b/gi,' ').replace(/\s+/g,' ').trim();return t||String(s||'').trim()}
function llevar(x){var t=m.querySelector('.mt[data-a="live"]');if(!t)return;t.click();setTimeout(function(){var q=$('q');q.value=x.n;q.dispatchEvent(new Event('input',{bubbles:true}));var n=0,iv=setInterval(function(){var c=[].filter.call($('grid').querySelectorAll('.cm'),function(b){var s=b.querySelector('span');return s&&s.textContent.trim()===String(x.n).trim()})[0];if(c){clearInterval(iv);c.click()}else if(++n>25)clearInterval(iv)},150)},350)}
function ve(x){var p=$('px');if(p&&!vp.classList.contains('hidden'))p.click();setTimeout(function(){llevar(x)},450)}
var st=document.createElement('style');
st.textContent='#mini .xrc{padding:12px 16px 0}#mini .xrc h2{margin:0 0 8px;font-size:18px;color:#ffcb45;text-transform:uppercase}#xnum{position:fixed;top:calc(16px + env(safe-area-inset-top,0px));right:16px;z-index:60;background:#0f427d;color:#fff;border:2px solid #ffcb45;border-radius:14px;padding:10px 16px;font-size:26px;font-weight:700;max-width:70vw}';
document.head.appendChild(st);
function recientes(){var o=m.querySelector('.xrc');if(o)o.remove();
if(!/mnu/.test(vb.className))return;
var id=LS.getItem('mrc.last'),L=id?jget('mrc.r.'+id,[]).filter(function(x){return x&&x.t==='live'}).slice(0,8):[];
if(!L.length)return;
var d=document.createElement('div'),h=document.createElement('h2'),row=document.createElement('div');d.className='xrc';row.className='xrow';h.textContent='📡 Canales recientes';d.appendChild(h);d.appendChild(row);
L.forEach(function(x){var b=document.createElement('button'),n=document.createElement('b');b.type='button';b.className='xc';
if(x.l){var im=new Image();im.referrerPolicy='no-referrer';im.className='lg';im.onerror=function(){im.remove()};im.src=x.l;b.appendChild(im)}
n.textContent=limp(x.n);b.appendChild(n);b.onclick=function(e){e.stopPropagation();llevar(x)};row.appendChild(b)});
m.insertBefore(d,m.querySelector('.mm'))}
new MutationObserver(recientes).observe(vb,{attributes:true,attributeFilter:['class']});recientes();
  /*MV*/
var _si=Storage.prototype.setItem,mvN='',mvT=0;
Storage.prototype.setItem=function(k,v){_si.apply(this,arguments);
try{var id=LS.getItem('mrc.last');
if(id&&k==='mrc.r.'+id){var a=JSON.parse(v),x=a&&a[0],now=Date.now();
if(x&&x.t==='live'&&x.n&&(x.n!==mvN||now-mvT>60000)){mvN=x.n;mvT=now;
var c=jget('mrc.p.xmv.'+id,{}),e=c[x.n]||{c:0};e.c++;e.x=x;c[x.n]=e;
LS.setItem('mrc.p.xmv.'+id,JSON.stringify(c))}}}catch(er){}};
var smv=document.createElement('style');
smv.textContent='#mini .xmv{display:block!important;padding:12px 16px 0}#mini .xmv h2{display:block;width:100%;margin:0 0 8px;font-size:18px;color:#ffcb45;text-transform:uppercase}';
document.head.appendChild(smv)
smv.textContent+='#mini .xmv .xrow{align-items:flex-start!important}';
function masvistos(){var o=m.querySelector('.xmv');if(o)o.remove();
if(!/mnu/.test(vb.className))return;
var id=LS.getItem('mrc.last');if(!id)return;
var c=jget('mrc.p.xmv.'+id,{}),L=Object.keys(c).map(function(k){return c[k]}).sort(function(a,b){return b.c-a.c}).slice(0,8);
if(!L.length)return;
var d=document.createElement('div'),h=document.createElement('h2'),row=document.createElement('div');
d.className='xmv';row.className='xrow';
h.textContent='🔥 Más vistos';d.appendChild(h);d.appendChild(row);
L.forEach(function(e){var x=e.x,b=document.createElement('button'),n=document.createElement('b'),s=document.createElement('small');b.type='button';b.className='xc';
if(x.l){var im=new Image();im.referrerPolicy='no-referrer';im.className='lg';im.onerror=function(){im.remove()};im.src=x.l;b.appendChild(im)}
n.textContent=limp(x.n);s.textContent=e.c+(e.c>1?' veces':' vez');b.appendChild(n);b.appendChild(s);b.onclick=function(ev){ev.stopPropagation();llevar(x)};row.appendChild(b)});
m.insertBefore(d,m.querySelector('.mm'))}
new MutationObserver(masvistos).observe(vb,{attributes:true,attributeFilter:['class']});masvistos();
var prev='',cur='',pb=document.createElement('button');pb.type='button';pb.className='s';pb.textContent='🔁 Anterior';bar.appendChild(pb);
pb.onclick=function(){if(!prev){say('Aún no hay canal anterior');return}ve({n:prev,t:'live'})};
new MutationObserver(function(){var n=pt.textContent.trim();if(!n)return;setTimeout(function(){if(vp.classList.contains('hidden')||n===cur||!/\/live\//.test(String(vid.currentSrc||vid.src||'')))return;prev=cur;cur=n},1500)}).observe(pt,{childList:true,characterData:true,subtree:true});
var num='',nt=0,box=null;
function fav(){var id=LS.getItem('mrc.last');return id?jget('mrc.f.'+id,[]).filter(function(x){return x&&x.t==='live'}):[]}
function fin(){clearTimeout(nt);var n=parseInt(num,10),x=fav()[n-1];num='';if(box){box.remove();box=null}
if(!n)return;if(!x){say('No hay canal '+n+' en tus favoritos');return}ve(x)}
window.addEventListener('keydown',function(e){var md=$('modal');if(vp.classList.contains('hidden')||$('intro')||(md&&!md.classList.contains('hidden'))||!/^[0-9]$/.test(e.key))return;
var t=e.target;if(t&&/INPUT|TEXTAREA/.test(t.tagName))return;
e.preventDefault();e.stopImmediatePropagation();num=(num+e.key).slice(0,3);
if(!box){box=document.createElement('div');box.id='xnum';document.body.appendChild(box)}
var x=fav()[parseInt(num,10)-1];box.textContent=num+(x?' · '+limp(x.n):' · —');
clearTimeout(nt);nt=setTimeout(fin,1600)},true);
})();
;(function(){
var LS=window.localStorage,$=function(i){return document.getElementById(i)},m=$('mini'),vb=$('vBrowse'),gr=$('grid'),tb=$('tabs'),Cap=window.Capacitor,run=0,J=null;
if(!m||!vb||!gr||!tb||$('xnw-st'))return;
var st=document.createElement('style');st.id='xnw-st';
st.textContent='.xnw{font-style:normal;position:absolute;top:5px;left:5px;z-index:2;background:#2ecc71;color:#06301a;font-size:12px;font-weight:700;padding:2px 8px;border-radius:10px;box-shadow:0 2px 6px #0008}.cm{position:relative}#mini .xnn{padding:12px 16px 0}#mini .xnn h2{margin:0 0 8px;font-size:18px;color:#9dffb8;text-transform:uppercase}#mini .xnn .xc small{color:#9dffb8;font-weight:700}';
document.head.appendChild(st);
function jget(k,d){try{return JSON.parse(LS.getItem(k))||d}catch(e){return d}}
function say(s){var t=$('toast');if(!t)return;t.textContent=s;t.classList.add('show');clearTimeout(say.k);say.k=setTimeout(function(){t.classList.remove('show')},3500)}
function limp(s){var t=String(s||''),i;for(i=0;i<2;i++)t=t.replace(/^\s*[^|]{1,22}\|\s*/,'');t=t.replace(/\b(?:CASTELLANO|LATINO|DUAL)\b/gi,' ').replace(/\s+/g,' ').trim();return t||String(s||'').trim()}
function pk(){return LS.getItem('mrc.last')+'.'+(LS.getItem('mrc.prof')||'')}
function pj(t){if(!J){var f=document.createElement('iframe');f.style.display='none';document.body.appendChild(f);J=f.contentWindow.JSON}return J.parse(t)}
function ke(id,f){return jget('mrc.ke.'+id+'.'+f,[])}
function nuevos(){var id=LS.getItem('mrc.last'),M=jget('mrc.nw.'+pk(),{}),o=[];
Object.keys(M).forEach(function(n){var e=M[n],k=ke(id,e.f),c=e.n.filter(function(x){return k.indexOf(x)<0}).length;if(c>0)o.push({n:n,c:c,l:e.l})});return o}
function http(u){var H=Cap&&Cap.Plugins&&Cap.Plugins.CapacitorHttp,f=function(){return fetch(u).then(function(r){return r.text()})};
if(!H)return f();return H.get({url:u,responseType:'text',connectTimeout:15000,readTimeout:30000}).then(function(r){return typeof r.data==='string'?r.data:JSON.stringify(r.data)}).catch(function(){return f()})}
function lee(cb){var id=LS.getItem('mrc.last');if(!id||!window.indexedDB)return cb(null);
try{var q=indexedDB.open('mrc',1);q.onerror=function(){cb(null)};q.onsuccess=function(){try{var g=q.result.transaction('c').objectStore('c').get(id+'series');g.onerror=function(){cb(null)};g.onsuccess=function(){cb(g.result&&g.result.d?g.result.d.i:null)}}catch(e){cb(null)}}}catch(e){cb(null)}}
function ir(n){var t=m.querySelector('.mt[data-a="series"]');if(!t)return;t.click();setTimeout(function(){var q=$('q');q.value=n;q.dispatchEvent(new Event('input',{bubbles:true}));var k=0,iv=setInterval(function(){
var c=[].filter.call(gr.querySelectorAll('.cm'),function(b){var s=b.querySelector('span');return s&&s.textContent.trim()===String(n).trim()})[0];
if(c){clearInterval(iv);c.click()}else if(++k>25)clearInterval(iv)},150)},350)}
function pinta(){[].forEach.call(m.querySelectorAll('.xnn,.xfav .xnw'),function(e){e.remove()});
if(!/mnu/.test(vb.className))return;var N=nuevos();if(!N.length)return;
var id=LS.getItem('mrc.last'),F=jget('mrc.f.'+id,[]).slice(0,12),by={},cs=m.querySelectorAll('.xfav .xc');N.forEach(function(o){by[o.n]=o});
F.forEach(function(it,i){var o=it&&by[it.n];if(o&&cs[i]){var b=document.createElement('i');b.className='xnw';b.textContent='🆕 '+o.c;cs[i].appendChild(b)}});
var d=document.createElement('div'),h=document.createElement('h2'),r=document.createElement('div');d.className='xnn';r.className='xrow';h.textContent='🆕 Episodios nuevos';d.appendChild(h);d.appendChild(r);
N.forEach(function(o){var b=document.createElement('button'),n=document.createElement('b'),s=document.createElement('small');b.type='button';b.className='xc';
if(o.l){var im=new Image();im.referrerPolicy='no-referrer';im.onerror=function(){im.remove()};im.src=o.l;b.appendChild(im)}
n.textContent=limp(o.n);s.textContent=o.c+(o.c>1?' nuevos':' nuevo');b.appendChild(n);b.appendChild(s);b.onclick=function(e){e.stopPropagation();ir(o.n)};r.appendChild(b)});
m.insertBefore(d,m.querySelector('.xfav')||m.querySelector('.mm'))}
function grilla(){var a=tb.querySelector('.on');if(!a||a.dataset.t!=='series')return;var by={};nuevos().forEach(function(o){by[o.n.trim()]=o});
[].forEach.call(gr.querySelectorAll('.cm'),function(b){var s=b.querySelector('span'),o=s&&by[s.textContent.trim()],x=b.querySelector('i.xnw');
if(!o){if(x)x.remove();return}if(!x){x=document.createElement('i');x.className='xnw';b.appendChild(x)}var t='🆕 '+o.c;if(x.textContent!==t)x.textContent=t})}
function chequeo(){var id=LS.getItem('mrc.last'),S=jget('mrc.s',[]).filter(function(x){return x.id===id})[0],tk='mrc.nwt.'+pk();
if(!id||!S||S.type!=='x'||Date.now()-(+LS.getItem(tk)||0)<108e5)return;
var F=jget('mrc.f.'+id,[]).filter(function(x){return x&&x.t==='series'}).slice(0,10);if(!F.length)return;
try{LS.setItem(tk,String(Date.now()))}catch(e){}
var n=++run,old=jget('mrc.nw.'+pk(),{}),M={},hit=[];
lee(function(L){(function sig(){if(n!==run)return;var it=F.shift();
if(!it){try{LS.setItem('mrc.nw.'+pk(),JSON.stringify(M))}catch(e){}pinta();grilla();if(hit.length)say('🆕 Episodios nuevos: '+hit.join(', '));return}
var f=it.id!=null?it:(L&&(L.filter(function(o){return it.k!=null&&o.k===it.k})[0]||L.filter(function(o){return o.n===it.n})[0])),sid=f&&f.id;
if(sid==null){sig();return}
http(S.server+'/player_api.php?username='+encodeURIComponent(S.user)+'&password='+encodeURIComponent(S.pass)+'&action=get_series_info&series_id='+sid).then(function(t){
var j=pj(t),E=j&&j.episodes,ids=[];
if(E&&!Array.isArray(E))Object.keys(E).sort(function(a,b){return a-b}).forEach(function(k){(E[k]||[]).forEach(function(p){ids.push(String(p.id))})});
if(!ids.length)return;var kn=ke(id,ids[0]);if(!kn.length)return;
var nw=ids.filter(function(x){return kn.indexOf(x)<0});
if(nw.length){M[it.n]={f:ids[0],n:nw,l:it.l};if(!old[it.n]||old[it.n].n.length!==nw.length)hit.push(limp(it.n))}
}).catch(function(){}).then(function(){setTimeout(sig,250)})})()})}
new MutationObserver(grilla).observe(gr,{childList:true});
new MutationObserver(function(){if(/mnu/.test(vb.className))setTimeout(function(){pinta();chequeo()},400)}).observe(vb,{attributes:true,attributeFilter:['class']});
var c=0,iv=setInterval(function(){if(++c>60)return clearInterval(iv);if($('intro'))return;clearInterval(iv);setTimeout(function(){pinta();chequeo()},2500)},1000);
})();
;(function(){
var $=function(i){return document.getElementById(i)};
if($('xnb-st'))return;
var st=document.createElement('style');st.id='xnb-st';
st.textContent='#xpm .xr .xnb{order:-1;min-width:32px;text-align:center;background:#ffcb45;color:#0d3566;border-radius:8px;padding:4px 6px;font-size:17px;font-weight:700}';
document.head.appendChild(st);
function num(p){var h=p.querySelector('h2');if(!h||h.textContent.indexOf('Ordenar')<0)return;var n=0;
[].forEach.call(p.querySelectorAll('.xr'),function(r){var s=r.querySelector('span');if(!s||s.textContent.indexOf('📡')!==0)return;n++;var b=r.querySelector('.xnb');
if(!b){b=document.createElement('b');b.className='xnb';r.appendChild(b)}if(b.textContent!==String(n))b.textContent=n})}
new MutationObserver(function(){var p=$('xpm');if(!p||p.dataset.nb)return;p.dataset.nb='1';new MutationObserver(function(){num(p)}).observe(p,{childList:true,subtree:true});num(p)}).observe(document.body,{childList:true});
})();
;(function(){
var LS=window.localStorage,$=function(i){return document.getElementById(i)},m=$('mini'),vp=$('vPlayer'),bar=document.querySelector('#pl .bar.t'),box=null,num='';
if(!m||!vp||!bar||$('xnp'))return;
function jget(k,d){try{return JSON.parse(LS.getItem(k))||d}catch(e){return d}}
function say(s){var t=$('toast');if(!t)return;t.textContent=s;t.classList.add('show');clearTimeout(say.k);say.k=setTimeout(function(){t.classList.remove('show')},2500)}
function limp(s){var t=String(s||''),i;for(i=0;i<2;i++)t=t.replace(/^\s*[^|]{1,22}\|\s*/,'');t=t.replace(/\b(?:CASTELLANO|LATINO|DUAL)\b/gi,' ').replace(/\s+/g,' ').trim();return t||String(s||'').trim()}
function fav(){var id=LS.getItem('mrc.last');return id?jget('mrc.f.'+id,[]).filter(function(x){return x&&x.t==='live'}):[]}
function llevar(x){var t=m.querySelector('.mt[data-a="live"]');if(!t)return;t.click();setTimeout(function(){var q=$('q');q.value=x.n;q.dispatchEvent(new Event('input',{bubbles:true}));var n=0,iv=setInterval(function(){var c=[].filter.call($('grid').querySelectorAll('.cm'),function(b){var s=b.querySelector('span');return s&&s.textContent.trim()===String(x.n).trim()})[0];if(c){clearInterval(iv);c.click()}else if(++n>25)clearInterval(iv)},150)},350)}
var st=document.createElement('style');
st.textContent='#xnpb{position:fixed;left:0;right:0;bottom:0;z-index:49;background:#0b2f5c;border-top:3px solid #ffcb45;border-radius:18px 18px 0 0;padding:12px 18px calc(18px + env(safe-area-inset-bottom,0px));color:#fff;text-align:center}#xnpb .xd{font-size:22px;font-weight:700;color:#ffcb45;min-height:30px;margin-bottom:8px}#xnpb .xg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:320px;margin:0 auto}#xnpb button{padding:14px 0;font-size:24px;font-weight:700;border:0;border-radius:12px;background:#1b5fa8;color:#fff}#xnpb button.go{background:#ffcb45;color:#0d3566}#xnpb button:focus{outline:4px solid #fff;box-shadow:0 0 18px #ffcb45;background:#ffcb45;color:#111}';
document.head.appendChild(st);
var pb=document.createElement('button');pb.id='xnp';pb.type='button';pb.className='s';pb.textContent='🔢';bar.appendChild(pb);
function cerrar(){if(box){box.remove();box=null}num=''}
function ver(){var d=box&&box.querySelector('.xd');if(!d)return;var x=fav()[parseInt(num,10)-1];d.textContent=num?num+(x?' · '+limp(x.n):' · —'):'Escribe el número'}
function ir(){var n=parseInt(num,10),x=fav()[n-1];if(!n)return;if(!x){say('No hay canal '+n+' en tus favoritos');return}cerrar();var p=$('px');if(p&&!vp.classList.contains('hidden'))p.click();setTimeout(function(){llevar(x)},450)}
function abrir(){if(box){cerrar();return}
box=document.createElement('section');box.id='xnpb';
var d=document.createElement('div'),g=document.createElement('div'),f=null;d.className='xd';g.className='xg';box.appendChild(d);box.appendChild(g);
['1','2','3','4','5','6','7','8','9','⌫','0','▶'].forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=k;if(k==='▶')b.className='go';
b.onclick=function(){if(k==='▶')ir();else if(k==='⌫')num=num.slice(0,-1);else num=(num+k).slice(0,3);ver()};if(k==='5')f=b;g.appendChild(b)});
var c=document.createElement('button');c.type='button';c.textContent='✕ Cerrar';c.style.cssText='display:block;margin:8px auto 0;width:100%;max-width:320px;font-size:18px';c.onclick=cerrar;box.appendChild(c);
document.body.appendChild(box);ver();f.focus()}
pb.onclick=abrir;
new MutationObserver(function(){if(vp.classList.contains('hidden'))cerrar()}).observe(vp,{attributes:true,attributeFilter:['class']});
})();
;(function(){
var bar=document.querySelector('#pl .bar.t');
if(!bar)return;
var st=document.createElement('style');st.textContent='.xoc{display:none!important}';
document.head.appendChild(st);
function oc(){[].forEach.call(bar.querySelectorAll('button'),function(b){if(b.textContent.indexOf('🔁')>=0)b.classList.add('xoc')})}
oc();new MutationObserver(oc).observe(bar,{childList:true});
})();
;(function(){
var last='',re=/^https?:\/\/[^\/]+\/live\/[^\/]+\/[^\/]+\/\d+\.(m3u8|ts)/;
function ve(u){u=String(u||'');if(re.test(u))last=u}
var XO=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(m,u){try{ve(u)}catch(e){}return XO.apply(this,arguments)};
var FF=window.fetch;window.fetch=function(u){try{ve(u&&u.url||u)}catch(e){}return FF.apply(this,arguments)};
document.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('#bvlc');if(!b)return;
var v=document.getElementById('vid'),u=v&&(v.currentSrc||v.src);
if(/^https?:/i.test(u))return;
var h=window.__xh,r=last||(h&&h.url);
if(!/^https?:/i.test(r||''))return;
e.stopImmediatePropagation();e.preventDefault();
var px=document.getElementById('px');if(px)px.click();
setTimeout(function(){var ok=false;try{ok=window.MrcVlc&&window.MrcVlc.abrir(r)}catch(x){}if(!ok)alert('No se pudo abrir VLC')},600);
},true);
})();
;(function(){
var $=function(i){return document.getElementById(i)},LS=window.localStorage,m=$('mini'),pt=$('pt'),vp=$('vPlayer'),vid=$('vid'),bar=document.querySelector('#pl .bar.t'),Cap=window.Capacitor,box=null,banner=null,KEY='mrc.rem';
if(!m||!pt||!vp||!vid||!bar||$('xrm-st'))return;
var st=document.createElement('style');st.id='xrm-st';
st.textContent='#xrm{position:fixed;left:0;right:0;bottom:0;z-index:48;max-height:75vh;overflow:auto;background:#0b2f5c;color:#fff;border-top:3px solid #ffcb45;border-radius:18px 18px 0 0;padding:14px 18px 22px}#xrm h3{margin:0 0 8px;color:#ffcb45}#xrm h4{margin:14px 0 6px;color:#fff0b8}#xrm .xr{display:flex;align-items:center;gap:8px;margin:6px 0;padding:6px 8px;background:#0f427d;border-radius:10px}#xrm .xr span{flex:1;font-size:15px}#xrm .xr small{display:block;opacity:.75;font-size:12px}#xrm .xr button,#xrm .xc{background:#1b5fa8;color:#fff;border:0;border-radius:8px;padding:8px 12px;font-size:16px}#xrm button:focus,#xrb button:focus{outline:4px solid #fff;box-shadow:0 0 18px #ffcb45;background:#ffcb45;color:#111}#xrb{position:fixed;left:50%;top:calc(14px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:61;background:#0f427d;color:#fff;border:2px solid #ffcb45;border-radius:16px;padding:12px 16px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;max-width:92vw;box-shadow:0 8px 24px #000a}#xrb b{flex:1 1 100%;font-size:17px}#xrb button{padding:8px 14px;border:0;border-radius:10px;background:#1b5fa8;color:#fff;font-weight:700}';
document.head.appendChild(st);
function jget(k,d){try{return JSON.parse(LS.getItem(k))||d}catch(e){return d}}
function say(s){var t=$('toast');if(!t)return;t.textContent=s;t.classList.add('show');clearTimeout(say.k);say.k=setTimeout(function(){t.classList.remove('show')},2800)}
function el(t,x,p,c){var e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;if(p)p.appendChild(e);return e}
function nz(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
function h(ms){return new Date(ms).toLocaleTimeString('es-MX',{hour:'numeric',minute:'2-digit',hour12:true})}
function dia(ms){return new Date(ms).toLocaleDateString('es-MX',{weekday:'short',day:'numeric',month:'short'})}
function b64(s){try{return decodeURIComponent(escape(atob(s)))}catch(e){return s||''}}
function http(u){var H=Cap&&Cap.Plugins&&Cap.Plugins.CapacitorHttp,f=function(){return fetch(u).then(function(r){return r.text()})};
if(!H)return f();return H.get({url:u,responseType:'text',connectTimeout:15000,readTimeout:30000}).then(function(r){return typeof r.data==='string'?r.data:JSON.stringify(r.data)}).catch(function(){return f()})}
function buscar(n,cb){var id=LS.getItem('mrc.last'),s=null;
try{s=JSON.parse(LS.getItem('mrc.s')||'[]').filter(function(x){return x.id===id})[0]}catch(e){}
if(!s){cb(null,'No encontré la lista abierta.');return}
if(s.type!=='x'){cb(null,'Esta lista no es Xtream, no trae guía.');return}
var q0=/\/live\/[^\/]+\/[^\/]+\/(\d+)\./.exec(String(vid.currentSrc||vid.src||''));
if(q0){cb({s:s.server,u:s.user,p:s.pass,id:q0[1]});return}
try{var q=indexedDB.open('mrc',1);q.onerror=function(){cb(null,'No pude leer la lista guardada.')};
q.onsuccess=function(){try{var g=q.result.transaction('c').objectStore('c').get(id+'live');
g.onerror=function(){cb(null,'No pude leer los canales guardados.')};
g.onsuccess=function(){var d=g.result&&g.result.d,it=d&&d.i&&d.i.filter(function(x){return nz(x.n)===nz(n)})[0];
if(it)cb({s:s.server,u:s.user,p:s.pass,id:it.id});else cb(null,'No encontré el canal en tu lista.')}}catch(e){cb(null,'Error al buscar el canal.')}}}catch(e){cb(null,'Error al buscar el canal.')}}
function epg(c,cb){http(c.s+'/player_api.php?username='+encodeURIComponent(c.u)+'&password='+encodeURIComponent(c.p)+'&action=get_short_epg&stream_id='+c.id+'&limit=10').then(function(t){var j=JSON.parse(t),L=(j&&j.epg_listings)||[];
cb(L.map(function(p){return{t:b64(p.title),a:(+p.start_timestamp*1000)||Date.parse(String(p.start).replace(' ','T')),z:(+p.stop_timestamp*1000)||Date.parse(String(p.end).replace(' ','T'))}}).filter(function(p){return p.t&&p.z>Date.now()}),'')}).catch(function(){cb([],'No pude pedir la guía.')})}
function lista(){return jget(KEY,[])}
function guarda(L){try{LS.setItem(KEY,JSON.stringify(L))}catch(e){}}
function tiene(x,cn){return lista().some(function(r){return r.t===x.a&&r.c===cn})}
function alterna(x,cn){var L=lista();
if(tiene(x,cn)){guarda(L.filter(function(r){return !(r.t===x.a&&r.c===cn)}));say('Recordatorio quitado');return}
if(x.a<=Date.now()+60000){say('Ese programa ya empezó o empieza en menos de 1 min');return}
L.push({t:x.a,z:x.z,n:x.t,c:cn});guarda(L);say('🔔 Te aviso a las '+h(x.a))}
function cerrar(){if(box){box.remove();box=null}}
function abrir(conCanal){if(box){cerrar();return}
box=el('section','',document.body);box.id='xrm';box.dataset.c=conCanal?'1':'';
var cn=pt.textContent.trim();
function dibuja(P,msg,fi){if(!box)return;box.textContent='';el('h3','🔔 Recordatorios',box);
if(conCanal){el('h4','Programas de '+cn,box);if(msg)el('p',msg,box);
P.forEach(function(x){var r=el('div','',box,'xr');el('span',h(x.a)+' – '+h(x.z)+'   '+x.t,r);var b=el('button',tiene(x,cn)?'✓':'🔔',r);b.type='button';b.onclick=function(){alterna(x,cn);dibuja(P,msg,P.indexOf(x))}})}
var L=lista().sort(function(a,b){return a.t-b.t}),np=box.querySelectorAll('.xr').length;
el('h4','Mis recordatorios',box);
if(!L.length)el('p','Aún no tienes recordatorios.',box);
L.forEach(function(r,i){var d=el('div','',box,'xr'),s=el('span',r.n,d);el('small',r.c+' · '+dia(r.t)+' '+h(r.t),s);var b=el('button','✕',d);b.type='button';b.onclick=function(){guarda(lista().filter(function(q){return !(q.t===r.t&&q.c===r.c)}));dibuja(P,msg,np+Math.max(0,i-1))}});
var c=el('button','‹ Cerrar',box,'xc');c.type='button';c.onclick=cerrar;
var bs=box.querySelectorAll('.xr button'),f=(fi!=null&&bs[fi])||c;f.focus()}
if(!conCanal){dibuja([],'');return}
dibuja([],'Buscando…');
buscar(cn,function(c,err){if(!box)return;if(!c){dibuja([],err);return}
epg(c,function(P,e2){if(!box)return;dibuja(P,e2||(P.length?'':'Tu proveedor no manda programación para este canal.'))})})}
function llevar(x){var t=m.querySelector('.mt[data-a="live"]');if(!t)return;t.click();setTimeout(function(){var q=$('q');q.value=x.n;q.dispatchEvent(new Event('input',{bubbles:true}));var n=0,iv=setInterval(function(){var c=[].filter.call($('grid').querySelectorAll('.cm'),function(b){var s=b.querySelector('span');return s&&s.textContent.trim()===String(x.n).trim()})[0];if(c){clearInterval(iv);c.click()}else if(++n>25)clearInterval(iv)},150)},350)}
function ir(x){var p=$('px');if(p&&!vp.classList.contains('hidden'))p.click();setTimeout(function(){llevar(x)},450)}
function fin(){if(banner){banner.remove();banner=null}}
function aviso(r){fin();banner=el('div','',document.body);banner.id='xrb';var me=banner;
el('b','🔔 '+r.n+' · '+r.c+' · '+h(r.t),banner);
var v=el('button','▶ Ver ahora',banner),c=el('button','Cerrar',banner);v.type=c.type='button';
c.onclick=fin;v.onclick=function(){fin();cerrar();ir({n:r.c,t:'live'})};
try{if(navigator.vibrate)navigator.vibrate([300,150,300])}catch(e){}
;v.focus()}
function revisa(){if(banner)return;var L=lista(),ahora=Date.now(),sig=[],disp=null;
L.forEach(function(r){if(r.z<=ahora)return;if(!disp&&r.t-60000<=ahora)disp=r;else sig.push(r)});
if(disp||sig.length!==L.length)guarda(sig);
if(disp)aviso(disp)}
var pb=document.createElement('button');pb.id='xrmb';pb.type='button';pb.className='s';pb.textContent='🔔 Recordar';bar.appendChild(pb);pb.onclick=function(){abrir(true)};
var ad=$('add');if(ad&&ad.parentNode){var sb=document.createElement('button');sb.type='button';sb.className='s';sb.textContent='🔔 Mis recordatorios';sb.onclick=function(){abrir(false)};ad.parentNode.appendChild(sb)}
new MutationObserver(function(){if(vp.classList.contains('hidden')&&box&&box.dataset.c)cerrar()}).observe(vp,{attributes:true,attributeFilter:['class']});
setInterval(revisa,20000);setTimeout(revisa,3000);
})();
;(function(){
var $=function(i){return document.getElementById(i)},LS=window.localStorage,m=$('mini'),g=m&&m.querySelector('.mg'),Cap=window.Capacitor,box=null,after=null,C={},run=0,KEY='mrc.rem';
if(!g||$('xpr-st'))return;
var st=document.createElement('style');st.id='xpr-st';
st.textContent='#xpr{position:fixed;inset:0;z-index:46;overflow:auto;padding:calc(12px + env(safe-area-inset-top,0px)) 4vw 28px;background:linear-gradient(160deg,#1c62ad,#0b2f5c);color:#fff;font-family:Oswald,Arial,sans-serif}#xpr .xt{display:flex;align-items:center;gap:12px}#xpr h2{margin:0;color:#ffcb45;font-size:22px}#xpr h4{margin:16px 0 6px;color:#fff0b8}#xpr .xi{font-size:16px;margin:10px 0}#xpr .xb{background:#ffcb45;color:#0d3566;border:0;border-radius:10px;padding:8px 14px;font-weight:700;font-size:15px;white-space:nowrap}#xpr .xr{display:flex;align-items:center;gap:8px;margin:8px 0;padding:8px 10px;background:#0f427d;border-radius:12px}#xpr .xr div{flex:1;min-width:0}#xpr .xr b{display:block;font-size:17px;color:#ffcb45}#xpr .xr small{display:block;font-size:13px;line-height:1.25;color:#fff}#xpr .xr small+small{opacity:.8}#xpr .xr button{background:#1b5fa8;color:#fff;border:0;border-radius:8px;padding:10px 12px;font-size:18px}#xpr button:focus{outline:4px solid #fff;box-shadow:0 0 18px #ffcb45;background:#ffcb45;color:#111}';
document.head.appendChild(st);
function jget(k,d){try{return JSON.parse(LS.getItem(k))||d}catch(e){return d}}
function say(s){var t=$('toast');if(!t)return;t.textContent=s;t.classList.add('show');clearTimeout(say.k);say.k=setTimeout(function(){t.classList.remove('show')},2800)}
function el(t,x,p,c){var e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;if(p)p.appendChild(e);return e}
function nz(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
function limp(s){var t=String(s||''),i;for(i=0;i<2;i++)t=t.replace(/^\s*[^|]{1,22}\|\s*/,'');t=t.replace(/\b(?:CASTELLANO|LATINO|DUAL)\b/gi,' ').replace(/\s+/g,' ').trim();return t||String(s||'').trim()}
function h(ms){return new Date(ms).toLocaleTimeString('es-MX',{hour:'numeric',minute:'2-digit',hour12:true})}
function b64(s){try{return decodeURIComponent(escape(atob(s)))}catch(e){return s||''}}
function http(u){var H=Cap&&Cap.Plugins&&Cap.Plugins.CapacitorHttp,f=function(){return fetch(u).then(function(r){return r.text()})};
if(!H)return f();return H.get({url:u,responseType:'text',connectTimeout:15000,readTimeout:30000}).then(function(r){return typeof r.data==='string'?r.data:JSON.stringify(r.data)}).catch(function(){return f()})}
function lee(cb){var id=LS.getItem('mrc.last');if(!id||!window.indexedDB)return cb(null);
try{var q=indexedDB.open('mrc',1);q.onerror=function(){cb(null)};q.onsuccess=function(){try{var r=q.result.transaction('c').objectStore('c').get(id+'live');r.onerror=function(){cb(null)};r.onsuccess=function(){cb(r.result&&r.result.d?r.result.d.i:null)}}catch(e){cb(null)}}}catch(e){cb(null)}}
function llevar(x){var t=m.querySelector('.mt[data-a="live"]');if(!t)return;t.click();setTimeout(function(){var q=$('q');q.value=x.n;q.dispatchEvent(new Event('input',{bubbles:true}));var n=0,iv=setInterval(function(){var c=[].filter.call($('grid').querySelectorAll('.cm'),function(b){var s=b.querySelector('span');return s&&s.textContent.trim()===String(x.n).trim()})[0];if(c){clearInterval(iv);c.click()}else if(++n>25)clearInterval(iv)},150)},350)}
function rem(){return jget(KEY,[])}
function guarda(L){try{LS.setItem(KEY,JSON.stringify(L))}catch(e){}}
function tiene(c,t){return rem().some(function(r){return r.c===c&&r.t===t})}
function alterna(x,p,b){var L=rem();
if(tiene(x.n,p.a)){guarda(L.filter(function(r){return !(r.c===x.n&&r.t===p.a)}));b.textContent='🔔';say('Recordatorio quitado');return}
if(p.a<=Date.now()+60000){say('Ese programa ya empezó o empieza en menos de 1 min');return}
L.push({t:p.a,z:p.z,n:p.t,c:x.n});guarda(L);b.textContent='✓';say('🔔 Te aviso a las '+h(p.a))}
function lista(){var id=LS.getItem('mrc.last');if(!id)return{f:[],r:[]};
var f=jget('mrc.f.'+id,[]).filter(function(x){return x&&x.t==='live'}).slice(0,12),v={};
f.forEach(function(x){v[nz(x.n)]=1});
var r=jget('mrc.r.'+id,[]).filter(function(x){return x&&x.t==='live'&&!v[nz(x.n)]}).slice(0,8);
return{f:f,r:r}}
function fila(parent,x){var r=el('div','',parent,'xr'),d=el('div','',r);el('b',limp(x.n),d);var a=el('small','Cargando…',d),s=el('small','',d),go=el('button','▶',r),bl=el('button','🔔',r);go.type=bl.type='button';bl.style.display='none';
go.onclick=function(){after=function(){llevar(x)};history.back()};
return{a:a,s:s,bl:bl,x:x}}
function pon(o,P){var now=Date.now(),cur=null,nx=null;
P.forEach(function(p){if(!cur&&p.a<=now&&p.z>now)cur=p;else if(!nx&&p.a>now)nx=p});
o.a.textContent=cur?'Ahora: '+cur.t+' · hasta '+h(cur.z):(nx?'Sin información ahora':'Sin guía para este canal');
o.s.textContent=nx?'Sigue: '+nx.t+' · '+h(nx.a):'';
if(nx){o.bl.style.display='';o.bl.textContent=tiene(o.x.n,nx.a)?'✓':'🔔';o.bl.onclick=function(){alterna(o.x,nx,o.bl)}}}
function carga(rows,S,L){var n=++run,q=[];
rows.forEach(function(o){var it=o.x,f=L&&(L.filter(function(i){return it.k!=null&&i.k===it.k})[0]||L.filter(function(i){return nz(i.n)===nz(it.n)})[0]),sid=it.id||(f&&f.id);
if(sid==null){o.a.textContent='No encontré este canal en tu lista';return}
var c=C[sid];if(c&&Date.now()-c.t<180000){pon(o,c.P);return}
q.push({o:o,sid:sid})});
(function sig(){if(n!==run||!box||!q.length)return;var e=q.shift();
http(S.server+'/player_api.php?username='+encodeURIComponent(S.user)+'&password='+encodeURIComponent(S.pass)+'&action=get_short_epg&stream_id='+e.sid+'&limit=8').then(function(t){
var j=JSON.parse(t),P=((j&&j.epg_listings)||[]).map(function(p){return{t:b64(p.title),a:(+p.start_timestamp*1000)||Date.parse(String(p.start).replace(' ','T')),z:(+p.stop_timestamp*1000)||Date.parse(String(p.end).replace(' ','T'))}}).filter(function(p){return p.t&&p.z>Date.now()});
C[e.sid]={t:Date.now(),P:P};if(n===run&&box)pon(e.o,P)}).catch(function(){if(n===run&&box)e.o.a.textContent='No pude pedir la guía'}).then(function(){setTimeout(sig,150)})})()}
function abrir(){if(box)return;
var S=jget('mrc.s',[]).filter(function(x){return x.id===LS.getItem('mrc.last')})[0];
box=el('section','',document.body);box.id='xpr';
var t=el('div','',box,'xt'),v=el('button','‹ Volver',t,'xb');v.type='button';v.onclick=function(){history.back()};el('h2','📋 Parrilla',t);
history.pushState({v:'browse',xe:1},'');v.focus();
if(!S||S.type!=='x'){el('p','Esta lista no es Xtream, no trae guía.',box,'xi');return}
var D=lista();
if(!D.f.length&&!D.r.length){el('p','Aún no tienes favoritos ni canales recientes en vivo.',box,'xi');return}
var rows=[];
if(D.f.length){el('h4','⭐ Mis favoritos',box);D.f.forEach(function(x){rows.push(fila(box,x))})}
if(D.r.length){el('h4','📡 Recientes',box);D.r.forEach(function(x){rows.push(fila(box,x))})}
lee(function(L){if(box)carga(rows,S,L)})}
window.addEventListener('popstate',function(){if(!box)return;box.remove();box=null;run++;var f=after;after=null;if(f)setTimeout(f,80)});
window.addEventListener('keydown',function(e){if(box&&e.key==='Escape')history.back()});
var e1=el('button','',g,'mt');e1.id='xprb';e1.type='button';var ic=el('span','📋',e1);ic.style.cssText='font-size:40px;line-height:1.1;margin-bottom:6px';el('b','Parrilla',e1);el('small','Ahora y después',e1);
m.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('#xprb');if(!b)return;ev.stopImmediatePropagation();ev.stopPropagation();abrir()},true);
})();
;(function(){var s=document.createElement('style');s.textContent='@media(max-width:719px){#xrb{width:92vw;box-sizing:border-box}}';document.head.appendChild(s)})();








/*PODIO*/
;(function(){
var s=document.createElement('style');
s.textContent='#mini .xmv .xrow{align-items:stretch!important}'+
'#mini .xmv .xc{position:relative;flex:0 0 128px!important;height:128px;box-sizing:border-box;justify-content:flex-end;align-items:center;text-align:center;padding:8px 6px 6px}'+
'#mini .xmv .xc img{width:100%!important;height:52px!important;flex:0 0 52px;aspect-ratio:auto!important;object-fit:contain!important;background:none!important;margin:0 0 auto}'+
'#mini .xmv .xc b{display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;white-space:normal!important;width:100%;height:2.5em!important;line-height:1.25!important;flex:none;padding:0!important}'+
'#mini .xmv .xc small{flex:none;color:#fff0b8}'+
'#mini .xmv .xc:before{position:absolute;top:4px;left:6px;font-size:20px;font-weight:700;color:#ffcb45}'+
['🥇','🥈','🥉','4','5','6','7','8'].map(function(t,i){return '#mini .xmv .xc:nth-child('+(i+1)+'):before{content:"'+t+'"}'}).join('');
s.textContent+='#mini .xmv .xini{flex:0 0 52px;width:52px;height:52px;margin:0 0 auto;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:700;color:#0d3566;background:linear-gradient(180deg,#fff0b8,#ffcb45 55%,#e0a21f);box-shadow:0 3px 8px #0006}#mini .xmv .xc img~.xini{display:none}';
document.head.appendChild(s);
var m=document.getElementById('mini');if(!m)return;
function ini(){[].forEach.call(m.querySelectorAll('.xmv .xc'),function(c){var n=c.querySelector('b');if(!n||c.querySelector('.xini'))return;
var i=document.createElement('span');i.className='xini';i.textContent=n.textContent.replace(/[^A-Za-z0-9ÁÉÍÓÚÑáéíóúñ]/g,'').slice(0,2).toUpperCase()||'•';c.insertBefore(i,n)})}
new MutationObserver(ini).observe(m,{childList:true,subtree:true});ini();
})();

/*VENCE*/
;(function(){
var m=document.getElementById('mini');if(!m)return;
function http(u){var K=window.Capacitor,H=K&&K.Plugins&&K.Plugins.CapacitorHttp,f=function(){return fetch(u).then(function(r){return r.text()})};
if(!H)return f();return H.get({url:u,responseType:'text',connectTimeout:15000,readTimeout:30000}).then(function(r){return typeof r.data==='string'?r.data:JSON.stringify(r.data)}).catch(function(){return f()})}
var d=document.createElement('div');d.id='xvence';
d.style.cssText='display:none;margin:8px 16px 0;padding:3px 10px;border-radius:8px;border:1px solid #ffcb45;font-size:13px;line-height:1.5;font-weight:700;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
var h=m.querySelector('.mh');m.insertBefore(d,h?h.nextSibling:m.firstChild);
var C={},visto=null;
function pinta(){var x=C[visto];if(!x||x.t===undefined){d.style.display='none';return}
var txt,alerta=false;
if(x.t===0)txt='⏳ Tu cuenta no muestra fecha de vencimiento';
else{var f=new Date(x.t*1000),n=Math.ceil((x.t*1000-Date.now())/864e5),s=f.toLocaleDateString('es',{day:'numeric',month:'short',year:'numeric'});
if(n<=0){txt='⛔ Tu cuenta venció el '+s;alerta=true}
else{alerta=n<=7;txt=(alerta?'⚠️':'⏳')+' Vence en '+n+(n===1?' día':' días')+' · '+s}}
d.textContent=txt;d.style.background=alerta?'#ffcb45':'#0d3566';d.style.color=alerta?'#0d3566':'#fff';d.style.display='block'}
function revisa(){var id=null,S=null;try{id=localStorage.getItem('mrc.last');S=JSON.parse(localStorage.getItem('mrc.s')||'[]').filter(function(x){return x.id===id})[0]}catch(e){}
visto=id;
if(S&&S.server&&S.user&&S.pass){var x=C[id];
if(!x||(x.t===undefined&&Date.now()-x.h>3e5)||Date.now()-x.h>36e5){x=C[id]={h:Date.now(),t:x&&x.t};
http(S.server+'/player_api.php?username='+encodeURIComponent(S.user)+'&password='+encodeURIComponent(S.pass)).then(function(r){var u=JSON.parse(r).user_info;if(!u||!('exp_date' in u))return;x.t=Number(u.exp_date)||0;pinta()}).catch(function(){})}}
pinta()}
revisa();setInterval(revisa,5000);
})();

/*DIAG*/
;(function(){
var $=function(i){return document.getElementById(i)},ad=$('add');
if(!ad||!ad.parentNode||$('xdiag'))return;
function T(p,ms){return Promise.race([p,new Promise(function(_,r){setTimeout(function(){r(new Error('t'))},ms)})])}
function get(u){var t0=Date.now(),K=window.Capacitor,H=K&&K.Plugins&&K.Plugins.CapacitorHttp;
var f=function(){return fetch(u,{cache:'no-store'}).then(function(r){return r.text().then(function(x){return{status:r.status,data:x}})})};
var p=H?H.get({url:u,responseType:'text',connectTimeout:8000,readTimeout:12000}).catch(f):f();
return T(p,15000).then(function(r){r.ms=Date.now()-t0;if(typeof r.data!=='string')r.data=JSON.stringify(r.data);return r})}
function net(){var t0=Date.now();return T(fetch('https://www.gstatic.com/generate_204',{mode:'no-cors',cache:'no-store'}),6000).then(function(){return Date.now()-t0}).catch(function(){return -1})}
function cuenta(){var id,S=null;try{id=localStorage.getItem('mrc.last');S=JSON.parse(localStorage.getItem('mrc.s')||'[]').filter(function(x){return x.id===id})[0]}catch(e){}return S&&S.server&&S.user&&S.pass?S:null}
function diag(){var L=[];
return net().then(function(ms){
L.push(ms<0?['⛔','Internet','No responde. Revisa el módem, el cable o el WiFi']:['✅','Internet','Responde en '+ms+' ms'+(ms>1500?' (lento)':'')]);
if(ms<0)return L;
var S=cuenta();if(!S){L.push(['ℹ️','Proveedor','Esta lista no es Xtream: no se puede revisar la cuenta']);return L}
return get(S.server+'/player_api.php?username='+encodeURIComponent(S.user)+'&password='+encodeURIComponent(S.pass)).then(function(r){
if(r.status>=400){L.push(['⛔','Proveedor','Responde con error '+r.status+(r.status===403?' (puede estar bloqueando tu conexión)':'')]);return L}
var u=null;try{u=JSON.parse(r.data).user_info}catch(e){}
if(!u){L.push(['⚠️','Proveedor','Responde, pero sin datos de cuenta']);return L}
L.push(['✅','Proveedor','Responde en '+r.ms+' ms'+(r.ms>4000?' (lento)':'')]);
if(String(u.auth)==='0')L.push(['⛔','Cuenta','Usuario o clave no válidos']);
else if(u.status&&String(u.status)!=='Active')L.push(['⛔','Cuenta','Estado: '+u.status]);
else L.push(['✅','Cuenta','Activa']);
var mx=Number(u.max_connections),ac=Number(u.active_cons);
if(mx)L.push([ac>=mx?'⚠️':'✅','Conexiones',ac+' de '+mx+' en uso'+(ac>=mx?'. Cierra otros aparatos':'')]);
var ex=Number(u.exp_date);
if(ex){var n=Math.ceil((ex*1000-Date.now())/864e5);L.push([n<=0?'⛔':n<=7?'⚠️':'✅','Vencimiento',n<=0?'Ya venció':'Vence en '+n+(n===1?' día':' días')])}
return L}).catch(function(){L.push(['⛔','Proveedor','No responde (puede estar caído o bloqueado)']);return L})})}
window.mrcDiag=diag;
var b=document.createElement('button');b.id='xdiag';b.type='button';b.className='s';b.textContent='🩺 Revisar conexión';
b.onclick=function(){var o=$('xdiagbox');if(o)o.remove();
o=document.createElement('div');o.id='xdiagbox';
o.style.cssText='position:fixed;left:0;right:0;top:0;bottom:0;z-index:99999;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:16px';
var c=document.createElement('div');c.style.cssText='width:100%;max-width:520px;background:#0d3566;color:#fff;border:2px solid #ffcb45;border-radius:16px;padding:16px;font-size:16px;line-height:1.5';
var h=document.createElement('div');h.textContent='🩺 Revisando conexión…';h.style.cssText='font-weight:700;font-size:20px;color:#ffcb45;margin-bottom:8px';
var l=document.createElement('div');
var x=document.createElement('button');x.type='button';x.textContent='Cerrar';x.style.cssText='margin-top:12px;width:100%;padding:10px;border-radius:10px;border:2px solid #ffcb45;background:#ffcb45;color:#0d3566;font-weight:700;font-size:16px';
x.onclick=function(){o.remove()};
c.appendChild(h);c.appendChild(l);c.appendChild(x);o.appendChild(c);document.body.appendChild(o);x.focus();
diag().then(function(L){h.textContent='🩺 Resultado';L.forEach(function(r){var d=document.createElement('div');d.textContent=r[0]+' '+r[1]+': '+r[2];l.appendChild(d)});x.focus()})};
ad.parentNode.appendChild(b);
})();
