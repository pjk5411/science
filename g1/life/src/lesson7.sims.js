/* 생물의 구성과 다양성 7차시 「생물다양성보전의 필요성」 · 장면 그림과 실험 연결
   실험: lf7-core.js 의 LF7.createWeb · LF7.createGift
   표지·도입에는 정답 낱말을 쓰지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  /* 캔버스를 줄인 만큼 그림 속 글자(30px 이하)는 ×1.2 */
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.14):n)+'px'}))}});
  function take(){core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:26px;line-height:1.3;margin-top:3px;padding:4px 12px;border-radius:10px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);log.scrollTop=log.scrollHeight})}
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);take();rf=requestAnimationFrame(lp)}
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*1120/r.width,(e.clientY-r.top)*760/r.height]}
  cv.addEventListener('pointerdown',function(e){var p=pos(e);e.preventDefault();if(core.down(p[0],p[1])){drag=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}}core.draw(c)});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=pos(e);core.move(p[0],p[1])});
  function end(){if(!drag)return;drag=false;core.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  $(reId).addEventListener('click',function(){core.reset();core.draw(c);if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);log.scrollTop=log.scrollHeight}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  core.draw(c);
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab('sc-web','#webCv','#webLog','#webRe',function(){return LF7.createWeb()});
bindLab('sc-gift','#giftCv','#giftLog','#giftRe',function(){return LF7.createGift()});
}catch(e){console.error(e)}

try{
var TAU=6.28318;
function concept1(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return true};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  frame(0);reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=BK(scId,s),same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function card(c,x,y,w,h,on){rr(c,x-w/2,y-h/2,w,h,18,'#f4efe4');if(on){c.strokeStyle='#ffd60a';c.lineWidth=7;c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,18);c.stroke()}}
var G=LF7.org, DEPS=[LF5.animal, LF6.org];   /* 그물 그림이 5·6차시 생물 그림을 빌려 씀 */
function panel(c,x,y,w,h){rr(c,x,y,w,h,22,'#f4efe4')}
function tree(c,x,y,k,fruit){c.save();c.translate(x,y);c.scale(k,k);G(c,'apple',0,0,1);if(fruit)[[-36,-30],[4,-50],[38,-22],[-8,-8],[24,-40]].forEach(function(p){c.fillStyle='#d9342b';c.beginPath();c.arc(p[0],p[1],9,0,TAU);c.fill();c.strokeStyle='#8a1c16';c.lineWidth=2;c.stroke()});c.restore()}
/* ---------- 도입 : 벌과 꽃 ---------- */
concept1('sc-intro','#introCv',function(c,W,H,st,t){var s=Math.max(1,st),g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#bfe3f7');g.addColorStop(1,'#e8f2d8');rr(c,20,20,W-40,H-40,22,g);
  G(c,'flower',260,470,2.7);G(c,'flower',820,450,2.7);G(c,'grass',520,640,1.6);
  var u=s>=2?(Math.sin(t*.9)+1)/2:0,bx=330+u*450+Math.sin(t*3)*10,by=240-Math.sin(u*3.14159)*90+Math.sin(t*5)*8;if(s<3)G(c,'bee',bx,by,1.4);
  if(s===2){c.fillStyle='#f2b400';for(var i=0;i<9;i++){c.beginPath();c.arc(bx-20+i*6,by+44+Math.sin(t*4+i)*6,4,0,TAU);c.fill()}tag(c,'꽃가루',bx,by+92,'#ffe27a',30)}
  if(s>=3){rr(c,250,40,620,320,20,'rgba(10,16,26,.92)');tree(c,440,210,2.1,false);label(c,'?',720,250+6*Math.sin(t*2),'#ffd60a',150,'center',900);tag(c,'벌이 없다면?',720,335,'#ffe27a',30)}});
/* ---------- 평형 ---------- */
concept1('sc-bal','#balCv',function(c,W,H,st,t,ok){var s=Math.max(1,st);
  if(s===1){var n=[5,3,2],nm=['풀','메뚜기','개구리'],col=['#8fe3ae','#ffd166','#9fd3ff'];rr(c,80,70,960,560,22,'rgba(255,255,255,.06)');
    c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=3;c.beginPath();c.moveTo(150,120);c.lineTo(150,560);c.lineTo(980,560);c.stroke();
    [0,1,2].forEach(function(k){c.strokeStyle=col[k];c.lineWidth=7;c.beginPath();for(var x=150;x<=970;x+=10){var y=200+k*130+22*Math.sin(x*.02-t*1.5+k*2);x>150?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();tag(c,nm[k],880,160+k*130,col[k],28)});
    label(c,'수',115,140,'#fff',26,'center',800);label(c,'시간 →',930,605,'#fff',26,'center',800);tag(c,'조금씩 오르내리지만 크게 변하지 않아요',560,690,'#ffe27a',30);return}
  var web=LF7.WEBS[s===2?0:1],r=LF7.spread(web,'frog');c.save();c.translate(20,30);c.scale(.97,.97);LF7.drawWeb(c,web,'frog',r,Math.floor((t%5)/.8));c.restore();tag(c,(s===2?'단순한 그물':'복잡한 그물')+' · 개구리가 사라지면',560,725,'#ffe27a',30)});
/* ---------- 여러 관계 ---------- */
concept1('sc-rel','#relCv',function(c,W,H,st,t,ok){var s=Math.max(1,st);
  [['꽃과 벌'],['나무와 새'],['다람쥐와 참나무']].forEach(function(q,i){var x=24+i*364,on=i===s-1,seen=i<s;c.save();c.globalAlpha=seen?(on?1:.5):.18;panel(c,x,60,344,620);var mx=x+172;
    if(i===0){G(c,'flower',mx,470,1.7);G(c,'bee',mx+40*Math.sin(t*1.5),250+14*Math.sin(t*3),1.15)}
    if(i===1){tree(c,mx,400,2.3,false);c.strokeStyle='#8a6a3c';c.lineWidth=6;c.beginPath();c.arc(mx+20,300,34,.15,3);c.stroke();G(c,'sparrow',mx+22,286+4*Math.sin(t*4),.85)}
    if(i===2){tree(c,mx+60,250,1.25,false);G(c,'squirrel',mx-60,430,1.25);var u=(t%4)/4;c.strokeStyle='#7a5a30';c.lineWidth=8;c.beginPath();c.moveTo(x+30,560);c.lineTo(x+314,560);c.stroke();if(u>.4){var h=Math.min(1,(u-.4)*2)*80;c.strokeStyle='#4a8a34';c.lineWidth=7;c.beginPath();c.moveTo(mx+70,560);c.lineTo(mx+70,560-h);c.stroke();G(c,'grass',mx+70,560-h,.3)}}
    label(c,q[0],mx,648,'#2a241b',30,'center',900);c.restore();if(on){c.strokeStyle='#ffd60a';c.lineWidth=8;c.beginPath();c.roundRect(x,60,344,620,22);c.stroke()}})});
/* ---------- 필요성 ---------- */
concept1('sc-need','#needCv',function(c,W,H,st,t,ok){var s=Math.max(1,st);
  [['맑은 물·기후','reed','pine'],['식량·옷감·약','rice','cotton'],['휴식과 아름다움','flower','sparrow'],['모두의 안전망',null,null]].forEach(function(q,i){var x=24+(i%2)*546,y=24+Math.floor(i/2)*362,on=i===s-1,seen=i<s;c.save();c.globalAlpha=seen?(on?1:.5):.18;panel(c,x,y,526,342);
    if(q[1]){G(c,q[1],x+150,y+160+4*Math.sin(t*2),1.35);G(c,q[2],x+378,y+160+4*Math.sin(t*2+2),1.35)}
    else{var P=[['hawk',80,90],['bee',263,66],['rabbit',446,90],['frog',120,220],['oak',406,220],['grass',263,210]];c.strokeStyle='rgba(60,110,160,.55)';c.lineWidth=3;for(var a=0;a<6;a++)for(var b=a+1;b<6;b++)if((a+b)%2){c.beginPath();c.moveTo(x+P[a][1],y+P[a][2]);c.lineTo(x+P[b][1],y+P[b][2]);c.stroke()}P.forEach(function(p){G(c,p[0],x+p[1],y+p[2],.62)})}
    label(c,q[0],x+263,y+318,'#2a241b',32,'center',900);c.restore();if(on){c.strokeStyle='#ffd60a';c.lineWidth=8;c.beginPath();c.roundRect(x,y,526,342,22);c.stroke()}})});
/* ---------- 표지 ---------- */
COVER=function(c,W,H,t){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#111f3a');g.addColorStop(.55,'#1d4650');g.addColorStop(1,'#1c3526');c.fillStyle=g;c.fillRect(0,0,W,H);
  var P=[['hawk',1420,140],['sparrow',1130,250],['bee',1720,230],['fox',950,640],['squirrel',1760,470],['frog',1150,500],['rabbit',1460,400],['flower',1300,660],['oak',1680,660],['grass',1520,680],['hopper',1310,370]];
  var L=[[0,1],[0,6],[1,5],[1,6],[2,7],[2,6],[3,6],[3,5],[4,8],[4,6],[5,10],[6,9],[10,7],[10,9],[2,4]];
  c.lineWidth=3;L.forEach(function(l,i){c.strokeStyle='rgba(150,210,255,'+(.2+.25*(Math.sin(t*1.3+i)+1)/2)+')';c.beginPath();c.moveTo(P[l[0]][1],P[l[0]][2]);c.lineTo(P[l[1]][1],P[l[1]][2]);c.stroke()});
  P.forEach(function(p,i){var u=Math.min(1,Math.max(0,(t-i*.22)*.9)),y=p[2]+6*Math.sin(t+i);c.save();c.globalAlpha=u;c.fillStyle='rgba(244,239,228,.93)';c.beginPath();c.ellipse(p[1],y,104,86,0,0,TAU);c.fill();G(c,p[0],p[1],y,.95);c.restore()});sparkles(c,W,600,t,30,'#bfe6ff',5)};
/* ---------- 정리 카드 ---------- */
END=[
 function(c,w,h,t){panel(c,8,8,w-16,h-16);var P=[['grass',w*.2,h*.72],['hopper',w*.5,h*.3],['frog',w*.8,h*.72]];c.strokeStyle='#3c6ea0';c.lineWidth=5;c.beginPath();c.moveTo(P[0][1],P[0][2]);c.lineTo(P[1][1],P[1][2]);c.lineTo(P[2][1],P[2][2]);c.lineTo(P[0][1],P[0][2]);c.stroke();P.forEach(function(p,i){G(c,p[0],p[1],p[2]+4*Math.sin(t*2+i),.7)})},
 function(c,w,h,t){panel(c,8,8,w-16,h-16);[0,1,2].forEach(function(k){c.strokeStyle=['#3f8a3a','#d08a1c','#2f6fb0'][k];c.lineWidth=6;c.beginPath();for(var x=30;x<=w-30;x+=8){var y=h*.28+k*h*.22+12*Math.sin(x*.04-t*2+k*2);x>30?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()})},
 function(c,w,h,t){panel(c,8,8,w-16,h-16);var M=['rice','cotton','penic','reed'],k=Math.floor(t/1.2)%4;G(c,M[k],w/2,h*.45,1.1);tag(c,['식량','옷감','약의 재료','맑은 물'][k],w/2,h-42,'#ffe27a',24)}
];
}catch(e){console.error(e)}
runScenes();
