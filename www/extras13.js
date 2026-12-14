;(function(){
/* extras13.js - Navidad: nieve, gorro de Cascadito y saludo. Solo en diciembre */
if(new Date().getMonth()!==11)return;
var d=document;
var st=d.createElement('style');
st.textContent='.nv{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:4}'
+'.nv i{position:absolute;top:-12px;border-radius:50%;background:#fff;animation:nvc linear infinite}'
+'@keyframes nvc{to{transform:translate3d(30px,110vh,0)}}'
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
    n.appendChild(f);
  }
  donde.appendChild(n);
}

function gorro(){
  var m=d.querySelector('#intro .mas');
  if(!m||m.querySelector('.gr'))return;
  var g=d.createElementNS('http://www.w3.org/2000/svg','g');
  g.setAttribute('class','gr');
  g.innerHTML='<path d="M58 58C66 14 92 -14 118 -8C142 -2 156 22 162 46C146 30 134 30 128 34L142 58Z" fill="#c62828" stroke="#7f1717" stroke-width="3" stroke-linejoin="round"/>'
    +'<rect x="50" y="52" width="100" height="20" rx="10" fill="#fff" stroke="#d9d4c7" stroke-width="2"/>'
    +'<circle cx="163" cy="50" r="12" fill="#fff" stroke="#d9d4c7" stroke-width="2"/>';
  m.setAttribute('viewBox','0 -30 200 250');
  m.appendChild(g);
}

function saludo(){
  var t=d.querySelector('#intro .tag');
  if(!t||d.querySelector('.nvs'))return;
  var p=d.createElement('p');p.className='nvs';
  p.textContent='🎄 Feliz Navidad, les desea MRCASCADAS';
  t.parentNode.insertBefore(p,d.getElementById('enter'));
}

gorro();saludo();nieve(d.getElementById('intro'));
var m=d.getElementById('mini');
if(m)nieve(m);
})();
