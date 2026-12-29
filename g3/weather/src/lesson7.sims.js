/* 날씨와 기후 변화 7차시 「포화 수증기압과 상대 습도」 · 장면 그림과 실험 연결
   실험: wx7-core.js 의 WX7.createFlask (플라스크 김 서림·분자 보기) · WX7.createDew (그래프 위 공기 점) · WX7.createDay (하루 기온·습도, 예시 자료)
   과학 약속: 포화 상태에서도 증발은 계속되고 응결과 같은 빠르기로 일어남. 포화 수증기압은 기온이 높을수록 큼.
   이슬점은 수증기압(수증기량)으로 정해짐. 상대 습도는 수증기압과 기온 둘 다로 정해짐.
   공기를 그릇·스펀지로 그리지 않음. 크기·분자 수·시간은 과장(화면에 밝힘). 하루 자료는 예시.
   이 차시에서 다루지 않음: 공기 덩어리 상승·단열 팽창·구름(8차시), 강수, 절대 습도, 습한 공기의 무게, 식.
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
bindLab('sc-flask','#flaskCv','#flaskLog','#flaskRe',function(){return WX7.createFlask()});
bindLab('sc-dew','#dewCv','#dewLog','#dewRe',function(){return WX7.createDew()});
bindLab('sc-day','#dayCv','#dayLog','#dayRe',function(){return WX7.createDay()});
}catch(e){console.error(e)}

try{
var VAP='#9fe7ff',CUR='#64d2ff';
/* AI 일러스트 PNG: 김 서린 안경 (assets/img/foggy-lens.png) */
var FOG_IMG=new Image();FOG_IMG.src='../../assets/img/foggy-lens.png';
function sm(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
/* 찬 음료 컵 (표면 물방울 n개) */
function coldCup(c,x,y,k,n,t){c.save();c.translate(x,y);c.scale(k,k);
  c.fillStyle='rgba(200,225,255,.14)';c.beginPath();c.moveTo(-80,-230);c.lineTo(80,-230);c.lineTo(66,0);c.lineTo(-66,0);c.closePath();c.fill();
  c.fillStyle='rgba(255,140,60,.55)';c.beginPath();c.moveTo(-74,-170);c.lineTo(74,-170);c.lineTo(66,0);c.lineTo(-66,0);c.closePath();c.fill();
  [[-30,-160,0.2],[22,-150,-.3],[-4,-120,.5]].forEach(function(q){c.save();c.translate(q[0],q[1]);c.rotate(q[2]);rr(c,-24,-22,48,44,8,'rgba(235,248,255,.7)');c.restore()});
  c.strokeStyle='rgba(230,240,255,.8)';c.lineWidth=4;c.beginPath();c.moveTo(-80,-230);c.lineTo(-66,0);c.lineTo(66,0);c.lineTo(80,-230);c.stroke();
  for(var i=0;i<n;i++){var a=(Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1),b=(Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1),yy=-215+b*205,half=80-14*(yy+230)/230,xx=-half+8+a*(2*half-16);var r=2.5+((i*7)%5)*.9,sl=(i>n-6)?0:Math.min(30,((t*6+i*13)%400)/40);dot(c,xx,yy+sl,r,'rgba(255,255,255,.85)');dot(c,xx-r*.3,yy+sl-r*.3,r*.35,'#fff')}
  c.restore()}

/* 도입 · 물을 붓지 않았는데 생긴 물방울 */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function panel(x,lab,on){rr(c,x,40,350,620,20,on?'rgba(255,255,255,.07)':'rgba(255,255,255,.025)');label(c,lab,x+175,700,on?'#f5f5f7':'rgba(255,255,255,.3)',24,'center',800)}
  function draw(t){
    c.fillStyle='#0c1824';c.fillRect(0,0,W,H);
    panel(15,'냉장고에서 꺼낸 컵',true);panel(385,'추운 밖 → 따뜻한 실내',st>=2);panel(755,'맑은 날 새벽 풀잎',st>=3);
    /* ① 컵 */
    rr(c,15,560,350,14,0,'#7a5a3c');coldCup(c,190,560,1.1,Math.min(70,Math.floor(t*5)),t);
    /* ② 안경: 추운 밖에서 따뜻한 실내로 들어와 안경알이 뿌옇게 (AI PNG) */
    if(st>=2){var fog=Math.max(0,1-((t*.18)%1.4));
      if(FOG_IMG.complete&&FOG_IMG.naturalWidth){
        c.save();c.beginPath();rr(c,385,40,350,620,20);c.clip();
        /* 김 서림이 가운데에 옅게 오르내리는 안개 */
        var fg=c.createRadialGradient(560,330,20,560,330,210);fg.addColorStop(0,'rgba(220,236,255,'+(.16+.14*fog)+')');fg.addColorStop(1,'rgba(220,236,255,0)');c.fillStyle=fg;c.fillRect(385,40,350,620);
        var fw=344,fh=fw*FOG_IMG.naturalHeight/FOG_IMG.naturalWidth;c.drawImage(FOG_IMG,560-fw/2,330-fh/2,fw,fh);
        /* 뿌옇게 오르는 김: 안경알 두 곳 위에 흰 안개를 옅게 덮음 */
        c.globalAlpha=.30*fog;c.fillStyle='#f5f8ff';c.beginPath();c.ellipse(560-62,330,46,34,0,0,6.283);c.ellipse(560+62,330,46,34,0,0,6.283);c.fill();c.globalAlpha=1;
        c.restore();
      }else{c.save();c.translate(560,330);
        c.fillStyle='#e9c9a8';c.beginPath();c.ellipse(0,40,150,200,0,0,6.283);c.fill();
        [-62,62].forEach(function(dx){c.fillStyle='rgba(180,210,255,.25)';c.beginPath();c.ellipse(dx,0,52,40,0,0,6.283);c.fill();c.fillStyle='rgba(245,248,255,'+(.85*fog)+')';c.beginPath();c.ellipse(dx,0,52,40,0,0,6.283);c.fill();c.strokeStyle='#222';c.lineWidth=7;c.beginPath();c.ellipse(dx,0,52,40,0,0,6.283);c.stroke()});
        c.strokeStyle='#222';c.lineWidth=7;c.beginPath();c.moveTo(-12,-4);c.quadraticCurveTo(0,-14,12,-4);c.stroke();c.restore()}
      label(c,'안경알이 뿌옇게',560,620,'#c8d2dc',22,'center',700)}
    /* ③ 풀잎 */
    if(st>=3){var g=c.createLinearGradient(0,40,0,660);g.addColorStop(0,'#2a3b6a');g.addColorStop(.6,'#c98a6a');g.addColorStop(1,'#2d4a2a');c.save();rr(c,755,40,350,620,20);c.clip();c.fillStyle=g;c.fillRect(755,40,350,620);
      for(var k=0;k<9;k++){var bx=780+k*38,top=330+((k*53)%120);c.fillStyle='#3d8a3a';c.beginPath();c.moveTo(bx-10,660);c.quadraticCurveTo(bx+((k%2)?30:-30),top+100,bx+((k%2)?14:-14),top);c.quadraticCurveTo(bx+((k%2)?18:-18),top+100,bx+10,660);c.fill();
        for(var j=0;j<3;j++){var dy=top+40+j*60,ddx=bx+((k%2)?10:-10)*(1-j*.2);dot(c,ddx,dy,6+((k+j)%3)*2,'rgba(230,245,255,.9)');dot(c,ddx-2,dy-2,2.2,'#fff')}}
      c.restore()}
    label(c,'그림은 모형',24,746,'rgba(255,255,255,.55)',18,'left',600);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(0)}});
})();

/* 그래프 모음 (개념 장면·정리 카드 공용) */
function G7(x0,x1,y0,y1,t1,e1){return {x0:x0,x1:x1,y0:y0,y1:y1,t0:0,t1:t1,e1:e1,tg:5,eg:10,tl:10,el:10}}
function diamond(c,x,y,col){c.fillStyle=col;c.beginPath();c.moveTo(x,y-11);c.lineTo(x+10,y);c.lineTo(x,y+11);c.lineTo(x-10,y);c.closePath();c.fill()}

/* 개념 ① · 수증기압 · 포화 · 포화 수증기압 곡선 */
(function(){
  var cv=$('#vpCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  var PT=[];for(var i=0;i<60;i++)PT.push([Math.random(),Math.random(),Math.random()*6.28]);
  function box(x,y,w,h,n,t,water){rr(c,x,y,w,h,14,'rgba(255,255,255,.05)');c.strokeStyle='rgba(220,235,255,.7)';c.lineWidth=4;c.beginPath();c.roundRect(x,y,w,h,14);c.stroke();
    var ih=water?h-70:h;if(water){c.fillStyle='rgba(80,160,255,.55)';c.fillRect(x+3,y+h-66,w-6,63)}
    for(var i=0;i<n;i++){var p=PT[i],u=(p[0]+Math.cos(p[2])*.06*t)%1,v=(p[1]+Math.sin(p[2])*.06*t)%1;u=Math.abs(u<0?u+1:u);v=Math.abs(v<0?v+1:v);
      var tu=u*2%2,tv=v*2%2;var px=x+18+(tu<1?tu:2-tu)*(w-36),py=y+18+(tv<1?tv:2-tv)*(ih-36);dot(c,px,py,6,VAP);
      if((tu<.06||tu>1.94)){c.strokeStyle='rgba(255,214,10,.8)';c.lineWidth=3;c.beginPath();c.arc(tu<1?x+6:x+w-6,py,9,0,6.283);c.stroke()}}}
  function draw(t){
    c.fillStyle='#0c1824';c.fillRect(0,0,W,H);
    if(st<=2){
      box(40,70,300,300,10,t,false);box(380,70,300,300,40,t,false);
      label(c,'수증기 적음',190,410,'#c8d2dc',24,'center',800);label(c,'수증기압 작음',190,446,VAP,26,'center',900);
      label(c,'수증기 많음',530,410,'#c8d2dc',24,'center',800);label(c,'수증기압 큼',530,446,VAP,26,'center',900);
      label(c,'● 수증기 분자 · ◯ 벽에 부딪힘 (과장)',40,40,'rgba(255,255,255,.75)',19,'left',600);
      if(st>=2){box(740,70,340,360,30,t,true);
        for(var j=0;j<3;j++){var ax=800+j*100,ph=(t*1.2+j*.33)%1;c.globalAlpha=1-ph;arrow(c,ax-12,372-ph*40,ax-12,346-ph*40,'#ffd60a',5);arrow(c,ax+14,326+ph*30,ax+14,352+ph*30,CUR,5);c.globalAlpha=1}
        label(c,'↑ 증발하는 분자 수',760,480,'#ffd60a',24,'left',800);label(c,'= ↓ 응결하는 분자 수',760,516,CUR,24,'left',800);
        rr(c,740,546,340,60,14,'rgba(48,209,88,.18)');label(c,'포화 · 수증기량 그대로',910,586,'#7cf29a',26,'center',900);
        label(c,'둘 다 멈추지 않아요',910,640,'#c8d2dc',22,'center',700)}
    }else{
      var G=G7(110,1040,660,90,40,80),P=WX7.curvePlot(c,G,{shade:false}),gx=P.gx,gy=P.gy;
      [[0,'6.1'],[20,'23.4'],[40,'73.8']].forEach(function(q){var x=gx(q[0]),y=gy(WX7.es(q[0]));dot(c,x,y,10,'#fff');tag(c,q[0]+' ℃ · '+q[1]+' hPa',Math.min(G.x1-110,Math.max(G.x0+110,x+(q[0]===40?-120:110))),y-18,'#fff',22)});
      label(c,'포화 수증기압 곡선',gx(36),gy(WX7.es(36))+50,CUR,24,'right',900);
      if(st>=4){[10,30].forEach(function(T,i){var x=gx(T),y=gy(WX7.es(T));c.strokeStyle=i?'#ff9f0a':'#bfe6ff';c.lineWidth=10;c.beginPath();c.moveTo(x,G.y0);c.lineTo(x,y);c.stroke();
          label(c,T+' ℃',x,y-18,i?'#ff9f0a':'#bfe6ff',22,'center',900)});
        tag(c,'기온이 높을수록 포화 수증기압이 커요',gx(26),gy(12),'#ffd60a',22)}
    }
    label(c,st<=2?'분자 크기·수 과장':'눈금 값은 계산값',24,746,'rgba(255,255,255,.55)',18,'left',600);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-vp',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(0)}});
})();

/* 개념 ② · 이슬점 · 상대 습도 */
(function(){
  var cv=$('#rhCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function fpx(){var m=c.font.match(/(\d+(?:\.\d+)?)px/);return m?+m[1]:20}
  function setF(wt,px){c.font=wt+' '+px+'px Pretendard Variable, system-ui';return fpx()}
  function dash(c,x1,y1,x2,y2,col){c.save();c.strokeStyle=col;c.lineWidth=3;c.setLineDash([8,7]);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.restore()}
  function haloDot(x,y,r,col){c.beginPath();c.arc(x,y,r+3,0,6.2832);c.fillStyle='#0c1824';c.fill();dot(c,x,y,r,col)}
  function draw(t){
    c.fillStyle='#0c1824';c.fillRect(0,0,W,H);
    var G=G7(110,1040,660,150,35,50),P=WX7.curvePlot(c,G,{}),gx=P.gx,gy=P.gy,es=WX7.es,U=(G.y0-G.y1)/G.e1;
    /* 곡선 이름표: 곡선이 꺾여 나가는 오른쪽 위, 곡선과 겹치지 않게 그 위에 */
    label(c,'포화 수증기압 곡선',gx(31),gy(es(31))-22,CUR,22,'right',900);
    if(st<=1){var e=es(15),u=sm(((t*.35)%1.6)/1.2),T=30-15*u;
      c.strokeStyle='rgba(255,255,255,.6)';c.setLineDash([8,7]);c.lineWidth=3;c.beginPath();c.moveTo(gx(30),gy(e));c.lineTo(gx(15),gy(e));c.stroke();c.setLineDash([]);
      dot(c,gx(T),gy(e),13,'#ff9f0a');
      /* 값 이름표는 곡선을 안 가리게 오른쪽으로 밀어 둔다(폰 큰 글씨에선 글자를 살짝 줄여 들어맞춤) */
      var l1='기온 30 ℃ · 수증기압 17.0 hPa',lp1=22,lf1=setF(800,lp1),lw=c.measureText(l1).width,ly=gy(e)-28,xcl=gx(WX7.td((G.y0-(ly-lf1*.8))/U)),lmax=G.x1-10;
      if(xcl+lw+4>lmax){lp1=Math.floor(lp1*(lmax-xcl-4)/lw);lf1=setF(800,lp1);lw=c.measureText(l1).width}
      label(c,l1,Math.min(lmax,Math.max(gx(30)+24,xcl+lw+6)),ly,'#ffb067',lp1,'right',800);
      if(u>.98){diamond(c,gx(15),gy(e),'#ffd60a');c.strokeStyle='#ffd60a';c.setLineDash([6,6]);c.beginPath();c.moveTo(gx(15),gy(e));c.lineTo(gx(15),G.y0);c.stroke();c.setLineDash([]);tag(c,'이슬점 15 ℃',gx(15),G.y0-30,'#ffd60a',24)}
      label(c,'← 식히기',gx(23),gy(e)+40,'#ffd60a',22,'center',800)}
    if(st>=2){
      var eA=es(20),eC=es(10),PTS=[[30,eA,'A','#ff9f0a'],[24,eA,'B','#d9a5ff'],[30,eC,'C','#7cf29a']];
      var sel=st>=3?(st===3?0:1):-1,T=sel<0?30:PTS[sel][0],sc=sel<0?'#ff9f0a':PTS[sel][3],nm=sel<0?'A':PTS[sel][2];
      var xT=gx(T),yC=gy(eA),yS=gy(es(T));
      /* 이슬점까지 가로 점선: 23.4 수준(A·B → 20 ℃)·C(12.3 → 10 ℃). 선택한 공기는 왼쪽 y축까지 색선으로 잇는다 */
      if(sel<0)dash(c,gx(20),yC,gx(30),yC,'rgba(255,255,255,.45)');
      else if(sel===1)dash(c,xT,yC,gx(30),yC,'rgba(255,255,255,.45)');
      dash(c,gx(10),gy(eC),gx(30),gy(eC),'rgba(255,255,255,.45)');
      diamond(c,gx(20),gy(eA),'#ffd60a');diamond(c,gx(10),gy(eC),'#ffd60a');
      /* 이름표는 곡선과 겹치지 않는 자리로: 위쪽 태그는 곡선 왼쪽, 아래쪽 태그는 곡선 오른쪽 */
      var tagFit=function(s,cx,y,col,sz,below){var fp=setF(700,sz),w=c.measureText(s).width+22;
        if(!below){var xc=gx(WX7.td((G.y0-(y+fp*.48))/U));cx=Math.min(cx,xc-w/2-10);cx=Math.max(cx,G.x0+w/2+10)}
        else{var xc2=gx(WX7.td((G.y0-(y-fp*1.02))/U));cx=Math.max(cx,xc2+w/2+10);cx=Math.min(cx,G.x1-w/2-10)}
        tag(c,s,cx,y,col,sz)};
      if(st===2){tagFit('A·B 수증기압 23.4 hPa → 이슬점 둘 다 20 ℃',gx(20),gy(eA)-86,'#ffd60a',22,false);tagFit('C 12.3 hPa → 이슬점 10 ℃',gx(13),gy(eC)+44,'#7cf29a',22,true)}
      if(sel>=0){
        /* ① 포화 수증기압 관: x=gx(T) 한 좌표에서 바닥 y=0 → 꼭대기 y=es(T) (곡선 위 점과 같은 y)에 정확히 닿는다 */
        rr(c,xT-17,yS,34,G.y0-yS,8,'rgba(100,210,255,.16)');
        c.strokeStyle=CUR;c.lineWidth=3;c.beginPath();c.roundRect(xT-17,yS,34,G.y0-yS,8);c.stroke();
        c.strokeStyle='#d6f3ff';c.lineWidth=4;c.beginPath();c.moveTo(xT-17,yS);c.lineTo(xT+17,yS);c.stroke();  /* 꼭대기 표시선 = 곡선의 y와 같은 자리 */
        /* ② 현재 수증기압(23.4) 막대: 같은 x 안에서 바닥 y=0 → y=23.4 — 관이 얼마나 찼는지 */
        rr(c,xT-8,yC,16,G.y0-yC,5,sc);
        /* ③ 왼쪽 y축 숫자 배지 + 가로 점선 (눈금 20·30·40·50 바깥, 축 안쪽에 붙여 겹침 0) */
        var badge=function(val,y,col){var fp=setF(800,23),bw=c.measureText(val).width+18,bh=fp*1.5,bx=G.x0+5,by=y-bh/2;
          dash(c,G.x0,y,xT-17,y,col);
          rr(c,bx,by,bw,bh,9,'#0d2033');c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.roundRect(bx,by,bw,bh,9);c.stroke();
          label(c,val,bx+bw/2,y+fp*.34,col,23,'center',800)};
        badge(es(T).toFixed(1),yS,CUR);badge(eA.toFixed(1),yC,sc);
        /* ④ 계산 배너: 그래프 위 여백(축 제목 위)에 한 줄 */
        var r=Math.round(eA/es(T)*100),t1=nm+' · 기온 '+T+' ℃',t2=eA.toFixed(1)+' ÷ '+es(T).toFixed(1)+' × 100 ≈ '+r+' %';
        var p1=26,p2=31,pad=18,gap=22,avail=G.x1-G.x0,f1=setF(900,p1),w1=c.measureText(t1).width,f2=setF(900,p2),w2=c.measureText(t2).width;
        if(pad+w1+gap+w2+pad>avail){var k=(avail-2*pad-gap)/(w1+w2);p1=Math.floor(p1*k);p2=Math.floor(p2*k);f1=setF(900,p1);w1=c.measureText(t1).width;f2=setF(900,p2);w2=c.measureText(t2).width}
        var bw2=pad+w1+gap+w2+pad,bh2=Math.max(f1,f2)*1.66,bx2=G.x0,by2=12;
        rr(c,bx2,by2,bw2,bh2,14,'rgba(12,24,36,.94)');
        c.save();c.globalAlpha=.65;c.strokeStyle=sc;c.lineWidth=2;c.beginPath();c.roundRect(bx2,by2,bw2,bh2,14);c.stroke();c.restore();
        var base=by2+bh2/2+f2*.35;
        label(c,t1,bx2+pad,base,sc,p1,'left',900);label(c,t2,bx2+pad+w1+gap,base,'#fff',p2,'left',900);
      }
      /* 점은 맨 위 z-order: 어두운 테두리가 막대를 살짝 파내 점이 막대에 뚫리지 않는다 */
      PTS.forEach(function(q){var x=gx(q[0]),y=gy(q[1]);haloDot(x,y,11,q[3]);label(c,q[2],x+25,y-14,q[3],26,'left',900)});
    }
    label(c,'눈금 값은 계산값',24,746,'rgba(255,255,255,.55)',18,'left',600);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-rh',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(0)}});
})();

/* 표지 모션: 냉장고에서 꺼낸 컵 표면에 물방울이 천천히 맺힘 (화살표·수증기 그림 없음) */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b1420');g.addColorStop(1,'#14202e');c.fillStyle=g;c.fillRect(0,0,W,H);
  var g2=c.createRadialGradient(1400,300,40,1400,300,700);g2.addColorStop(0,'rgba(255,200,140,.12)');g2.addColorStop(1,'rgba(255,200,140,0)');c.fillStyle=g2;c.fillRect(0,0,W,H);
  rr(c,980,700,940,40,0,'#5a4330');rr(c,980,696,940,8,0,'#7a5a3c');
  coldCup(c,1420,700,1.75,Math.min(120,Math.floor(t*4)),t);
};

/* 정리 카드 (3장 모두 부드러운 루프 모션그래픽) */
function endCurve(c,w,h){var G=G7(44,w-18,h-54,44,40,80);var P=WX7.curvePlot(c,G,{px:14,w:4});return {G:G,P:P}}
END=[
  /* ① 포화 수증기압: 노란 점이 곡선을 따라 오르내리며 포화값 변화를 보여 줌 (4.8초 루프) */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var o=endCurve(c,w,h),G=o.G,P=o.P,es=WX7.es;
    var T=4.8,u=(t%T)/T,k=u<.5?u/.5:(1-u)/.5,Tc=5+33*sm(k),x=P.gx(Tc),y=P.gy(es(Tc));
    c.strokeStyle='rgba(255,255,255,.4)';c.setLineDash([5,5]);c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x,G.y0);c.stroke();c.setLineDash([]);
    var gl=c.createRadialGradient(x,y,2,x,y,20);gl.addColorStop(0,'rgba(255,214,10,.5)');gl.addColorStop(1,'rgba(255,214,10,0)');c.fillStyle=gl;c.beginPath();c.arc(x,y,20,0,6.2832);c.fill();
    dot(c,x,y,8,'#ffd60a');
    var v=Math.round(es(Tc))+' hPa';c.font='800 16px Pretendard Variable, system-ui';c.textAlign='left';c.textBaseline='alphabetic';var tw=c.measureText(v).width;
    var tx=(x<w*.55)?Math.min(w-18-tw,x+14):Math.max(G.x0+8,x-14-tw),ty=Math.max(G.y1+20,y-16);
    c.lineWidth=5;c.strokeStyle='rgba(12,24,36,.92)';c.strokeText(v,tx,ty);c.fillStyle='#ffd60a';c.fillText(v,tx,ty);
    label(c,'기온 ↑ → 포화 수증기압 ↑',60,68,'#ffd60a',17,'left',900)},
  /* ② 이슬점: 공기 점이 오른쪽 → 왼쪽으로 식으며 곡선에 닿을 때 파란 글로우·물방울 펄스 (5.4초 루프) */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var o=endCurve(c,w,h),G=o.G,P=o.P,e=WX7.es(20),x0=P.gx(20),y0=P.gy(e);
    c.strokeStyle='rgba(255,255,255,.5)';c.setLineDash([6,6]);c.lineWidth=2;c.beginPath();c.moveTo(x0,y0);c.lineTo(P.gx(36),y0);c.stroke();c.setLineDash([]);
    var T=5.4,u=(t%T)/T,sl=sm(Math.min(1,u/.55)),p=u<.55?0:(u-.55)/.45;
    if(p>0){var gR=24+18*p,gA=(1-p)*.75,gl=c.createRadialGradient(x0,y0,2,x0,y0,28);gl.addColorStop(0,'rgba(100,210,255,'+(.75*(1-p*.55)).toFixed(3)+')');gl.addColorStop(1,'rgba(100,210,255,0)');c.fillStyle=gl;c.beginPath();c.arc(x0,y0,28,0,6.2832);c.fill();
      c.strokeStyle='rgba(100,210,255,'+gA.toFixed(3)+')';c.lineWidth=3;c.beginPath();c.arc(x0,y0,gR,0,6.2832);c.stroke();
      var dr=6.05*(.4+.6*sm(Math.min(1,p/.25)))*(1+.08*Math.sin(t*7));
      c.fillStyle='#64d2ff';c.beginPath();c.arc(x0,y0-26,dr,0,6.2832);c.fill();c.beginPath();c.moveTo(x0-dr*.82,y0-28);c.lineTo(x0,y0-26-dr*1.75);c.lineTo(x0+dr*.82,y0-28);c.closePath();c.fill();
      c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.arc(x0-dr*.3,y0-26-dr*.3,dr*.28,0,6.2832);c.fill();}
    var a=(u<.9?1:(1-u)/.1)*Math.min(1,u/.06);c.globalAlpha=a;
    dot(c,P.gx(36-16*sl),y0,8,'#ff9f0a');dot(c,P.gx(28-8*sl),y0,8,'#d9a5ff');c.globalAlpha=1;
    diamond(c,x0,y0,p>0?'#64d2ff':'#ffd60a');
    label(c,'이슬점',x0,y0-46,'#ffd60a',18,'center',800);
    label(c,'수증기압 같음 → 이슬점 같음',60,68,'#ffd60a',17,'left',900)},
  /* ③ 상대 습도: 하루 시간축 마커가 움직이며 기온 ↔ 상대 습도 반비례 강조 (8.4초 루프) */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var X0=40,X1=w-36,Y0=h-42,Y1=46;
    c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;c.beginPath();c.moveTo(X0,Y1);c.lineTo(X0,Y0);c.lineTo(X1,Y0);c.stroke();
    function tx(hh){return X0+(X1-X0)*hh/24}
    function yT(T){return Y0-(Y0-Y1)*Math.max(0,Math.min(1,T/30))}
    function yR(r){return Y0-(Y0-Y1)*Math.max(0,Math.min(1,r/100))}
    function rrH(hh){return WX7.rh(WX7.dayT(hh,false),12)}
    function ln(fn,col,dash){c.save();c.strokeStyle=col;c.lineWidth=4;if(dash)c.setLineDash(dash);c.beginPath();for(var hh=0;hh<=24;hh+=.25){var x=tx(hh),y=fn(hh);if(hh)c.lineTo(x,y);else c.moveTo(x,y)}c.stroke();c.restore()}
    ln(function(hh){return yT(WX7.dayT(hh,false))},'#ffb067');
    ln(function(hh){return yR(rrH(hh))},'#64aaff',[12,7]);
    /* 시간축 마커: 0시 → 24시 */
    var P=8.4,u=(t%P)/P,hh=u*24,x=tx(hh),Tm=WX7.dayT(hh,false),Rm=rrH(hh),yt=yT(Tm),yr=yR(Rm);
    c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2;c.setLineDash([4,6]);c.beginPath();c.moveTo(x,Y1-4);c.lineTo(x,Y0);c.stroke();c.setLineDash([]);
    dot(c,x,yt,8,'#ffb067');dot(c,x,yr,8,'#64aaff');
    /* 반비례: 기온이 오르는 낮(6~15시)엔 기온 ↑·습도 ↓, 밤에는 그 반대 */
    var rising=hh>=6&&hh<=15,ax=Math.min(X1-4,Math.max(X0+4,x+(rising?18:-18)));
    arrow(c,ax,yt+(rising?16:-16),ax,yt+(rising?4:-4),'#ffb067',3);
    arrow(c,ax,yr+(rising?-16:16),ax,yr+(rising?-4:4),'#64aaff',3);
    /* 라벨은 서로 떨어진 자리에: 기온은 한낮 꼭대기 위, 상대 습도는 새벽 꼭대기 아래 */
    function lbl(s,lx,ly,col,px){c.font='800 '+px+'px Pretendard Variable, system-ui';c.textAlign='center';c.textBaseline='alphabetic';c.lineWidth=5;c.strokeStyle='rgba(12,24,36,.9)';c.strokeText(s,lx,ly);c.fillStyle=col;c.fillText(s,lx,ly)}
    lbl('기온',tx(15)+2,yT(WX7.dayT(15,false))-19,'#ffb067',17);
    lbl('상대 습도',tx(6),yR(rrH(6))+38,'#64aaff',17);
    label(c,'수증기량 그대로, 기온 ↑ → 습도 ↓',w/2,28,'#ffd60a',17,'center',900);
    label(c,'지금 '+Math.floor(hh)+'시',X0,Y0+28,'#e5e5ea',15,'left',700);
    label(c,'하루(예시)',X1,Y0+28,'#c8d2dc',15,'right',600)}
];
}catch(e){console.error(e)}
runScenes();
