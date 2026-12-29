/* 날씨와 기후 변화 14차시 「일기도·위성 영상·레이더 영상 해석」 · 장면 그림과 실험 연결
   실험: wx14-core.js 의 WX14.createLayers(칸막이를 끌어 같은 시각의 세 자료 겹쳐 읽기, 관측 핀으로 맑음·흐림·비 정하기)
   과학 약속: 일기도 = 같은 시각 여러 곳의 관측값(기압 등)을 모아 그린 지도 → 기압 배치(등압선, 고기압·저기압, 전선).
   위성 영상(가시) = 햇빛이 구름에 되비친 것을 우주에서 찍음 → 구름이 두꺼울수록 하얗게. (적외 영상은 더 알아보기 한 줄)
   레이더 영상 = 땅의 레이더가 쏜 전파가 빗방울에 부딪쳐 되돌아온 것 → 지금 비가 오는 곳과 세기. 전파가 닿지 않는 곳은 보이지 않음.
   맑음·흐림은 구름이 하늘을 덮은 정도로 나눔: 구름이 조금 있어도 맑음, 많이 덮여도 비가 없으면 흐림.
   세 자료의 예시는 같은 시각을 꾸민 것(실제 기상청 자료 아님). 동영상 촬영, 일기도 기호 외우기, 예보 계산은 다루지 않음.
   도전(정리 뒤): 레이더 범위 밖의 두꺼운 구름 → 색이 없다고 비가 없는 것이 아님.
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
bindLab('sc-layers','#layersCv','#layersLog','#layersRe',function(){return WX14.createLayers()},byStep(2));
}catch(e){console.error(e)}

try{
function scene(id,cvId,draw){var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function lp(ts){if(!t0)t0=ts;draw(c,W,H,(ts-t0)/1000,st);rf=requestAnimationFrame(lp)}
  draw(c,W,H,0,0);reg(id,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(c,W,H,0,s)}})}
function clip(c,x,y,w,h){c.save();c.beginPath();c.roundRect(x,y,w,h,18);c.clip()}
function slot(c,x,y,w,h,n){rr(c,x,y,w,h,18,'rgba(255,255,255,.05)');c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=2;c.setLineDash([8,8]);c.stroke();c.setLineDash([]);label(c,n,x+w/2,y+h/2+24,'rgba(255,255,255,.25)',64,'center',900)}
var S=WX14.make(WX14.LAB),MW=WX14.MW,MH=WX14.MH;
function frame(c,x,y,w,h){c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2;c.beginPath();c.roundRect(x,y,w,h,10);c.stroke()}

/* 도입 · 같은 시각의 세 자료 (이름은 감추고 ㉠㉡㉢로만) */
scene('sc-intro','#introCv',function(c,W,H,t,st){
  c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
  var s=.5,w=MW*s,h=MH*s,Y=150,kinds=['sat','radar','chart'],nm=['㉠','㉡','㉢'];
  kinds.forEach(function(k,i){var x=15+i*(w+20);
    if(st<1){slot(c,x,Y,w,h,nm[i]);return}
    clip(c,x,Y,w,h);WX14.drawData(c,S,k,x,Y,s);c.restore();frame(c,x,Y,w,h);
    tag(c,nm[i],x+30,Y-14,'#ffd60a',26);
    if(st>=2){var q=[['하얀 것은?',x+.62*w,Y+.3*h],['색칠은?',x+.46*w,Y+.36*h],['둥근 선은?',x+.6*w,Y+.7*h]][i];tag(c,q[0],q[1],q[2],'#fff',18)}});
  label(c,'세 장 모두 같은 시각 · 06:00 UTC (우리나라 15:00)',W/2,Y-56,'rgba(255,255,255,.85)',20,'center',800);
  if(st>=3){var bx=W/2,by=Y+h+150;rr(c,bx-300,by-70,600,140,22,'rgba(255,255,255,.08)');
    /* 돗자리와 도시락, 그리고 하늘의 물음표 */
    c.fillStyle='#ff6b6b';c.beginPath();c.moveTo(bx-220,by+40);c.lineTo(bx-60,by+40);c.lineTo(bx-90,by);c.lineTo(bx-190,by);c.closePath();c.fill();
    c.strokeStyle='#fff';c.lineWidth=3;for(var k=0;k<4;k++){c.beginPath();c.moveTo(bx-200+k*40,by+2);c.lineTo(bx-210+k*44,by+38);c.stroke()}
    rr(c,bx-150,by-10,52,30,6,'#ffd60a');WX14.puff(c,bx+80,by-20,40,.9);WX14.puff(c,bx+130,by-10,32,.8);
    label(c,'?',bx+200,by+20,'#ff9f0a',70,'center',900);label(c,'내일 소풍, 비가 올까?',bx,by+66,'#fff',20,'center',800)}
  if(!st)label(c,'같은 시각에 만든 자료 세 장을 차례로 봐요',W/2,H-60,'rgba(255,255,255,.8)',24,'center',800);
  label(c,'꾸민 예시 날씨 · 지도는 실제 모양',W-14,H-10,'rgba(255,255,255,.7)',16,'right',700);
});

/* 개념 · 세 자료는 어떻게 만들까 (일기도 ← 관측값 / 위성 ← 되비친 햇빛 / 레이더 ← 되돌아온 전파) */
var ST=[];(function(){for(var j=0;j<5;j++)for(var i=0;i<5;i++){var x=60+i*140+(j%2)*50,y=50+j*110;if(x<MW-60)ST.push([x,y])}})();
scene('sc-how','#howCv',function(c,W,H,t,st){
  c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
  var cw=350,Y=60,ch=620,xs=[15,385,755],tt=['① 일기도','② 위성 영상','③ 레이더 영상'];
  xs.forEach(function(x,i){if(st<i+1){slot(c,x,Y,cw,ch,(i+1)+'');return}
    label(c,tt[i],x+12,Y-14,'#ffd60a',22,'left',900);clip(c,x,Y,cw,ch);
    if(i===0){c.fillStyle='#e9eef2';c.fillRect(x,Y,cw,ch);
      var s=cw/MW,my=Y+60,u=Math.min(1,Math.max(0,(t-1.6)/1.6));
      label(c,'같은 시각, 여러 곳의 기압',x+cw/2,Y+36,'#1c1c1e',17,'center',800);
      WX14.lands(c,x,my,s,'#d5dcc4','#8a9784',1.4);
      if(u>0){c.globalAlpha=u;WX14.drawData(c,S,'chart',x,my,s);c.globalAlpha=1}
      ST.forEach(function(p,k){var a=Math.min(1,Math.max(0,t*3-k*.12)),px=x+p[0]*s,py=my+p[1]*s;if(a<=0&&t>0)return;c.globalAlpha=t?a:1;dot(c,px,py,3.5,'#c81e1e');label(c,Math.round(S.p(p[0],p[1]))+'',px,py-5,'#1c1c1e',10,'center',800);c.globalAlpha=1});
      var by=my+MH*s+40;arrow(c,x+cw/2,by-20,x+cw/2,by+20,'#1c1c1e',4);
      tag(c,'같은 값끼리 이어 등압선',x+cw/2,by+60,'#1c1c1e',17,'rgba(255,214,10,.95)');
      tag(c,'기압 배치를 알려 줘요',x+cw/2,by+110,'#fff',17)}
    else if(i===1){var g=c.createLinearGradient(0,Y,0,Y+ch);g.addColorStop(0,'#020611');g.addColorStop(1,'#0b1a2c');c.fillStyle=g;c.fillRect(x,Y,cw,ch);
      for(var k=0;k<30;k++)dot(c,x+(((Math.abs(Math.sin(k*12.9898+4.1)*43758.5453)%1)*cw)),Y+(((Math.abs(Math.sin(k*78.233+1.3)*24634.6345)%1)*260)),1.3,'rgba(255,255,255,.6)');
      /* 둥근 지구 표면과 구름 */
      var ex=x+cw/2,ey=Y+ch+760;c.fillStyle='#1d4a7a';c.beginPath();c.arc(ex,ey,900,0,6.2832);c.fill();c.fillStyle='#2f5c2a';c.beginPath();c.arc(ex,ey+6,894,4.5,4.9);c.lineTo(ex,ey);c.fill();
      var gy=Y+ch-150;[[x+90,1,'두꺼운 구름'],[x+250,.35,'얇은 구름']].forEach(function(p){for(var q=0;q<6;q++)WX14.puff(c,p[0]-40+q*16,gy-(q%2)*12,24*(p[1]>.5?1.2:.8),p[1]>.5?.95:.4);label(c,p[2],p[0],gy+48,'#fff',15,'center',800)});
      /* 해 → 구름 → 위성 */
      dot(c,x+40,Y+70,24,'#ffd60a');var sx=x+cw/2+40+Math.sin(t*.4)*4,sy=Y+120;
      rr(c,sx-14,sy-10,28,20,4,'#c7c7cc');rr(c,sx-48,sy-5,30,10,2,'#64d2ff');rr(c,sx+18,sy-5,30,10,2,'#64d2ff');label(c,'인공위성',sx,sy-20,'#fff',16,'center',800);
      var ph=(t*.6)%1;[[x+90,1],[x+250,.35]].forEach(function(p,j){var u2=(ph+j*.5)%1,x0=x+56,y0=Y+86,x1=p[0],y1=gy-20;
        c.strokeStyle='rgba(255,214,10,.35)';c.lineWidth=2;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.lineTo(sx,sy+12);c.stroke();
        var px,py;if(u2<.5){var v=u2*2;px=x0+(x1-x0)*v;py=y0+(y1-y0)*v}else{var v2=(u2-.5)*2;px=x1+(sx-x1)*v2;py=y1+(sy+12-y1)*v2}
        dot(c,px,py,u2<.5?6:6*(p[1]>.5?1:.6),u2<.5?'#ffd60a':'rgba(255,255,255,'+(p[1]>.5?1:.45)+')')});
      tag(c,'두꺼울수록 더 하얗게',x+cw/2,Y+ch-40,'#fff',16)}
    else{var g2=c.createLinearGradient(0,Y,0,Y+ch);g2.addColorStop(0,'#203347');g2.addColorStop(1,'#5d7e9c');c.fillStyle=g2;c.fillRect(x,Y,cw,ch);
      var GY=Y+ch-110;c.fillStyle='#4e6e36';c.fillRect(x,GY,cw,ch);
      /* 레이더 */
      var rx=x+60,ry=GY-30;c.fillStyle='#c7c7cc';c.fillRect(rx-6,ry,12,30);c.beginPath();c.arc(rx,ry,26,3.1416,6.2832);c.fill();label(c,'레이더',rx,GY+30,'#fff',16,'center',800);
      /* 비구름 */
      var cx=x+250,cy=Y+220;for(var q2=0;q2<7;q2++)WX14.puff(c,cx-60+q2*20,cy-(q2%2)*14,30,.92);
      for(var r=0;r<16;r++){var dx=cx-60+((Math.abs(Math.sin(r*12.9898+4.1)*43758.5453)%1)*120),dy=cy+30+((((Math.abs(Math.sin(r*78.233+1.3)*24634.6345)%1)*(GY-cy-30)+t*160)%(GY-cy-30)));c.strokeStyle='#3e9dff';c.lineWidth=2.5;c.beginPath();c.moveTo(dx,dy);c.lineTo(dx-3,dy+12);c.stroke()}
      /* 쏘고(노랑) 되돌아오는(하늘색) 전파 */
      var tx=cx-30,ty=cy+80,L=Math.hypot(tx-rx,ty-ry),ux=(tx-rx)/L,uy=(ty-ry)/L,ph2=(t*.5)%1;
      for(var m=0;m<2;m++){var w2=(ph2+m*.5)%1,out=w2<.5,dd=(out?w2*2:2-w2*2)*L,px2=rx+ux*dd,py2=ry+uy*dd;
        c.strokeStyle=out?'#ffd60a':'#64d2ff';c.lineWidth=4;c.beginPath();c.arc(px2,py2,16,Math.atan2(uy,ux)-.8,Math.atan2(uy,ux)+.8);c.stroke()}
      tag(c,'쏜 전파',x+120,ry-120,'#ffd60a',16);tag(c,'빗방울에 되돌아온 전파',x+cw/2,ry-80,'#64d2ff',16);
      tag(c,'지금 비가 오는 곳과 세기',x+cw/2,GY+70,'#fff',16)}
    c.restore();frame(c,x,Y,cw,ch)});
  label(c,'위성 높이 · 전파 빠르기 · 빗방울 크기는 과장',W-14,H-10,'rgba(255,255,255,.75)',16,'right',700);
});

/* 도전 풀이 · 레이더 범위 밖 (위성: 두꺼운 구름 / 레이더: 빗금 = 보이지 않음) */
scene('sc-ch-range','#rangeCv',function(c,W,H,t,st){
  c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
  var s=.75,w=MW*s,h=MH*s,Y=48,X=[15,15+w+20],P=[92,300];
  ['sat','radar'].forEach(function(k,i){var x=X[i];clip(c,x,Y,w,h);WX14.drawData(c,S,k,x,Y,s);c.restore();frame(c,x,Y,w,h);
    label(c,WX14.NAMES[k],x+10,Y-12,'#ffd60a',20,'left',900);
    var px=x+P[0]*s,py=Y+P[1]*s;c.strokeStyle='#ffd60a';c.lineWidth=4;c.setLineDash([8,6]);c.beginPath();c.arc(px,py,52,0,6.2832);c.stroke();c.setLineDash([]);tag(c,'서해 먼바다',px+18,py+80,'#ffd60a',16)});
  var rx=X[1];
  if(st>=1){clip(c,rx,Y,w,h);WX14.RADARS.forEach(function(r,i){var cx=rx+r[0]*s,cy=Y+r[1]*s;c.strokeStyle='rgba(255,214,10,.8)';c.lineWidth=2;c.beginPath();c.arc(cx,cy,WX14.RR*s,0,6.2832);c.stroke();
      var u=(t*.5+i*.2)%1;c.strokeStyle='rgba(255,214,10,'+(1-u)+')';c.lineWidth=3;c.beginPath();c.arc(cx,cy,WX14.RR*s*u,0,6.2832);c.stroke();dot(c,cx,cy,5,'#ffd60a')});c.restore();
    tag(c,'전파가 닿는 범위',rx+w-110,Y+h-18,'#ffd60a',15)}
  /* 옆에서 본 모습: 땅이 둥글어 먼 곳은 전파가 구름보다 높이 지나감 */
  var by=Y+h+30,bh=H-by-24;rr(c,15,by,W-30,bh,18,'#13263d');
  if(st<2){label(c,st?'빗금 친 곳은 무엇을 뜻했나요?':'두 자료를 비교해 봐요',W/2,by+bh/2+10,'rgba(255,255,255,.6)',22,'center',800)}
  else{c.save();c.beginPath();c.roundRect(15,by,W-30,bh,18);c.clip();
    var rX=180,base=by+bh-90,K2=8036,gy=function(x){return base+(x-rX)*(x-rX)/K2};
    c.fillStyle='#2f5c2a';c.beginPath();c.moveTo(15,by+bh);for(var x=15;x<=W-15;x+=10)c.lineTo(x,gy(x));c.lineTo(W-15,by+bh);c.closePath();c.fill();
    var rY=base-14;c.fillStyle='#c7c7cc';c.fillRect(rX-4,rY,8,14);c.beginPath();c.arc(rX,rY,12,3.1416,6.2832);c.fill();label(c,'레이더',rX,base+34,'#fff',15,'center',800);
    var sl=-.02,bx=function(x){return rY+(x-rX)*sl},u2=(t*.45)%1,ex2=W-30;
    c.strokeStyle='rgba(255,214,10,.75)';c.lineWidth=3;c.setLineDash([10,7]);c.beginPath();c.moveTo(rX,rY);c.lineTo(ex2,bx(ex2));c.stroke();c.setLineDash([]);
    var dx0=rX+(ex2-rX)*u2;dot(c,dx0,bx(dx0),7,'#ffd60a');
    var r,nx=390,ny=bx(nx);for(var q=0;q<5;q++)WX14.puff(c,nx-40+q*20,ny-(q%2)*8,18,.9);for(r=0;r<6;r++){var nx2=nx-35+(r*23)%70,nh=gy(nx)-ny-14,ny2=ny+12+((t*60+r*29)%Math.max(4,nh));c.strokeStyle='#3e9dff';c.lineWidth=2;c.beginPath();c.moveTo(nx2,ny2);c.lineTo(nx2-2,ny2+6);c.stroke()}
    tag(c,'가까운 비구름 → 보여요',nx,ny-44,'#64d2ff',15);
    var fx=930,fy=gy(fx)-44;for(q=0;q<6;q++)WX14.puff(c,fx-50+q*20,fy-(q%2)*8,18,.9);
    for(r=0;r<10;r++){var rx2=fx-45+((Math.abs(Math.sin(r*12.9898+4.1)*43758.5453)%1)*90),ry2=fy+14+((((Math.abs(Math.sin(r*78.233+1.3)*24634.6345)%1)*(gy(fx)-fy-16)+t*60)%(gy(fx)-fy-16)));c.strokeStyle='#3e9dff';c.lineWidth=2;c.beginPath();c.moveTo(rx2,ry2);c.lineTo(rx2-2,ry2+8);c.stroke()}
    tag(c,'먼 비구름 → 전파가 위로 지나가 안 보여요',fx-130,bx(fx)-30,'#ffd60a',15);
    c.restore();label(c,'더 알아보기 · 땅이 둥글어서 멀리 갈수록 전파가 높이 지나가요 (높이·거리 과장)',W-24,H-6,'rgba(255,255,255,.75)',14,'right',700)}
});

/* 표지 모션: 우주에서 내려다본 우리나라 위로 구름이 서쪽에서 동쪽으로 흘러감 (이름·기호 없음) */
var CV={s:0,img:null};
COVER=function(c,W,H,t){
  c.fillStyle='#071a30';c.fillRect(0,0,W,H);
  var s=Math.max(W/MW,H/MH),ox=(W-MW*s)/2,oy=-(MH*s-H)*.35;
  WX14.lands(c,ox,oy,s,'#1f3320',null);
  if(CV.s!==s){CV.s=s;CV.img=WX14.render(S,'cloud',s)}
  var span=MW*s*.5,sp=t*16;
  /* 구름은 따로 그린 뒤 제목 자리만 부드럽게 비워 글자를 가리지 않게 함 */
  if(!CV.off||CV.off.width!==W||CV.off.height!==H){CV.off=document.createElement('canvas');CV.off.width=W;CV.off.height=H}
  var o=CV.off.getContext('2d');o.clearRect(0,0,W,H);
  for(var k=0;k<2;k++){var u=((sp/span)+k*.5)%1,al=Math.sin(u*3.1416);o.globalAlpha=al*.95;o.drawImage(CV.img,ox-span*.5+u*span,oy,MW*s,MH*s)}
  o.globalAlpha=1;o.save();o.globalCompositeOperation='destination-out';
  var fade=o.createLinearGradient(0,0,W*.66,0);fade.addColorStop(0,'rgba(0,0,0,1)');fade.addColorStop(.55,'rgba(0,0,0,.92)');fade.addColorStop(1,'rgba(0,0,0,0)');
  o.fillStyle=fade;o.fillRect(0,0,W,H);o.restore();
  c.drawImage(CV.off,0,0,W,H);
  var sh=c.createLinearGradient(0,0,W*.5,0);sh.addColorStop(0,'rgba(3,7,18,.7)');sh.addColorStop(1,'rgba(3,7,18,0)');c.fillStyle=sh;c.fillRect(0,0,W*.5,H);
};

/* 정리 카드 (496×300) */
END=[
  function(c,w,h,t){rr(c,0,0,w,h,16,'#e9eef2');var s=.43;c.save();c.beginPath();c.roundRect(0,0,w,h,16);c.clip();WX14.drawData(c,S,'chart',(w-MW*s)/2,(h-MH*s)/2+10,s);c.restore()},
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0d1520');var s=.34,y=(h-MH*s)/2+14;c.save();c.beginPath();c.roundRect(0,0,w,h,16);c.clip();
    WX14.drawData(c,S,'sat',10,y,s);WX14.drawData(c,S,'radar',w-10-MW*s,y,s);c.restore();
    label(c,'구름',10+MW*s/2,26,'#fff',18,'center',900);label(c,'비',w-10-MW*s/2,26,'#fff',18,'center',900)},
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0d1520');var s=.43,x0=(w-MW*s)/2,y0=(h-MH*s)/2,dv=x0+MW*s*(.5+.3*Math.sin(t*.8));
    c.save();c.beginPath();c.roundRect(0,0,w,h,16);c.clip();WX14.drawData(c,S,'chart',x0,y0,s);
    c.beginPath();c.rect(dv,0,w,h);c.clip();WX14.drawData(c,S,Math.floor(t/3)%2?'radar':'sat',x0,y0,s);c.restore();
    c.fillStyle='#ffd60a';c.fillRect(dv-3,0,6,h)}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(0,function(c,w,h,t){var k=EndFx.k(t,2,1.8);if(k===0){EndFx.ring(c,0.384*w,0.432*h,0.072*w,t,'#d7261e')}if(k===1){EndFx.ring(c,0.715*w,0.808*h,0.072*w,t,'#1450c8')}});
EndFx.add(1,function(c,w,h,t){var k=EndFx.k(t,2,2);if(k===0){EndFx.box(c,0.017*w,0.223*h,0.477*w,0.655*h,t,'#ffffff')}if(k===1){EndFx.box(c,0.498*w,0.223*h,0.485*w,0.655*h,t,'#ffd60a')}});
