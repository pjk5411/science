/* 자극과 반응 2차시 「밝기·거리에 따른 눈의 변화」 · 장면 그림과 실험 연결
   실험: se2-core.js 의 SE2.createLight · createFocus (눈을 잘라 본 그림은 SE1.eyeSide)
   과학 약속: 정답 낱말(빈칸)은 그림에 쓰지 않는다. 수정체와 망막 사이의 거리는 바꾸지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.12):n)+'px'}))}});
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);
    core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:26px;line-height:1.3;margin-top:3px;padding:4px 12px;border-radius:10px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);log.scrollTop=log.scrollHeight;var im=e.querySelector('img');if(im)im.onload=function(){log.scrollTop=log.scrollHeight}});
    rf=requestAnimationFrame(lp)}
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*1120/r.width,(e.clientY-r.top)*760/r.height]}
  cv.addEventListener('pointerdown',function(e){var p=pos(e);if(core.down(p[0],p[1])){drag=true;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=pos(e);core.move(p[0],p[1])});
  function end(){if(!drag)return;drag=false;core.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  $(reId).addEventListener('click',function(){core.reset();if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);log.scrollTop=log.scrollHeight}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab('sc-light','#ltCv','#ltLog','#ltRe',function(){return SE2.createLight()});
bindLab('sc-focus','#fcCv','#fcLog','#fcRe',function(){return SE2.createFocus()});
}catch(e){console.error(e)}

try{
var TAU=6.28318,E=SE1,V=SE2,T=E.T,bx=E.box,lg=E.lg,rg=E.rg;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,tt=0,st=0,ss=0,ok=function(){return false};
  var d=rxD(cv);c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);
  var m={};
  function frame(t,dt){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok,function(k,v){if(m[k]==null)m[k]=v;m[k]+=(v-m[k])*Math.min(1,dt*3);return m[k]});c.restore()}
  var last=0;
  function lp(ts){if(!t0)t0=ts;var t=(ts-t0)/1000,dt=Math.min(.1,t-last);last=t;tt=t;frame(t,dt);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;last=0;m={};cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}};st=b.st;ok=b.ok;frame(tt,0)}});
}
/* 펼친 책 (손은 그리지 않음) */
function book(c,x,y,k){
  c.save();c.translate(x,y);c.scale(k,k);c.lineJoin='round';
  c.fillStyle='#2f5f9e';c.beginPath();c.moveTo(-112,-52);c.quadraticCurveTo(-56,-66,0,-42);c.quadraticCurveTo(56,-66,112,-52);c.lineTo(112,62);c.quadraticCurveTo(56,48,0,72);c.quadraticCurveTo(-56,48,-112,62);c.closePath();c.fill();
  c.fillStyle='#fbf6e8';[-1,1].forEach(function(s){c.beginPath();c.moveTo(0,-34);c.quadraticCurveTo(s*52,-58,s*102,-46);c.lineTo(s*102,52);c.quadraticCurveTo(s*52,40,0,62);c.closePath();c.fill();c.strokeStyle='#b9ad8c';c.lineWidth=2;c.stroke();c.strokeStyle='#8b8371';c.lineWidth=4;for(var i=0;i<5;i++){c.beginPath();c.moveTo(s*14,-18+i*16);c.quadraticCurveTo(s*50,-34+i*16,s*90,-27+i*16);c.stroke()}});
  c.restore();
}
/* 먼 산 */
function hills(c,x,y,w,h){
  c.save();c.beginPath();c.roundRect(x,y,w,h,14);c.clip();
  c.fillStyle=lg(c,0,y,0,y+h,[[0,'#6fb7ee'],[1,'#d7eefc']]);c.fillRect(x,y,w,h);
  c.fillStyle='#7f9fbe';c.beginPath();c.moveTo(x,y+h*.72);c.bezierCurveTo(x+w*.2,y+h*.3,x+w*.34,y+h*.22,x+w*.52,y+h*.55);c.bezierCurveTo(x+w*.66,y+h*.3,x+w*.82,y+h*.34,x+w,y+h*.62);c.lineTo(x+w,y+h);c.lineTo(x,y+h);c.fill();
  c.fillStyle='#4f8a58';c.beginPath();c.moveTo(x,y+h*.84);c.bezierCurveTo(x+w*.3,y+h*.62,x+w*.6,y+h*.96,x+w,y+h*.74);c.lineTo(x+w,y+h);c.lineTo(x,y+h);c.fill();
  c.restore();
}
/* 밖으로 열린 문 */
function doorway(c,x,y,w,h){
  c.save();hills(c,x,y,w,h*.86);c.fillStyle='#d8c49a';c.fillRect(x,y+h*.86-2,w,h*.14+2);
  var sun=rg(c,x+w*.72,y+h*.16,4,w*.5,[[0,'rgba(255,253,225,1)'],[.14,'rgba(255,240,170,.9)'],[1,'rgba(255,240,170,0)']]);c.fillStyle=sun;c.fillRect(x,y,w,h);
  c.strokeStyle='#3a2c26';c.lineWidth=16;c.strokeRect(x-6,y-6,w+12,h+12);c.restore();
  c.fillStyle=lg(c,0,y+h,0,y+h+110,[[0,'rgba(255,236,180,.45)'],[1,'rgba(255,236,180,0)']]);c.beginPath();c.moveTo(x,y+h+8);c.lineTo(x+w,y+h+8);c.lineTo(x+w+90,y+h+110);c.lineTo(x-90,y+h+110);c.fill();
}
concept('sc-look','#lkCv',function(c,W,H,s,t){
  if(s<=1){c.fillStyle='#07080c';c.fillRect(0,0,W,H);doorway(c,360,110,400,500);E.pill(c,'어두운 극장 → 밝은 밖',560,720,'#ffd60a',42)}
  else if(s===2){hills(c,40,40,1040,480);c.fillStyle='#24303f';c.fillRect(0,520,W,240);book(c,820,590,1.7);E.pill(c,'멀리 있는 산',300,120,'#fff',42);E.pill(c,'가까이 있는 책',350,650,'#ffd60a',42)}
  else{c.fillStyle='#07080c';c.fillRect(0,0,W,H);doorway(c,360,110,400,500);bx(c,0,0,W,H,0,'rgba(5,8,14,.86)');T(c,'눈이 부시고,',560,270,'#fff',56);T(c,'먼 곳과 가까운 곳을 번갈아 볼 때',560,370,'#fff',52);T(c,'내 눈에서는 무엇이 달라질까?',560,500,'#ffd60a',62,'center',900)}
});

/* 개념 1: 밝기와 동공 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok,ease){
  var pl=ease('pl',s>=2?V.PMIN+6:70),pr=ease('pr',s>=3?V.PMAX:70),la=ease('la',s>=2?1:.65),lb=ease('lb',s>=3?.18:.65);
  V.skin(c,0,0,560,760,la);V.skin(c,560,0,560,760,lb);
  var A=V.front(c,285,420,.66,{p:pl,hiIris:s===2}),B=V.front(c,835,420,.66,{p:pr,hiIris:s===3});
  c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=3;c.beginPath();c.moveTo(560,0);c.lineTo(560,760);c.stroke();
  if(s>=2)E.pill(c,'밝을 때',280,70,'#ffd60a',46);
  if(s>=3)E.pill(c,'어두울 때',840,70,'#9fd3ff',46);
  if(s<=1){E.pill(c,'동공: 가운데 구멍',285,660,'#fff',36);c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.moveTo(285,618);c.lineTo(A.iris[0],A.iris[1]+A.pr*.6);c.stroke();E.pill(c,'홍채: 둘레의 색깔 있는 부분',800,660,'#fff',36);c.beginPath();c.moveTo(800,618);c.lineTo(B.iris[0]+B.ir*.2,B.iris[1]+B.ir*.72);c.stroke()}
  if(s===4){[A,B].forEach(function(G){c.setLineDash([12,10]);c.strokeStyle='#7cf29a';c.lineWidth=6;c.beginPath();c.arc(G.iris[0],G.iris[1],G.ir+7,0,TAU);c.stroke();c.setLineDash([])});E.pill(c,'점선: 홍채의 바깥 테두리는 같은 크기',560,690,'#7cf29a',38)}
});

/* 개념 2: 거리와 수정체 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok,ease){
  var zn=ease('zn',s>=2?1:.5),zf=ease('zf',s>=3?0:.5),CX=700,R=128;
  [[195,zn,true],[575,zf,false]].forEach(function(v){
    var cy=v[0],near=v[2];
    E.eyeSide(c,CX,cy,R,{nerve:.3,lz:v[1],hi:{lens:s===(near?2:3),retina:s===4}});
    var on=near?s>=2:s>=3,ox=near?430:96;
    if(on)V.beam(c,CX,cy,R,ox,0,t+(near?0:.4));
    if(near)book(c,ox-62,cy,.6);else{hills(c,20,cy-70,150,140);E.dot(c,96,cy,7,'#ffe27a')}
    E.pill(c,near?'가까이 있는 물체':'멀리 있는 물체',near?230:200,cy-128,(near?s===2:s===3)?'#ffd60a':'#cfe0ff',38);
    if(s===4)E.pill(c,'망막',985,cy+8,'#ffd60a',36);
    if(s===1||(near?s===2:s===3))E.pill(c,'수정체',CX-70,cy+R+44,'#fff',34);
  });
  c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=3;c.beginPath();c.moveTo(0,385);c.lineTo(1120,385);c.stroke();
});

/* 표지: 어두운 실내에서 본 밝은 바깥과 가까운 책 (눈·답·단서 없음) */
COVER=function(c,W,H,t){
  c.fillStyle=lg(c,0,0,W,H,[[0,'#0b0e18'],[1,'#161a28']]);c.fillRect(0,0,W,H);
  doorway(c,1090,110,620,590);
  c.fillStyle=rg(c,1400,420,120,900,[[0,'rgba(255,230,170,.28)'],[1,'rgba(255,230,170,0)']]);c.fillRect(0,0,W,H);
  c.strokeStyle='rgba(40,50,60,.9)';c.lineWidth=4;c.lineCap='round';
  for(var b=0;b<3;b++){var x=1150+((t*36+b*190)%520),y=250+b*42+Math.sin(t*1.3+b)*14,f=Math.sin(t*6+b)*9;c.beginPath();c.moveTo(x-22,y-f);c.quadraticCurveTo(x-10,y-10,x,y);c.quadraticCurveTo(x+10,y-10,x+22,y-f);c.stroke()}
  book(c,960,640+Math.sin(t*.9)*4,1.25);
  for(var i=0;i<30;i++){var px=1000+(((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*820+t*12)%820),py=150+((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*560)+Math.sin(t+i)*14;c.globalAlpha=.2+.2*Math.sin(t*1.4+i);E.dot(c,px,py,3,'#fff1c0')}c.globalAlpha=1;
};
function endBg(c,w,h,l){V.skin(c,0,0,w,h,l)}
END=[
  function(c,w,h,t){endBg(c,w,h,1);var k=Math.min(1,(t%4)/1);V.front(c,250,186,.45,{p:70-(70-V.PMIN-6)*k})},
  function(c,w,h,t){endBg(c,w,h,.2);var k=Math.min(1,(t%4)/1.4);V.front(c,250,186,.45,{p:70+(V.PMAX-70)*k})},
  function(c,w,h,t){c.fillStyle=lg(c,0,0,0,h,[[0,'#1d2f45'],[1,'#0b121c']]);c.fillRect(0,0,w,h);
    [[125,1,'가까이'],[371,0,'멀리']].forEach(function(v){E.eyeSide(c,v[0],150,86,{nerve:.2,lz:v[1],hi:{lens:Math.floor(t/1.6)%2===(v[1]?0:1)}});E.pill(c,v[2],v[0],284,'#ffd60a',33)})}
];
}catch(e){console.error(e)}
runScenes();
