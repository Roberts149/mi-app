;(function(){
/* extras6.js - Busqueda general en TODAS tus listas a la vez */
var LS=window.localStorage,$=function(i){return document.getElementById(i)},D=null,DT=0,tmr=0;
function jget(k,d){try{var v=JSON.parse(LS.getItem(k));return v==null?d:v}catch(e){return d}}
function nz(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
function pm(t){var o=[],m=null;String(t||'').replace(/^\uFEFF/,'').split(/\r?\n/).forEach(function(r){var l=r.trim();if(!l)return;
if(l.indexOf('#EXTINF')===0){var c=l.lastIndexOf(',');m=c>=0?l.slice(c+1).trim():'Canal'}
else if(l[0]!=='#'&&/^https?:\/\//i.test(l)){o.push({n:m||'Canal',t:/\/movie\//.test(l)?'vod':/\/series\//.test(l)?'series':'live'});m=null}});return o}
function opendb(cb){if(!window.indexedDB)return cb(null);try{var q=indexedDB.open('mrc',1);q.onerror=function(){cb(null)};q.onsuccess=function(){cb(q.result)}}catch(e){cb(null)}}
function get(db,k,cb){try{var g=db.transaction('c').objectStore('c').get(k);g.onsuccess=function(){cb(g.result)};g.onerror=function(){cb(null)}}catch(e){cb(null)}}
/* Lee todas las listas guardadas en el aparato */
function cargar(cb){if(D&&Date.now()-DT<6e5)return cb(D);
var S=jget('mrc.s',[]),R=[],falta=[];
opendb(function(db){if(!db){D={L:[],f:[]};return cb(D)}
var i=0;(function sig(){if(i>=S.length){D={L:R,f:falta};DT=Date.now();return cb(D)}
var s=S[i++],L={s:s,i:i-1,it:[]};R.push(L);
if(s.type==='x'){var n=0,t3=['live','vod','series'],got=0;t3.forEach(function(t){get(db,s.id+t,function(c){
var a=c&&c.d&&c.d.i;if(a&&a.length){got++;a.forEach(function(x){if(x&&x.n)L.it.push({n:nz(x.n),x:{n:x.n,t:t}})})}
if(++n===3){if(got<3)falta.push(s.name);setTimeout(sig,0)}})})}
else{get(db,s.id,function(t){if(typeof t==='string'){pm(t).forEach(function(x){L.it.push({n:nz(x.n),x:x})})}else falta.push(s.name);setTimeout(sig,0)})}
})()})}
/* Ir a un resultado, aunque sea de otra lista */
function aviso6(t){var d=document.createElement('div');d.textContent=t;d.style.cssText='position:fixed;left:12px;right:12px;bottom:24px;z-index:99999;background:#1b1b1b;color:#e8c76a;border:2px solid #e8c76a;border-radius:14px;padding:14px 16px;font-size:16px;text-align:center';document.body.appendChild(d);setTimeout(function(){d.remove()},5000)}
function fill(x){var q=$('q');if(!q)return;var nom=String(x.n).replace(/\\/g,'').trim(),k=nz(nom),corto=nom.split(/\s+/).slice(0,3).join(' ');
var set=function(v){q.value=v;q.dispatchEvent(new Event('input',{bubbles:true}))};set(x.n);
var n=0,iv=setInterval(function(){n++;var g=$('grid');if(!g)return;
var bs=[].slice.call(g.querySelectorAll('.cm'));
var tx=function(b){var s=b.querySelector('span');return nz((s||b).textContent)};
var c=bs.filter(function(b){return tx(b)===k})[0]||bs.filter(function(b){return tx(b).indexOf(k)>=0})[0]||(bs.length===1?bs[0]:null);
if(c){clearInterval(iv);c.click();return}
if(n===12)set(x.n);
if(n===30)set(corto);
if(n>60){clearInterval(iv);aviso6('No pude abrir "'+nom+'". Búscala en Películas.')}},200)}
function tile(x){var n=0,iv=setInterval(function(){var m=$('mini'),t=m&&m.querySelector('.mt[data-a="'+x.t+'"]');
if(t){clearInterval(iv);t.click();setTimeout(function(){fill(x)},350)}else if(++n>50)clearInterval(iv)},150)}
function inicio(cb,n){var h=$('vHome');if(h&&!h.classList.contains('hidden'))return cb();if((n||0)>8)return;history.back();setTimeout(function(){inicio(cb,(n||0)+1)},300)}
function ir(L,x){var md=$('modal');if(md)md.click();
setTimeout(function(){
if(LS.getItem('mrc.last')===L.s.id){tile(x);return}
inicio(function(){var row=$('srcs')&&$('srcs').children[L.i],b=row&&row.querySelector('button');if(!b)return;b.click();tile(x)})},400)}
/* Pantalla de busqueda */
function abrir(){var add=$('add');if(!add)return;add.click();var s=$('sheet');s.textContent='';
s.innerHTML='<h3>🔎 Buscar en todas mis listas</h3><input id="xq6" placeholder="Película, serie o canal…" autocomplete="off"><div id="xf6" style="display:flex;gap:5px;flex-wrap:nowrap;overflow-x:auto;margin:10px 0"></div><p class="muted" id="xn6">Cargando…</p><div id="xr6"></div>';
var inp=$('xq6'),flt='';
/* Filtros: Todo / Peliculas / Series / Canales */
function pintaChips(){var f=$('xf6');if(!f)return;f.textContent='';
[['','Todo'],['vod','Películas'],['series','Series'],['live','Canales']].forEach(function(c){
var b=document.createElement('button');b.type='button';b.className='ep s';
b.style.cssText='display:inline-block!important;width:auto!important;flex:0 0 auto;margin:0!important;padding:6px 8px!important;border-radius:16px!important;font-size:12px!important;line-height:1.2!important;min-height:0!important;white-space:nowrap'+(flt===c[0]?';border-color:#e8c76a;color:#e8c76a;font-weight:700':'');
b.textContent=c[1];b.onclick=function(){flt=c[0];pintaChips();pinta()};f.appendChild(b)})}
pintaChips();
function pinta(){var r=$('xr6');if(!r||!D)return;r.textContent='';var q=nz(inp.value);if(q.length<2)return;var w=q.split(' '),tot=0;
D.L.forEach(function(L){var hit=L.it.filter(function(o){return(!flt||o.x.t===flt)&&w.every(function(k){return o.n.indexOf(k)>=0})});if(!hit.length)return;
/* juntar repetidos de la misma lista: "Rambo (1982) x3" */
var seen={},dd=[];hit.forEach(function(o){var k=o.x.t+'|'+o.n;if(seen[k]){seen[k].c++}else{o.c=1;seen[k]=o;dd.push(o)}});hit=dd;
hit.sort(function(a,b){return(a.n.indexOf(w[0])===0?0:1)-(b.n.indexOf(w[0])===0?0:1)});tot+=hit.length;
var h=document.createElement('h4');h.style.cssText='overflow:hidden;text-overflow:ellipsis;white-space:nowrap';h.textContent='📂 '+L.s.name+' ('+hit.length+')';r.appendChild(h);
hit.slice(0,12).forEach(function(o){var b=document.createElement('button');b.type='button';b.className='ep s';
b.textContent=(o.x.t==='vod'?'🎬 ':o.x.t==='series'?'📺 ':'📡 ')+String(o.x.n).replace(/\\/g,'')+(o.c>1?'  ×'+o.c:'');b.onclick=function(){ir(L,o.x)};r.appendChild(b)});
if(hit.length>12){var p=document.createElement('p');p.className='muted';p.textContent='Hay más: escribe más letras para afinar.';r.appendChild(p)}});
if(!tot){var p=document.createElement('p');p.className='muted';p.textContent='Sin resultados.';r.appendChild(p)}
else{var sm=document.createElement('p');sm.className='muted';sm.style.fontSize='13px';sm.textContent=tot+(tot>1?' resultados':' resultado');r.insertBefore(sm,r.firstChild)}}
cargar(function(d){var t=$('xn6');if(!t)return;
var tn=0;d.L.forEach(function(L){tn+=L.it.length});
/* listas de texto/ejemplo sin contenido no cuentan ni avisan; una lista Xtream sin cargar si avisa */
var ign={},cnt=0;d.L.forEach(function(L){if(!L.it.length&&L.s.type!=='x')ign[L.s.name]=1;else cnt++});
var fl=d.f.filter(function(q){return !ign[q]});
var nf=function(v){return String(v).replace(/\B(?=(\d{3})+(?!\d))/g,'.')};
t.textContent='Buscando en '+cnt+(cnt===1?' lista':' listas')+' · '+nf(tn)+' elementos';
if(fl.length){var w2=document.createElement('p');w2.className='muted';w2.style.fontSize='13px';
w2.textContent='⚠ '+fl.length+(fl.length>1?' listas sin cargar del todo: ':' lista sin cargar del todo: ')+fl.slice(0,2).map(function(q){q=String(q);return q.length>22?q.slice(0,22)+'…':q}).join(', ')+(fl.length>2?' y '+(fl.length-2)+' más':'')+'. Entra una vez a cada una.';
t.parentNode.insertBefore(w2,t.nextSibling)}
pinta()});
inp.oninput=function(){clearTimeout(tmr);tmr=setTimeout(pinta,200)};inp.focus()}
/* Toma el boton BUSCAR del menu azul (cualquier lista, aunque no tenga peliculas), con toque o con OK del control */
function tomar(e){var t=e.target&&e.target.closest&&e.target.closest('#mini [data-a="q"]');
if(!t)return;e.stopImmediatePropagation();e.preventDefault();abrir()}
document.addEventListener('click',tomar,true);
document.addEventListener('keydown',function(e){if(e.key==='Enter'||e.keyCode===13||e.keyCode===23)tomar(e)},true);
})();
