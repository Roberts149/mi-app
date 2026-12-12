;(function(){
/* extras10.js - Buscar hablando y mas espacio para las caratulas */
if(window.mrcVoz)return;
var destino=null;
var st=document.createElement('style');
st.textContent='#xbkb{display:none!important}'+
'#vBrowse #bt{flex:1 1 0;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'@media(min-width:720px){#vBrowse .top{position:static}#vBrowse .top>.row{flex-wrap:nowrap}#vBrowse .top button{padding-top:8px;padding-bottom:8px}}';
document.head.appendChild(st);
var Q='input#q,input#xqq,input[type=search],input[placeholder*="uscar"]';
window.mrcVoz=function(t){var i=destino;if(!i||!document.contains(i))return;
i.value=String(t||'').replace(/[.?!]+$/,'').trim();
i.dispatchEvent(new Event('input',{bubbles:true}))};
function poner(){
if(!window.MrcVoz)return;
[].forEach.call(document.querySelectorAll(Q),function(i){
var b=i.xvoz;
if(!b){b=document.createElement('button');b.type='button';b.className='s';b.textContent='🎤';
b.style.cssText='width:60px;padding:11px 0;margin:6px 0 6px 8px;vertical-align:middle';
i.style.width='calc(100% - 68px)';i.style.verticalAlign='middle';
b.onclick=function(e){e.preventDefault();e.stopPropagation();destino=i;window.MrcVoz.hablar()};i.xvoz=b}
if(b.previousSibling!==i)i.parentNode.insertBefore(b,i.nextSibling);
var d=i.style.display==='none'?'none':'inline-block';
if(b.style.display!==d)b.style.display=d})}
setInterval(poner,700);poner();
})();
