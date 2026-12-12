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
