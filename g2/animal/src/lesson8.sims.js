/* 동물과 에너지 8차시 「호흡운동의 원리」 · 장면 그림과 실험 연결
   실험·그림: an8-core.js 의 AN8.
   과학 약속: 폐는 근육이 없다. 가로막·갈비뼈 → 흉강 부피 → 폐 부피 → 공기의 차례. 들숨은 갈비뼈 ↑·가로막 ↓.
   표지·도입에는 몸속, 갈비뼈·가로막 움직임, 화살표를 그리지 않는다. 정답 이름은 번호 빈칸이 열린 뒤에 나온다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.12):n)+'px'}))}});
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);
    core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:26px;line-height:1.3;margin-top:3px;padding:4px 12px;border-radius:10px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);log.scrollTop=log.scrollHeight});
    rf=requestAnimationFrame(lp)}
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*1120/r.width,(e.clientY-r.top)*760/r.height]}
  cv.addEventListener('pointerdown',function(e){var p=pos(e);if(core.down(p[0],p[1])){drag=true;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=pos(e);core.move(p[0],p[1])});
  function end(){if(!drag)return;drag=false;core.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  cv.addEventListener('contextmenu',function(e){e.preventDefault()});
  $(reId).addEventListener('click',function(){core.reset();if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);log.scrollTop=log.scrollHeight}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab('sc-model','#moCv','#moLog','#moRe',function(){return AN8.createModel()});
bindLab('sc-chest','#chCv','#chLog','#chRe',function(){return AN8.createChest()});
}catch(e){console.error(e)}

try{
var P=AN1,H4=AN4,D=AN8,T=P.T,bx=P.box,lg=P.lg,el=P.el,tg=H4.name,TAU=6.28318;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function lines(c,x,y,a,col,px,mw){a.forEach(function(s,i){T(c,s,x,y+i*px*1.45,col||'#fff',px,'center',900,mw||360)})}


/* 몸을 겉에서 본 모습: 2차시 몸 그림의 잘라 본 입안을 살갗으로 덮고 다문 입술만 그림 (7차시와 같음) */
var FACE=null;
function face(){
  if(FACE)return FACE;FACE=document.createElement('canvas');FACE.width=1200;FACE.height=1800;var c=FACE.getContext('2d');c.scale(2,2);window.AN2.bare(c);
  var g=c.createRadialGradient(270,110,20,310,150,190);g.addColorStop(0,'#f6cdb0');g.addColorStop(1,'#d59c7e');
  c.fillStyle=g;c.strokeStyle=g;c.lineWidth=7;c.lineJoin='round';c.beginPath();c.moveTo(229,183);c.bezierCurveTo(250,163,296,164,322,190);c.bezierCurveTo(336,214,330,240,318,240);c.bezierCurveTo(300,230,270,222,244,214);c.lineTo(228,196);c.closePath();c.fill();c.stroke();
  c.lineCap='round';c.fillStyle='#c97a72';c.beginPath();c.moveTo(224,186);c.quadraticCurveTo(232,181,242,188);c.quadraticCurveTo(252,190,256,189);c.quadraticCurveTo(244,200,228,196);c.closePath();c.fill();
  c.strokeStyle='#8a4a44';c.lineWidth=2;c.beginPath();c.moveTo(225,190);c.quadraticCurveTo(242,192,257,189);c.stroke();
  return FACE;
}
/* 숨 쉬는 사람: 가슴둘레가 아주 조금 커졌다 작아지고, 코 앞 공기 알갱이가 드나듦 */
function person(c,x,y,k,t){
  var br=.5-.5*Math.cos(t*1.5);
  c.save();c.translate(x+320*k,y);c.scale(1+.022*br,1);c.drawImage(face(),-320*k,0,600*k,900*k);c.restore();
  for(var i=0;i<18;i++){var u=(br+i/18*.35),dx=-200+u*165-(i%4)*10,dy=(i%5-2)*(34-u*18);el(c,x+214*k+dx,y+162*k+dy,6+(i%3)*2,6+(i%3)*2,0,'rgba(200,232,255,.7)')}
}
concept('sc-look','#lkCv',function(c,W,H,s,t){
  person(c,40,20,1.25,t);
  if(s===1){tg(c,'가슴에 손',870,200,44,'#ffd60a','#ffd60a');tg(c,'배에 손',870,300,44,'#ffd60a','#ffd60a')}
  else if(s===2){bx(c,730,170,360,300,24,'rgba(255,255,255,.07)','#ff9d8f',3);lines(c,910,330,['작은','공기주머니'],'#fff',46,320)}
  else if(s===3){tg(c,'무엇이 움직였나요?',880,260,42,'#9fd3ff','#9fd3ff')}
  else if(s>=4){bx(c,740,190,360,220,24,'rgba(6,10,16,.95)','#7cf29a',3);T(c,'폐를 움직이는',920,285,'#fff',44,'center',900,330);T(c,'것은?',920,365,'#ffd60a',48,'center',900)}
});

/* 가슴 그림을 장면에 놓기 */
var CK=1.17,CX=-58,CY=-8;
function body(c,o,after){c.save();c.translate(CX,CY);c.scale(CK,CK);D.chest(c,o);if(after)after(c);c.restore()}
function pin(c,n,bxx,bxy,px,py,on){var X=px*CK+CX,Y=py*CK+CY;c.strokeStyle=on?'#ffd60a':'rgba(255,255,255,.65)';c.lineWidth=3;c.beginPath();c.moveTo(bxx,bxy-10);c.lineTo(X,Y);c.stroke();el(c,X,Y,6,6,0,on?'#ffd60a':'#fff');tg(c,n,bxx,bxy,32,'#fff',on?'#ffd60a':null)}

/* 개념 1: 폐가 든 곳 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  body(c,{hi:s===1?'lung':s===2?'rib':s===3?'dia':s>=4?'cavity':null});
  if(s>=1)pin(c,'폐',590,200,420,400,s===1);
  if(s>=2)pin(c,'갈비뼈',610,330,462,446,s===2);
  if(s>=3)pin(c,s>=4?'근육 막':'근육으로 된 막',600,640,400,570,s===3);
  bx(c,740,60,350,640,20,'rgba(255,255,255,.05)','rgba(255,255,255,.22)',2);
  if(s===1){lines(c,915,250,['폐를 움직일'],'#fff',38,320);lines(c,915,320,[ok(1)?'근육이 없어요':'?가 없어요'],'#ffd60a',44,320);lines(c,915,430,['스스로 못 움직여요'],'#ffc4d8',32,320)}
  else if(s===2){lines(c,915,250,['갈비뼈'],'#f2e3c6',46,320);lines(c,915,340,['둥글게 감싸요'],'#fff',34,320)}
  else if(s===3){lines(c,915,250,['위로 둥글게','솟은 근육 막'],'#ff9d8f',40,320)}
  else if(s>=4){lines(c,915,200,['노란 테두리 안'],'#cfe0ff',34,320);lines(c,915,290,[ok(2)?'흉강':'이 공간의','' ],'#ffd60a',ok(2)?66:40,320);if(!ok(2))lines(c,915,352,['이름은?'],'#ffd60a',40,320);lines(c,915,450,['폐와 심장이','들어 있어요'],'#fff',34,320)}
  else lines(c,915,330,['폐 둘레를','살펴봐요'],'#8b95a3',36,320);
  tg(c,'마주 본 사람',660,732,30,'#cfe0ff');
});

/* 개념 2: 모형 ↔ 몸 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  var m=.6*Math.sin(t*1.3);
  c.save();c.translate(10,78);c.scale(.84,.84);D.bottle(c,m,{hi:s===1?'tube':s===2?'balloon':s===3?'space':s>=4?'film':null});c.restore();
  body2(c,s,m);
  tg(c,'모형',205,44,36,'#fff');tg(c,'우리 몸',800,44,36,'#fff');
  var names=[['빨대','숨관·숨관가지'],['고무풍선','폐'],['병 속 공간','흉강'],['고무막',ok(3)?'가로막':'?']];
  if(s>=1){var n=names[Math.min(s,4)-1];bx(c,60,662,1000,80,18,'#14263a','#ffd60a',3);T(c,n[0]+'  =  '+n[1],560,716,'#ffd60a',44,'center',900,960)}
});
function body2(c,s,m){c.save();c.translate(800-320*1.05,-135);c.scale(1.05,1.05);
  c.beginPath();c.rect(100,234,440,520);c.clip();
  D.chest(c,{d:.5+.5*m,r:.5+.5*m,hi:s===2?'lung':s===3?'cavity':s>=4?'dia':null});
  if(s===1){c.strokeStyle='rgba(255,214,10,.55)';c.lineWidth=36;c.lineCap='round';c.beginPath();c.moveTo(320,250);c.lineTo(320,380);c.lineTo(270,428);c.moveTo(320,380);c.lineTo(390,420);c.stroke()}
  c.restore()}

/* 개념 3·4: 들숨·날숨 차례 */
function chain(dir){return function(c,W,H,s,t,ok){
  var ph=(t%4)/4,u=ph<.55?ph/.55:1,e=u*u*(3-2*u),a=s<1?0:e,d=.5+dir*(a-.5),r=d;
  if(dir<0){d=1-a;r=1-a}else{d=a;r=a}
  var moving=s>=1&&u<1&&u>0;
  body(c,{d:d,r:r,hi:s===2?'cavity':s===3?'lung':null,flow:s>=4&&moving?dir:0,t:t},function(c){if(s>=1)D.moveArrows(c,dir,d,r)});
  var L=dir>0?['갈비뼈 ↑ · 가로막 ↓','흉강 '+(ok(4)?'부피':'?')+' 커짐','폐 부피 커짐 · 압력 낮아짐','공기 밖 → 폐']:['갈비뼈 ↓ · 가로막 ↑','흉강 부피 작아짐','폐 부피 작아짐 · 압력 높아짐','공기 폐 → 밖'];
  for(var i=0;i<4;i++){var y=70+i*170,on=s===i+1,show=s>=i+1;bx(c,650,y,450,108,18,on?'#27364d':'rgba(255,255,255,.05)',on?'#ffd60a':'rgba(255,255,255,.22)',on?4:2);
    var parts=show?L[i].split(' · '):['?'];
    if(parts.length>1&&i===2){T(c,parts[0],875,y+48,'#fff',34,'center',900,420);T(c,parts[1],875,y+90,'#ffc4d8',30,'center',800,420)}
    else T(c,show?L[i]:'?',875,y+66,show?'#fff':'#8b95a3',34,'center',900,420);
    if(i<3){c.fillStyle=s>i+1?'#ffd60a':'#8b95a3';c.beginPath();c.moveTo(857,y+122);c.lineTo(893,y+122);c.lineTo(875,y+146);c.fill()}}
  tg(c,dir>0?'들숨':'날숨',100,60,44,'#ffd60a','#ffd60a');tg(c,'과장',100,126,28,'#cfe0ff');
}}
concept('sc-c3','#c3Cv',chain(1));
concept('sc-c4','#c4Cv',chain(-1));

/* 개념 5: 모형과 다른 점 */
concept('sc-c5','#c5Cv',function(c,W,H,s,t,ok){
  var m=Math.sin(t*1.2);
  tg(c,'모형',270,50,36,'#fff');tg(c,'우리 몸',830,50,36,'#fff');
  c.save();c.translate(80,78);c.scale(.84,.84);D.bottle(c,s>=4?.5+.5*m:.8*m,{hi:s===2?'balloon':s===3||s>=4?'film':null});c.restore();
  c.save();c.translate(830-320*1.05,-135);c.scale(1.05,1.05);c.beginPath();c.rect(100,234,440,520);c.clip();D.chest(c,{d:.5+.5*m,r:.5+.5*m,hi:s===1?'rib':s===2?'lung':s>=3?'dia':null});c.restore();
  var L=[['병 벽은 그대로','갈비뼈는 움직여요'],['빈 곳이 많아요','폐가 거의 채워요'],['손이 당겨요','근육이 스스로'],['아래로 볼록해져요','평평해져요']];
  if(s>=1){var a=L[Math.min(s,4)-1];bx(c,40,662,500,80,18,'#14263a','#9fd3ff',3);bx(c,580,662,500,80,18,'#14263a','#ffd60a',3);T(c,a[0],290,714,'#cfe0ff',36,'center',900,470);T(c,a[1],830,714,'#ffd60a',36,'center',900,470)}
});

/* 표지: 숨 쉬는 사람의 옆모습 (몸속·화살표 없음) */
var CV2=null;
COVER=function(c,W,H,t){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#12302f'],[.6,'#173a4a'],[1,'#0a141f']]);c.fillRect(0,0,W,H);
  c.fillStyle=P.rg(c,1430,330,60,800,[[0,'rgba(160,240,220,.2)'],[1,'rgba(160,240,220,0)']]);c.fillRect(0,0,W,H);
  var br=.5-.5*Math.cos(t*1.5);
  for(var j=0;j<4;j++){c.strokeStyle='rgba(180,235,255,'+(.2-j*.04)+')';c.lineWidth=4;c.beginPath();c.ellipse(1330,520,300+j*90+br*40,300+j*80+br*34,0,0,TAU);c.stroke()}
  if(!CV2){CV2=document.createElement('canvas');CV2.width=1920;CV2.height=760}
  var o=CV2.getContext('2d');o.clearRect(0,0,1920,760);person(o,930,4,1.55,t);
  o.globalCompositeOperation='destination-out';o.fillStyle=lg(o,0,600,0,728,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);o.fillRect(0,600,1920,160);o.globalCompositeOperation='source-over';
  c.drawImage(CV2,0,0);
  var r=P.rnd(9);for(var i=0;i<60;i++){var x=(r()*W+t*(6+r()*16))%W,y=r()*H+Math.sin(t*.8+i)*14;el(c,x,y,2+r()*3,2+r()*3,0,'rgba(200,232,255,.3)')}
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(6,10,16,.8)'],[.4,'rgba(6,10,16,.45)'],[.55,'rgba(6,10,16,0)']]);c.fillRect(0,0,W,H);
};
function endBg(c,w,h){var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1d2f45');g.addColorStop(1,'#0b121c');c.fillStyle=g;c.fillRect(0,0,w,h)}
function endBody(c,w,h,d,o){c.save();c.translate(248-320*.78,-170);c.scale(.78,.78);o.d=d;o.r=d;D.chest(c,o);if(o.dir)D.moveArrows(c,o.dir,d,d);c.restore()}
function cyc(t){var u=(t%3)/3,v=u<.6?u/.6:1;return v*v*(3-2*v)}
END=[
  function(c,w,h,t){endBg(c,w,h);endBody(c,w,h,.5-.5*Math.cos(t*1.6),{hi:Math.floor(t/1.6)%2?'rib':'dia'})},
  function(c,w,h,t){endBg(c,w,h);var a=cyc(t);endBody(c,w,h,a,{dir:1,flow:a<1&&a>0?1:0,t:t})},
  function(c,w,h,t){endBg(c,w,h);var a=cyc(t);endBody(c,w,h,1-a,{dir:-1,flow:a<1&&a>0?-1:0,t:t})}
];
}catch(e){console.error(e)}
runScenes();
