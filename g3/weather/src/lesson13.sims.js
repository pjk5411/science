/* 날씨와 기후 변화 13차시 「고기압과 저기압」 · 장면 그림과 실험 연결
   실험: wx13-core.js 의 WX13.createPress(기압 손잡이) · createSheet(위성 사진에 일기도 겹치기) · createPass(저기압 보내기)
   과학 약속: 저기압·고기압은 정해진 숫자가 아니라 주위와 비교해 정함(등압선으로 둘러싸여 주위보다 낮으면 저기압, 높으면 고기압).
   저기압: 땅 가까이 공기가 모여 올라감 → 단열 팽창으로 식어 구름·비. 고기압: 공기가 내려와 퍼짐 → 구름이 생기기 어려워 대체로 맑음(구름이 아예 없다는 뜻은 아님).
   북반구 바람: 저기압 둘레 시계 반대 방향으로 모여듦, 고기압 둘레 시계 방향으로 퍼짐. 휘는 까닭(전향력)은 5차시 도전에서 다뤘으므로 여기서는 한 줄만.
   중위도 저기압: 앞(동쪽) 온난 전선, 뒤(남서쪽) 한랭 전선을 달고 편서풍 따라 서→동. 지나가는 마을: 약한 비(온난 전선 앞 넓은 곳) → 맑고 따뜻함 → 강한 비(한랭 전선 뒤 좁은 곳) → 맑고 쌀쌀함.
   일기도 기호·레이더는 14차시, 폐색·정체 전선은 12차시, 저기압의 일생은 다루지 않음.
   도전(정리 뒤): 저기압에서 올라간 공기는 높은 곳에서 퍼져 고기압 쪽에서 내려오고 땅 가까이로 돌아옴.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make,onStep){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  /* 캔버스를 .80으로 줄인 만큼 그림 속 글자(30px 이하)는 ×1.32 */
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.32):n)+'px'}))}});
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);
    core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:28px;line-height:1.3;margin-top:3px;padding:4px 12px;border-radius:10px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);log.scrollTop=log.scrollHeight});
    rf=requestAnimationFrame(lp)}
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*1120/r.width,(e.clientY-r.top)*760/r.height]}
  cv.addEventListener('pointerdown',function(e){var p=pos(e);if(core.down(p[0],p[1])){drag=true;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=pos(e);core.move(p[0],p[1])});
  function end(){if(!drag)return;drag=false;core.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  $(reId).addEventListener('click',function(){core.reset();if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center';e.textContent='— 처음으로 —';log.appendChild(e)}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  core.draw(c);
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s,instant){if(onStep)onStep(core,s,instant);core.draw(c)}});
  return core;
}
function byStep(at){var mine=false;return function(core,s){var i=core.info();if(s>=at){if(!i.reveal){core.reveal(1);mine=true}}else if(mine){core.reveal(0);mine=false}}}
bindLab('sc-press','#pressCv','#pressLog','#pressRe',function(){return WX13.createPress()},byStep(2));
bindLab('sc-sheet','#sheetCv','#sheetLog','#sheetRe',function(){return WX13.createSheet()},byStep(2));
bindLab('sc-pass','#passCv','#passLog','#passRe',function(){return WX13.createPass()},byStep(2));
}catch(e){console.error(e)}

try{
/* AI 일러스트 PNG (assets/img): 마을 스트립 */
var VIL13_IMG=new Image();VIL13_IMG.src='../../assets/img/village-strip.png';
function scene(id,cvId,draw){var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function lp(ts){if(!t0)t0=ts;draw(c,W,H,(ts-t0)/1000,st);rf=requestAnimationFrame(lp)}
  draw(c,W,H,0,0);reg(id,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(c,W,H,0,s)}})}
function sky(c,x,y,w,h,a,b){var g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(x,y,w,h)}
function clip(c,x,y,w,h){c.save();c.beginPath();c.roundRect(x,y,w,h,18);c.clip()}
var LO='#ffb37a',HI='#64d2ff';
/* 위에서 본 소용돌이 화살표 (북반구) : low=true 시계 반대·안쪽 / false 시계 방향·바깥쪽 */
function swirl(c,x,y,R,low,t,col,n){var sg=low?-1:1;n=n||8;
  for(var ring=0;ring<2;ring++)for(var i=0;i<n;i++){var a=i/n*6.2832+sg*t*.6+ring*.4,r=R*(ring?.55:.9),px=x+Math.cos(a)*r,py=y+Math.sin(a)*r*.85;
    var tx=-Math.sin(a)*sg,ty=Math.cos(a)*sg,rx=Math.cos(a)*sg,ry=Math.sin(a)*sg,mx=tx*.9+rx*.7,my=ty*.9+ry*.7,L=Math.hypot(mx,my);mx/=L;my/=L;
    arrow(c,px-mx*16,py-my*16,px+mx*14,py+my*14,col||'#fff',3)}}
function rings(c,x,y,vals,col){[1,.68,.38].forEach(function(k,i){c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=2.4;c.beginPath();c.ellipse(x,y,150*k,120*k,0,0,6.2832);c.stroke();
  var la=[-.55,.62,-1.5708][i];tag(c,vals[i]+'',x+Math.cos(la)*150*k,y+Math.sin(la)*120*k+6,'#fff',15)})}
function barometer(c,x,y){dot(c,x,y,44,'#e9e4d6');c.strokeStyle='#8e8e93';c.lineWidth=5;c.beginPath();c.arc(x,y,44,0,6.2832);c.stroke();
  for(var i=0;i<9;i++){var a=3.6+i*.28;c.strokeStyle='#555';c.lineWidth=2;c.beginPath();c.moveTo(x+Math.cos(a)*36,y+Math.sin(a)*36);c.lineTo(x+Math.cos(a)*42,y+Math.sin(a)*42);c.stroke()}
  label(c,'?',x,y+16,'#ff9f0a',40,'center',900);label(c,'기압계',x,y+70,'#fff',17,'center',800)}

/* 도입 · 두 마을 (기압 값·화살표 없음) */
scene('sc-intro','#introCv',function(c,W,H,t,st){
  c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
  [[20,'가 마을'],[580,'나 마을']].forEach(function(p,i){var x=p[0],y=60,w=520,h=600,GY=y+h-110;
    if(st<i+1){rr(c,x,y,w,h,18,'rgba(255,255,255,.05)');c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=2;c.setLineDash([8,8]);c.stroke();c.setLineDash([]);label(c,(i+1)+'',x+w/2,y+h/2+20,'rgba(255,255,255,.25)',70,'center',900);return}
    clip(c,x,y,w,h);
    if(i===0){sky(c,x,y,w,h,'#2c333d','#6d7682');WX13.layer(c,x-20,x+w+20,y+150,110,1,true);WX13.rain(c,x,x+w,y+200,GY,1,t,1)}
    else{sky(c,x,y,w,h,'#1f6fbf','#9fd0f2');WX13.sun(c,x+w-110,y+110,40,1,t);WX13.puff(c,x+120,y+150,20,.5)}
    c.fillStyle=i?'#5f8a3e':'#3f5a2c';c.fillRect(x,GY,w,h);
    if(VIL13_IMG.complete&&VIL13_IMG.naturalWidth){var vw13=470,vh13=vw13*VIL13_IMG.naturalHeight/VIL13_IMG.naturalWidth;c.drawImage(VIL13_IMG,x+25,GY-vh13+4,vw13,vh13)}
    else for(var k=0;k<4;k++){WX13.house(c,x+70+k*120,GY+2,1.6);WX13.tree(c,x+130+k*120,GY+2,1.3)}
    if(st>=3)barometer(c,x+w-80,GY+40);
    c.restore();tag(c,p[1],x+w/2,y+44,'#fff',24)});
  if(!st)label(c,'두 마을의 하늘을 차례로 봐요',W/2,H-30,'rgba(255,255,255,.8)',24,'center',800);
  label(c,'간단히 그린 그림',W-14,H-10,'rgba(255,255,255,.7)',16,'right',700);
});

/* 개념 · 저기압과 고기압 (위에서 본 모습 + 옆에서 본 모습) */
scene('sc-lowhigh','#lowhighCv',function(c,W,H,t,st){
  c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
  [[20,true],[580,false]].forEach(function(p){var x=p[0],low=p[1],w=520,on=low?st>=2:st>=3,col=low?LO:HI;
    /* 위에서 본 모습 */
    rr(c,x,40,w,330,18,'#45642f');label(c,'위에서 본 모습',x+14,30,'#e5e5ea',17,'left',800);
    var cx=x+w/2,cy=205;
    if(st>=1){rings(c,cx,cy,low?[1012,1008,1004]:[1012,1016,1020]);tag(c,low?'저기압':'고기압',cx,cy+8,col,22)}
    else label(c,'?',cx,cy+20,'rgba(255,255,255,.3)',60,'center',900);
    if(on)swirl(c,cx,cy,135,low,t,'#fff',7);
    if(on)label(c,low?'시계 반대 방향 · 안쪽으로 (북반구)':'시계 방향 · 바깥쪽으로 (북반구)',x+w-12,360,'rgba(255,255,255,.85)',15,'right',700);
    /* 옆에서 본 모습 */
    var Y=400,HH=320,GY=Y+HH-40;clip(c,x,Y,w,HH);
    var cl=low&&on;sky(c,x,Y,w,HH,cl?'#323b47':'#1d4a7a',cl?'#77818e':'#7fb3e0');
    if(!low&&on)WX13.sun(c,x+w-60,Y+56,24,1,t);
    if(cl){WX13.tower(c,cx,GY-110,Y+30,190,1);WX13.rain(c,cx-70,cx+70,GY-110,GY,1,t,1)}
    c.fillStyle='#4e6e36';c.fillRect(x,GY,w,60);
    if(on){var ph=(t*.5)%1;for(var k=0;k<2;k++){var u=(ph+k*.5)%1;[-1,1].forEach(function(sd){
      if(low){var xa=cx+sd*(220-170*u);arrow(c,xa,GY-18,xa-sd*36,GY-18,'#ffd27a',4);var ya=GY-40-u*(HH-120);arrow(c,cx+sd*22,ya,cx+sd*22,ya-40,'#ffd27a',4)}
      else{var xb=cx+sd*(40+170*u);arrow(c,xb,GY-18,xb+sd*36,GY-18,'#8fd0ff',4);var yb=Y+40+u*(HH-120);arrow(c,cx+sd*22,yb,cx+sd*22,yb+40,'#8fd0ff',4)}})}}
    c.restore();c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=2;rr(c,x,Y,w,HH,18);c.stroke();
    label(c,'옆에서 본 모습',x+14,Y-10,'#e5e5ea',17,'left',800);
    if(on)tag(c,low?'모여서 올라가요 → 식어 구름':'내려와 퍼져요 → 대체로 맑음',cx,Y+HH-8,col,18)});
  label(c,'등압선 숫자: hPa · 공기 움직임은 크게 그림',W-14,H-6,'rgba(255,255,255,.7)',15,'right',700);
});

/* 개념 · 중위도 저기압 : 위에서 본 지도 + 잘라 본 단면 */
scene('sc-midlat','#midlatCv',function(c,W,H,t,st){
  c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
  var lx=st===2?340+((t*30)%160):420,ly=120,cutY=ly+120;
  label(c,'위에서 본 지도',24,30,'#e5e5ea',17,'left',800);
  WX13.drawFrontMap(c,{x:20,y:40,w:1080,h:290,lx:lx,ly:ly,t:t,reveal:st>=1});
  if(st>=2)tag(c,'편서풍을 따라 서쪽 → 동쪽',560,74,'#fff',19);
  label(c,'서',34,318,'rgba(255,255,255,.85)',18,'left',900);label(c,'동',1086,318,'rgba(255,255,255,.85)',18,'right',900);
  if(st<3){label(c,st?'':'저기압 둘레에 두 전선이 있어요',W/2,560,'rgba(255,255,255,.6)',22,'center',800);return}
  c.strokeStyle='#ffd60a';c.lineWidth=3;c.setLineDash([10,8]);c.beginPath();c.moveTo(30,cutY);c.lineTo(1090,cutY);c.stroke();c.setLineDash([]);tag(c,'이 선을 따라 잘라 봐요',980,cutY+30,'#ffd60a',16);
  var f=WX13.fronts(lx,ly),xw=WX13.rel(lx,0,cutY).xw,xc=WX13.rel(lx,0,cutY).xc,X0=20,X1=1100,top=370,GY=730;
  label(c,'옆에서 본 단면 (서 → 동)',24,362,'#e5e5ea',17,'left',800);
  clip(c,X0,top,X1-X0,GY-top+10);sky(c,X0,top,X1-X0,GY-top,'#ff9f5a','#ffbe8a');c.globalAlpha=.5;c.fillStyle='#0d1520';c.fillRect(X0,top,X1-X0,GY-top);c.globalAlpha=1;
  var cs=1.7,ws=.32;
  c.fillStyle='rgba(90,160,255,.55)';c.beginPath();c.moveTo(X0,GY);c.lineTo(xc,GY);c.lineTo(xc-(GY-top)/cs,top);c.lineTo(X0,top);c.closePath();c.fill();
  c.beginPath();c.moveTo(xw,GY);c.lineTo(X1,GY);c.lineTo(X1,GY-(X1-xw)*ws);c.closePath();c.fill();
  label(c,'찬 공기',X0+70,GY-40,'#fff',20,'center',900);label(c,'찬 공기',X1-80,GY-20,'#fff',20,'center',900);label(c,'따뜻한 공기',(xc+xw)/2,GY-160,'#ffe2c4',22,'center',900);
  for(var x=xw+30;x<xw+470;x+=22){var a=1-(x-xw)/520;WX13.puff(c,x,GY-(x-xw)*ws-34,24,.85*a)}
  WX13.rain(c,xw+6,xw+210,GY-120,GY,1,t,1);
  WX13.tower(c,xc-26,GY-120,top+24,170,1);WX13.rain(c,xc-60,xc+6,GY-120,GY,2,t,1);
  c.fillStyle='#4e6e36';c.fillRect(X0,GY,X1-X0,20);c.restore();
  tag(c,'층운형 구름 · 넓은 곳 약한 비',Math.min(xw+260,X1-170),GY-(260)*ws-90,'#cfe6ff',17);
  tag(c,'적운형 구름 · 좁은 곳 강한 비',Math.max(xc-30,X0+170),top+22,'#cfe6ff',17);
  tag(c,'한랭 전선',xc,GY+4,'#8fc2ff',16);tag(c,'온난 전선',xw,GY+4,'#ff8a80',16);
  label(c,'높이·거리 과장',X1-10,top+20,'rgba(255,255,255,.8)',15,'right',700);
});

/* 도전 풀이 · 올라간 공기는 어디로 (저기압 ↔ 고기압 순환, 단면) */
scene('sc-ch-up','#upCv',function(c,W,H,t,st){
  sky(c,0,0,W,H,'#13263d','#5d87ad');var GY=620,LX=300,HX=820,TOP=150;
  c.fillStyle='#4e6e36';c.fillRect(0,GY,W,H-GY);
  WX13.tower(c,LX,GY-120,TOP-30,200,1);WX13.rain(c,LX-70,LX+70,GY-120,GY,1,t,.8);
  if(st>=1)WX13.sun(c,HX+150,120,30,1,t);
  var ph=(t*.45)%1,k,u;
  for(k=0;k<3;k++){u=(ph+k/3)%1;var y=GY-40-u*(GY-TOP-60);arrow(c,LX+80,y,LX+80,y-40,'#ffd27a',5);
    var xs=LX-240+u*170;arrow(c,xs,GY-22,xs+40,GY-22,'#ffd27a',5);var xs2=LX+400-u*170;arrow(c,xs2,GY-22,xs2-40,GY-22,'#ffd27a',5)}
  tag(c,'저기압',LX,GY+50,LO,24);
  if(st>=1)tag(c,'고기압',HX,GY+50,HI,24);
  if(st<2){tag(c,'계속 올라가면 위에 쌓일까?',LX+80,TOP-60,'#fff',21);label(c,'?',LX+200,TOP+30,'#ff9f0a',70,'center',900)}
  else{for(k=0;k<3;k++){u=(ph+k/3)%1;var xa=LX+120+u*(HX-LX-180);arrow(c,xa,TOP,xa+50,TOP,'#ffd60a',5);
      var yd=TOP+40+u*(GY-TOP-120);arrow(c,HX,yd,HX,yd+40,'#8fd0ff',5);var xr=HX-60-u*(HX-LX-260);arrow(c,xr,GY-60,xr-50,GY-60,'#8fd0ff',5)}
    tag(c,'높은 곳에서 퍼져 나가요',(LX+HX)/2,TOP-30,'#ffd60a',20);tag(c,'고기압에서 내려와요',HX,TOP+200,'#8fd0ff',19);tag(c,'땅 가까이를 따라 돌아와요',(LX+HX)/2+40,GY-90,'#8fd0ff',19)}
  label(c,'옆에서 본 단면 · 높이·거리는 과장',W-14,H-10,'rgba(255,255,255,.8)',16,'right',700);
});

/* 확인 문제 · 등압선 지도 A·B */
(function(){var sv=$('#sv-q-iso');if(!sv)return;
  var h='<rect x="0" y="0" width="1000" height="250" rx="18" fill="#26391f"/>';
  [[250,'A',[1012,1008,1004]],[750,'B',[1012,1016,1020]]].forEach(function(s){var x=s[0];
    [[200,105],[135,72],[70,38]].forEach(function(r,i){h+='<ellipse cx="'+x+'" cy="125" rx="'+r[0]+'" ry="'+r[1]+'" fill="none" stroke="#f5f5f7" stroke-width="3"/>'+
      '<rect x="'+(x+r[0]-30)+'" y="110" width="60" height="30" rx="8" fill="#0d1520"/><text x="'+(x+r[0])+'" y="132" text-anchor="middle" font-size="22" font-weight="800" fill="#f5f5f7">'+s[2][i]+'</text>'});
    h+='<circle cx="'+x+'" cy="125" r="22" fill="#ffd60a"/><text x="'+x+'" y="135" text-anchor="middle" font-size="28" font-weight="900" fill="#1c1c1e">'+s[1]+'</text>'});
  h+='<text x="988" y="240" text-anchor="end" font-size="18" fill="#c7c7cc">단위 hPa</text>';sv.innerHTML=h})();

/* 표지 모션: 하늘에서 본 소용돌이 구름이 동쪽으로 흘러감 (이름·화살표 없음) */
COVER=function(c,W,H,t){
  /* 위성에서 내려다본 바다와 땅 위로 쉼표 모양 구름 띠가 서쪽에서 동쪽으로 천천히 흘러감 (답 표시 없음) */
  var g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#071a30');g.addColorStop(1,'#0d2c4c');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.fillStyle='#22381f';c.beginPath();c.moveTo(0,0);c.lineTo(W*.5,0);c.bezierCurveTo(W*.56,H*.14,W*.46,H*.3,W*.52,H*.44);c.bezierCurveTo(W*.58,H*.6,W*.5,H*.8,W*.44,H);c.lineTo(0,H);c.fill();
  c.beginPath();c.moveTo(W*.74,H*.34);c.bezierCurveTo(W*.8,H*.3,W*.86,H*.36,W*.84,H*.46);c.bezierCurveTo(W*.8,H*.54,W*.74,H*.5,W*.72,H*.42);c.fill();
  var u=(.25+t*.012)%1,cx=W*(.5+u*.28),cy=H*.33,al=Math.min(1,u*8,(1-u)*8),R=H/1080;
  var rn=function(n){var x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
  for(var k=0;k<240;k++){var f=k/240,th=f*8.4-t*.03,r=(18+f*300)*R,jr=(14+f*46)*R,px=cx+Math.cos(th)*r*1.15+(rn(k)-.5)*jr*2,py=cy+Math.sin(th)*r*.82+(rn(k+500)-.5)*jr*2;WX13.puff(c,px,py,(22+rn(k+900)*34+f*18)*R,(.38+.25*rn(k+77))*al)}
  var ex=cx+Math.cos(8.4-t*.03)*318*R*1.15,ey=cy+Math.sin(8.4-t*.03)*318*R*.82;
  for(var j=0;j<60;j++){var q=j/60,tx=ex-q*360*R-Math.sin(q*3)*30*R,ty=ey+q*300*R;WX13.puff(c,tx+(rn(j+300)-.5)*60*R,ty+(rn(j+700)-.5)*40*R,(30-q*12+rn(j)*14)*R,(.42-.15*q)*al)}
  for(j=0;j<26;j++){var a=(Math.abs(Math.sin(j*12.9898+4.1)*43758.5453)%1),b=(Math.abs(Math.sin(j*78.233+1.3)*24634.6345)%1);WX13.puff(c,(a*W+t*14)%W,b*H*.68,(10+j%3*5)*R,.35)}
  var sh=c.createLinearGradient(0,0,W*.55,0);sh.addColorStop(0,'rgba(3,7,18,.62)');sh.addColorStop(1,'rgba(3,7,18,0)');c.fillStyle=sh;c.fillRect(0,0,W*.55,H);
};

/* 정리 카드 (496×300) */
END=[
  function(c,w,h,t){rr(c,0,0,w,h,16,'#2a3441');var GY=h-40;c.fillStyle='#4e6e36';c.fillRect(0,GY,w,40);
    WX13.tower(c,w/2,GY-70,30,140,1);WX13.rain(c,w/2-50,w/2+50,GY-70,GY,1,t,1);var u=(t*.6)%1;
    [-1,1].forEach(function(s){var x=w/2+s*(220-150*u);arrow(c,x,GY-14,x-s*30,GY-14,'#ffd27a',4)});var y=GY-30-u*120;arrow(c,w/2-90,y,w/2-90,y-30,'#ffd27a',4);arrow(c,w/2+90,y,w/2+90,y-30,'#ffd27a',4);
    tag(c,'저기압',60,40,LO,20)},
  function(c,w,h,t){rr(c,0,0,w,h,16,'#1d4a7a');var GY=h-40;c.fillStyle='#4e6e36';c.fillRect(0,GY,w,40);WX13.sun(c,w-70,60,24,1,t);var u=(t*.6)%1;
    [-1,1].forEach(function(s){var x=w/2+s*(40+150*u);arrow(c,x,GY-14,x+s*30,GY-14,'#8fd0ff',4)});var y=50+u*140;arrow(c,w/2,y,w/2,y+30,'#8fd0ff',4);
    tag(c,'고기압',60,40,HI,20)},
  function(c,w,h,t){rr(c,0,0,w,h,16,'#45642f');c.save();c.beginPath();c.roundRect(0,0,w,h,16);c.clip();c.scale(.5,.5);
    var lx=120+((t*60)%700),f=WX13.fronts(lx,140);WX13.frontPath(c,f.W,'W');WX13.frontPath(c,f.C,'C');dot(c,lx,140,26,'rgba(10,14,22,.85)');label(c,'저',lx,150,LO,28,'center',900);c.restore();
    arrow(c,40,h-30,200,h-30,'#fff',4);label(c,'서 → 동',220,h-22,'#fff',20,'left',900)}
];
}catch(e){console.error(e)}
runScenes();
