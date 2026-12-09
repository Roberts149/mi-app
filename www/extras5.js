;(function(){
var $=function(i){return document.getElementById(i)},LS=window.localStorage,v=$('vid'),grid=$('grid');
if(!v||!grid)return;
var st=document.createElement('style');
st.textContent='#xq{display:none;width:100%;box-sizing:border-box;margin:4px 0 8px;padding:10px;font-size:16px;border-radius:10px;border:1px solid #d4af37;background:#000;color:#fff}#xp .xh{color:#d4af37;font-size:12px;font-weight:700;margin:10px 6px 4px}';
document.head.appendChild(st);
function cards(){return [].filter.call(grid.children,function(c){return c.classList.contains('card')})}
function name(c){var s=c.querySelector('.cm span');return (s?s.textContent:c.textContent).trim().slice(0,60)}
function live(){return v.duration===Infinity||isNaN(v.duration)}
function lk(){return 'mrc.lastch.'+(LS.getItem('mrc.last')||'')}
function pt(){return ($('pt').textContent||'').trim()}

/* Último canal */
v.addEventListener('playing',function(){if(live()){var n=pt();if(n)try{LS.setItem(lk(),n)}catch(e){}}});
var done=false,t0=Date.now();
function resume(){if(done)return;if(Date.now()-t0>25000||v.currentSrc||LS.getItem('mrc.xresume')==='0'){done=true;return}
var n=LS.getItem(lk());if(!n)return;var l=cards();
for(var i=0;i<l.length;i++)if(name(l[i])===n){done=true;l[i].click();return}}
new MutationObserver(function(){setTimeout(resume,400)}).observe(grid,{childList:true});
setTimeout(resume,1500);

/* Panel: buscar y favoritos */
function close(){var e=$('xp');if(e)e.remove()}
function isFav(c){var e=c.querySelectorAll('*');for(var i=0;i<e.length;i++)if(!e[i].children.length&&e[i].textContent.trim()==='★')return true;return false}
function lg(el,c){var m=c.querySelector('img'),u=m?(m.currentSrc||m.src||''):'';el.textContent=name(c).charAt(0).toUpperCase();if(u&&/^(https?:|data:image)/i.test(u)){var im=new Image();im.onload=function(){if(im.naturalWidth>16&&im.naturalHeight>16){el.textContent='';el.style.backgroundImage='url("'+u.replace(/"/g,'%22')+'")'}};im.src=u}}
function row(c,cls){var b=document.createElement('button'),g=document.createElement('div'),t=document.createElement('span');g.className='xlg';lg(g,c);t.textContent=name(c);b.appendChild(g);b.appendChild(t);if(cls)b.className=cls;b.onclick=function(){if(window.MRC_pick)window.MRC_pick(c,b);else{close();c.click()}};return b}
function enhance(o){var s=o.querySelector('.l');if(!s||s.__x)return;s.__x=1;
var h=s.querySelector('h3');if(!h)return;
var sb=document.createElement('button');sb.className='xs';sb.textContent='🔍 Buscar canal';
var q=document.createElement('input');q.id='xq';q.placeholder='Escribe el nombre…';
s.insertBefore(sb,h.nextSibling);s.insertBefore(q,sb.nextSibling);
                    var pp=document.createElement('button');pp.className='xs';pp.textContent='🌎 Por país';pp.onclick=function(){close();var a=$('xpa');if(a)a.click()};s.insertBefore(pp,sb);
if(!$('xpmz')){var zs=document.createElement('style');zs.id='xpmz';zs.textContent='#xpm{z-index:99997!important}';document.head.appendChild(zs)}
pp.onclick=function(){var G={};cards().forEach(function(c){var m=/^\s*([^|]{1,22})\|/.exec(name(c)),k=m?m[1].trim().toUpperCase():'OTROS';(G[k]=G[k]||[]).push(c)});var wipe=function(){[].forEach.call(s.querySelectorAll('button:not(.xs),.xh'),function(e){e.remove()})};wipe();Object.keys(G).sort(function(a,b){return G[b].length-G[a].length}).forEach(function(k){var b=document.createElement('button');b.className='xr';b.textContent='🌎 '+k+' ('+G[k].length+')';b.onclick=function(){wipe();G[k].slice(0,60).forEach(function(c){s.appendChild(row(c,'xr'))})};s.appendChild(b)});var f=s.querySelector('button.xr');if(f)f.focus()};                
var ref=q.nextSibling,fl=cards().filter(isFav).slice(0,15);
if(fl.length){var a=document.createElement('div');a.className='xh';a.textContent='⭐ FAVORITOS';s.insertBefore(a,ref);
fl.forEach(function(c){s.insertBefore(row(c,'xf'),ref)});
var z=document.createElement('div');z.className='xh';z.textContent='TODOS';s.insertBefore(z,ref)}
sb.onclick=function(){q.style.display='block';q.focus()};
q.oninput=function(){var t=q.value.trim().toLowerCase();
[].forEach.call(s.querySelectorAll('button:not(.xs),.xh'),function(e){e.remove()});
if(!t){setTimeout(function(){close();var bs=document.querySelectorAll('#pl .bar.b button');for(var i=0;i<bs.length;i++)if(/Canales/.test(bs[i].textContent)){bs[i].click();break}},50);return}
cards().filter(function(c){return name(c).toLowerCase().indexOf(t)>=0}).slice(0,60).forEach(function(c){s.appendChild(row(c,'xr'))})}}
new MutationObserver(function(ms){ms.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.id==='xp')enhance(n)})})}).observe(document.body,{childList:true});
window.addEventListener('keydown',function(e){var q=$('xq');if(!q||e.target!==q)return;e.stopPropagation();if(e.keyCode===13){e.preventDefault();q.blur();var r=document.querySelector('#xp button.xr');if(r)r.focus()}},true);
var plx=$('pl');
setInterval(function(){var p=$('xp');if(!p||document.body.classList.contains('xext'))return;var r=plx?plx.getBoundingClientRect():null,cs=plx?getComputedStyle(plx):null;if(!plx||r.width===0||cs.display==='none'||cs.visibility==='hidden'||plx.classList.contains('hidden'))p.remove()},700);
var wasOn=false;
setInterval(function(){var r=plx?plx.getBoundingClientRect():null,cs=plx?getComputedStyle(plx):null,on=!!(plx&&r.width>0&&cs.display!=='none'&&cs.visibility!=='hidden'&&!plx.classList.contains('hidden'));
if(wasOn&&!on){var i=document.querySelector('#vBrowse input'),n=pt(),l=cards(),t=i?i.value.trim():'';
if(i&&t&&(t===n||(l.length===1&&t.toLowerCase().indexOf(name(l[0]).toLowerCase())>=0))){i.value='';i.dispatchEvent(new Event('input',{bubbles:true}))}}
wasOn=on},500);
var lastP='',lastN='',bto=0;
function progTxt(){var d=document.querySelectorAll('#pl div');for(var i=0;i<d.length;i++){var s=(d[i].textContent||'').trim();if(!d[i].children.length&&/^Ahora:/.test(s))return s}return ''}
setInterval(function(){var bx=$('xban');if(!bx||!plx)return;if(!plx.getBoundingClientRect().width)return;var n=pt();if(n!==lastN){lastN=n;lastP=''}
var t=progTxt();if(!t||t===lastP)return;lastP=t;
var b=bx.querySelector('b');if(!b)return;var sm=b.querySelector('small');
if(!sm){sm=document.createElement('small');sm.style.cssText='display:block;font-size:13px;font-weight:400;color:#d4af37;margin-top:2px';b.appendChild(sm)}
sm.style.whiteSpace='pre-line';sm.textContent=t.replace(/\s+·\s+Sigue:/,'\nSigue:');;bx.classList.add('on');clearTimeout(bto);bto=setTimeout(function(){bx.classList.remove('on')},4500)},700)
document.addEventListener('click',function(e){var r=e.target.closest&&e.target.closest('#xpm .xr');if(!r||e.target.closest('button'))return;var b=r.querySelector('button');if(b&&b.textContent==='▶')b.click()},true);
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#xpm .xw button');if(!b)return;setTimeout(function(){var i=document.querySelector('#xpm input');if(i&&i.scrollIntoView)i.scrollIntoView({block:'start'})},120)},true);
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#xpm .xw button');if(!b)return;setTimeout(function(){var f=document.querySelector('#xpm .xr button');if(f){f.focus();return}var i=document.querySelector('#xpm input');if(i&&i.scrollIntoView)i.scrollIntoView({block:'start'})},150)},true);
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#xpm .xw button');if(!b)return;setTimeout(function(){var w=document.querySelector('#xpm .xw'),p=document.getElementById('xpm');if(!w||!p)return;w.style.display='none';var bk=document.getElementById('xgb');if(!bk){bk=document.createElement('button');bk.id='xgb';bk.type='button';bk.className='xb g';bk.textContent='‹ Otros grupos';bk.onclick=function(){w.style.display='';bk.remove();p.scrollTop=0;var g=w.querySelector('button');if(g)g.focus()};w.parentNode.insertBefore(bk,w)}var f=document.querySelector('#xpm .xr button');if(f)f.focus();else bk.focus()},100)},true);
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#xpm .xw button');if(!b)return;setTimeout(function(){var w=document.querySelector('#xpm .xw'),p=document.getElementById('xpm');if(!w||!p)return;w.style.display='none';var bk=document.getElementById('xgb');if(!bk){bk=document.createElement('button');bk.id='xgb';bk.type='button';bk.className='xb g';bk.textContent='‹ Otros grupos';bk.onclick=function(){w.style.display='';bk.remove();p.scrollTop=0;var g=w.querySelector('button');if(g)g.focus()};w.parentNode.insertBefore(bk,w)}var f=document.querySelector('#xpm .xr button');if(f)f.focus();else bk.focus()},100)},true);
})();
;(function(){
var LS=window.localStorage,$=function(i){return document.getElementById(i)},V=window.MRC_V,box=null;
if(!V||$('xnov-st'))return;
var st=document.createElement('style');st.id='xnov-st';
st.textContent='#xnov{position:fixed;inset:0;z-index:99999;overflow:auto;padding:calc(16px + env(safe-area-inset-top,0px)) 5vw 28px;background:linear-gradient(160deg,#1c62ad,#0b2f5c);color:#fff;font-family:Oswald,Arial,sans-serif}#xnov h2{margin:0 0 12px;color:#ffcb45;font-size:26px}#xnov .xk{background:#0f427dcc;border:2px solid #ffcb4588;border-radius:14px;padding:10px 14px;margin:10px 0}#xnov .xk b{display:block;color:#ffcb45;font-size:19px;margin-bottom:2px}#xnov .xk span{font-size:16px;line-height:1.4}#xnov .xo{display:block;width:100%;max-width:420px;margin:16px auto;padding:14px;border:0;border-radius:14px;background:#ffcb45;color:#0d3566;font-size:19px;font-weight:700}#xnov button:focus{outline:4px solid #fff;box-shadow:0 0 18px #ffcb45}';
document.head.appendChild(st);
function el(t,x,p,c){var e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;if(p)p.appendChild(e);return e}
var N=[['📺 Pantallita de canales','Abre 📺 Canales y toca un canal para verlo arriba sin salir de la lista. Toca el mismo otra vez, o pulsa izquierda o derecha en el control, para abrirlo en grande.'],['📺 Panel de canales con logos','Flecha izquierda del control, o el botón 📺 Canales, abre la lista con el canal actual marcado.'],['🔍 Buscar y ⭐ Favoritos','Arriba del panel: busca por nombre y tus favoritos salen primero.'],['🌎 Por país','Canales agrupados por país, desde el panel o desde el menú azul.'],['🎞 Banner del canal','Al cambiar de canal salen el logo, el nombre y, si hay guía, Ahora y Sigue.']];
function cerrar(){if(box){box.remove();box=null}try{LS.setItem('mrc.nov',String(V))}catch(e){}}
function mostrar(){if(box)return;box=el('section','',document.body);box.id='xnov';el('h2','🆕 Novedades de la versión #'+V,box);N.forEach(function(n){var c=el('div','',box,'xk');el('b',n[0],c);el('span',n[1],c)});var k=el('button','¡Entendido!',box,'xo');k.type='button';k.onclick=cerrar;k.focus()}
window.addEventListener('keydown',function(e){if(box&&e.key==='Escape')cerrar()});
var ad=$('add');if(ad&&ad.parentNode){var g=el('button','🆕 Novedades',ad.parentNode,'s');g.type='button';g.onclick=mostrar}
var vp=$('vPlayer'),n=0,iv=setInterval(function(){if(++n>60)return clearInterval(iv);if($('intro')||$('xhi')||(vp&&!vp.classList.contains('hidden')))return;clearInterval(iv);
if(LS.getItem('mrc.nov')===String(V))return;
var l=[];try{l=JSON.parse(LS.getItem('mrc.s')||'[]')}catch(e){}
if(!l.length){try{LS.setItem('mrc.nov',String(V))}catch(e){}return}
setTimeout(mostrar,800)},1000);
})();
