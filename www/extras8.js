;(function(){
/* extras8.js - Mis favoritos de TODAS tus listas (canales, peliculas y series) en una sola fila */
var LS=window.localStorage,$=function(i){return document.getElementById(i)},m=$('mini'),vb=$('vBrowse');
if(!m||!vb)return;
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
if(e.l){var im=new Image();im.referrerPolicy='no-referrer';if(e.t==='live')im.className='lg';im.onerror=function(){im.remove()};im.src=e.l;b.appendChild(im)}
n.textContent=limp(e.x.n);b.appendChild(n);
b.onclick=function(ev){ev.stopPropagation();ir(e)};row.appendChild(b)});
if(old){old.parentNode.insertBefore(d,old);old.remove()}else m.insertBefore(d,m.querySelector('.mm'))}
new MutationObserver(pinta).observe(vb,{attributes:true,attributeFilter:['class']});
pinta();
})();
