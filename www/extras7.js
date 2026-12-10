;(function(){
/* extras7.js - Mas vistos: une automaticamente los canales mas vistos de TODAS tus listas */
var LS=window.localStorage,$=function(i){return document.getElementById(i)},m=$('mini'),vb=$('vBrowse');
if(!m||!vb)return;
function jget(k,d){try{var v=JSON.parse(LS.getItem(k));return v==null?d:v}catch(e){return d}}
function nz(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
function limp(s){var t=String(s||''),i;for(i=0;i<2;i++)t=t.replace(/^\s*[^|]{1,22}\|\s*/,'');t=t.replace(/\b(?:CASTELLANO|LATINO|DUAL)\b/gi,' ').replace(/\s+/g,' ').trim();return t||String(s||'').trim()}
function listas(){return jget('mrc.s',[])}
/* Suma las veces de cada canal en todas las listas */
function juntar(){var idx={},M={},i;
listas().forEach(function(s){idx[s.id]=1});
for(i=0;i<LS.length;i++){var k=LS.key(i);if(!k||k.indexOf('mrc.p.xmv.')!==0)continue;
var id=k.slice(10);if(!idx[id])continue;
var c=jget(k,{});
Object.keys(c).forEach(function(n){var e=c[n];if(!e||!e.x)return;
var key=nz(limp(e.x.n||n));if(!key)return;
var o=M[key]||(M[key]={c:0,x:e.x,id:id,b:0,l:''});
o.c+=e.c||0;
if((e.c||0)>o.b){o.b=e.c||0;o.id=id;o.x=e.x}
if(!o.l&&e.x.l)o.l=e.x.l})}
return Object.keys(M).map(function(k){return M[k]}).sort(function(a,b){return b.c-a.c}).slice(0,8)}
/* Ir al canal, aunque sea de otra lista */
function tile(cb){var n=0,iv=setInterval(function(){var t=m.querySelector('.mt[data-a="live"]');
if(t){clearInterval(iv);t.click();setTimeout(cb,350)}else if(++n>50)clearInterval(iv)},150)}
function fill(x){var q=$('q');if(!q)return;var k=nz(x.n),set=function(v){q.value=v;q.dispatchEvent(new Event('input',{bubbles:true}))};
set(x.n);var n=0,iv=setInterval(function(){n++;var g=$('grid');if(!g)return;
var bs=[].slice.call(g.querySelectorAll('.cm')),tx=function(b){var s=b.querySelector('span');return nz((s||b).textContent)};
var c=bs.filter(function(b){return tx(b)===k})[0]||bs.filter(function(b){return tx(b).indexOf(k)>=0})[0];
if(c){clearInterval(iv);c.click();return}
if(n===12)set(x.n);
if(n>40)clearInterval(iv)},200)}
function inicio(cb,n){var h=$('vHome');if(h&&!h.classList.contains('hidden'))return cb();if((n||0)>8)return;history.back();setTimeout(function(){inicio(cb,(n||0)+1)},300)}
function ir(id,x){
if(LS.getItem('mrc.last')===id){tile(function(){fill(x)});return}
var i=-1;listas().forEach(function(s,j){if(s.id===id)i=j});if(i<0)return;
inicio(function(){var row=$('srcs')&&$('srcs').children[i],b=row&&row.querySelector('button');if(!b)return;
b.click();setTimeout(function(){tile(function(){fill(x)})},450)})}
/* Dibuja el podio unido (reemplaza el de una sola lista) */
function pinta(){var o=m.querySelector('.xmv');if(o)o.remove();
if(!/mnu/.test(vb.className))return;
var L=juntar();if(!L.length)return;
var d=document.createElement('div'),h=document.createElement('h2'),row=document.createElement('div');
d.className='xmv';row.className='xrow';h.textContent='🔥 Más vistos';d.appendChild(h);d.appendChild(row);
L.forEach(function(e){var x=e.x,b=document.createElement('button'),n=document.createElement('b'),s=document.createElement('small');
b.type='button';b.className='xc';
if(e.l){var im=new Image();im.referrerPolicy='no-referrer';im.className='lg';im.onerror=function(){im.remove()};im.src=e.l;b.appendChild(im)}
n.textContent=limp(x.n);s.textContent=e.c+(e.c>1?' veces':' vez');
b.appendChild(n);b.appendChild(s);
b.onclick=function(ev){ev.stopPropagation();ir(e.id,x)};row.appendChild(b)});
m.insertBefore(d,m.querySelector('.mm'))}
new MutationObserver(pinta).observe(vb,{attributes:true,attributeFilter:['class']});
pinta();
})();
