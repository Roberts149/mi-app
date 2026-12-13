;(function(){
/* extras12.js - Cascadito Rescate: si un canal cae, busca el mismo en tus otras listas o calidades */
var LS=window.localStorage,$=function(i){return document.getElementById(i)},v=$('vid'),pm=$('pm'),pt=$('pt');
if(!v||!pm||!pt)return;
var R=null;
function jget(k,d){try{var x=JSON.parse(LS.getItem(k));return x==null?d:x}catch(e){return d}}
function cur(){return (pt.textContent||'').trim()}
function full(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9&+]+/g,' ').trim()}
function base(s){var p=String(s||'').split('|');return full(p[p.length-1]).replace(/\b(fhd|uhd|hd|sd|4k|hevc|h265|h264|1080p|720p)\b/g,'').replace(/\s+/g,' ').trim()}
function aviso(t){var d=document.createElement('div');d.textContent=t;d.style.cssText='position:fixed;left:12px;right:12px;top:12%;z-index:100000;background:#06183a;color:#f4df9b;border:2px solid #d4af37;border-radius:14px;padding:12px;font-size:16px;text-align:center;pointer-events:none';document.body.appendChild(d);setTimeout(function(){d.remove()},4500)}
function buscar(n,cb){var S=jget('mrc.s',[]),o=[],b=base(n),f=full(n),act=LS.getItem('mrc.last');if(b.length<3||!window.indexedDB)return cb(o);
function add(nom,url,s){if(!url||/\/(movie|series)\//.test(url)||base(nom)!==b)return;o.push({url:url,lista:s.name,p:(full(nom)===f?0:2)+(s.id===act?0:1)})}
var q=indexedDB.open('mrc',1);q.onerror=function(){cb(o)};q.onsuccess=function(){var db=q.result,i=0;
(function sig(){if(i>=S.length){o.sort(function(a,c){return a.p-c.p});return cb(o)}
var s=S[i++],g;try{g=db.transaction('c').objectStore('c').get(s.type==='x'?s.id+'live':s.id)}catch(e){return sig()}
g.onerror=sig;g.onsuccess=function(){var d=g.result;try{
if(s.type==='x'){if(d&&d.d)d.d.i.forEach(function(x){add(x.n,s.server+'/live/'+encodeURIComponent(s.user)+'/'+encodeURIComponent(s.pass)+'/'+x.id+'.m3u8',s)})}
else if(typeof d==='string'){var nom='';d.split(/\r?\n/).forEach(function(r){var l=r.trim();if(l.indexOf('#EXTINF')===0)nom=l.slice(l.lastIndexOf(',')+1).trim();else if(l&&l[0]!=='#'){add(nom,l,s);nom=''}})}
}catch(e){}setTimeout(sig,0)}})()}}
/* La app pregunta que direccion usar */
window.MRC_alt=function(x){return R&&R.url&&x&&String(x.n).trim()===R.n?R.url:null};
function rendirse(){R.done=true;R.url=null;window.MRC_rescate=true;pm.textContent='No se pudo reproducir. No encontré otra señal: prueba VLC ▶';aviso('🛟 No encontré otra señal. Me quedo en este canal.')}
function probar(){var r=R;if(!r||cur()!==r.n)return;var vp=$('vPlayer');if(vp&&vp.classList.contains('hidden')){window.MRC_rescate=false;R=null;return}
var c=r.lista.shift();while(c&&c.url===r.mala)c=r.lista.shift();
if(!c||r.n2++>=3||!window.MRC_go){rendirse();return}
r.url=c.url;r.de=c.lista;aviso('🛟 Probando señal '+r.n2+' de 3…');window.MRC_go()}
new MutationObserver(function(){if((pm.textContent||'').indexOf('No se pudo reproducir')!==0)return;var n=cur();if(!n)return;
if(R&&R.n===n){if(R.done||!R.lista)return;window.MRC_rescate=true;pm.textContent='🛟 Probando otra señal…';setTimeout(probar,200);return}
var mala=v.currentSrc||v.getAttribute('src')||(window.__xh&&window.__xh.url)||'';
R={n:n,n2:0,mala:mala};var r=R;window.MRC_rescate=true;pm.textContent='🛟 Cascadito busca la señal…';
buscar(n,function(l){if(R!==r||cur()!==n)return;r.lista=l;probar()})}).observe(pm,{childList:true,characterData:true,subtree:true});
new MutationObserver(function(){if(R&&cur()!==R.n){R=null;window.MRC_rescate=false}}).observe(pt,{childList:true,characterData:true,subtree:true});
v.addEventListener('playing',function(){if(R&&R.url&&!R.ok){R.ok=true;aviso('🛟 Cascadito te salvó la señal · '+R.de)}window.MRC_rescate=false});
})();
