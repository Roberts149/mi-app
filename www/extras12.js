;(function(){
/* extras12.js - Cascadito Rescate: si un canal cae, busca el mismo en tus otras listas o calidades */
var LS=window.localStorage,$=function(i){return document.getElementById(i)},v=$('vid'),pm=$('pm'),pt=$('pt');
if(!v||!pm||!pt)return;
var R=null;
function jget(k,d){try{var x=JSON.parse(LS.getItem(k));return x==null?d:x}catch(e){return d}}
function cur(){return (pt.textContent||'').trim()}
function full(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9&+]+/g,' ').trim()}
/* Pais del nombre: "HN | ...", "CL: ...", "MX - ...", "... (El Salvador)" */
var PAIS={};'cl,chile,chi|mx,mexico,mex|ar,argentina,arg|pe,peru,per|co,colombia,col|hn,honduras,hon|sv,el salvador,salvador|gt,guatemala,gua|ni,nicaragua,nic|cr,costa rica|pa,panama,pan|do,rd,republica dominicana,dominicana,dom|pr,puerto rico|cu,cuba|ve,venezuela,ven|ec,ecuador,ecu|bo,bolivia,bol|py,paraguay,par|uy,uruguay,uru|br,brasil,brazil,bra|us,usa,eeuu,estados unidos|ca,canada|es,espana,spain,esp|pt,portugal|uk,gb,reino unido|fr,france,francia|it,italia,italy|de,germany,alemania|gr,greece,grecia|tr,turquia,turkey'.split('|').forEach(function(g){var w=g.split(',');w.forEach(function(x){PAIS[x]=w[0]})});
function cod(t){t=full(t);return Object.prototype.hasOwnProperty.call(PAIS,t)?PAIS[t]:''}
function parte(s){var pais='',p=String(s||'').split(/[|:]/),n=p.pop();p.forEach(function(t){pais=cod(t)||pais});
n=n.replace(/^\s*([A-Za-z]{2,3})\s+-\s+/,function(m,t){var c=cod(t);if(!c)return m;pais=c;return ''});
n=n.replace(/[\(\[]([^\)\]]*)[\)\]]/g,function(m,t){var c=cod(t);if(!c)return m;pais=c;return ''});
return {pais:pais,n:n}}
function pais(s){return parte(s).pais}
function base(s){return full(parte(s).n).replace(/\b(fhd|uhd|hd|sd|4k|hevc|h265|h264|1080p|720p)\b/g,'').replace(/\s+/g,' ').trim()}
var AV=null;
function aviso(t){if(AV)AV.remove();var d=AV=document.createElement('div');d.textContent=t;d.style.cssText='position:fixed;left:12px;right:12px;top:12%;z-index:100000;background:#06183a;color:#f4df9b;border:2px solid #d4af37;border-radius:14px;padding:12px;font-size:16px;text-align:center;pointer-events:none';document.body.appendChild(d);setTimeout(function(){d.remove()},4500)}
var MEM='mrc.x3r';
function cola(u){return String(u).split('?')[0].split('/').pop()}
function buscar(n,cb){var W=jget(MEM,{})[n];var S=jget('mrc.s',[]),o=[],b=base(n),f=full(n),k=pais(n),act=jget('mrc.last',LS.getItem('mrc.last'));if(b.length<3||!window.indexedDB)return cb(o);
function add(nom,url,s){if(!url||/\/(movie|series)\//.test(url)||base(nom)!==b||pais(nom)!==k)return;o.push({url:url,lista:s.name,id:s.id,p:W&&W.l===s.id&&W.t===cola(url)?-1:(full(nom)===f?0:2)+(s.id===act?0:1)})}
var q=indexedDB.open('mrc',1);q.onerror=function(){cb(o)};q.onsuccess=function(){var db=q.result,i=0;
(function sig(){if(i>=S.length){o.sort(function(a,c){return a.p-c.p});return cb(o)}
var s=S[i++],g;try{g=db.transaction('c').objectStore('c').get(s.type==='x'?s.id+'live':s.id)}catch(e){return sig()}
g.onerror=sig;g.onsuccess=function(){var d=g.result;try{
if(s.type==='x'){if(d&&d.d)d.d.i.forEach(function(x){add(x.n,s.server+'/live/'+encodeURIComponent(s.user)+'/'+encodeURIComponent(s.pass)+'/'+x.id+'.m3u8',s)})}
else if(typeof d==='string'){var nom='';d.split(/\r?\n/).forEach(function(r){var l=r.trim();if(l.indexOf('#EXTINF')===0)nom=l.slice(l.lastIndexOf(',')+1).trim();else if(l&&l[0]!=='#'){add(nom,l,s);nom=''}})}
}catch(e){}setTimeout(sig,0)}})()}}
/* La app pregunta que direccion usar */
window.MRC_alt=function(x){if(R&&R.done&&!R.ok)R.ult=null;
return R&&R.url&&x&&String(x.n).trim()===R.n?R.url:null};
function rendirse(){R.done=true;R.ult=R.url;R.url=null;window.MRC_rescate=true;pm.textContent='No se pudo reproducir. No encontré otra señal: abro el otro reproductor en 8 segundos…';aviso('🛟 No encontré otra señal. Probaré con otro reproductor.');
var r=R;setTimeout(function(){afuera(r)},8000)}
/* Sin senal: abrir solo en el reproductor elegido (VLC, Just o Nova) */
function real(){var u=v.currentSrc||v.getAttribute('src')||'';if(!/^https?:/i.test(u)&&window.__xh&&window.__xh.url)u=window.__xh.url;return u}
function visible(){var p=$('pl');return !!(p&&p.offsetWidth&&$('px')&&window.MrcVlc)}
function suena(){return !v.paused&&v.readyState>=3}
/* Canales que solo abren fuera: se recuerdan 3 dias */
function lee(){try{return JSON.parse(window.localStorage.getItem('mrc_fuera'))||{}}catch(e){return{}}}
function apunta(n,u){var m=lee();if(u)m[n]={u:u,t:Date.now()};else delete m[n];try{window.localStorage.setItem('mrc_fuera',JSON.stringify(m))}catch(e){}}
/* Hace lo mismo que el boton VLC a mano */
function salir(u){R=null;window.MRC_rescate=false;if(AV)AV.remove();BT.style.display='none';
if(window.__xaway)window.__xaway();$('px').click();
setTimeout(function(){window.MrcVlc.abrir(u)},600)}
function ya(){if(!R||cur()!==R.n||!visible())return;var u=real()||R.orig;if(!/^https?:/i.test(u))return;apunta(R.n,u);salir(u)}
function afuera(r){if(R!==r||suena())return;ya()}
var BT=document.createElement('button');BT.textContent='▶ Abrir fuera ya';
BT.style.cssText='display:none;position:fixed;left:50%;bottom:12%;transform:translateX(-50%);z-index:100000;background:#ffca45;color:#05183a;border:0;border-radius:12px;padding:14px 22px;font-size:18px;font-weight:bold';
BT.onclick=ya;document.body.appendChild(BT);
var TV=window.innerWidth>window.innerHeight;
/* El boton dice el reproductor elegido */
function rotulo(){var n={nova:'Nova',just:'Just Player',vlc:'VLC',exo:'Integrado'}[window.localStorage.getItem('mrc.player')];
var t=(n?'▶ Abrir en '+n+' ya':'▶ Abrir fuera ya')+(TV?' (OK)':'');if(BT.textContent!==t)BT.textContent=t}
/* Mientras busca senal: solo Volver, nombre, aviso y boton */
var CS=document.createElement('style');CS.textContent='body.mrcres #pl .bar>*:not(#px):not(#pt),body.mrcres #xban{display:none!important}';document.head.appendChild(CS);
window.MRC_ya=function(){if(BT.style.display!=='block'||!visible()||document.body.classList.contains('x3')||$('xp'))return false;ya();return true};
setInterval(function(){var si=!!(R&&!R.ok&&cur()===R.n&&visible()&&!suena());rotulo();BT.style.display=si?'block':'none';
document.body.classList.toggle('mrcres',si&&!R.done)},500);
new MutationObserver(function(){var n=cur(),g=lee()[n];if(!g||Date.now()-g.t>259200000)return;
aviso('🛟 Este canal abre mejor fuera. Abriendo…');
setTimeout(function(){if(cur()!==n||!visible())return;if(suena()){apunta(n);return}salir(g.u)},3000)}).observe($('pt'),{childList:true,characterData:true,subtree:true});
function probar(){var r=R;if(!r||cur()!==r.n)return;var vp=$('vPlayer');if(vp&&vp.classList.contains('hidden')){window.MRC_rescate=false;R=null;return}
var c=r.lista.shift();while(c&&c.url===r.mala)c=r.lista.shift();
if(!c||r.n2++>=3||!window.MRC_go){rendirse();return}
r.url=c.url;r.de=c.lista;r.id=c.id;aviso('🛟 Probando señal '+r.n2+' de 3…');window.MRC_go()}
new MutationObserver(function(){if((pm.textContent||'').indexOf('No se pudo reproducir')!==0)return;var n=cur();if(!n)return;
if(R&&R.n===n){if(R.done||!R.lista)return;window.MRC_rescate=true;pm.textContent='🛟 Probando otra señal…';setTimeout(probar,200);return}
var mala=v.currentSrc||v.getAttribute('src')||(window.__xh&&window.__xh.url)||'';
R={n:n,n2:0,mala:mala,orig:real()};var r=R;window.MRC_rescate=true;pm.textContent='🛟 Cascadito busca la señal…';
buscar(n,function(l){if(R!==r||cur()!==n)return;r.lista=l;probar()})}).observe(pm,{childList:true,characterData:true,subtree:true});
new MutationObserver(function(){if(R&&cur()!==R.n){R=null;window.MRC_rescate=false}}).observe(pt,{childList:true,characterData:true,subtree:true});
v.addEventListener('playing',function(){if(!R)return;
/* Abrio tarde: quitar el aviso y recordar la senal */
if(R.done){if(AV)AV.remove();if(R.ult){R.url=R.ult;R.ult=null}}
if(R.url&&!R.ok){R.ok=true;var m=jget(MEM,{});m[R.n]={l:R.id,t:cola(R.url)};try{LS.setItem(MEM,JSON.stringify(m))}catch(e){}aviso('🛟 Cascadito te salvó la señal · '+R.de)}});
})();
