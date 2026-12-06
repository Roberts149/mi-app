;(function(){
var $=function(i){return document.getElementById(i)},v=$('vid'),pl=$('pl'),grid=$('grid');
if(!v||!pl||!grid)return;
var LIM=60,shown=LIM,key='',more=null;
var st=document.createElement('style');
st.textContent='.card.xhid{display:none!important}'
+'#xmore{display:block;width:100%;margin:10px 0;padding:12px}'
+'#xban{position:fixed;left:50%;bottom:9%;transform:translateX(-50%);display:none;align-items:center;gap:12px;background:rgba(0,0,0,.85);border:1px solid #d4af37;border-radius:14px;padding:10px 18px;color:#fff;z-index:99999;pointer-events:none;max-width:86%}'
+'#xban.on{display:flex}#xban b{font-size:20px}'
+'#xban .xlg{background-color:#f2f2f2;color:#7a5c00;border:2px solid #d4af37}'
+'#xban{background:rgba(21,78,184,.95);border:1px solid #d4af37}'
+'.xlg{flex:none;width:54px;height:54px;border-radius:10px;background:#111 center/contain no-repeat;display:flex;align-items:center;justify-content:center;color:#d4af37;font:700 26px sans-serif}'
+'#xp{position:fixed;left:0;top:0;right:0;bottom:0;z-index:99998;background:rgba(0,0,0,.55)}'
+'#xp .l{width:min(420px,82%);height:100%;background:rgba(8,12,24,.97);border-right:2px solid #d4af37;overflow:auto;padding:8px;box-sizing:border-box}'
+'#xp h3{color:#d4af37;margin:8px 6px}'
+'#xp button{display:flex;align-items:center;gap:12px;width:100%;margin:4px 0;padding:8px;text-align:left;background:#10192e;color:#fff;border:1px solid transparent;border-radius:10px;font-size:14px}'
+'#xp button.cur{border-color:#d4af37}#xp button:focus{outline:none;background:#d4af37;color:#000}#xp .xlg{width:44px;height:44px;font-size:22px}';
document.head.appendChild(st);
st.textContent+='#xp h3::after{content:"Toca un canal para verlo · otra vez para abrirlo";display:block;font:400 11px sans-serif;color:#9fb3d9;margin-top:2px}'
+'body.xpm #xp{background:transparent}body.xpm #xban,body.xpm #pl .bar{visibility:hidden}'
+'body.xpm #vid{position:fixed!important;z-index:1!important;top:env(safe-area-inset-top,0px)!important;left:0!important;width:100%!important;height:34vh!important;max-width:none!important;max-height:none!important;margin:0!important;transform:none!important;object-fit:contain!important;background:#000!important}'
+'body.xpm #xp .l{position:fixed;left:0;right:0;bottom:0;top:calc(34vh + env(safe-area-inset-top,0px));width:auto;height:auto;border-right:0;border-top:2px solid #d4af37}'
+'@media (orientation:landscape){body.xpm #vid{top:0!important;left:420px!important;width:calc(100% - 420px)!important;height:100%!important}body.xpm #xp .l{top:0;right:auto;width:420px;border-top:0;border-right:2px solid #d4af37}}';

function cards(){return [].filter.call(grid.children,function(c){return c.classList.contains('card')})}
function name(c){var s=c.querySelector('.cm span');return (s?s.textContent:c.textContent).trim().slice(0,60)}
function logo(c){var m=c.querySelector('img');return m?(m.currentSrc||m.src||''):''}
function lg(el,c){var u=logo(c);el.textContent=name(c).charAt(0).toUpperCase();if(u&&/^(https?:|data:image)/i.test(u)){var im=new Image();im.onload=function(){if(im.naturalWidth>16&&im.naturalHeight>16){el.textContent='';el.style.backgroundImage='url("'+u.replace(/"/g,'%22')+'")'}};im.src=u}}
function plOn(){var r=pl.getBoundingClientRect(),cs=getComputedStyle(pl);return r.width>0&&cs.display!=='none'&&cs.visibility!=='hidden'&&!pl.classList.contains('hidden')}
function live(){return v.duration===Infinity||isNaN(v.duration)}
function curIdx(l){var t=($('pt').textContent||'').trim();for(var i=0;i<l.length;i++)if(name(l[i])===t)return i;return -1}

/* Carga por tandas */
function lim(){var cs=cards();if(!more){more=document.createElement('button');more.id='xmore';more.className='s';
more.onclick=function(){shown+=LIM;lim()};grid.parentNode.insertBefore(more,grid.nextSibling)}
var k=cs.length+'|'+(cs[0]?name(cs[0]):'');if(k!==key){key=k;shown=LIM}
if(cs.length<=LIM*2){cs.forEach(function(c){c.classList.remove('xhid')});more.style.display='none';return}
cs.forEach(function(c,i){c.classList.toggle('xhid',i>=shown)});
more.style.display=shown>=cs.length?'none':'block';more.textContent='▼ Mostrar más ('+Math.min(shown,cs.length)+' de '+cs.length+')'}
new MutationObserver(lim).observe(grid,{childList:true});lim();

/* Banner al abrir y cambiar de canal */
var ban=document.createElement('div');ban.id='xban';ban.innerHTML='<div class="xlg"></div><b></b>';document.body.appendChild(ban);
function banner(){var l=cards(),i=curIdx(l);if(i<0||!plOn())return;
var b=ban.querySelector('.xlg');b.textContent='';b.style.backgroundImage='';lg(b,l[i]);
ban.querySelector('b').textContent=name(l[i]);ban.classList.add('on');clearTimeout(banner.k);banner.k=setTimeout(function(){ban.classList.remove('on')},3000)}
new MutationObserver(function(){setTimeout(banner,300)}).observe($('pt'),{childList:true,characterData:true,subtree:true});

/* Secuencia de canales */
function go(d){var l=cards();if(!l.length)return;var i=curIdx(l);i=i<0?0:(i+d+l.length)%l.length;l[i].click()}

/* Panel lateral con logos */
function close(){var e=$('xp');if(e)e.remove()}
function open(){close();var l=cards(),ci=curIdx(l),st0=Math.max(0,ci-3),n=LIM;
var o=document.createElement('div'),s=document.createElement('div'),h=document.createElement('h3');o.id='xp';s.className='l';h.textContent='📺 Canales';s.appendChild(h);
function fill(from){var to=Math.min(l.length,from+n),f=null;
for(var i=from;i<to;i++)(function(i){var b=document.createElement('button'),g=document.createElement('div'),t=document.createElement('span');
g.className='xlg';lg(g,l[i]);t.textContent=name(l[i]);b.appendChild(g);b.appendChild(t);if(i===ci){b.className='cur';f=b}
b.onclick=function(){pick(l[i],b)};s.appendChild(b)})(i);
if(to<l.length){var m=document.createElement('button');m.textContent='▼ Más canales';m.onclick=function(){m.remove();fill(to)};s.appendChild(m)}
return f}
var f=fill(st0);o.appendChild(s);o.onclick=function(ev){if(ev.target===o)close()};document.body.appendChild(o);
var bs=s.querySelectorAll('button');(f||bs[0]||s).focus&&(f||bs[0]).focus();if(f&&f.scrollIntoView)f.scrollIntoView({block:'center'})}
var bar=document.querySelector('#pl .bar.b');
if(bar){var cb=document.createElement('button');cb.className='s';cb.textContent='📺 Canales';cb.onclick=open;bar.appendChild(cb)}
function pick(c,b){var p=$('xp'),n=name(c),cur=function(){return ($('pt').textContent||'').trim()};if(!p)return;if(p.__lp===n||n===cur()){close();return}p.__lp=n;var l=cards(),k=c,i,s0=v.currentSrc,t0=cur();for(i=0;i<l.length;i++)if(name(l[i])===n){k=l[i];break}var s=b&&b.querySelector('span');if(s)s.textContent='⏳ '+n;(k.querySelector('.cm')||k).click();setTimeout(function(){if(!$('xp')||v.currentSrc!==s0||cur()!==t0)return;var x=$('px');if(x&&plOn())x.click();setTimeout(function(){var m=cards().filter(function(z){return name(z)===n})[0],t=m&&m.querySelector('.cm');if(t)t.click()},450)},3500)}
function syncCur(){var p=$('xp');if(!p)return;var c=($('pt').textContent||'').trim();[].forEach.call(p.querySelectorAll('button'),function(b){var s=b.querySelector('span');if(!s)return;var t=s.textContent.replace(/^⏳ /,'');b.classList.toggle('cur',t===c);if(s.textContent!==t&&t===c)s.textContent=t})}setInterval(syncCur,700);
            
var xpT=0;new MutationObserver(function(){xpT=$('xp')?(xpT||Date.now()):0}).observe(document.body,{childList:true});
document.addEventListener('keyup',function(e){if(!$('xp')||Date.now()-xpT<700)return;var a=document.activeElement;if(a&&/INPUT|TEXTAREA/.test(a.tagName))return;if(e.keyCode===37||e.keyCode===39){e.preventDefault();close()}},true);
window.MRC_pick=pick;
new MutationObserver(function(){document.body.classList.toggle('xpm',!!$('xp'))}).observe(document.body,{childList:true});/* Control remoto */
document.addEventListener('keydown',function(e){var k=e.keyCode,p=$('xp');
if(p){var bs=[].slice.call(p.querySelectorAll('button')),i=bs.indexOf(document.activeElement);
if(k===38||k===40){e.preventDefault();e.stopPropagation();if(bs.length){var j=Math.max(0,Math.min(bs.length-1,(i<0?0:i)+(k===40?1:-1)));bs[j].focus();bs[j].scrollIntoView({block:'nearest'})}}
else if(k===39||k===27||k===8||k===4){e.preventDefault();e.stopPropagation();close()}
return}
if(!plOn())return;
if(k===166||k===33){e.preventDefault();go(1);return}
if(k===167||k===34){e.preventDefault();go(-1);return}
if(!live())return;
var a=document.activeElement;if(a&&a.tagName==='BUTTON'&&pl.contains(a))return;
if(k===37){e.preventDefault();open()}
else if(k===38){e.preventDefault();go(-1)}
else if(k===40){e.preventDefault();go(1)}
},true);
})();
