;(function(){
/* extras14.js - Entrada sencilla: nombre, usuario y contraseña (solo la primera vez) */
var SERVIDOR='__SERVIDOR__';
var SERVIDOR2='__SERVIDOR2__';   /* segunda lista (opcional): se prueba si el usuario no existe en la primera */
var TMDB='__TMDB__';
var d=document,LS=window.localStorage;
/* clave TMDB: se pone sola en los aparatos que no la tienen (sinopsis, Tendencias, Sorpréndeme) */
try{if(!LS.getItem('mrc.tmdb')&&/^[\w.\-]{20,}$/.test(TMDB))LS.setItem('mrc.tmdb',TMDB)}catch(e){}
var SRVS=[SERVIDOR,SERVIDOR2].filter(function(x){return /^https?:\/\//i.test(x)});
if(!SRVS.length)return;                             /* compilado sin servidor: no hace nada */
function lista(){try{return JSON.parse(LS.getItem('mrc.s')||'[]')}catch(e){return[]}}
if(lista().length)return;                           /* este aparato ya tiene lista: todo sigue igual */

var st=d.createElement('style');
st.textContent='#ent{position:fixed;inset:0;z-index:55;background:radial-gradient(ellipse at top,#262012 0,#070707 60%);display:flex;align-items:center;justify-content:center;padding:18px;overflow:auto}'
+'#ent .ec{width:100%;max-width:420px;text-align:center}'
+'#ent h2{margin:0 0 4px;color:#f4df9b;font:700 clamp(22px,5vw,30px) Georgia,serif}'
+'#ent p{margin:0 0 12px;color:#a9a396;font-size:14px}'
+'#ent input{width:100%;background:#090909;border:1px solid #62512a;border-radius:10px;padding:13px;color:#fff;margin:6px 0;font:inherit}'
+'#ent input:focus{outline:2px solid #f4df9b;border-color:#f4df9b}'
+'#ent .ef{display:flex;gap:8px;align-items:center}#ent .ef input{flex:1}'
+'#ent button{font:inherit;background:linear-gradient(135deg,#f0d98d,#a77c25);color:#15110a;border:0;border-radius:12px;padding:13px 18px;font-weight:800;cursor:pointer}'
+'#ent button:focus{outline:3px solid #fff}'
+'#ent .eg{width:100%;margin-top:10px}'
+'#ent .eo{background:none;color:#a9a396;font-weight:400;margin-top:10px;text-decoration:underline}'
+'#ent .em{min-height:20px;margin:10px 0 0;color:#ffd0a0}'
+'@media (orientation:landscape) and (max-height:480px){#ent{align-items:flex-start}#ent h2{font-size:20px}}';
d.head.appendChild(st);

function http(u){
  var H=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.CapacitorHttp;
  var f=function(){return fetch(u).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.text()})};
  if(!H)return f();
  return H.get({url:u,responseType:'text',connectTimeout:20000,readTimeout:30000}).then(function(r){
    if(r.status<200||r.status>=300)throw new Error('HTTP '+r.status);
    return typeof r.data==='string'?r.data:JSON.stringify(r.data)
  }).catch(function(e){return f().catch(function(){throw e})});
}

function mostrar(){
  if(d.getElementById('ent'))return;
  var o=d.createElement('div');o.id='ent';
  var c=d.createElement('div');c.className='ec';
  function el(t,tx,par){var n=d.createElement(t);if(tx)n.textContent=tx;(par||c).appendChild(n);return n}
  el('h2','Bienvenido');
  el('p','Escribe tus datos para entrar');
  var n=el('input');n.placeholder='Tu nombre';n.maxLength=40;n.autocomplete='off';n.setAttribute('autocapitalize','words');
  var u=el('input');u.placeholder='Usuario';u.autocomplete='off';u.setAttribute('autocapitalize','none');u.setAttribute('autocorrect','off');u.spellcheck=false;
  var fila=el('div');fila.className='ef';
  var p=d.createElement('input');p.type='password';p.placeholder='Contraseña';p.autocomplete='off';p.setAttribute('autocapitalize','none');fila.appendChild(p);
  var ojo=el('button','👁',fila);ojo.type='button';ojo.setAttribute('aria-label','Mostrar contraseña');
  ojo.onclick=function(){p.type=p.type==='password'?'text':'password'};
  var ir=el('button','Entrar');ir.className='eg';
  var m=el('p','');m.className='em';
  var otra=el('button','Tengo otra lista (modo avanzado)');otra.className='eo';otra.type='button';
  o.appendChild(c);d.body.appendChild(o);

  function msg(t){m.textContent=t}
  function entrar(){
    var nom=n.value.trim(),us=u.value.trim(),pw=p.value;
    if(!nom||!us||!pw){msg('Completa tu nombre, usuario y contraseña.');return}
    ir.disabled=true;msg('Comprobando…');
    var huboRed=false;
    function probar(k){
      if(k>=SRVS.length)return Promise.reject(new Error(huboRed?'RED':'USR'));
      var srv=SRVS[k];
      return http(srv+'/player_api.php?username='+encodeURIComponent(us)+'&password='+encodeURIComponent(pw))
      .then(function(t){
        var r=JSON.parse(t),i=r&&r.user_info;
        if(!i||Number(i.auth)!==1)throw new Error('USR');
        if(i.status&&String(i.status).toLowerCase()!=='active')throw new Error('INACT');
        return srv;
      }).catch(function(e){
        if(e.message==='INACT')throw e;
        if(e.message!=='USR')huboRed=true;
        return probar(k+1);
      });
    }
    probar(0)
    .then(function(srv){
      var s={id:'s'+Date.now(),name:nom,type:'x',server:srv,user:us,pass:pw};
      LS.setItem('mrc.s',JSON.stringify([s]));
      LS.setItem('mrc.last',s.id);
      LS.setItem('mrc.name',nom.slice(0,24));   /* el saludo Bienvenido usa este nombre */
      if(!LS.getItem('mrc.player'))LS.setItem('mrc.player','exo');   /* aparato nuevo: reproductor Integrado por defecto */
      location.reload();
    }).catch(function(e){
      ir.disabled=false;
      if(e.message==='USR')msg('Usuario o contraseña incorrectos. Revísalos e intenta otra vez.');
      else if(e.message==='INACT')msg('Esta cuenta no está activa. Avisa a MRCASCADAS.');
      else msg('No hay conexión con el servicio. Revisa tu internet e intenta otra vez.');
    });
  }
  ir.onclick=entrar;
  otra.onclick=function(){o.remove()};

  /* control remoto: flechas entre campos; el resto de la app no se entera */
  var orden=[n,u,p,ojo,ir,otra];
  window.addEventListener('keydown',function(e){
    if(!d.getElementById('ent')||!o.contains(e.target))return;
    e.stopPropagation();
    var k=e.key,i=orden.indexOf(d.activeElement);
    if(k==='ArrowDown'||k==='ArrowUp'){
      if(i<0)return;
      e.preventDefault();
      var j=k==='ArrowDown'?i+1:i-1;
      if(j<0)j=0;if(j>=orden.length)j=orden.length-1;
      orden[j].focus();
    }else if(k==='Enter'&&i>=0&&i<3){
      e.preventDefault();
      if(i===2)entrar();else orden[i+1].focus();
    }
  },true);
  n.focus();
}

/* sale justo después de ENTRAR (cuando la pantalla de intro ya se cerró) */
function esperar(){
  if(!d.getElementById('intro')){mostrar();return}
  var t=setInterval(function(){if(!d.getElementById('intro')){clearInterval(t);mostrar()}},300);
}
esperar();
})();
