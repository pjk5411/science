/* ============================================================
   태양계 4차시 · 태양 활동과 지구
   - 흑점 수: 해마다의 평균 흑점 수(SILSO, 약값) 1996~2024
   - 도달 시간: 빛(전자기파) 약 8분 20초, 고에너지 입자 수 시간, 코로나 물질 방출 2~3일 (화면 시간은 줄여서 보여 줌)
   - 자기권: 태양 쪽은 눌리고 반대쪽은 길게 늘어난 모양, 태양풍 입자는 대부분 비켜 가고 일부가 극지방으로 들어와 오로라
   ============================================================ */
var SN={1996:11.6,1997:28.9,1998:88.3,1999:136.3,2000:173.9,2001:170.4,2002:163.6,2003:99.3,2004:65.3,2005:45.8,2006:24.7,2007:12.6,2008:4.2,2009:4.8,2010:24.9,2011:80.8,2012:84.5,2013:94,2014:113.3,2015:69.8,2016:39.8,2017:21.7,2018:7,2019:3.6,2020:8.8,2021:29.6,2022:83.2,2023:125.5,2024:154.7};
/* 지구와 자기권, 태양풍(왼쪽에서 옴) */
function magEarth(c,ex,ey,er,t,P,st){var S=window.SA;st=st||1;
  c.lineWidth=1.6;for(var L=1.7;L<=5.2;L+=.7){c.strokeStyle='rgba(120,180,255,'+(.42-L*.05)+')';c.beginPath();
    for(var k=-1;k<=1;k+=2){for(var i=0;i<=60;i++){var th=.12+i/60*(Math.PI-.24),r=L*er*Math.pow(Math.sin(th),2),x=r*Math.sin(th)*k,y=-r*Math.cos(th);x*=k<0?(.5/st):(2.2*st);var px=ex+x,py=ey+y;i?c.lineTo(px,py):c.moveTo(px,py)}}c.stroke()}
  /* 태양풍 입자: 자기권 경계(옆으로 누운 포물선)를 비켜 감 */
  var bx=ex-er*2.6/st;P.forEach(function(p){p.x+=p.v*.016*st;if(p.x>ex+er*9){p.x=ex-er*14;p.y=ey+(Math.random()-.5)*er*12}
    var dy=p.y-ey,lim=p.x>bx?er*3.6*Math.sqrt((p.x-bx)/(er*3.4))/1:0,yy=p.y;if(p.x>bx&&Math.abs(dy)<lim)yy=ey+Math.sign(dy||1)*lim;
    c.fillStyle='rgba(255,200,120,.75)';c.fillRect(p.x,yy,2.4,2.4)});
  S.body(c,'ea',ex,ey,er,t,Math.PI,{per:14,ax:23.4*Math.PI/180});
  /* 오로라 고리(극 근처) */
  [-1,1].forEach(function(s){var g=c.createRadialGradient(ex,ey+s*er*.86,0,ex,ey+s*er*.86,er*.6);g.addColorStop(0,'rgba(80,255,140,'+(.25+.2*st*(.6+.4*Math.sin(t*3)))+')');g.addColorStop(1,'rgba(80,255,140,0)');c.fillStyle=g;c.beginPath();c.ellipse(ex,ey+s*er*.9,er*.6,er*.22,0,0,6.2832);c.fill()})}
/* 우주복을 입은 우주인 (헬멧·금색 바이저·생명 유지 장치·팔다리) */
function astro(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.rotate(.25*Math.sin(t*.6));
  c.fillStyle='#c9c9ce';c.beginPath();c.roundRect(-30,-46,60,70,12);c.fill();
  c.strokeStyle='#ececf0';c.lineCap='round';c.lineWidth=18;c.beginPath();c.moveTo(-26,-28);c.lineTo(-50,-6+6*Math.sin(t));c.lineTo(-58,18);c.moveTo(26,-28);c.lineTo(50,-14);c.lineTo(66,-30+4*Math.sin(t*1.3));c.stroke();
  c.lineWidth=20;c.beginPath();c.moveTo(-12,26);c.lineTo(-18,62);c.lineTo(-16,90);c.moveTo(12,26);c.lineTo(22,60);c.lineTo(30,86);c.stroke();
  c.fillStyle='#8e8e93';c.beginPath();c.roundRect(-30,84,28,14,5);c.fill();c.beginPath();c.roundRect(18,80,28,14,5);c.fill();
  c.fillStyle='#f2f2f4';c.beginPath();c.roundRect(-26,-40,52,66,14);c.fill();c.fillStyle='#d1d1d6';c.fillRect(-14,-14,28,18);c.fillStyle='#FF453A';c.fillRect(-10,-10,8,4);c.fillStyle='#0A84FF';c.fillRect(2,-10,8,4);
  c.fillStyle='#f5f5f7';c.beginPath();c.arc(0,-62,26,0,6.2832);c.fill();var vg=c.createLinearGradient(-18,-76,18,-48);vg.addColorStop(0,'#f6d36b');vg.addColorStop(.5,'#b8862b');vg.addColorStop(1,'#5a3d10');c.fillStyle=vg;c.beginPath();c.ellipse(0,-60,18,15,0,0,6.2832);c.fill();
  c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(-7,-66,6,3,-.5,0,6.2832);c.fill();c.restore()}
function windP(n,ex,ey,er){var a=[];for(var i=0;i<n;i++)a.push({x:ex-er*14+Math.random()*er*23,y:ey+(Math.random()-.5)*er*12,v:120+Math.random()*80});return a}

try{(function(){var P=windP(380,1450,470,150);coverAnim(function(c,t,u){var S=window.SA;S.stars(c,1920,1080,t,260,61,0);S.sun(c,-60,470,260,t);magEarth(c,1450,470,150*(.7+.3*u),t,P,1+.3*Math.sin(t*.8))})})()}catch(e){console.warn(e)}

try{
/* 4. 흑점 수 그래프와 태양 모습 */
(function(){var cv=$('#cyCv');if(!cv)return;var y=2008,play=false,pt=0,S=window.SA;
  var A=anim('sc-cyc',cv,1680,640,function(c,t,dt){if(play){pt+=dt;if(pt>.6){pt=0;y++;if(y>2024){y=2024;play=false;$('#cyPlay').textContent='해마다 넘겨 보기'}$('#cyY').value=y;$('#cyYo').textContent=y+'년'}}
    c.clearRect(0,0,1680,640);c.fillStyle='#000';c.fillRect(0,0,1680,640);S.stars(c,560,640,t,60,62,0);
    var n=SN[y],k=n/175,cx=290,cy=330,R=170;
    /* 코로나(크기가 활동에 따라) */
    var cr=R*(1.35+.9*k);var g=c.createRadialGradient(cx,cy,R,cx,cy,cr);g.addColorStop(0,'rgba(255,240,210,.55)');g.addColorStop(1,'rgba(255,240,210,0)');c.fillStyle=g;c.beginPath();c.arc(cx,cy,cr,0,6.2832);c.fill();
    for(var i=0;i<Math.round(3+k*12);i++){var a=i*2.39996+.3,L=R*(1.3+k*(.6+.4*Math.sin(i*1.7)));var gr=c.createRadialGradient(cx,cy,R,cx,cy,L);gr.addColorStop(0,'rgba(255,255,255,.35)');gr.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gr;c.beginPath();c.moveTo(cx+Math.cos(a-.08)*R,cy+Math.sin(a-.08)*R);c.lineTo(cx+Math.cos(a)*L,cy+Math.sin(a)*L);c.lineTo(cx+Math.cos(a+.08)*R,cy+Math.sin(a+.08)*R);c.fill()}
    S.sun(c,cx,cy,R,t,{noSpots:1,noCorona:1,noProm:k<.15});
    /* 흑점(수에 따라) */
    var q=S.R(y),ns=Math.round(n/12);for(i=0;i<ns;i++){var la=(q()-.5)*1.1,lo=(q()-.5)*2.6,cz=Math.cos(lo);if(cz<.15)continue;var px=cx+R*Math.sin(lo)*Math.cos(la),py=cy-R*Math.sin(la),sz=R*(.015+q()*.03);c.fillStyle='rgba(90,40,10,.6)';c.beginPath();c.ellipse(px,py,sz*1.6*cz,sz*1.6,0,0,6.2832);c.fill();c.fillStyle='#1d0e05';c.beginPath();c.ellipse(px,py,sz*cz,sz,0,0,6.2832);c.fill()}
    if(k>.55&&(t%2.4)<.5)S.glow(c,cx+R*.7,cy-R*.5,60,'rgba(255,255,255,.85)');
    ctx_t(c,y+'년 · 흑점 수 약 '+Math.round(n),cx,600,'#fff',28,'center',700);ctx_t(c,k>.55?'활발한 태양':k<.15?'조용한 태양':'',cx,40,k>.55?'#FF9F0A':'#64D2FF',28,'center',700);
    /* 그래프 */
    var gx=640,gy=40,gw=1000,gh=500,X=function(yy){return gx+(yy-1996)/28*gw},Y=function(v){return gy+gh-v/190*gh};
    c.strokeStyle='#48484a';c.lineWidth=2;c.beginPath();c.moveTo(gx,gy);c.lineTo(gx,gy+gh);c.lineTo(gx+gw,gy+gh);c.stroke();
    for(var v=0;v<=150;v+=50){ctx_t(c,v+'',gx-12,Y(v)+8,'#8e8e93',18,'right');c.strokeStyle='#2c2c2e';c.beginPath();c.moveTo(gx,Y(v));c.lineTo(gx+gw,Y(v));c.stroke()}
    for(var yy=1996;yy<=2024;yy++){var hh=gy+gh-Y(SN[yy]);c.fillStyle=yy===y?'#FFD60A':yy<=y?'#FF9F0A':'#3a3a3c';c.fillRect(X(yy)-12,Y(SN[yy]),24,hh);if(yy%4===0)ctx_t(c,yy+'',X(yy),gy+gh+30,'#a1a1a6',18,'center')}
    ctx_t(c,'흑점 수',gx,gy-12,'#a1a1a6',20);ctx_t(c,'(연도)',gx+gw,gy+gh+58,'#a1a1a6',18,'right');
    [[2001,'활발'],[2008.5,'조용'],[2014,'활발'],[2019,'조용']].forEach(function(p){if(p[0]<=y+.5)ctx_t(c,p[1],X(p[0]),Y(p[1]==='활발'?185:30),p[1]==='활발'?'#FF9F0A':'#64D2FF',22,'center',700)})});
  $('#cyY').addEventListener('input',function(){y=+this.value;play=false;$('#cyYo').textContent=y+'년';A.draw()});
  $('#cyPlay').addEventListener('click',function(){if(play){play=false;this.textContent='해마다 넘겨 보기';return}if(y>=2024)y=1996;play=true;pt=0;this.textContent='멈추기'});
})();
}catch(e){console.warn(e)}

try{
/* 4. 태양 폭발 → 지구 도착 */
(function(){var cv=$('#wdCv');if(!cv)return;var S=window.SA,t0=-99,ex=1440,ey=320,er=46,P=windP(260,1440,320,46);
  var TS=[0,1.6,5.5,12],LT=[0,Math.log10(500),Math.log10(4*3600),Math.log10(2.5*86400)];
  function real(s){if(s<=0)return 0;for(var i=1;i<4;i++)if(s<=TS[i]){var u=(s-TS[i-1])/(TS[i]-TS[i-1]);return i===1?500*u:Math.pow(10,LT[i-1]+(LT[i]-LT[i-1])*u)}return 2.5*86400}
  function fmt(x){return x<60?Math.round(x)+'초':x<3600?Math.floor(x/60)+'분 '+Math.round(x%60)+'초':x<86400?(x/3600).toFixed(1)+'시간':(x/86400).toFixed(1)+'일'}
  var A=anim('sc-wind',cv,1680,640,function(c,t){c.clearRect(0,0,1680,640);c.fillStyle='#000';c.fillRect(0,0,1680,640);S.stars(c,1680,640,t,140,63,0);
    var s=t-t0,on=s>=0&&s<16,sx=130,sy=320;S.sun(c,sx,sy,110,t);var big=on&&s>TS[3]-.3;
    magEarth(c,ex,ey,er,t,P,big?1.6:on&&s>TS[2]?1.2:1);
    if(on){if(s<1)S.glow(c,sx+80,sy-60,90*(1-s)+20,'rgba(255,255,255,'+(1-s)+')');
      var D=ex-er-sx-110,fx=function(T){return sx+110+D*Math.min(1,s/T)};
      /* 빛: 노란 띠 */ if(s<TS[1]+.4){var x1=fx(TS[1]);c.strokeStyle='rgba(255,240,120,.9)';c.lineWidth=6;c.beginPath();c.arc(sx,sy,x1-sx,-.35,.35);c.stroke()}
      /* 고에너지 입자 */ var x2=fx(TS[2]);if(s<TS[2]+.5)for(var i=0;i<40;i++){var a=(i/40-.5)*.5,rr=x2-sx-(i%5)*12;c.fillStyle='#ff6ad5';c.fillRect(sx+Math.cos(a)*rr,sy+Math.sin(a)*rr,4,4)}
      /* 코로나 물질 덩어리 */ var x3=fx(TS[3]);if(s<TS[3]+.6){var rb=40+(x3-sx)*.18;var g=c.createRadialGradient(x3-rb*.3,sy,0,x3-rb*.3,sy,rb);g.addColorStop(0,'rgba(255,170,90,.15)');g.addColorStop(.7,'rgba(255,170,90,.55)');g.addColorStop(1,'rgba(255,150,80,0)');c.fillStyle=g;c.beginPath();c.arc(x3-rb*.3,sy,rb,0,6.2832);c.fill()}
      var R=real(s);ctx_t(c,'폭발 뒤 '+fmt(R),840,50,'#fff',34,'center',700)}
    ctx_t(c,'태양',sx,sy-135,'#FFD60A',24,'center',700);ctx_t(c,'지구',ex,ey-er-30,'#64D2FF',24,'center',700);ctx_t(c,'거리와 크기는 실제와 달라요 · 시간은 줄여서 보여 줘요',1660,625,'#8e8e93',18,'right');
    /* 도착 기록 */
    var L=[[TS[1],'빛(전자기파) · 약 8분','무선 통신 방해','#FFE066'],[TS[2],'고에너지 입자 · 수 시간','인공위성 고장 · 방사선','#ff6ad5'],[TS[3],'코로나 물질 · 2~3일','오로라 · 정전','#FF9F0A']];
    L.forEach(function(q,i){var y=520+i*0,x=260+i*420,arr=on&&s>=q[0];c.fillStyle=arr?'rgba(40,40,44,.95)':'rgba(28,28,30,.6)';c.beginPath();c.roundRect(x-180,470,380,120,16);c.fill();
      ctx_t(c,(i+1)+'. '+q[1],x-160,510,arr?q[3]:'#636366',24,'left',700);ctx_t(c,arr?'→ '+q[2]:'도착 전',x-160,555,arr?'#fff':'#636366',24,'left',600)})});
  $('#wdGo').addEventListener('click',function(){t0=A.t;pop();A.go()});
})();
}catch(e){console.warn(e)}

try{
/* 4. 지구에 미치는 영향 6가지 (모션) */
(function(){var pick=$('#efPick'),cv=$('#efCv');if(!pick||!cv)return;var S=window.SA,W=1080,H=440,mode=null,t0=0;
  var D=[['au','오로라',['태양풍 입자가 지구 대기의 공기 입자와 부딪쳐 빛을 내요.','태양이 활발하면 더 넓은 지역에서 자주 생겨요.']],
    ['ra','무선 통신',['플레어의 강한 빛이 전파를 반사하는 대기층(전리층)을 흔들어요.','무선 통신이 끊기거나 오류가 생겨요.']],
    ['sa','인공위성',['고에너지 입자가 인공위성의 전자 장치와 태양 전지판을 망가뜨려요.','위성 위치 확인(GPS)도 틀어질 수 있어요.']],
    ['pw','정전',['강한 태양풍이 땅속과 송전선에 센 전류를 흐르게 해요.','송전 시설이 고장 나 넓은 지역이 정전될 수 있어요.']],
    ['fl','북극 항로',['극지방 하늘은 통신이 끊기기 쉽고 방사선도 많아요.','비행기가 북극을 피해 돌아가서 시간이 더 걸려요.']],
    ['as','우주인',['우주인이 더 많은 태양 방사선에 노출될 수 있어요.','우주 정거장의 방사선 차폐 구역으로 피해요.']]];
  var html='';D.forEach(function(d){var b=document.createElement('button');b.className='pick';b.dataset.pick=d[0];b.textContent=d[1];pick.appendChild(b);b.addEventListener('click',function(){mode=d[0];t0=A.t});
    html+='<div class="panel" data-panel="'+d[0]+'"><div style="position:absolute;left:44px;top:474px;right:40px">'+d[2].map(function(l){return '<div class="mid" style="margin-bottom:16px">· '+l+'</div>'}).join('')+'</div></div>'});
  $('#efPanels').insertAdjacentHTML('beforeend',html);
  var city=[];(function(){var q=S.R(3),x=0;while(x<W){var w=30+q()*60,h=60+q()*160;city.push([x,w,h,q()]);x+=w+4}})();
  var A=anim('sc-eff',cv,W,H,function(c,t){var u=t-t0;c.clearRect(0,0,W,H);c.fillStyle='#02040a';c.fillRect(0,0,W,H);if(!mode)return;S.stars(c,W,H,t,120,64,0);var i,k;
    if(mode==='au'){for(k=0;k<3;k++){for(i=0;i<140;i++){var x=i/140*W,base=150+k*30+Math.sin(x*.008+t*.6+k)*40+Math.sin(x*.02-t*.9)*14,h=90+60*Math.sin(x*.013+t+k*2)*Math.sin(t*.7+i*.05);var g=c.createLinearGradient(0,base-h,0,base+30);g.addColorStop(0,'rgba(180,80,255,0)');g.addColorStop(.35,'rgba(140,90,255,.18)');g.addColorStop(.75,'rgba(70,255,140,'+(.28+.12*Math.sin(t*2+i*.3))+')');g.addColorStop(1,'rgba(70,255,140,0)');c.fillStyle=g;c.fillRect(x,base-h,W/140+1,h+30)}}
      c.fillStyle='#0b1018';c.beginPath();c.moveTo(0,H);for(i=0;i<=20;i++)c.lineTo(i*W/20,330-Math.abs(Math.sin(i*1.7))*80);c.lineTo(W,H);c.fill();c.fillStyle='#dde6f0';c.fillRect(0,400,W,40);ctx_t(c,'극지방의 밤하늘',24,40,'#fff',22,'left',700)}
    else if(mode==='ra'){var bad=(u%10)>5,ky=bad?.8:0,iy=70;
      /* 하늘·전리층 */ var sg=c.createLinearGradient(0,0,0,380);sg.addColorStop(0,'#0a1630');sg.addColorStop(1,'#25406a');c.fillStyle=sg;c.fillRect(0,0,W,380);
      var ig=c.createLinearGradient(0,iy-30,0,iy+40);ig.addColorStop(0,'rgba(120,170,255,0)');ig.addColorStop(.5,bad?'rgba(255,150,90,.55)':'rgba(120,170,255,.45)');ig.addColorStop(1,'rgba(120,170,255,0)');c.fillStyle=ig;c.fillRect(0,iy-30,W,70);
      ctx_t(c,'전리층 (전파를 반사하는 대기층)',20,iy-22,'#bcd8ff',18,'left',700);
      if(bad){S.glow(c,W-60,-20,180,'rgba(255,230,130,.55)');for(i=0;i<7;i++){var rx=W-80-i*120;c.strokeStyle='rgba(255,230,130,.55)';c.lineWidth=3;c.beginPath();c.moveTo(rx+70,0);c.lineTo(rx,iy+10);c.stroke()}ctx_t(c,'플레어의 강한 빛 (X선)',W-170,24,'#FFD60A',20,'right',700)}
      /* 송신탑·수신탑 */ function tower(x){c.strokeStyle='#c7c7cc';c.lineWidth=4;c.beginPath();c.moveTo(x-22,380);c.lineTo(x,250);c.lineTo(x+22,380);c.moveTo(x-14,330);c.lineTo(x+14,330);c.moveTo(x-8,290);c.lineTo(x+8,290);c.stroke();c.fillStyle='#FF453A';c.beginPath();c.arc(x,248,6,0,6.2832);c.fill()}
      tower(150);tower(930);c.fillStyle='#1f2b24';c.fillRect(0,380,W,60);ctx_t(c,'보내는 곳',150,410,'#fff',20,'center',700);ctx_t(c,'받는 곳',930,410,'#fff',20,'center',700);
      /* 전파: 물결 모양으로 위로 갔다가 전리층에서 반사되어 내려옴 */
      var P0=[150,248],P1=[540,iy+8],P2=[930,248],L1=Math.hypot(P1[0]-P0[0],P1[1]-P0[1]),L2=Math.hypot(P2[0]-P1[0],P2[1]-P1[1]),Lt=L1+L2;
      function at(s){var q=s<L1?[P0,P1,s/L1]:[P1,P2,(s-L1)/L2];return[q[0][0]+(q[1][0]-q[0][0])*q[2],q[0][1]+(q[1][1]-q[0][1])*q[2],Math.atan2(q[1][1]-q[0][1],q[1][0]-q[0][0])]}
      c.lineWidth=3;c.strokeStyle='rgba(100,210,255,.18)';c.beginPath();c.moveTo(P0[0],P0[1]);c.lineTo(P1[0],P1[1]);c.lineTo(P2[0],P2[1]);c.stroke();
      var head=(t*260)%(Lt+300);c.strokeStyle='#64D2FF';c.lineWidth=3.5;c.beginPath();var st=0;
      for(var s2=Math.max(0,head-420);s2<=Math.min(head,Lt);s2+=3){var q=at(s2),amp=14;if(bad&&s2>L1-70){amp*=Math.max(0,1-(s2-(L1-70))/80)}if(amp<=.2){continue}var off=amp*Math.sin((s2-t*260)*.09),xx=q[0]-Math.sin(q[2])*off,yy=q[1]+Math.cos(q[2])*off;st?c.lineTo(xx,yy):c.moveTo(xx,yy);st=1}c.stroke();
      /* 수신 상태 */ var ok=!bad;c.fillStyle='rgba(0,0,0,.6)';c.beginPath();c.roundRect(820,120,220,100,14);c.fill();
      for(i=0;i<4;i++){c.fillStyle=ok?'#30D158':i<1?'#FF453A':'#3a3a3c';c.fillRect(840+i*22,190-i*14,16,14+i*14)}
      if(!ok)for(i=0;i<40;i++){c.fillStyle='rgba(255,255,255,'+Math.random()*.6+')';c.fillRect(940+Math.random()*90,135+Math.random()*70,2,2)}
      ctx_t(c,ok?'수신 양호':'신호 끊김',940,160,ok?'#30D158':'#FF453A',22,'left',800);
      ctx_t(c,bad?'전리층이 바뀌어 전파를 흡수 → 통신이 끊겨요':'평소 : 전파가 전리층에서 반사되어 멀리까지 가요',W/2,350,bad?'#FF9F0A':'#64D2FF',24,'center',700)}
    else if(mode==='sa'){S.body(c,'ea',540,700,420,t,Math.PI*.7);var a=t*.3,sx=540+Math.cos(a)*300,sy=180+Math.sin(a)*40,hit=(u%6)>3;
      for(i=0;i<60;i++){var px=((((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*(W+200)+t*400)%(W+200)))-100,py=((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*300);c.fillStyle='rgba(255,106,213,.7)';c.fillRect(px,py,3,3)}
      c.save();c.translate(sx,sy);c.fillStyle='#c9a227';c.fillRect(-14,-14,28,28);c.fillStyle=hit&&Math.sin(t*20)>0?'#3a3a3c':'#2a5bd7';c.fillRect(-90,-10,70,20);c.fillRect(20,-10,70,20);c.restore();
      if(hit){S.glow(c,sx+40,sy,30,'rgba(255,255,255,.9)');ctx_t(c,'고에너지 입자 → 전자 장치 오작동!',sx,sy-40,'#FF6A3D',24,'center',700)}ctx_t(c,'인공위성',sx,sy+40,'#fff',20,'center',600)}
    else if(mode==='pw'){var out=(u%9)>4,prog=Math.min(1,((u%9)-4)/1.5);c.fillStyle='#0a0f1c';c.fillRect(0,0,W,H);S.stars(c,W,H,t,80,65,0);if(out)for(i=0;i<3;i++)S.glow(c,200+i*340,60,160,'rgba(70,255,140,.15)');
      city.forEach(function(b,j){var dark=out&&b[0]/W<prog;c.fillStyle='#141a26';c.fillRect(b[0],H-b[2],b[1],b[2]);for(var yy=H-b[2]+10;yy<H-10;yy+=18)for(var xx=b[0]+6;xx<b[0]+b[1]-8;xx+=14){if(((xx*7+yy*13)%5)>1){c.fillStyle=dark?'#1c2230':'rgba(255,214,120,.9)';c.fillRect(xx,yy,7,9)}}});
      ctx_t(c,out?'송전 시설 고장 → 정전':'평소의 도시',W/2,50,out?'#FF6A3D':'#FFD60A',28,'center',700)}
    else if(mode==='fl'){var cx=300,cy=225,R=205,la0=58*Math.PI/180,lo0=-160*Math.PI/180,DR=Math.PI/180;
      function pr(la,lo){la*=DR;lo*=DR;var cc=Math.sin(la0)*Math.sin(la)+Math.cos(la0)*Math.cos(la)*Math.cos(lo-lo0);return{x:cx+R*Math.cos(la)*Math.sin(lo-lo0),y:cy-R*(Math.cos(la0)*Math.sin(la)-Math.sin(la0)*Math.cos(la)*Math.cos(lo-lo0)),v:cc>0}}
      function V(la,lo){la*=DR;lo*=DR;return[Math.cos(la)*Math.cos(lo),Math.cos(la)*Math.sin(lo),Math.sin(la)]}
      function slerp(a,b,f){var w=Math.acos(Math.max(-1,Math.min(1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2]))),s=Math.sin(w);var k1=Math.sin((1-f)*w)/s,k2=Math.sin(f*w)/s;return[a[0]*k1+b[0]*k2,a[1]*k1+b[1]*k2,a[2]*k1+b[2]*k2]}
      function toLL(p){return[Math.asin(p[2])/DR,Math.atan2(p[1],p[0])/DR]}
      function route(W){var pts=[];for(var k=0;k<W.length-1;k++){var a=V(W[k][0],W[k][1]),b=V(W[k+1][0],W[k+1][1]);for(var j=0;j<=40;j++)pts.push(toLL(slerp(a,b,j/40)))}var d=[0];for(var j2=1;j2<pts.length;j2++){var A2=V(pts[j2-1][0],pts[j2-1][1]),B2=V(pts[j2][0],pts[j2][1]);d.push(d[j2-1]+Math.acos(Math.max(-1,Math.min(1,A2[0]*B2[0]+A2[1]*B2[1]+A2[2]*B2[2])))*6371)}return{p:pts,d:d}}
      if(!S._r1){S._r1=route([[37.5,127],[40.7,-74]]);S._r2=route([[37.5,127],[50,170],[55,-130],[40.7,-74]])}var r1=S._r1,r2=S._r2;
      c.fillStyle='#020814';c.fillRect(0,0,W,H);S.stars(c,W,H,t,80,67,0);
      var og=c.createRadialGradient(cx-60,cy-60,20,cx,cy,R);og.addColorStop(0,'#2a5c96');og.addColorStop(1,'#0b2444');c.fillStyle=og;c.beginPath();c.arc(cx,cy,R,0,6.2832);c.fill();
      var LAND=[[[35,120],[40,140],[45,142],[53,141],[60,150],[60,163],[66,180],[70,180],[72,140],[73,110],[75,100],[70,70],[55,70],[40,75],[25,100],[22,110]],[[70,-168],[65,-168],[60,-165],[57,-157],[60,-145],[58,-135],[50,-127],[40,-124],[30,-115],[25,-97],[30,-82],[40,-74],[45,-66],[50,-60],[60,-65],[65,-80],[70,-90],[72,-120],[71,-156]],[[60,-45],[70,-22],[80,-20],[83,-35],[78,-70],[70,-55]]];
      c.save();c.beginPath();c.arc(cx,cy,R,0,6.2832);c.clip();c.fillStyle='#3f7d4c';LAND.forEach(function(poly){c.beginPath();var st=0;poly.concat([poly[0]]).forEach(function(q){var p=pr(q[0],q[1]);if(!p.v)return;st?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y);st=1});c.fill()});
      c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=1;for(var la=30;la<=80;la+=10){c.beginPath();var s3=0;for(var lo=-180;lo<=180;lo+=4){var p=pr(la,lo);if(!p.v){s3=0;continue}s3?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y);s3=1}c.stroke()}
      /* 극지방 위험 지역 (위도 70° 위) */ c.fillStyle='rgba(255,106,213,'+(.22+.08*Math.sin(t*3))+')';c.beginPath();for(lo=-180;lo<=180;lo+=4){p=pr(70,lo);lo===-180?c.moveTo(p.x,p.y):c.lineTo(p.x,p.y)}c.fill();c.restore();
      var g2=c.createRadialGradient(cx,cy,R*.85,cx,cy,R*1.06);g2.addColorStop(0,'rgba(120,180,255,0)');g2.addColorStop(1,'rgba(120,180,255,.35)');c.fillStyle=g2;c.beginPath();c.arc(cx,cy,R*1.06,0,6.2832);c.fill();
      var np=pr(90,0);ctx_t(c,'북극',np.x,np.y-8,'#fff',18,'center',700);
      var T=(u%16)/12,speed=r2.d[r2.d.length-1];
      [[r1,'#ffffff',[6,6]],[r2,'#FFD60A',[]]].forEach(function(R2,k){var rt=R2[0];c.strokeStyle=R2[1];c.lineWidth=3;c.setLineDash(R2[2]);c.beginPath();rt.p.forEach(function(q,j){var p=pr(q[0],q[1]);j?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y)});c.stroke();c.setLineDash([]);
        var dist=Math.min(rt.d[rt.d.length-1],T*speed),j=0;while(j<rt.d.length-1&&rt.d[j+1]<dist)j++;var p=pr(rt.p[j][0],rt.p[j][1]);c.fillStyle=R2[1];c.beginPath();c.arc(p.x,p.y,7,0,6.2832);c.fill();R2.dist=dist});
      var sp=pr(37.5,127),yp=pr(40.7,-74);c.fillStyle='#FF453A';[sp,yp].forEach(function(p){c.beginPath();c.arc(p.x,p.y,6,0,6.2832);c.fill()});ctx_t(c,'서울',sp.x-10,sp.y+24,'#fff',20,'right',700);ctx_t(c,'뉴욕',yp.x+10,yp.y+24,'#fff',20,'left',700);
      var D1=Math.round(r1.d[r1.d.length-1]/100)*100,D2=Math.round(r2.d[r2.d.length-1]/100)*100,f1=Math.min(1,T*speed/r1.d[r1.d.length-1]),f2=Math.min(1,T);
      var bx=580;ctx_t(c,'같은 속도(시속 약 900 km)로 출발!',bx,60,'#fff',24,'left',800);
      [['북극 항로 (평소)',D1,f1,'#ffffff'],['돌아가는 길 (태양 폭발 때)',D2,f2,'#FFD60A']].forEach(function(q,k){var y=120+k*110;ctx_t(c,q[0]+' · 약 '+q[1].toLocaleString()+' km',bx,y,q[3],22,'left',700);c.fillStyle='#2c2c2e';c.fillRect(bx,y+16,460,18);c.fillStyle=q[3];c.fillRect(bx,y+16,460*q[1]/D2*q[2],18);ctx_t(c,q[2]>=1?'도착!':'',bx+470,y+32,'#30D158',20,'left',800)});
      ctx_t(c,'→ 약 '+Math.round((D2-D1)/100)*100+' km 더 날아서 1시간쯤 늦어요',bx,375,'#FFD60A',22,'left',800);ctx_t(c,'분홍 지역 : 방사선·통신 장애 위험',bx,412,'#ff6ad5',20,'left',700)}
    else if(mode==='as'){var storm=(u%10)>4,k2=storm?Math.min(1,((u%10)-4)/2):0;S.body(c,'ea',540,880,620,t*.3,Math.PI*.75);
      if(storm)for(i=0;i<70;i++){var px2=((((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*(W+100)+t*420)%(W+100)))-50,py2=((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*400);c.fillStyle='rgba(255,106,213,.75)';c.fillRect(px2,py2,3,3)}
      /* 국제 우주 정거장 */ var sx=540,sy=170;c.fillStyle='#9a9aa0';c.fillRect(sx-330,sy-6,660,12);
      [-300,-230,230,300].forEach(function(x){for(var s=-1;s<=1;s+=2){c.fillStyle='#1c3f8a';c.fillRect(sx+x-26,sy+(s<0?-128:12),52,116);c.strokeStyle='rgba(255,214,10,.6)';c.lineWidth=1;for(var g=0;g<7;g++){c.beginPath();c.moveTo(sx+x-26,sy+(s<0?-128:12)+g*16.5);c.lineTo(sx+x+26,sy+(s<0?-128:12)+g*16.5);c.stroke()}c.beginPath();c.moveTo(sx+x,sy+(s<0?-128:12));c.lineTo(sx+x,sy+(s<0?-12:128));c.stroke()}});
      c.fillStyle='#d8d8dc';[[sx-110,sy-22,220,44],[sx-24,sy-80,48,160]].forEach(function(r){c.beginPath();c.roundRect(r[0],r[1],r[2],r[3],18);c.fill()});c.fillStyle='#b0b0b6';c.beginPath();c.roundRect(sx+100,sy-16,70,32,14);c.fill();
      c.fillStyle='#3a3a40';c.beginPath();c.arc(sx+150,sy,13,0,6.2832);c.fill();ctx_t(c,'출입구',sx+150,sy+40,'#d1d1d6',16,'center',600);
      /* 우주인: 우주 유영 중 → 태양 폭발 예보가 오면 정거장 안으로 */
      var ax=sx+260-k2*110,ay=sy+90-k2*90,sc=1-k2*.75;if(k2<1){c.save();c.globalAlpha=1-k2*.9;astro(c,ax,ay,sc,t);c.restore()}
      c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;if(k2<.9){c.beginPath();c.moveTo(sx+150,sy+10);c.quadraticCurveTo(ax+40,ay-10,ax,ay-10*sc);c.stroke()}
      ctx_t(c,storm?'태양 폭발 예보! 차폐가 두꺼운 정거장 안으로 대피':'우주 유영 중인 우주인',W/2,410,storm?'#30D158':'#fff',24,'center',800);if(storm)ctx_t(c,'고에너지 입자',60,40,'#ff6ad5',20,'left',700)}});
  reg('sc-eff',{enter:A.go,leave:A.stop});
})();
}catch(e){console.warn(e)}

try{(function(){var sv=$('#qcySvg');if(!sv)return;var s='<rect width="1000" height="300" rx="16" fill="#1c1c1e"/>',gx=80,gy=30,gw=880,gh=220,X=function(y){return gx+(y-2004)/18*gw},Y=function(v){return gy+gh-v/130*gh};
  s+='<line x1="'+gx+'" y1="'+(gy+gh)+'" x2="'+(gx+gw)+'" y2="'+(gy+gh)+'" stroke="#8e8e93" stroke-width="2"/><line x1="'+gx+'" y1="'+gy+'" x2="'+gx+'" y2="'+(gy+gh)+'" stroke="#8e8e93" stroke-width="2"/>';
  var d='';for(var y=2004;y<=2022;y++)d+=(y===2004?'M':'L')+X(y)+' '+Y(SN[y]);s+='<path d="'+d+'" fill="none" stroke="#FF9F0A" stroke-width="4"/>';
  [2004,2010,2016,2022].forEach(function(y){s+=TX(X(y),gy+gh+30,y+'','#a1a1a6',20,'middle')});s+=TX(gx-10,gy+6,'흑점 수','#a1a1a6',20,'end');
  s+='<circle cx="'+X(2008.5)+'" cy="'+Y(4.5)+'" r="12" fill="none" stroke="#FFD60A" stroke-width="3"/>'+TX(X(2008.5),Y(4.5)-24,'(가)','#FFD60A',28,'middle',700);
  s+='<circle cx="'+X(2014)+'" cy="'+Y(113)+'" r="12" fill="none" stroke="#FFD60A" stroke-width="3"/>'+TX(X(2014),Y(113)-24,'(나)','#FFD60A',28,'middle',700);
  sv.innerHTML=s})()}catch(e){console.warn(e)}

/* ---------- 정리 카드 모션 ---------- */
var EP4=windP(120,380,150,34);
END=[
 function(c,w,h,t){var S=window.SA;endBg(c,w,h);S.stars(c,w,h,t,40,221,0);S.sun(c,-30,h/2,110,t);var q=S.R(9);
   for(var i=0;i<70;i++){var y0=q()*h,sp=.25+q()*.4,x=((q()+t*sp)%1)*(w+40)+70,y=h/2+(y0-h/2)*(.5+x/w);c.fillStyle='rgba(255,200,120,'+(.5+.4*q())+')';c.fillRect(x,y,4,2)}
   ctx_t(c,'입자의 흐름 → 우주로',w-20,h-18,'#FFD60A',20,'right',700)},
 function(c,w,h,t){var S=window.SA;endBg(c,w,h);var cx=w/2,cy=h/2,r=90,p=1+.12*Math.sin(t*1.5);
   var g=c.createRadialGradient(cx,cy,r,cx,cy,r*1.9*p);g.addColorStop(0,'rgba(255,240,210,.55)');g.addColorStop(1,'rgba(255,240,210,0)');c.fillStyle=g;c.beginPath();c.arc(cx,cy,r*1.9*p,0,6.2832);c.fill();
   S.sun(c,cx,cy,r,t,{noCorona:1});var q=S.R(4);for(var i=0;i<14;i++){var la=(q()-.5)*1.1,lo=(q()-.5)*2.4+t*.05,cz=Math.cos(lo);if(cz<.2)continue;c.fillStyle='#1d0e05';c.beginPath();c.ellipse(cx+r*Math.sin(lo)*Math.cos(la),cy-r*Math.sin(la),4*cz,4,0,0,6.2832);c.fill()}
   if((t%2.5)<.35)S.glow(c,cx+50,cy-30,70,'rgba(255,255,255,.9)');ctx_t(c,'흑점↑ 홍염·플레어↑ 코로나↑',cx,h-12,'#FF9F0A',18,'center',700)},
 function(c,w,h,t){var S=window.SA;endBg(c,w,h);S.stars(c,w,h,t,40,223,0);magEarth(c,300,150,34,t,EP4,1.3);
   var a=t*.8,sx=300+Math.cos(a)*95,sy=150+Math.sin(a)*40,bad=(t%3)<1.2;c.fillStyle='#c9a227';c.fillRect(sx-5,sy-5,10,10);c.fillStyle=bad&&Math.sin(t*25)>0?'#3a3a3c':'#2a5bd7';c.fillRect(sx-22,sy-3,14,6);c.fillRect(sx+8,sy-3,14,6);
   ctx_t(c,'오로라',300,96,'#5CFF9A',18,'center',700);ctx_t(c,'통신 장애 · 위성 고장 · 정전',20,h-14,'#fff',18,'left',700)}];
