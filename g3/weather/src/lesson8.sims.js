/* 날씨와 기후 변화 8차시 「공기의 상승과 구름 생성」 · 장면 그림과 실험 연결
   실험: wx8-core.js 의 WX8.createBottle(페트병 구름) · createParcel(공기 덩어리 올리기) · createShape(상승 기류와 구름 모양)
         도전: createMountain(산을 넘는 공기 · 단열 압축)
   과학 약속: 공기 덩어리가 올라가면 기압이 낮아져 단열 팽창 → 기온이 낮아짐(약 10 ℃/km), 이슬점도 조금(약 2 ℃/km) 낮아짐.
   기온이 이슬점에 도달한 높이(구름 밑면)에서 수증기가 응결핵에 응결 → 구름. 강하게 상승하면 적운형, 약하게 상승하면 층운형.
   구름 물방울은 공기보다 무겁다(가벼워서 뜨는 것이 아님). 물방울이 커져 비가 되는 과정(9차시)은 다루지 않음.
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
  $(reId).addEventListener('click',function(){core.reset();if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);log.scrollTop=log.scrollHeight}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  core.draw(c);
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s,instant){if(onStep)onStep(core,s,instant);core.draw(c)}});
  return core;
}
/* 정답 단계에서만 정답 그림을 켜고, 그 앞 단계로 돌아가면 그 단계가 켠 것만 다시 끔 */
function byStep(at){var mine=false;return function(core,s){var i=core.info();if(s>=at){if(!i.reveal){core.reveal(1);mine=true}}else if(mine){core.reveal(0);mine=false}}}
bindLab('sc-bottle','#bottleCv','#bottleLog','#bottleRe',function(){return WX8.createBottle()},byStep(2));
bindLab('sc-parcel','#parcelCv','#parcelLog','#parcelRe',function(){return WX8.createParcel()},byStep(2));
bindLab('sc-shape','#shapeCv','#shapeLog','#shapeRe',function(){return WX8.createShape()},byStep(1));
bindLab('sc-ch-mountain','#mountainCv','#mountainLog','#mountainRe',function(){return WX8.createMountain()},byStep(1));
}catch(e){console.error(e)}

try{
/* AI 일러스트 PNG (assets/img): 해 · 구름 · 마을 */
var SUN8_IMG=new Image();SUN8_IMG.src='../../assets/img/sun.png';
var CLOUD8_IMG=new Image();CLOUD8_IMG.src='../../assets/img/cloud.png';
var VIL8_IMG=new Image();VIL8_IMG.src='../../assets/img/village-strip.png';
function sm(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
function sky(c,W,GY,top,bot){var g=c.createLinearGradient(0,0,0,GY);g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(0,0,W,GY)}
function sun(c,x,y,r,a){c.globalAlpha=a;var g=c.createRadialGradient(x,y,r*.2,x,y,r*2.4);g.addColorStop(0,'rgba(255,214,10,.9)');g.addColorStop(1,'rgba(255,214,10,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r*2.4,0,6.2832);c.fill();dot(c,x,y,r,'#ffd60a');c.globalAlpha=1}
function hills(c,W,H,GY,col){c.fillStyle=col;c.beginPath();c.moveTo(0,H);c.lineTo(0,GY);for(var x=0;x<=W;x+=20)c.lineTo(x,GY-14*Math.sin(x*.006)-8*Math.sin(x*.017));c.lineTo(W,H);c.closePath();c.fill()}
/* 온도계 (세로) */
function thermo(c,x,y,h,u,col){rr(c,x-11,y,22,h,11,'rgba(255,255,255,.85)');rr(c,x-6,y+h-6-(h-20)*u,12,(h-20)*u+6,6,col);dot(c,x,y+h+6,16,col)}

/* 도입 · 맑던 하늘 → 데워진 땅 → 오후 적운 */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1120,H=760,GY=600,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,tt=0;
  function draw(t){var k1=st>=2?sm((t)/1.5):0,k3=st>=3?sm(t/4):0;
    sky(c,W,GY,st>=3?'#1b4f86':'#24609c',st>=3?'#8fc2ea':'#a8d4f4');
    var sx8=st>=2?560:220,sy8=st>=2?110:220;
    if(SUN8_IMG.complete&&SUN8_IMG.naturalWidth){var sw8=138,sh8=sw8*SUN8_IMG.naturalHeight/SUN8_IMG.naturalWidth;c.drawImage(SUN8_IMG,sx8-sw8/2,sy8-sh8/2,sw8,sh8)}else sun(c,sx8,sy8,40,1);
    /* 땅 (데워지면 붉게) */
    hills(c,W,H,GY,'rgb('+Math.round(92+70*k1)+','+Math.round(122-10*k1)+','+Math.round(64-14*k1)+')');
    /* 마을 (지평선 위) */
    if(VIL8_IMG.complete&&VIL8_IMG.naturalWidth){var vw8=430,vh8=vw8*VIL8_IMG.naturalHeight/VIL8_IMG.naturalWidth;c.drawImage(VIL8_IMG,40,GY-vh8+10,vw8,vh8)}
    c.fillStyle='rgba(255,255,255,.08)';c.fillRect(0,GY+60,W,2);
    /* 데워진 땅 위 아지랑이 */
    if(st>=2)for(var i=0;i<8;i++){var x=80+i*135,ph=(t*.4+i*.17)%1,y=GY-10-ph*90;c.globalAlpha=k1*.55*Math.sin(ph*Math.PI);c.strokeStyle='#ffcc80';c.lineWidth=3;c.beginPath();for(var j=0;j<=20;j++){var yy=y-j*2.5;if(j)c.lineTo(x+7*Math.sin(j*.6+t*3),yy);else c.moveTo(x+7*Math.sin(t*3),yy)}c.stroke()}c.globalAlpha=1;
    /* 오후 적운 */
    if(st>=3){if(CLOUD8_IMG.complete&&CLOUD8_IMG.naturalWidth){var cw8=(250+50*k3),ch8=cw8*CLOUD8_IMG.naturalHeight/CLOUD8_IMG.naturalWidth;c.save();c.globalAlpha=k3;c.drawImage(CLOUD8_IMG,330-cw8/2,300-ch8/2,cw8,ch8);var cw82=300+50*k3,ch82=cw82*CLOUD8_IMG.naturalHeight/CLOUD8_IMG.naturalWidth;c.drawImage(CLOUD8_IMG,800-cw82/2,260-ch82/2,cw82,ch82);c.restore()}else{WX8.cloud(c,330,300,.55+.25*k3,k3,.55);WX8.cloud(c,800,260,.75+.2*k3,k3,.6);}}
    /* 시각 꼬리표 */
    tag(c,st>=3?'오후':st>=2?'한낮':'아침',90,58,'#ffd60a',24);
    if(st>=3)label(c,'구름 속 물은 어디서?',W/2,GY+110,'#ffd60a',30,'center',900);
    label(c,'간단히 그린 그림',W-14,H-14,'rgba(255,255,255,.7)',16,'right',700)}
  function lp(ts){if(!t0)t0=ts;tt=(ts-t0)/1000;draw(tt);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;t0=0}});
})();

/* 지난 시간 · 포화 수증기압 곡선 위에서 공기를 식히기 */
(function(){
  var cv=$('#reviewCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  var X0=130,X1=1060,Y0=660,Y1=80,T0=0,T1=30,E1=45,TA=25,TD=21,E=WX8.es(TD);
  function X(T){return X0+(T-T0)/(T1-T0)*(X1-X0)}function Y(e){return Y0-e/E1*(Y0-Y1)}
  function draw(t){rr(c,0,0,W,H,18,'#0c1824');
    c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=1.5;for(var T=0;T<=30;T+=5){c.beginPath();c.moveTo(X(T),Y0);c.lineTo(X(T),Y1);c.stroke();label(c,T+'',X(T),Y0+34,'#c7c7cc',20,'center',800)}
    for(var e=0;e<=40;e+=10){c.beginPath();c.moveTo(X0,Y(e));c.lineTo(X1,Y(e));c.stroke();label(c,e+'',X0-14,Y(e)+8,'#c7c7cc',20,'right',800)}
    c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.moveTo(X0,Y1-20);c.lineTo(X0,Y0);c.lineTo(X1+20,Y0);c.stroke();
    label(c,'기온(℃)',X1,Y0+70,'#fff',22,'right',900);label(c,'수증기압(hPa)',X0-10,Y1-34,'#fff',22,'left',900);
    if(st<1)return;
    var u=st===1?sm(t/1.5):1;c.strokeStyle='#64d2ff';c.lineWidth=6;c.beginPath();for(var k=0;k<=60*u;k++){var TT=k/2,yy=Y(WX8.es(TT));if(k)c.lineTo(X(TT),yy);else c.moveTo(X(TT),yy)}c.stroke();
    label(c,'포화 수증기압',X(28)-10,Y(WX8.es(28))-18,'#64d2ff',22,'right',900);
    if(st<2)return;
    var v=st===2?sm(t/3)*.75:1,Tn=TA-(TA-TD)*v;
    c.strokeStyle='#ffb340';c.lineWidth=4;c.setLineDash([10,8]);c.beginPath();c.moveTo(X(TA),Y(E));c.lineTo(X(Tn),Y(E));c.stroke();c.setLineDash([]);
    dot(c,X(TA),Y(E),8,'rgba(255,179,64,.5)');
    var rh=Math.round(100*E/WX8.es(Tn));dot(c,X(Tn),Y(E),14,'#ffb340');
    tag(c,Tn.toFixed(1)+' ℃ · 상대 습도 '+rh+' %',X(Tn)+10,Y(E)-34,'#ffb340',22);
    if(st<3)return;
    c.strokeStyle='#ffd60a';c.lineWidth=3;c.setLineDash([6,6]);c.beginPath();c.moveTo(X(TD),Y(E));c.lineTo(X(TD),Y0);c.stroke();c.setLineDash([]);
    tag(c,'이슬점 21 ℃ · 포화 → 응결',X(TD),Y0-40,'#ffd60a',22);
    for(var i=0;i<7;i++){var a=i/7*6.2832+t;dot(c,X(TD)+Math.cos(a)*40,Y(E)+Math.sin(a)*40,6,'#bfe6ff')}}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-review',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;t0=0}});
})();

/* 개념 · 높이와 기압, 단열 팽창, 응결핵 */
(function(){
  var cv=$('#conceptCv');if(!cv)return;var W=1120,H=760,GY=690,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  var MOL=WX8.seeded(16,5),NUC=WX8.seeded(8,13);
  function draw(t){sky(c,W,GY,'#0d2340','#3a78ad');c.fillStyle='#5b7a40';c.fillRect(0,GY,W,H-GY);
    /* 왼쪽 기둥: 위로 갈수록 공기 알갱이가 드묾 = 기압 낮음 */
    if(st>=1){for(var r=0;r<6;r++){var y=GY-40-r*105,n=Math.round(14-r*2.2);for(var i=0;i<n;i++)dot(c,40+((((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*160+r*17)%160)),y-(((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*70)),5,'rgba(255,255,255,.55)')}
      label(c,'기압 낮음',120,60,'#7fd6ff',24,'center',900);label(c,'기압 높음',120,GY-120,'#ffb340',24,'center',900);
      arrow(c,120,GY-150,120,90,'rgba(255,255,255,.6)',4)}
    /* 공기 덩어리: 올라가며 커짐 */
    if(st>=2){var u=st===2?(t*.18)%1:1,z=u,yb=GY-60-u*480,R=60+50*u,x=520;
      c.fillStyle='rgba(255,179,64,.18)';c.strokeStyle='#ffb340';c.lineWidth=4;c.setLineDash([10,8]);c.beginPath();c.arc(x,yb,R,0,6.2832);c.fill();c.stroke();c.setLineDash([]);
      /* 알갱이 움직임: 위로 갈수록 느려짐(짧은 꼬리) */
      MOL.forEach(function(p,i){var a=p[0]*6.2832,rr2=p[1]*R*.8,mx=x+Math.cos(a)*rr2,my=yb+Math.sin(a)*rr2,sp=1-.55*u,ang=p[2]*6.2832+t*2;
        dot(c,mx,my,5,'#ffcc80');c.strokeStyle='rgba(255,204,128,.7)';c.lineWidth=2;c.beginPath();c.moveTo(mx,my);c.lineTo(mx-Math.cos(ang)*20*sp,my-Math.sin(ang)*20*sp);c.stroke()});
      [0,1,2,3].forEach(function(k){var a=k*Math.PI/2+.4;arrow(c,x+Math.cos(a)*(R+6),yb+Math.sin(a)*(R+6),x+Math.cos(a)*(R+34),yb+Math.sin(a)*(R+34),'#ffb340',4)});
      thermo(c,760,140,200,1-.7*u,u>.6?'#64d2ff':'#ff6b6b');label(c,u>.6?'온도↓':'온도',760,100,'#fff',24,'center',900);
      if(st>=3)tag(c,'단열 팽창',x,Math.max(30,yb-R-24),'#ffb340',24)}
    /* 응결핵과 물방울 */
    if(st>=4){var bx=880,by=420;rr(c,bx-80,by-120,300,300,18,'rgba(8,12,20,.8)');label(c,'크게 본 모습',bx+70,by-84,'#c7c7cc',20,'center',800);
      NUC.forEach(function(p,i){var nx=bx-40+p[0]*220,ny=by-50+p[1]*190,g=sm((t*.5)%1.4);dot(c,nx,ny,4+10*g,'rgba(191,230,255,.85)');dot(c,nx,ny,4,'#8d6e63')});
      label(c,'● 응결핵  ○ 물방울',bx+70,by+166,'#fff',19,'center',800)}
    label(c,'크기는 과장 · 간단히 그린 그림',W-14,H-14,'rgba(255,255,255,.75)',16,'right',700)}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-concept',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s}});
})();

COVER=function(c,W,H,t){
  var GY=900;var g=c.createLinearGradient(0,0,0,GY);g.addColorStop(0,'#0e2c52');g.addColorStop(1,'#6fa8d8');c.fillStyle=g;c.fillRect(0,0,W,GY);
  sun(c,1780,150,50,1);
  hills(c,W,H,GY,'#4f6e38');
  /* 올라가는 공기 줄 (점선 흐름, 화살표 없음) */
  for(var i=0;i<6;i++){var x=1250+i*60,ph=(t*.25+i*.17)%1;c.globalAlpha=.4*Math.sin(ph*Math.PI);dot(c,x,GY-40-ph*300,8,'#ffcc80')}c.globalAlpha=1;
  var grow=.5+.45*(.5+.5*Math.sin(t*.35));
  WX8.cloud(c,1400,600,grow,1,1.1);
  WX8.cloud(c,1760,330,.1,.75,.4);
  label(c,'?',1400,600-(30+290*grow)*1.1-50,'#ffd60a',90,'center',900);
};

/* 정리 카드 */
END=[
  /* ① 올라가면 팽창 → 온도 낮아짐 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var u=(t*.25)%1,y=250-u*170,R=26+22*u;
    c.strokeStyle='#ffb340';c.lineWidth=3;c.setLineDash([8,6]);c.fillStyle='rgba(255,179,64,.18)';c.beginPath();c.arc(150,y,R,0,6.2832);c.fill();c.stroke();c.setLineDash([]);
    arrow(c,60,260,60,50,'rgba(255,255,255,.6)',4);label(c,'높이',60,284,'#fff',18,'center',800);
    thermo(c,330,60,170,1-.7*u,u>.6?'#64d2ff':'#ff6b6b');label(c,'기압↓ 팽창 → 온도↓',w-20,284,'#ffb340',20,'right',900)},
  /* ② 기온이 이슬점에 도달 → 구름 밑면 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#173f63');function X(T){return 60+(T+5)*12}function Y(z){return 260-z*90}
    WX8.cloud(c,330,Y(.5),.3,1,.32);
    c.strokeStyle='#ff6b6b';c.lineWidth=4;c.beginPath();c.moveTo(X(25),Y(0));c.lineTo(X(20),Y(.5));c.lineTo(X(10),Y(2.5));c.stroke();
    c.strokeStyle='#7fd6ff';c.lineWidth=4;c.setLineDash([8,6]);c.beginPath();c.moveTo(X(21),Y(0));c.lineTo(X(20),Y(.5));c.stroke();c.setLineDash([]);
    c.strokeStyle='#ffd60a';c.lineWidth=2;c.setLineDash([5,5]);c.beginPath();c.moveTo(30,Y(.5));c.lineTo(w-20,Y(.5));c.stroke();c.setLineDash([]);
    label(c,'구름 밑면',w-20,Y(.5)+28,'#ffd60a',18,'right',900);label(c,'기온',316,134,'#ff6b6b',18,'left',800);label(c,'이슬점',X(21)-10,Y(0)+24,'#7fd6ff',18,'right',800);
    label(c,'이슬점 도달 → 응결',w-20,40,'#fff',20,'right',900)},
  /* ③ 적운형 · 층운형 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');WX8.cloud(c,130,230,.95,1,.3);WX8.cloud(c,365,230,.05,1,.27);
    arrow(c,130,290,130,250,'#ff9f0a',9);arrow(c,370,290,370,276,'#ff9f0a',4);
    label(c,'적운형',130,40,'#ffb340',22,'center',900);label(c,'강하게 상승',130,66,'#c7c7cc',17,'center',800);
    label(c,'층운형',370,40,'#7fd6ff',22,'center',900);label(c,'약하게 상승',370,66,'#c7c7cc',17,'center',800)}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(1,function(c,w,h,t){EndFx.flow(c,[[0.846*w,0.864*h],[0.724*w,0.718*h],[0.487*w,0.122*h]],t,3,'#ffffff')});
EndFx.add(2,function(c,w,h,t){var a=(t/.9)%1,b=(t/2.6)%1;c.fillStyle="#ffd060";for(var i=-1;i<=1;i+=2){c.globalAlpha=1-a;c.beginPath();c.arc(0.262*w+i*0.063*w,0.983*h-a*0.314*h,5,0,6.2832);c.fill();c.globalAlpha=1-b;c.beginPath();c.arc(0.743*w+i*0.063*w,0.983*h-b*0.160*h,4,0,6.2832);c.fill()}c.globalAlpha=1});
