;(function(){
/* extras9.js - Tema "Azul y dorado" para el menu de inicio (se elige en Listas y ajustes) */
var LS=window.localStorage,$=function(i){return document.getElementById(i)},m=$('mini'),vb=$('vBrowse'),ad=$('add');
if(!m||!vb||$('xdor-st'))return;
var KEY='mrc.tema9';
var st=document.createElement('style');st.id='xdor-st';
var G='linear-gradient(180deg,#fff6bf,#f4c542 48%,#b8841f)',S='linear-gradient(180deg,#ffffff,#d6e0ee 55%,#8fa6c2)';
st.textContent=
'#mini .xtv,#mini .xbad{display:none}'+
/* nombres largos se parten en lugar de cortarse; margen de seguridad en tele (overscan) */
'#mini .xc b{overflow-wrap:anywhere}'+
'@media(min-width:720px){#mini .mh{padding-left:calc(3vw + 18px)!important;padding-right:calc(3vw + 18px)!important}#mini>:not(.mh){margin-left:3vw!important;margin-right:3vw!important}#mini .mc{right:calc(3vw + 14px)!important}}'+
'#vBrowse.mnu.xdor{background:radial-gradient(ellipse at 50% 0%,#6cc0f7 0%,#2f80d0 36%,#0e4a94 68%,#082a57)}'+
/* banner */
'#mini.xdor .mh{border-bottom:4px solid #f4c542;box-shadow:0 6px 18px #031a3a88,0 2px 0 #fff3b0 inset}'+
'#mini.xdor .mh:before{background:linear-gradient(90deg,#082a57 4%,#082a57bb 42%,#082a5700 78%)}'+
'#mini.xdor .xtv{display:block;width:clamp(56px,9vw,92px);height:auto;margin:0 0 6px;filter:drop-shadow(0 3px 5px #0009)}'+
'#mini.xdor h1{background:'+G+';-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none;filter:drop-shadow(0 3px 4px #031a3acc)}'+
'#mini.xdor h1 span{background:'+S+';-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none}'+
'#mini.xdor .ms{color:#ffe9a0}'+
'#mini.xdor .mc{background:#082a57cc;border:1px solid #f4c542;color:#fff}#mini.xdor .mc b{color:#ffe9a0}'+
/* menu lateral */
'#mini.xdor nav{background:linear-gradient(180deg,#0e4a94cc,#082a57dd);border:1px solid #f4c54288;box-shadow:0 6px 16px #031a3a77}'+
'#mini.xdor nav svg{stroke:#f4c542}'+
/* botones grandes */
'#mini.xdor .mt{background:linear-gradient(165deg,#2478cc,#0e4a94 55%,#082a57);box-shadow:inset 0 0 0 2px #f4c542,inset 0 0 0 5px #082a57,inset 0 0 0 6px #f4c54299,0 8px 18px #031a3a99}'+
'#mini.xdor .mt svg{stroke:#f4c542;filter:drop-shadow(0 2px 3px #0008)}'+
'#mini.xdor .mt b{color:#fff;text-shadow:0 2px 4px #031a3a}#mini.xdor .mt small{color:#ffe9a0}'+
'#mini.xdor .mt:focus{box-shadow:0 0 0 3px #fff,0 0 28px #f4c542}'+
/* filas: mas vistos, favoritos, recientes */
'#mini.xdor .xcv h2{color:#f4c542;text-shadow:0 2px 4px #031a3a}'+
'#mini.xdor .xc{box-shadow:inset 0 0 0 2px #f4c542aa}'+
/* celular: banner mas compacto */
'@media(max-width:719px){#mini.xdor .mh{min-height:0;padding:12px 16px 14px}#mini.xdor .xtv{width:44px;margin-bottom:2px}#mini.xdor h1{font-size:28px}#mini.xdor h1 span{font-size:1.15em}#mini.xdor .ms{font-size:16px}#mini.xdor .mc{margin-bottom:6px}}'+
/* franja inferior */
'#mini.xdor .xbad{display:flex;flex-direction:column;align-items:center;gap:12px;padding:8px 16px 30px}'+
'#mini.xdor .xplat{color:#ffe9a0;opacity:.85;font-size:14px;letter-spacing:.08em}'+
'#mini.xdor .xtbtn{border:1px solid #f4c542;border-radius:12px;padding:8px 20px;background:#082a57aa;color:#ffe9a0;font-size:15px}'+
/* resto de la app: Listas y ajustes, rejillas y ventanas en azul y dorado */
'html.xa,html.xa body{background:linear-gradient(180deg,#2f80d0,#0e4a94 45%,#082a57) fixed;color:#fff}'+
'html.xa .muted{color:#d7e6fa}html.xa .brand{color:#ffe9a0}html.xa .pill{border-color:#f4c542;color:#ffe9a0}'+
'html.xa .src{background:linear-gradient(165deg,#1d6cc2,#0c3f7f);border:1px solid #f4c542aa;box-shadow:0 6px 14px #031a3a66}html.xa .src b{color:#ffe9a0}'+
'html.xa button.s,html.xa .chip{background:#0b3a78;color:#ffe9a0;border:1px solid #f4c542}'+
'html.xa .tabs button.on,html.xa .chip.on{background:linear-gradient(135deg,#fff0b8,#f4c542 55%,#b8841f);color:#0d3566}'+
'html.xa .top{background:#0b3a78ee}'+
'html.xa .cm{background:#0f427d;color:#ffe9a0;border:1px solid #f4c54266}'+
'html.xa .sheet{background:#0b3a78;border:1px solid #f4c542aa}html.xa .sheet h3{color:#ffe9a0}html.xa .sheet h4{color:#f4c542}'+
'html.xa input,html.xa select{background:#082a57;border:1px solid #f4c54299;color:#fff}'+
'html.xa #toast{background:#082a57;border-color:#f4c542;color:#ffe9a0}';
document.head.appendChild(st);
/* logo dorado en el banner */
var mb=m.querySelector('.mb');
if(mb){var lg=document.createElement('div');
lg.innerHTML='<svg class="xtv" viewBox="0 0 120 112" aria-hidden="true"><defs><linearGradient id="xgd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6bf"/><stop offset=".5" stop-color="#f4c542"/><stop offset="1" stop-color="#b8841f"/></linearGradient></defs>'+
'<path d="M38 18 52 32 66 14" fill="none" stroke="url(#xgd)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'+
'<rect x="14" y="30" width="92" height="64" rx="14" fill="#0a3a78" stroke="url(#xgd)" stroke-width="7"/>'+
'<path d="M50 48 78 62 50 76z" fill="url(#xgd)" stroke="none"/>'+
'<path d="M6 84C30 112 92 114 116 82" fill="none" stroke="url(#xgd)" stroke-width="5" stroke-linecap="round"/></svg>';
mb.insertBefore(lg.firstChild,mb.firstChild)}
/* franja inferior: plataformas (solo texto) y cambio rapido de tema */
var bd=document.createElement('div');bd.className='xbad';
var pl=document.createElement('div');pl.className='xplat';pl.textContent='Google TV · Fire TV · Android';bd.appendChild(pl);
var tb=document.createElement('button');tb.type='button';tb.className='xtbtn';tb.textContent='🎨 Volver al diseño clásico';
tb.onclick=function(ev){ev.stopPropagation();alterna()};bd.appendChild(tb);
m.appendChild(bd);
/* boton para elegir el tema en Listas y ajustes */
var bt=document.createElement('button');bt.id='xtema9';bt.type='button';bt.className='s';
function on(){return LS.getItem(KEY)!=='clasico'}
function aplica(){var o=on();m.classList.toggle('xdor',o);vb.classList.toggle('xdor',o);document.documentElement.classList.toggle('xa',o);bt.textContent='🎨 Diseño: '+(o?'Azul y dorado':'Azul clásico')}
function alterna(){try{LS.setItem(KEY,on()?'clasico':'dorado')}catch(e){}aplica();
var t=$('toast');if(t){t.textContent=on()?'Tema azul y dorado puesto':'Tema azul clásico puesto';t.classList.add('show');setTimeout(function(){t.classList.remove('show')},2400)}}
bt.onclick=alterna;
if(ad&&ad.parentNode)ad.parentNode.appendChild(bt);
aplica();
})();
