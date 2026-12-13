;(function(){
/* extras11.js - Ordenar Listas y ajustes */
var N=['📋 Mis listas','▶ Reproducción','🎨 Personalizar','🩺 Ayuda'];
var R=[/agregar lista|auto-actualizar|copia|respald|restaurar/i,/reproductor|reproducci|audio|idioma|abre en|dormir/i,/diseño|tema|parental|favoritos|tmdb|perfil/i];
var H=[];
function grupo(t){for(var i=0;i<R.length;i++)if(R[i].test(t))return i;return 3}
function poner(){var a=document.getElementById('add');if(!a)return;var f=a.parentNode;
[].forEach.call(document.querySelectorAll('#vHome button'),function(b){
if(b.parentNode!==f&&/copia de seguridad|tema:/i.test(b.textContent))f.appendChild(b)});
if(!H.length)N.forEach(function(n,i){var d=document.createElement('div');d.textContent=n;
d.style.cssText='flex:0 0 100%;color:#f4df9b;font-weight:800;font-size:18px;margin-top:8px';
d.style.order=i*2;H.push(d)});
H.forEach(function(d){if(d.parentNode!==f)f.appendChild(d)});
[].forEach.call(f.children,function(b){if(H.indexOf(b)>=0)return;
var o=String(grupo(b.textContent)*2+1);if(b.style.order!==o)b.style.order=o})}
setInterval(poner,700);poner();
})();
;(function(){
/* Guia de TV en 3 columnas: categorias, canales y vista (pantalla acostada o tele) */
var $=function(i){return document.getElementById(i)},v=$('vid'),grid=$('grid'),chips=$('chips'),pl=$('pl');
if(!v||!grid||!chips||!pl||$('x3css'))return;
var st=document.createElement('style');st.id='x3css';
st.textContent='html body.x3 div#xp#xp{background:transparent!important;z-index:99998}#x3a,#x3b,#x3r{background:#06183a}'
+'#x3a,#x3b{position:absolute;top:0;bottom:0;overflow:auto;box-sizing:border-box;padding:6px;border-right:2px solid #d4af37}'
+'#x3a{left:0;width:25%}#x3b{left:25%;width:37%}'
+'#x3r{position:absolute;left:62%;right:0;top:56%;bottom:0;overflow:auto;padding:8px 12px;color:#fff}'
+'#x3r b{display:block;color:#f4df9b;font-size:18px}#x3r p{white-space:pre-line;font-size:13px;margin:6px 0;color:#cfe0ff}'
+'body.x3 #xp button{min-height:40px;gap:8px}body.x3 #xp button span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
+'body.x3 #xp button i{font-style:normal;color:#d4af37;font-size:12px}body.x3 #xp button:focus i{color:#000}'
+'body.x3 #xp .xlg{width:32px;height:32px;font-size:16px}body.x3 #xp button.on{border-color:#d4af37;color:#f4df9b}body.x3 #xp button.on:focus{color:#000}'
+'body.x3 #xp #x3r button{justify-content:center}'
+'body.x3.xpm #vid{position:fixed!important;top:0!important;left:62%!important;width:38%!important;height:56%!important}';
/* Margen para teles que recortan las orillas (solo sin pantalla tactil) */
st.textContent+='body.x3.tele #x3a,body.x3.tele #x3b{padding-top:4vh;padding-bottom:4vh}body.x3.tele #x3a{width:28%;padding-left:4vw}body.x3.tele #x3b{left:28%;width:34%}body.x3.tele #x3r{padding-right:4vw;padding-bottom:4vh}';
if(!navigator.maxTouchPoints)document.body.classList.add('tele');
document.head.appendChild(st);
var counts={},tm=0;
function el(t,c,x,p){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;if(p)p.appendChild(e);return e}
function cards(){return [].filter.call(grid.children,function(c){return c.classList.contains('card')})}
function name(c){var s=c.querySelector('.cm span');return (s?s.textContent:c.textContent).trim().slice(0,60)}
function cur(){return ($('pt').textContent||'').trim()}
function tab(t){return document.querySelector('#tabs button[data-t="'+t+'"]')}
function on(t){var b=tab(t);return b&&b.classList.contains('on')}
function mine(){return !!$('x3a')}
function close(){var p=$('xp');if(p)p.remove()}
/* En vivo: no es pestana de peliculas/series ni un enlace de pelicula (la duracion no sirve: cambia en cada canal) */
function envivo(){var h=window.__xh,u=v.currentSrc||v.src||'';if(!/^https?:/i.test(u)&&h&&h.url)u=h.url;return !on('vod')&&!on('series')&&!/\/(movie|series)\/|\.(mp4|mkv|avi|mov|m4v)(\?|$)/i.test(u)}

/* Memoria: ultima categoria y canal, por lista */
function mk(){return 'mrc.x3m.'+(localStorage.getItem('mrc.last')||'')}
function catOn(){var c=chips.querySelector('.on');return c?c.textContent:''}
function guarda(n){var c=catOn();if(!n||!c||!on('live'))return;try{localStorage.setItem(mk(),JSON.stringify({c:c,n:n}))}catch(e){}}
grid.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('.card');if(c&&e.isTrusted&&!e.target.closest('.fav'))guarda(name(c))},true);
/* Cambio de canal con las flechas dentro de una categoria */
new MutationObserver(function(){var n=cur(),a=chips.querySelector('.on');if(a&&a!==chips.firstElementChild&&cards().some(function(c){return name(c)===n}))guarda(n)}).observe($('pt'),{childList:true,characterData:true,subtree:true});
function ubica(n,t){var m=$('x3b');if(!m||cur()!==n)return;
var b=[].filter.call(m.querySelectorAll('button'),function(x){return x.__k===n})[0];
if(b){b.focus();b.scrollIntoView({block:'center'});var c=$('x3a').querySelector('button.on');if(c)c.scrollIntoView({block:'nearest'});return}
var more=$('more');if(t<40&&more&&!more.classList.contains('hidden'))more.click();
if(t<40)setTimeout(function(){ubica(n,t+1)},250)}
function recuerda(){var x=null;try{x=JSON.parse(localStorage.getItem(mk()))}catch(e){}
if(!x||x.n!==cur()||!on('live'))return;
if(catOn()!==x.c){var c=[].filter.call(chips.children,function(y){return y.textContent===x.c})[0];if(!c)return;c.click()}
setTimeout(function(){ubica(x.n,0)},300)}

/* Cantidad de canales por categoria, leida de la lista guardada */
function count(){counts={};var id=localStorage.getItem('mrc.last');if(!id)return;
var r=indexedDB.open('mrc',1);r.onsuccess=function(){var s=r.result.transaction('c').objectStore('c');
s.get(id+'live').onsuccess=function(e){var x=e.target.result;
if(x&&x.d){var n={};x.d.c.forEach(function(c){n[c.id]=c.name});x.d.i.forEach(function(i){var k=n[i.g];counts[k]=(counts[k]||0)+1});cats();return}
s.get(id).onsuccess=function(ev){String(ev.target.result||'').split('\n').forEach(function(l){if(l.indexOf('#EXTINF')!==0||/\/(movie|series)\//.test(l))return;var g=(l.match(/group-title="([^"]*)"/i)||[])[1]||'General';counts[g]=(counts[g]||0)+1});cats()}}}}

function cats(){var a=$('x3a');if(!a)return;var had=a.contains(document.activeElement),ft=had?document.activeElement.__k:null;a.textContent='';
function add(k,label,sel,n,fn){var b=el('button',sel?'on':'',null,a);b.type='button';b.__k=k;el('span','',label,b);if(n)el('i','',n,b);b.onclick=fn;if(ft===k)b.focus()}
add('*fav','⭐ Favoritos',on('fav'),0,function(){tab('fav').click()});
/* Fuera de En vivo (Recientes, Favoritos) no hay categorias: boton para volver a ellas */
if(!on('live'))add('*live','📺 TV en vivo',false,0,function(){tab('live').click()});
[].forEach.call(chips.children,function(c){var n=c.textContent;add(n,n,c.classList.contains('on'),counts[n],function(){c.click()})});
}

/* En Favoritos la guia muestra solo canales en vivo */
function novivo(){var o={},a=[];try{a=JSON.parse(localStorage.getItem('mrc.f.'+JSON.parse(localStorage.getItem('mrc.last'))))||[]}catch(e){}
if(!a.length)try{a=JSON.parse(localStorage.getItem('mrc.f.'+localStorage.getItem('mrc.last')))||[]}catch(e){}
a.forEach(function(x){if(x.t==='vod'||x.t==='series'||/\/(movie|series)\/|\.(mp4|mkv|avi)(\?|$)/i.test(x.u||''))o[String(x.n).trim()]=1});return o}

function chans(){var m=$('x3b');if(!m)return;var had=m.contains(document.activeElement),fn=had?document.activeElement.__k:null;m.textContent='';var sel=null;
var no=on('fav')?novivo():{},i=-1;cards().forEach(function(c){var k=name(c);if(no[k])return;i++;var b=el('button',k===cur()?'cur':'',null,m);b.type='button';b.__k=k;
el('i','',i+1,b);var g=el('div','xlg',k.charAt(0).toUpperCase(),b),im=c.querySelector('img');
if(im&&im.src){var x=new Image();x.onload=function(){g.textContent='';g.style.backgroundImage='url("'+x.src.replace(/"/g,'%22')+'")'};x.src=im.src}
el('span','',k,b);var f=c.querySelector('.fav');if(f&&f.textContent==='★')el('i','','★',b);
b.onclick=function(){guarda(k);var z=cards().filter(function(y){return name(y)===k})[0];if(z&&window.MRC_pick)window.MRC_pick(z,b)};
if(k===cur())sel=b;if(fn===k)b.focus()});
var more=$('more');if(more&&!more.classList.contains('hidden')){var mb=el('button','','▼ Más canales',m);mb.type='button';mb.onclick=function(){more.click()}}
if(!m.children.length)el('p','',on('fav')?'Sin favoritos todavía':'Cargando…',m);
if(had&&!m.contains(document.activeElement)){var f1=m.querySelector('button');if(f1)f1.focus()}
if(!had&&sel)sel.scrollIntoView({block:'center'})}

function info(){var r=$('x3r');if(!r)return;var t='';[].some.call(pl.querySelectorAll('div'),function(d){var s=(d.textContent||'').trim();if(!d.children.length&&/^Ahora:/.test(s)){t=s.replace(/\s+·\s+Sigue:/,'\nSigue:');return true}return false});
var h=r.querySelector('b'),p=r.querySelector('p');if(h.textContent!==cur())h.textContent=cur();t=t||'Toca otra vez el canal para verlo en grande';if(p.textContent!==t)p.textContent=t}

function build(){var o=el('div','',null,null);o.id='xp';el('div','',null,o).id='x3a';el('div','',null,o).id='x3b';
var r=el('div','',null,o);r.id='x3r';el('b','','',r);el('p','','',r);var f=el('button','','⛶ Pantalla completa',r);f.type='button';f.onclick=close;
document.body.appendChild(o);cats();chans();info();count();
var s=$('x3b').querySelector('button.cur')||$('x3b').querySelector('button');if(s)s.focus();recuerda()}

/* Cambia el panel viejo por la guia cuando hay espacio y es TV en vivo */
function cambiar(){var p=$('xp'),a=document.activeElement;
if(p&&p.querySelector('.l')&&window.innerWidth>window.innerHeight&&envivo()&&!(a&&a.tagName==='INPUT')){p.remove();build()}
document.body.classList.toggle('x3',mine())}
new MutationObserver(cambiar).observe(document.body,{childList:true});
setInterval(cambiar,500);
new MutationObserver(function(){if(!mine())return;clearTimeout(tm);tm=setTimeout(function(){cats();chans()},150)}).observe(grid,{childList:true});
setInterval(function(){if(mine())info()},700);
window.addEventListener('resize',function(){if(mine()&&window.innerWidth<window.innerHeight)close()});

/* Control remoto */
var KEYS=[13,23,66,37,38,39,40,27,8,4];
window.addEventListener('keydown',function(e){if(!mine()||KEYS.indexOf(e.keyCode)<0)return;e.preventDefault();e.stopImmediatePropagation();
var k=e.keyCode,a=document.activeElement,cols=[$('x3a'),$('x3b'),$('x3r')],c=-1;cols.forEach(function(x,i){if(x.contains(a))c=i});
if(k===27||k===8||k===4){close();return}
if(c<0){var s=cols[1].querySelector('button');if(s)s.focus();return}
if(k===13||k===23||k===66){if(!e.repeat)a.click();return}
if(k===38||k===40){var bs=[].slice.call(cols[c].querySelectorAll('button')),j=Math.max(0,Math.min(bs.length-1,bs.indexOf(a)+(k===40?1:-1)));bs[j].focus();bs[j].scrollIntoView({block:'nearest'});return}
var d=c+(k===39?1:-1);if(d<0||d>2){close();return}
var t=cols[d].querySelector('button.cur,button.on')||cols[d].querySelector('button');if(t){t.focus();t.scrollIntoView({block:'nearest'})}},true);
window.addEventListener('keyup',function(e){if(mine()&&KEYS.indexOf(e.keyCode)>=0){e.preventDefault();e.stopImmediatePropagation()}},true);
})();
