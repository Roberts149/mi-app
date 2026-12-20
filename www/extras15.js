;(function(){
/* extras15.js - Inicio compacto en pantallas horizontales (tele): caben las dos filas de tarjetas */
var css='@media (min-width:720px) and (orientation:landscape){'
/* las tarjetas van primero; las filas de favoritos y recientes pasan abajo */
+'#mini{display:flex!important;flex-direction:column}'
+'#mini>.mh{order:-2}#mini>#xvence{order:-1}#mini>.mm{order:0}#mini>.xcv{order:1}#mini>.xbad{order:2}'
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
})();
