/* 날씨와 기후 변화 4차시 「지구 온난화와 환경 재난」 · 장면 그림과 실험 연결
   실험: wx4-core.js 의 WX4.createTrend (공개 자료 추세선 긋기) · WX4.createGreenhouse (온실 기체를 더하면) · WX4.createDisaster (환경 재난 잇기)
   과학 약속: 태양에서 들어오는 에너지는 그대로다. 온실 기체가 늘면 대기가 지표로 되돌려 보내는 에너지가 늘어 지표가 더 데워지고,
   더 높은 온도에서 다시 복사 평형(들어옴 = 나감)을 이룬다 = 지구 온난화. 온실 효과 자체는 필요한 현상이다.
   온실 효과를 「유리 뚜껑에 갇힌 열」로 그리지 않는다. 크기·빠르기 과장은 화면에 밝힌다.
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
bindLab('sc-trend','#trendCv','#trendLog','#trendRe',function(){return WX4.createTrend()});
bindLab('sc-gh','#ghCv','#ghLog','#ghRe',function(){return WX4.createGreenhouse()});
bindLab('sc-dis','#disCv','#disLog','#disRe',function(){return WX4.createDisaster()});
}catch(e){console.error(e)}

try{
function sm(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
function cloud(c,x,y,k,col){c.save();c.translate(x,y);c.scale(k,k);c.fillStyle=col||'#f2f5f8';c.beginPath();c.arc(-40,8,30,0,6.283);c.arc(0,-8,40,0,6.283);c.arc(42,6,30,0,6.283);c.arc(0,16,32,0,6.283);c.fill();c.restore()}
/* 지구 (대륙은 단순한 모양) */
function globe(c,x,y,r,t){c.save();c.beginPath();c.arc(x,y,r,0,6.283);c.clip();c.fillStyle='#2b6cb0';c.fillRect(x-r,y-r,2*r,2*r);
  c.fillStyle='#3f8f4a';var o=(t*8)%(2*r);[[-.5,-.3,.35,.25],[.3,-.1,.3,.4],[-.1,.45,.4,.2],[.8,.5,.25,.2]].forEach(function(a){for(var k=-1;k<=1;k++){c.beginPath();c.ellipse(x+a[0]*r+o+k*2*r,y+a[1]*r,a[2]*r,a[3]*r,.3,0,6.283);c.fill()}});
  c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.ellipse(x,y-r*.95,r*.5,r*.14,0,0,6.283);c.fill();c.restore();
  c.strokeStyle='rgba(150,210,255,.55)';c.lineWidth=10;c.beginPath();c.arc(x,y,r+8,0,6.283);c.stroke()}
/* 온도계 */
function thermo(c,x,y,h,u,col){rr(c,x-12,y-h,24,h,12,'#2a3440');rr(c,x-8,y-h*u,16,h*u,8,col);dot(c,x,y+10,20,col)}

/* 도입 · 날씨(우리 동네 하루)와 기후(지구 전체 1년 평균) */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1180,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function draw(t){
    c.fillStyle='#0a1320';c.fillRect(0,0,W,H);
    /* 왼쪽: 우리 동네 오늘 */
    var on1=st===1,on2=st===2;
    rr(c,30,30,540,700,24,on1?'#1d3550':'#131e2b');
    label(c,'오늘 우리 동네',300,90,'#f5f5f7',34,'center',900);
    var g=c.createLinearGradient(0,120,0,560);g.addColorStop(0,'#5b8fc9');g.addColorStop(1,'#cfe6f7');c.fillStyle=g;c.fillRect(60,120,480,440);
    cloud(c,200+Math.sin(t*.4)*20,200,1);cloud(c,420+Math.sin(t*.3+1)*20,260,.8,'#e8edf2');
    for(var i=0;i<40;i++){var a=(Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1),b=((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)+t*.12)%1;dot(c,70+a*460,130+b*420,3,'#ffffff')}
    c.fillStyle='#e9f0f5';c.fillRect(60,520,480,40);
    thermo(c,480,470,200,.25+.05*Math.sin(t),'#64d2ff');
    label(c,'눈이 오는 추운 날',300,620,'#c8e6ff',30,'center',800);
    label(c,'짧은 기간 · 한 지역 = 날씨',300,680,'#f5f5f7',28,'center',800);
    /* 오른쪽: 지구 전체 1년 평균 */
    rr(c,610,30,540,700,24,on2?'#1d3550':'#131e2b');
    label(c,'지구 전체 · 1년 평균',880,90,'#f5f5f7',34,'center',900);
    globe(c,880,330,170,t);
    for(var m=0;m<12;m++){var ang=-1.57+m*.5236,px=880+Math.cos(ang)*215,py=330+Math.sin(ang)*215;dot(c,px,py,7,(Math.floor(t*2)%12)===m?'#FFD60A':'rgba(255,255,255,.35)')}
    label(c,'열두 달',880,560,'#a1a9b3',24,'center',700);
    label(c,'오랜 기간 · 넓은 지역 = 기후',880,680,'#f5f5f7',28,'center',800);
    if(st>=3){c.globalAlpha=.85+.15*Math.sin(t*3);tag(c,'온실 효과 덕분에 따뜻한 지구',880,620,'#ffb067',24);c.globalAlpha=1}
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(0)}});
})();

/* 표지 모션: 빙하 끝이 갈라져 바다로 떨어짐 (원인·화살표·숫자 없음) */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#7fb4dd');g.addColorStop(.55,'#d6ecf8');g.addColorStop(.55,'#1d5d86');g.addColorStop(1,'#0b2a44');c.fillStyle=g;c.fillRect(0,0,W,H);
  /* 먼 산 */
  c.fillStyle='#b9d3e6';c.beginPath();c.moveTo(900,594);c.lineTo(1100,430);c.lineTo(1260,520);c.lineTo(1420,400);c.lineTo(1640,560);c.lineTo(1920,470);c.lineTo(1920,594);c.fill();
  /* 빙하 본체 */
  c.fillStyle='#eef7fd';c.beginPath();c.moveTo(1920,380);c.lineTo(1380,420);c.lineTo(1300,470);c.lineTo(1250,520);c.lineTo(1240,640);c.lineTo(1920,640);c.closePath();c.fill();
  c.fillStyle='#bfe0f3';c.beginPath();c.moveTo(1240,594);c.lineTo(1250,520);c.lineTo(1300,470);c.lineTo(1310,594);c.fill();
  c.strokeStyle='rgba(110,170,210,.6)';c.lineWidth=3;for(var i=0;i<6;i++){c.beginPath();c.moveTo(1330+i*90,440-i*4);c.lineTo(1320+i*90,594);c.stroke()}
  /* 갈라져 떨어지는 조각: 8초 주기 */
  var u=(t%8)/8,cr=sm(u/.3),fall=sm((u-.3)/.35),ang=fall*.9,dy=fall*150,sink=sm((u-.65)/.35);
  if(u<.3){c.strokeStyle='#5f9bc4';c.lineWidth=4;c.beginPath();c.moveTo(1300,470);c.lineTo(1300+cr*6,470+cr*124);c.stroke()}
  c.save();c.globalAlpha=1-sink*.9;c.translate(1250,594+dy*.2);c.rotate(-ang);c.translate(-1250,-594);
  c.fillStyle='#e3f2fb';c.beginPath();c.moveTo(1300,470);c.lineTo(1250,520);c.lineTo(1240,640);c.lineTo(1300,640);c.closePath();c.fill();c.restore();
  if(u>.5){var sp=sm((u-.5)/.25);c.globalAlpha=(1-sp)*.9;for(var k=0;k<14;k++){var a=-3+k*.2;dot(c,1180+Math.cos(a)*sp*160,594+Math.sin(a)*sp*90-sp*30,6,'#ffffff')}c.globalAlpha=1}
  /* 물결 */
  c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=3;for(var j=0;j<6;j++){c.beginPath();for(var x=0;x<=1240;x+=20){var y=640+j*70+Math.sin(x*.01+t*1.2+j)*6;if(x)c.lineTo(x,y);else c.moveTo(x,y)}c.stroke()}
  /* 떠 있는 작은 얼음 */
  for(k=0;k<3;k++){var bx=(300+k*320+t*14)%1240,by=660+k*90;c.fillStyle='#e8f4fb';c.beginPath();c.moveTo(bx-50,by);c.lineTo(bx-30,by-24);c.lineTo(bx+40,by-18);c.lineTo(bx+56,by);c.closePath();c.fill()}
};

/* 정리 카드 */
END=[
  /* ① 온실 기체 증가 → 온실 효과 강화 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');c.fillStyle='rgba(140,200,255,.16)';c.fillRect(16,70,w-32,90);
    label(c,'대기',w-30,98,'#c8e6ff',18,'right',800);c.fillStyle='#4a6b2e';c.fillRect(16,236,w-32,48);
    rr(c,60,186,60,50,4,'#6f7782');rr(c,98,150,16,40,2,'#8a929c');
    var n=4+Math.floor((t*.8)%6);for(var i=0;i<n;i++){var x=190+((i*73)%260),y=92+((i*37)%50)+Math.sin(t*2+i)*5;dot(c,x-12,y,7,'#e5484d');dot(c,x+12,y,7,'#e5484d');dot(c,x,y,9,'#6b7480')}
    var w2=4+n*1.4;arrow(c,330,232,330,166,'#ff9f43',10);arrow(c,400,166,400,232,'#ff6b4a',w2);
    label(c,'되돌아오는 에너지 ↑',w-26,268,'#ffd0c2',18,'right',800)},
  /* ② 태양 그대로 · 더 높은 온도에서 다시 복사 평형 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');
    var u=(t*.25)%1,T=sm(u/.6);
    arrow(c,84,40,84,150,'#FFD60A',12);label(c,'들어옴 그대로',84,180,'#FFD60A',18,'center',800);
    var out=12-6*(1-T)*(u<.6?1:0);arrow(c,212,150,212,40,'#ff9f43',Math.max(5,out));label(c,'나감',212,180,'#ffb067',18,'center',800);
    c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=2;c.beginPath();c.moveTo(240,40);c.lineTo(240,250);c.lineTo(470,250);c.stroke();
    c.strokeStyle='#ff6b4a';c.lineWidth=4;c.beginPath();for(var k=0;k<=40;k++){var x=240+k*5.6,v=k<10?0:sm((k-10)/22);var yy=220-v*130;if(x>240+u*230)break;if(k)c.lineTo(x,yy);else c.moveTo(x,yy)}c.stroke();
    label(c,'시간 →',470,276,'#a1a9b3',16,'right',700);label(c,'온도',250,32,'#a1a9b3',16,'left',700);
    if(u>.6)tag(c,'다시 들어옴 = 나감',355,70,'#30d158',18)},
  /* ③ 환경 재난 네 가지 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var N=['기상 이변','해수면 상승','생태계 변화','질병 확산'],P=[[120,70],[w-120,70],[120,230],[w-120,230]];
    dot(c,w/2,150,52,'#c2412b');label(c,'기온',w/2,138,'#fff',20,'center',900);label(c,'상승',w/2,176,'#fff',20,'center',900);
    for(var i=0;i<4;i++){var on=(t*1.2)%4>=i;c.strokeStyle=on?'#FFD60A':'rgba(255,255,255,.2)';c.lineWidth=4;c.beginPath();c.moveTo(w/2,150);c.lineTo(P[i][0],P[i][1]);c.stroke();rr(c,P[i][0]-96,P[i][1]-26,192,48,12,on?'#3a3210':'#1c2733');label(c,N[i],P[i][0],P[i][1]+8,'#fff',20,'center',800)}}
];
}catch(e){console.error(e)}
runScenes();
