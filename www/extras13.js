;(function(){
/* extras13.js - Fiestas automaticas segun la fecha del aparato */
var hoy=new Date(),mes=hoy.getMonth()+1,dia=hoy.getDate(),F='';
if((mes===12&&dia===31)||(mes===1&&dia<=3))F='nuevo';
else if(mes===1&&dia<=6)F='reyes';
else if(mes===2&&dia>=12&&dia<=14)F='amor';
else if(mes===12)F='navidad';
if(!F)return;
var SALUDO={navidad:'🎄 Feliz Navidad, les desea MRCASCADAS',nuevo:'🎆 Feliz Año Nuevo, les desea MRCASCADAS',
reyes:'👑 Feliz Día de Reyes, les desea MRCASCADAS',amor:'❤️ Feliz Día del Amor y la Amistad'}[F];
var d=document;
var st=d.createElement('style');
st.textContent='.nv{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:4}'
+'.nv i{position:absolute;top:-12px;border-radius:50%;background:#fff;animation:nvc linear infinite}'
+'@keyframes nvc{to{transform:translate3d(30px,110vh,0)}}'
+'.nv b{position:absolute;width:6px;height:6px;border-radius:50%;opacity:0;animation:nvf 2.4s ease-out infinite}'
+'@keyframes nvf{0%{transform:scale(.2);opacity:1}100%{transform:scale(2.6);opacity:0}}'
+'.nvs{color:#fff6d0;font:700 clamp(17px,4vw,30px) Georgia,serif;margin:16px 0 0}'
/* En pantallas anchas (TV) la entrada se compacta para que todo quepa */
+'@media (orientation:landscape){#intro .mas{width:auto;height:24vh}#intro .tag{margin-top:8px}'
+'#intro .nvs{margin-top:10px;font-size:clamp(15px,3vw,28px)}#intro .go{margin-top:12px}}';
d.head.appendChild(st);

function nieve(donde){
  if(!donde||donde.querySelector('.nv'))return;
  var n=d.createElement('div');n.className='nv';n.setAttribute('aria-hidden','true');
  for(var k=0;k<35;k++){
    var f=d.createElement('i'),t=3+Math.random()*5,s=7+Math.random()*8;
    f.style.cssText='left:'+(Math.random()*100)+'%;width:'+t+'px;height:'+t+'px;opacity:'+(.4+Math.random()*.5)
      +';animation-duration:'+s+'s;animation-delay:-'+(Math.random()*s)+'s';
    if(F==='amor'){
      f.textContent='❤';
      f.style.background='none';f.style.color=k%2?'#ff5c7a':'#e53950';f.style.fontStyle='normal';
      f.style.width=f.style.height='auto';f.style.fontSize=(10+t*2)+'px';
    }else if(F==='nuevo'||F==='reyes'){
      f.style.background=['#ffd54a','#ffffff','#4fc3f7','#ff6f61'][k%(F==='reyes'?2:4)];
      f.style.borderRadius='1px';
    }
    n.appendChild(f);
  }
  if(F==='nuevo'){
    [[18,22,'#ffd54a'],[80,18,'#4fc3f7'],[72,62,'#ff6f61'],[22,66,'#ffffff']].forEach(function(c,i){
      var b=d.createElement('b'),r=[];
      for(var a=0;a<12;a++)r.push(Math.round(34*Math.cos(a*Math.PI/6))+'px '+Math.round(34*Math.sin(a*Math.PI/6))+'px 0 '+c[2]);
      b.style.cssText='left:'+c[0]+'%;top:'+c[1]+'%;box-shadow:'+r.join(',')+';animation-delay:'+(i*.6)+'s';
      n.appendChild(b);
    });
  }
  donde.appendChild(n);
}

function gorro(){
  var m=d.querySelector('#intro .mas');
  if(!m||m.querySelector('.gr'))return;
  var g=d.createElementNS('http://www.w3.org/2000/svg','g');
  g.setAttribute('class','gr');
  g.innerHTML={
  navidad:'<path d="M58 58C66 14 92 -14 118 -8C142 -2 156 22 162 46C146 30 134 30 128 34L142 58Z" fill="#c62828" stroke="#7f1717" stroke-width="3" stroke-linejoin="round"/>'
    +'<rect x="50" y="52" width="100" height="20" rx="10" fill="#fff" stroke="#d9d4c7" stroke-width="2"/>'
    +'<circle cx="163" cy="50" r="12" fill="#fff" stroke="#d9d4c7" stroke-width="2"/>',
  nuevo:'<path d="M66 62L100 -14L134 62Z" fill="#1565c0" stroke="#ffd54a" stroke-width="4" stroke-linejoin="round"/>'
    +'<path d="M84 22L118 26M74 44L128 50" stroke="#ffd54a" stroke-width="6"/><circle cx="100" cy="-16" r="11" fill="#ffd54a"/>',
  reyes:'<path d="M56 64L48 6L78 34L100 -10L122 34L152 6L144 64Z" fill="#ffc928" stroke="#a8760a" stroke-width="4" stroke-linejoin="round"/>'
    +'<circle cx="100" cy="46" r="8" fill="#c62828"/><circle cx="74" cy="48" r="6" fill="#1565c0"/><circle cx="126" cy="48" r="6" fill="#2e7d32"/>',
  amor:'<path d="M100 56C40 22 66 -26 100 4C134 -26 160 22 100 56Z" fill="#e53950" stroke="#8e1b2c" stroke-width="3"/>'
  }[F];
  m.setAttribute('viewBox','0 -30 200 250');
  m.appendChild(g);
}

function saludo(){
  var t=d.querySelector('#intro .tag');
  if(!t||d.querySelector('.nvs'))return;
  var p=d.createElement('p');p.className='nvs';
  p.textContent=SALUDO;
  t.parentNode.insertBefore(p,d.getElementById('enter'));
}

gorro();saludo();nieve(d.getElementById('intro'));
var m=d.getElementById('mini');
if(m)nieve(m);
})();
