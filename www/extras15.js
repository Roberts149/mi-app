;(function(){
/* extras15.js - Inicio compacto en pantallas horizontales (tele): caben las dos filas de tarjetas */
var css='@media (min-width:720px) and (orientation:landscape){'
+'#mini .mh{min-height:0!important;padding-top:10px!important;padding-bottom:12px!important}'
+'#mini.xdor .xtv{width:clamp(40px,7vh,64px)!important;margin-bottom:2px!important}'
+'#mini h1{font-size:clamp(28px,6.5vh,56px)!important}'
+'#mini .ms{font-size:clamp(14px,2.6vh,22px)!important}'
+'#mini .mm{padding-top:8px!important;gap:10px!important}'
+'#mini .mg{gap:10px!important}'
+'#mini .mt{min-height:clamp(96px,17vh,150px)!important;padding:8px!important}'
+'#mini .mt svg{font-size:clamp(28px,5vh,40px)!important;margin-bottom:2px!important}'
+'#mini .mt b{font-size:clamp(15px,2.8vh,18px)!important}'
+'#mini .mt small{font-size:clamp(11px,2vh,13px)!important}'
+'}';
var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);

/* las tarjetas van primero; las filas de favoritos y recientes se quedan abajo */
var Q='(min-width:720px) and (orientation:landscape)',F='.xcv,.xrc,.xmv';  /* filas: continuar viendo/favoritos, recientes, mas vistos */
function hijo(m,sel){for(var i=0;i<m.children.length;i++){var c=m.children[i];if(c.matches&&c.matches(sel))return c}return null}
function mover(){
  var m=document.getElementById('mini');if(!m)return;
  if(!window.matchMedia||!window.matchMedia(Q).matches)return;
  var mm=hijo(m,'.mm');if(!mm)return;
  var k=[].slice.call(m.children),i=k.indexOf(mm),antes=[];
  for(var j=0;j<i;j++)if(k[j].matches&&k[j].matches(F))antes.push(k[j]);
  antes.forEach(function(f){
    var cola=mm;while(cola.nextElementSibling&&cola.nextElementSibling.matches(F))cola=cola.nextElementSibling;
    m.insertBefore(f,cola.nextSibling);
  });
}
var n=0,iv=setInterval(function(){
  var m=document.getElementById('mini');
  if(m){clearInterval(iv);mover();new MutationObserver(mover).observe(m,{childList:true})}
  else if(++n>40)clearInterval(iv);
},300);
})();
