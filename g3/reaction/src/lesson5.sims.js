/* 화학 반응 5차시 「화학 반응에서 보존되는 질량 (1)」 · 장면 그림과 실험 연결
   실험: react5-core.js 의 RX5.createPpt / createEgg / createNeut */
try{
/* 실험 3가지: 캔버스 1120×760 에 core 를 올리고, 기록을 오른쪽에 쌓는다 */
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return;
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
  /* 처음으로: 실험만 처음 상태로. 기록은 남겨서 앞 시도와 비교한다 (지우기는 [기록 지우기]만) */
  $(reId).addEventListener('click',function(){core.reset();if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);log.scrollTop=log.scrollHeight}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  core.draw(c);
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
}
bindLab('sc-ppt','#pptCv','#pptLog','#pptRe',function(){return RX5.createPpt()});
bindLab('sc-egg','#eggCv','#eggLog','#eggRe',function(){return RX5.createEgg()});
bindLab('sc-neut','#neutCv','#neutLog','#neutRe',function(){return RX5.createNeut()});
}catch(e){console.error(e)}

try{
/* ---------- 작은 그림들 ---------- */
function hsh(i,k){var h=Math.sin(i*127.1+k*311.7)*43758.5453;return h-Math.floor(h)}
function sm(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
function g1(v){return (Math.round(v*10+1e-6)/10).toFixed(1)}
/* 저울 위 증발 접시 (가운데 x, 접시 윗면 y) */
function dish(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);
  c.fillStyle='#e9e4da';c.beginPath();c.moveTo(-90,-46);c.quadraticCurveTo(0,30,90,-46);c.lineTo(78,-46);c.quadraticCurveTo(0,14,-78,-46);c.closePath();c.fill();
  c.fillStyle='#cfc8bb';c.beginPath();c.ellipse(0,-46,90,12,0,0,6.2832);c.fill();c.fillStyle='#bfb6a6';c.beginPath();c.ellipse(0,-46,78,8,0,0,6.2832);c.fill();
  rr(c,-30,-12,60,12,5,'#d8d2c6');c.restore()}
/* 불꽃 (x, 바닥 y, 크기 k 0~1) */
function flame(c,x,y,k,t,s){if(k<=.02)return;s=s||1;for(var i=0;i<3;i++){var h=(70-i*18)*k*s,w=(26-i*7)*k*s,sw=Math.sin(t*9+i*2)*6*k*s;
  c.fillStyle=['rgba(255,120,40,.75)','rgba(255,190,60,.85)','rgba(255,245,190,.9)'][i];c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x-w*.8+sw*.3,y-h*.6,x+sw,y-h);c.quadraticCurveTo(x+w*.8+sw*.3,y-h*.6,x+w,y);c.closePath();c.fill()}}
/* 연기 (x, y 에서 위로) */
function smoke(c,x,y,k,t,s){if(k<=.02)return;s=s||1;for(var i=0;i<6;i++){var p=(t*.35+i/6)%1;c.globalAlpha=(1-p)*.32*k;dot(c,x+Math.sin(t+i*1.7)*20*s+p*24*s,y-p*170*s,(10+p*26)*s,'#bfc3c8')}c.globalAlpha=1}
/* 종이 (u: 0=처음 ~ 1=재만 남음) */
function paper(c,x,y,u,t,s){s=s||1;c.save();c.translate(x,y);c.scale(s,s);
  var w=120*(1-u*.75),h=16;
  if(u<1){c.fillStyle='#f4efe2';c.beginPath();c.moveTo(-w/2,-50);c.lineTo(w/2,-56);c.lineTo(w/2-6,-50-h);c.lineTo(-w/2+8,-48-h);c.closePath();c.fill();
    c.fillStyle='rgba(40,30,20,.75)';c.fillRect(w/2-14,-58-h*.5,14,h*.9)}
  for(var i=0;i<Math.round(14*u);i++){var ax=(hsh(i,1)-.5)*110,ay=-50-hsh(i,2)*8;c.fillStyle=i%3?'#5c5a57':'#8a8885';c.beginPath();c.ellipse(ax,ay,5+hsh(i,3)*6,3,hsh(i,4)*3,0,6.2832);c.fill()}
  c.restore();
  return [x+(w/2-8)*s,y-60*s]}
/* 강철 솜 (u: 0=은회색 ~ 1=검게 변함) */
function wool(c,x,y,u,t,s){s=s||1;c.save();c.translate(x,y);c.scale(s,s);
  var r=Math.round(170-u*110),g=Math.round(176-u*120),b=Math.round(184-u*126);c.strokeStyle='rgb('+r+','+g+','+b+')';c.lineWidth=2;
  for(var i=0;i<46;i++){var a=hsh(i,5)*6.28,rx=38+hsh(i,6)*24,ry=14+hsh(i,7)*12;c.beginPath();c.ellipse((hsh(i,8)-.5)*40,-74+(hsh(i,9)-.5)*20,rx,ry,a,0,6.2832);c.stroke()}
  if(u>0&&u<1){for(var j=0;j<18;j++){var q=(t*1.2+j/18)%1;if(q<u){c.globalAlpha=.4+.6*Math.abs(Math.sin(t*7+j));dot(c,(hsh(j,11)-.5)*90,-74+(hsh(j,12)-.5)*36,3.2,'#ffb347')}}c.globalAlpha=1}
  c.restore()}

/* 도입 · 저울 위 종이와 강철 솜 (14초마다 되풀이) */
(function(){
  var cv=$('#burnCv');if(!cv)return;var W=1180,H=760,c=hiDPI(cv,W,H),rf=0,t0=0;
  function draw(t){
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1a2230');g.addColorStop(1,'#10151d');c.fillStyle=g;c.fillRect(0,0,W,H);
    var by=640,py=470;c.fillStyle='#3a3128';c.fillRect(0,by,W,H-by);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(0,by,W,3);
    var p=t%14,u=sm((p-2)/8);
    var pa=3.0-2.6*u,wo=5.0+0.3*u;
    RX5.balance(c,50,540,py,by,g1(pa),true);RX5.balance(c,640,1130,py,by,g1(wo),true);
    dish(c,295,py-4,1);dish(c,885,py-4,1);
    var fp=paper(c,295,py-4,u,t,1);
    var burnK=p>2&&p<10?Math.min(1,(p-2)/1)*(1-sm((p-8.6)/1.4)):0;
    smoke(c,fp[0],fp[1]-30,burnK,t,1);flame(c,fp[0],fp[1],burnK,t,1);
    wool(c,885,py-4,u,t,1);
    var wk=p>2&&p<10?(1-sm((p-8.6)/1.4))*.55:0;flame(c,885,py-92,wk,t,.8);
    tag(c,'종이',295,62,'#f5f5f7',26);tag(c,'강철 솜',885,62,'#f5f5f7',26);
    var done=t>9.6;
    [[295,'3.0 g','0.4 g','줄어들었어요','#9fd2ff'],[885,'5.0 g','5.3 g','늘어났어요','#ffd08a']].forEach(function(m){
      rr(c,m[0]-260,92,520,done?128:66,14,'rgba(255,255,255,.08)');
      label(c,'태우기 전 '+m[1]+(done?'  →  후 '+m[2]:''),m[0],138,'#f5f5f7',34,'center',800);
      if(done)label(c,m[3],m[0],196,m[4],38,'center',800)});
    label(c,'불꽃과 연기는 모형 · 숫자는 예로 든 값',W-24,740,'#c8c0b0',20,'right',600);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-burn',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 개념 · 열린 병: 반응 전 질량 = 반응 후 저울 + 빠져나간 이산화 탄소 */
(function(){
  var cv=$('#lawCv');if(!cv)return;var W=1640,H=300,c=cv.getContext('2d'),d=rxD(cv);cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);
  var rf=0,t0=0;
  function panel(x,w,title,val,col){rr(c,x,40,w,200,18,'rgba(255,255,255,.06)');label(c,title,x+w/2,86,'#9fb3c8',30);label(c,val,x+w/2,206,col,64,'center',800)}
  function draw(t){
    c.clearRect(0,0,W,H);rr(c,0,0,W,H,16,'#0c1824');
    panel(60,440,'반응 전 전체 질량','70.7 g','#f5f5f7');
    label(c,'=',560,180,'#ffd60a',72,'center',800);
    panel(620,440,'반응 후 저울 숫자','70.5 g','#f5f5f7');
    label(c,'+',1120,180,'#ffd60a',72,'center',800);
    rr(c,1180,40,400,200,18,'rgba(255,255,255,.06)');label(c,'빠져나간 이산화 탄소',1380,86,'#9fb3c8',30);
    for(var i=0;i<5;i++){var q=(t*.18+i/5)%1;c.globalAlpha=Math.min(1,q*4,(1-q)*4);RX5.co2(c,1220+q*320,130+Math.sin(t*1.5+i)*6,Math.sin(t*.8+i)*.5,1)}c.globalAlpha=1;
    label(c,'0.2 g',1380,206,'#ffd08a',64,'center',800);
    label(c,'예: 열린 병에서 달걀 껍데기와 염산이 반응할 때',W/2,284,'#7f93a8',24);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-law',{enter:function(){cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 표지 모션: 저울 위에서 타는 종이와 강철 솜. 저울 숫자는 가려 둔다 (답 단서 없음) */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c1220');g.addColorStop(.7,'#1c2232');g.addColorStop(1,'#2a2018');c.fillStyle=g;c.fillRect(0,0,W,H);
  var gl=c.createRadialGradient(1450,420,40,1450,420,620);gl.addColorStop(0,'rgba(255,170,80,.28)');gl.addColorStop(1,'rgba(255,170,80,0)');c.fillStyle=gl;c.fillRect(700,0,1220,1080);
  var by=720,py=560;c.fillStyle='#3a3128';c.fillRect(0,by,W,H-by);
  c.save();c.translate(0,0);
  RX5.balance(c,1000,1420,py,by,'--.-',true);RX5.balance(c,1480,1900,py,by,'--.-',true);
  dish(c,1210,py-4,1.1);dish(c,1690,py-4,1.1);
  var fp=paper(c,1210,py-4,.35+.1*Math.sin(t*.3),t,1.1);smoke(c,fp[0],fp[1]-30,.9,t,1.2);flame(c,fp[0],fp[1],.9,t,1.2);
  wool(c,1690,py-4,.45,t,1.1);flame(c,1690,py-100,.45,t,.9);
  c.restore();
  sparkles(c,W,H,t,26,'#ffe9c0',.3);
};

/* 정리 카드 */
END=[
  /* ① 앙금: 저울에서 재기 → 한 병 들어 붓기 → 빈 병도 다시 올려 재기 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var p=t%11,S=.62;c.save();c.scale(S,S);var W=w/S;
    var lift=sm((p-2.5)/1),pour=sm((p-3.6)/2),back=sm((p-6)/1.2),up=lift*(1-back),done=p>7.3;
    var ax=280+(457-280)*up,ay=282+(170-282)*up,ang=100*sm((p-3.2)/.5)*(1-sm((p-5.6)/.4))*Math.PI/180;
    var val=p<2.6||done?'59.6':g1(29.8+6.7*pour);
    RX5.balance(c,110,690,350,468,val,true);
    function bottle(x,y,a,lv,yellow,cloud){c.save();c.translate(x,y);c.rotate(a);
      c.save();c.beginPath();c.roundRect(-41,-38,82,96,9);c.clip();c.rotate(-a);
      if(lv>0.01){var top=58-96*lv;c.fillStyle=yellow?'rgba(245,214,90,.7)':'rgba(190,220,255,.45)';c.fillRect(-120,top,240,240);
        if(yellow)for(var i=0;i<26*cloud;i++)dot(c,-34+((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*68),top+8+((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*Math.max(8,52-top)),3,'#e9b81c')}
      c.restore();c.strokeStyle='rgba(220,240,255,.9)';c.lineWidth=3.5;
      c.beginPath();c.roundRect(-45,-42,90,104,12);c.stroke();c.beginPath();c.roundRect(-24,-62,48,20,5);c.stroke();c.restore()}
    bottle(520,282,0,.4+.4*pour,pour>.05,pour);
    bottle(ax,ay,ang,.4*(1-pour),false,0);
    if(pour>0&&pour<1&&ang>1.4){c.strokeStyle='rgba(190,220,255,.8)';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(ax+61,ay+11);c.quadraticCurveTo(522,ay+14,520,252);c.stroke()}
    if(up<.05){label(c,done?'빈 병':'아이오딘화 칼륨',270,200,'#f5f5f7',30);label(c,done?'노란색 앙금':'질산 은',530,200,done?'#ffe08a':'#f5f5f7',30)}
    label(c,p<2.5?'① 반응 전 질량 재기':p<6?'② 한 병에 붓기':done?'③ 빈 병도 올려 다시 재기':'③ 빈 병도 저울에',W/2,48,'#9fb3c8',36);
    if(done)label(c,'반응 전 59.6 g = 반응 후 59.6 g',W/2,102,'#ffd60a',36,'center',800);
    c.restore()},
  /* ② 기체: 닫힌 병은 병 안에서만 움직이고, 열린 병은 입구로 빠져나간다 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');
    function tri(v){v=v%2;return v<1?v:2-v}
    [[w*.27,true,'70.7 g'],[w*.73,false,'70.5 g']].forEach(function(b){var x=b[0];
      c.beginPath();c.moveTo(x-26,70);c.lineTo(x-26,86);c.quadraticCurveTo(x-56,90,x-56,110);c.lineTo(x-56,218);c.quadraticCurveTo(x-56,232,x-42,232);c.lineTo(x+42,232);c.quadraticCurveTo(x+56,232,x+56,218);c.lineTo(x+56,110);c.quadraticCurveTo(x+56,90,x+26,86);c.lineTo(x+26,70);
      c.fillStyle='rgba(220,235,250,.12)';c.fill();c.strokeStyle='rgba(220,235,250,.75)';c.lineWidth=2.5;c.stroke();
      for(var k=0;k<5;k++){var ix=x-27+54*tri(t*(.35+.08*k)+hsh(k,1)*2),iy=118+90*tri(t*(.42+.07*k)+hsh(k,2)*2);
        if(!b[1]&&k<3){var q=(t/6+k/3)%1;
          if(q<.35){ix=x-27+54*tri(t*.4+k*.7);iy=208-96*sm(q/.35)}
          else if(q<.55){var u=sm((q-.35)/.2);ix=(x-27+54*tri(t*.4+k*.7))*(1-u)+x*u;iy=112-22*u}
          else if(q<.8){var v=(q-.55)/.25;ix=x+Math.sin(v*4+k)*5;iy=90-40*v;c.globalAlpha=1-v*v}
          else continue}
        RX5.co2(c,ix,iy,Math.sin(t*.7+k*2)*(iy<112?.15:1),.8);c.globalAlpha=1}
      if(b[1])rr(c,x-32,54,64,20,6,'#5b8def');
      rr(c,x-60,234,120,8,4,'#cfd6de');rr(c,x-58,246,116,34,8,'#1f2a1f');label(c,b[2],x,272,'#c8ffb0',24,'center',800);
      label(c,b[1]?'닫힌 병: 같다':'열린 병: 준다',x,28,b[1]?'#cfe0f1':'#ffd08a',22)});},
  /* ③ 질량 보존 법칙: 반응 전 = 반응 후 (수평 저울) */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var wob=Math.sin(t*2)*Math.exp(-(t%6)*1.2)*.08;
    c.save();c.translate(w/2,150);c.fillStyle='#8e9aa8';c.beginPath();c.moveTo(-14,90);c.lineTo(14,90);c.lineTo(4,0);c.lineTo(-4,0);c.closePath();c.fill();
    c.rotate(wob);rr(c,-190,-6,380,12,6,'#cfd6de');
    [-170,170].forEach(function(x,i){c.strokeStyle='#9aa3ad';c.lineWidth=2;c.beginPath();c.moveTo(x,0);c.lineTo(x-40,60);c.moveTo(x,0);c.lineTo(x+40,60);c.stroke();rr(c,x-56,58,112,10,5,'#cfd6de');
      rr(c,x-44,14,88,42,10,i?'rgba(255,214,120,.85)':'rgba(140,200,255,.85)');label(c,i?'반응 후':'반응 전',x,43,'#0c1824',22,'center',800)});
    c.restore();dot(c,w/2,150,7,'#ffd60a');
    label(c,'반응 전 전체 질량 = 반응 후 전체 질량',w/2,40,'#f5f5f7',22);
    label(c,'질량 보존 법칙',w/2,284,'#ffd60a',30,'center',800)}
];
}catch(e){console.error(e)}
runScenes();
