;(function(){
/* extras8.js - Mis favoritos de TODAS tus listas (canales, peliculas y series) en una sola fila */
var LS=window.localStorage,$=function(i){return document.getElementById(i)},m=$('mini'),vb=$('vBrowse');
if(!m||!vb)return;
var sf=document.createElement('style');
sf.textContent='#mini .xfav .xrow{align-items:stretch!important}'+
'#mini .xfav .xc{position:relative;flex:0 0 128px!important;height:auto!important;min-height:150px;box-sizing:border-box;justify-content:flex-start;align-items:center;text-align:center;padding:8px 6px 6px}'+
'#mini .xfav .xc img{width:100%!important;height:80px!important;flex:0 0 80px;aspect-ratio:auto!important;object-fit:contain!important;background:none!important;margin:0 0 8px}'+
'#mini .xfav .xc b{display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;white-space:normal!important;width:100%;height:auto!important;font-size:16px!important;line-height:1.2!important;flex:none;padding:0!important}'+
'#mini .xfav .xini{flex:0 0 64px;width:64px;height:64px;margin:0 0 8px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:700;color:#0d3566;background:linear-gradient(180deg,#fff0b8,#ffcb45 55%,#e0a21f);box-shadow:0 3px 8px #0006}#mini .xfav .xc img~.xini{display:none}';
document.head.appendChild(sf);
function ini(b,n){var i=document.createElement('span');i.className='xini';i.textContent=String(n).replace(/[^A-Za-z0-9ÁÉÍÓÚÑáéíóúñ]/g,'').slice(0,2).toUpperCase()||'•';b.insertBefore(i,b.firstChild)}
function jget(k,d){try{var v=JSON.parse(LS.getItem(k));return v==null?d:v}catch(e){return d}}
function nz(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
function limp(s){var t=String(s||''),i;for(i=0;i<2;i++)t=t.replace(/^\s*[^|]{1,22}\|\s*/,'');t=t.replace(/\b(?:CASTELLANO|LATINO|DUAL)\b/gi,' ').replace(/\s+/g,' ').trim();return t||String(s||'').trim()}
function listas(){return jget('mrc.s',[])}
/* Junta los favoritos de todas las listas; primero los de la lista abierta */
function juntar(){var S=listas(),act=LS.getItem('mrc.last'),ids=[],M={},out=[];
if(act)ids.push(act);
S.forEach(function(s){if(s.id!==act)ids.push(s.id)});
ids.forEach(function(id){
if(!S.some(function(s){return s.id===id}))return;
jget('mrc.f.'+id,[]).forEach(function(x){if(!x||!x.n)return;
var t=x.t||'live',key=t+'|'+nz(limp(x.n));
if(M[key]){if(!M[key].l&&x.l)M[key].l=x.l;return}
M[key]={x:x,t:t,id:id,l:x.l||''};out.push(M[key])})});
return out.slice(0,16)}
/* Ir al favorito, aunque sea de otra lista */
function tile(t,cb){var n=0,iv=setInterval(function(){var b=m.querySelector('.mt[data-a="'+t+'"]');
if(b){clearInterval(iv);b.click();setTimeout(cb,350)}else if(++n>50)clearInterval(iv)},150)}
function fill(x){var q=$('q');if(!q)return;var k=nz(x.n),set=function(v){q.value=v;q.dispatchEvent(new Event('input',{bubbles:true}))};
set(x.n);var n=0,iv=setInterval(function(){n++;var g=$('grid');if(!g)return;
var bs=[].slice.call(g.querySelectorAll('.cm')),tx=function(b){var s=b.querySelector('span');return nz((s||b).textContent)};
var c=bs.filter(function(b){return tx(b)===k})[0]||bs.filter(function(b){return tx(b).indexOf(k)>=0})[0];
if(c){clearInterval(iv);c.click();return}
if(n===12)set(x.n);
if(n>40)clearInterval(iv)},200)}
function inicio(cb,n){var h=$('vHome');if(h&&!h.classList.contains('hidden'))return cb();if((n||0)>8)return;history.back();setTimeout(function(){inicio(cb,(n||0)+1)},300)}
function ir(e){var x=e.x,t=e.t;
if(LS.getItem('mrc.last')===e.id){tile(t,function(){fill(x)});return}
var i=-1;listas().forEach(function(s,j){if(s.id===e.id)i=j});if(i<0)return;
inicio(function(){var row=$('srcs')&&$('srcs').children[i],b=row&&row.querySelector('button');if(!b)return;
b.click();setTimeout(function(){tile(t,function(){fill(x)})},450)})}
/* Dibuja la fila (en el lugar de la de una sola lista) */
function pinta(){var old=m.querySelector('.xfav');
if(!/mnu/.test(vb.className)){return}
var L=juntar();
if(!L.length){if(old)old.remove();return}
var d=document.createElement('div'),h=document.createElement('h2'),row=document.createElement('div');
d.className='xcv xfav';row.className='xrow';h.textContent='⭐ Mis favoritos';d.appendChild(h);d.appendChild(row);
L.forEach(function(e){var b=document.createElement('button'),n=document.createElement('b');b.type='button';b.className='xc';
var nm=limp(e.x.n);n.textContent=nm;ini(b,nm);
if(e.l){var im=new Image();im.referrerPolicy='no-referrer';if(e.t==='live')im.className='lg';im.style.display='none';im.onload=function(){im.style.display='';var q=b.querySelector('.xini');if(q)q.remove()};im.onerror=function(){im.remove()};im.src=e.l;b.appendChild(im)}
b.appendChild(n);
b.onclick=function(ev){ev.stopPropagation();ir(e)};row.appendChild(b)});
if(old){old.parentNode.insertBefore(d,old);old.remove()}else m.insertBefore(d,m.querySelector('.mm'))}
new MutationObserver(pinta).observe(vb,{attributes:true,attributeFilter:['class']});
pinta();

/* Pantalla FAVORITOS: todas las listas juntas, con filtros */
var st=document.createElement('style');
st.textContent='#xfv{position:fixed;inset:0;z-index:46;overflow:auto;padding:calc(12px + env(safe-area-inset-top,0px)) 4vw 28px;background:linear-gradient(160deg,#1c62ad,#0b2f5c);color:#fff;font-family:Oswald,Arial,sans-serif}'+
'#xfv .xt{display:flex;align-items:center;gap:12px}#xfv h2{margin:0;color:#ffcb45;font-size:22px}#xfv h4{margin:16px 0 6px;color:#fff0b8;font-size:17px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
'#xfv .xb{background:#ffcb45;color:#0d3566;border:0;border-radius:10px;padding:8px 14px;font-weight:700;font-size:15px;white-space:nowrap}'+
'#xfv .xf{display:flex;gap:5px;flex-wrap:nowrap;overflow-x:auto;margin:12px 0 4px}#xfv .xf button{flex:0 0 auto;background:#0f427d;color:#fff;border:1px solid #ffcb4588;border-radius:16px;padding:6px 10px;font-size:13px}#xfv .xf button.on{border-color:#ffcb45;color:#ffcb45;font-weight:700}'+
'#xfv .xe{display:block;width:100%;text-align:left;background:#0f427d;color:#fff;border:1px solid #ffcb4566;border-radius:12px;padding:12px 14px;margin:6px 0;font-size:17px}'+
'#xfv button:focus{outline:4px solid #fff;box-shadow:0 0 18px #ffcb45;background:#ffcb45;color:#111}#xfv .xi{margin:10px 0;opacity:.9}';
document.head.appendChild(st);
var box=null,after=null,flt='',libre=false;
function el(t,x,p,c){var e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;if(p)p.appendChild(e);return e}
function lee(){var S=listas(),act=LS.getItem('mrc.last'),ord=S.slice().sort(function(a,b){return(a.id===act?0:1)-(b.id===act?0:1)});
return ord.map(function(s){var seen={},it=[];
jget('mrc.f.'+s.id,[]).forEach(function(x){if(!x||!x.n)return;var t=x.t||'live',k=t+'|'+nz(limp(x.n));if(seen[k])return;seen[k]=1;it.push({x:x,t:t})});
return{s:s,it:it}}).filter(function(L){return L.it.length})}
function abrirF(){if(box)return;
box=el('section','',document.body);box.id='xfv';
var t=el('div','',box,'xt'),v=el('button','‹ Volver',t,'xb');v.type='button';v.onclick=function(){history.back()};
el('h2','⭐ Mis favoritos',t);
var f=el('div','',box,'xf'),c=el('div','',box);flt='';
function chips(){f.textContent='';[['','Todo'],['live','Canales'],['vod','Películas'],['series','Series']].forEach(function(o){
var b=el('button',o[1],f);b.type='button';if(flt===o[0])b.className='on';b.onclick=function(){flt=o[0];chips();lista()}})}
function lista(){c.textContent='';var D=lee(),tot=0;
D.forEach(function(L){var it=L.it.filter(function(e){return !flt||e.t===flt});if(!it.length)return;tot+=it.length;
el('h4','📂 '+L.s.name+' ('+it.length+')',c);
it.forEach(function(e){var b=el('button',(e.t==='vod'?'🎬 ':e.t==='series'?'📺 ':'📡 ')+limp(e.x.n),c,'xe');b.type='button';
b.onclick=function(){after=function(){ir({x:e.x,t:e.t,id:L.s.id})};history.back()}})});
if(!tot)el('p',D.length?'No hay favoritos de este tipo.':'Aún no tienes favoritos en ninguna lista.',c,'xi');
var o=el('button','Ver solo la lista abierta',c,'xe');o.type='button';
o.onclick=function(){after=function(){libre=true;var q=m.querySelector('.mt[data-a="fav"]');if(q)q.click();libre=false};history.back()}}
chips();lista();
history.pushState({v:'browse',xe:1},'');v.focus()}
window.addEventListener('popstate',function(){if(!box)return;box.remove();box=null;var f=after;after=null;if(f)setTimeout(f,80)});
/* Control remoto: flechas para moverse por la pantalla de favoritos */
function mover(d){var a=[].slice.call(box.querySelectorAll('button')).filter(function(n){return n.getClientRects().length}),c=document.activeElement;
if(a.indexOf(c)<0){if(a[0])a[0].focus();return}
var q=c.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,best=null,sc=1e9;
a.forEach(function(n){if(n===c)return;var p=n.getBoundingClientRect(),dx=p.left+p.width/2-x,dy=p.top+p.height/2-y,al=dx*d[0]+dy*d[1];if(al<=4)return;
var v=al+Math.abs(d[0]?dy:dx)*2.2;if(v<sc){sc=v;best=n}});
if(best){best.focus();best.scrollIntoView({block:'nearest'})}}
window.addEventListener('keydown',function(e){if(!box)return;
if(e.key==='Escape'){history.back();return}
var d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(!d)return;
e.preventDefault();e.stopImmediatePropagation();mover(d)},true);
function tomarF(e){if(libre)return;var t=e.target&&e.target.closest&&e.target.closest('#mini [data-a="fav"]');
if(!t)return;e.stopImmediatePropagation();e.preventDefault();abrirF()}
document.addEventListener('click',tomarF,true);
document.addEventListener('keydown',function(e){if(e.key==='Enter'||e.keyCode===13||e.keyCode===23)tomarF(e)},true);
})();
