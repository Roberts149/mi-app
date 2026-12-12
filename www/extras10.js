;(function(){
/* extras10.js - Buscar hablando y quitar boton de copia repetido */
if(window.mrcVoz)return;
var destino=null;
var st=document.createElement('style');
st.textContent='#xbkb{display:none!important}';
document.head.appendChild(st);
var Q='input#q,input#xqq,input[type=search],input[placeholder*="uscar"]';
window.mrcVoz=function(t){var i=destino;if(!i||!document.contains(i))return;
i.value=String(t||'').replace(/[.?!]+$/,'').trim();
i.dispatchEvent(new Event('input',{bubbles:true}))};
function poner(){
if(!window.MrcVoz)return;
[].forEach.call(document.querySelectorAll(Q),function(i){
var b=i.xvoz;
if(!b){b=document.createElement('button');b.type='button';b.className='s';b.textContent='🎤 Buscar hablando';
b.style.cssText='display:block;width:100%;margin:4px 0 8px';
b.onclick=function(e){e.preventDefault();e.stopPropagation();destino=i;window.MrcVoz.hablar()};i.xvoz=b}
if(b.previousSibling!==i)i.parentNode.insertBefore(b,i.nextSibling);
var d=i.style.display==='none'?'none':'block';
if(b.style.display!==d)b.style.display=d})}
setInterval(poner,700);poner();
})();
