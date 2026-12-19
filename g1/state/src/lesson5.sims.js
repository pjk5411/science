/* 물질의 상태 변화 5차시 「질량과 부피」 · 장면 그림과 실험 연결
   실험: st5-core.js 의 ST5.createDry (드라이아이스 실험) · ST5.createVol (질량·부피 기록). 개념·정리는 ST3.stateCloud · ST4.phaseCloud (같은 입자 모형)
   과학 약속: 상태가 변해도 입자의 종류·수(36개)·크기·색은 그대로 → 질량 그대로. 부피는 입자 사이의 거리·배열 때문에 변함. 물은 예외(얼음이 더 큼).
   결과(저울 숫자·부피)는 봉지에 넣거나 시료를 옮긴 뒤에만. 도입·표지에는 숫자·봉지 부풂·부피 화살표를 그리지 않고, 흰 김(작은 물방울)을 기체로 그리지 않는다. 크기·듬성함·시간은 과장(화면에 밝힘). 분자라는 말은 쓰지 않는다.
   이 차시에서 다루지 않음: 열 출입·온도 곡선(6·7차시), 분자, 밀도 계산, 부력 정량.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make,onStep){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  /* 캔버스를 줄인 만큼 그림 속 글자(30px 이하)는 ×1.28 */
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.28):n)+'px'}))}});
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);
    core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:26px;line-height:1.3;margin-top:3px;padding:4px 12px;border-radius:10px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);log.scrollTop=log.scrollHeight});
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
bindLab('sc-dry','#dryCv','#dryLog','#dryRe',function(){return ST5.createDry()});
bindLab('sc-vol','#volCv','#volLog','#volRe',function(){return ST5.createVol()});
}catch(e){console.error(e)}

try{
var TAU2=6.2832;
/* 드라이아이스 조각 */
function ice5(c,x,y,s){if(s<3)return;c.save();
  c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(x+4,y+s*.52,s*.65,s*.12,0,0,TAU2);c.fill();
  var g=c.createLinearGradient(x-s/2,y-s/2,x+s/2,y+s/2);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#b9d7ee');
  c.fillStyle=g;rr(c,x-s/2,y-s/2,s,s,s*.14);c.fill();
  c.fillStyle='rgba(255,255,255,.55)';rr(c,x-s/2+s*.08,y-s/2+s*.08,s*.5,s*.18,s*.08);c.fill();
  c.strokeStyle='rgba(120,160,200,.75)';c.lineWidth=3;rr(c,x-s/2,y-s/2,s,s,s*.14);c.stroke();c.restore()}
/* 저울 (숫자 없음) */
function scale5(c,x,y,w){
  c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(x,y+86,w*.58,16,0,0,TAU2);c.fill();
  c.fillStyle='#c9ced6';rr(c,x-w*.42,y,w*.84,16,8);c.fill();
  var g=c.createLinearGradient(0,y+16,0,y+84);g.addColorStop(0,'#8d949f');g.addColorStop(1,'#5d636d');c.fillStyle=g;rr(c,x-w*.5,y+16,w,68,16);c.fill();
  c.fillStyle='#0c1410';rr(c,x-w*.36,y+28,w*.5,44,8);c.fill()}

/* ---------- 도입 · 쟁반 위 드라이아이스 (숫자 없음 · 점점 작아짐 · 흰 김은 기체로 그리지 않음) ---------- */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  function draw(t){now=t;c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#16202e');g.addColorStop(1,'#0d1520');c.fillStyle=g;c.fillRect(0,0,W,H);
    c.fillStyle='#232b39';c.fillRect(0,660,W,100);
    c.fillStyle='#7b8594';c.beginPath();c.ellipse(560,560,300,50,0,0,TAU2);c.fill();c.fillStyle='#9aa4b3';c.beginPath();c.ellipse(560,548,280,40,0,0,TAU2);c.fill();
    if(st<4){var u=(t%14)/14,s=190*Math.cbrt(Math.max(.02,1-u));ice5(c,560,548-s/2,s);
      if(st>=2)tag(c,'작아지다가 보이지 않아요',560,300,'#9fd3ff',30);
      if(st>=3)tag(c,'어디로 갔을까? 무게는?',560,230,'#ffd60a',32)}
    else{
      c.fillStyle='rgba(210,235,255,.12)';c.strokeStyle='rgba(230,245,255,.9)';c.lineWidth=5;
      c.beginPath();c.moveTo(430,560);c.bezierCurveTo(400,430,430,330,520,290);c.lineTo(600,290);c.bezierCurveTo(690,330,720,430,690,560);c.closePath();c.fill();c.stroke();
      c.strokeStyle='#ffd60a';c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(520,286);c.lineTo(600,286);c.stroke();
      ice5(c,560,520,110);
      tag(c,'입구를 꽉 막은 비닐봉지',560,230,'#ffd60a',30)}
    label(c,'시간은 빠르게 보여 줘요',W-20,H-14,'rgba(255,255,255,.55)',20,'right',600);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();

/* ---------- 개념 · 세 상태의 부피와 입자 사이의 거리 ---------- */
(function(){
  var cv=$('#concCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,lt=0,st=0,M=null,WM=null;
  var BX=[{x:30,k:'solid',n:'고체',col:'#9fd3ff',v:27},{x:425,k:'liquid',n:'액체',col:'#ffd60a',v:30},{x:820,k:'gas',n:'기체',col:'#7cf29a',v:100}],BW=270,BY=130,BH=300;
  var WB=[{x:200,k:'solid',n:'얼음',col:'#9fd3ff',v:33,sp:46},{x:650,k:'liquid',n:'물',col:'#ffd60a',v:30,sp:36}],WW=270;
  function make(){M=BX.map(function(b){var m=ST3.stateCloud({x0:b.x+8,y0:BY+8,x1:b.x+BW-8,y1:BY+BH-8},b.k);m.track();return m});
    WM=WB.map(function(b){return ST4.phaseCloud({x0:b.x+8,y0:BY+8,x1:b.x+WW-8,y1:BY+BH-8,sp:b.sp},b.k)})}
  make();
  function vbar(x,y,w,v,col){c.fillStyle='rgba(255,255,255,.1)';rr(c,x,y,w,22,8);c.fill();c.fillStyle=col;rr(c,x,y,Math.max(24,w*v/100),22,8);c.fill()}
  function frame(x,w,col,nm){c.strokeStyle='rgba(220,235,255,.85)';c.lineWidth=6;c.beginPath();c.moveTo(x,BY-6);c.lineTo(x,BY+BH);c.lineTo(x+w,BY+BH);c.lineTo(x+w,BY-6);c.stroke();label(c,nm,x+w/2,BY-26,col,38,'center',900)}
  function draw(){c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    var by=BY+BH+36;
    if(st<4){
      BX.forEach(function(b,i){
        c.fillStyle='rgba(150,170,190,.07)';rr(c,b.x,BY,BW,BH,14);c.fill();
        if(b.k==='liquid'){c.fillStyle='rgba(70,150,230,.16)';c.fillRect(b.x+4,M[i].top,BW-8,BY+BH-4-M[i].top)}
        M[i].draw(c);frame(b.x,BW,b.col,b.n);
        if(st===1)tag(c,'입자 36개 · 질량 같음',b.x+BW/2,by+10,'#ffd60a',26);
        if(st>=2){vbar(b.x,by-10,BW,b.v,b.col);label(c,'부피 '+b.v+'칸',b.x+BW/2,by+52,b.col,28,'center',800)}});
      var y1=by+112;
      if(st===1)label(c,'입자의 수·크기가 같으니 질량(과 성질)은 그대로예요',W/2,y1+30,'#ffd60a',30,'center',800);
      if(st===2){arrow(c,BX[0].x+BW+10,BY+BH/2,BX[1].x-10,BY+BH/2,'#7cf29a',6);arrow(c,BX[1].x+BW+10,BY+BH/2,BX[2].x-10,BY+BH/2,'#7cf29a',6);label(c,'융해 · 기화 : 거리가 멀어져 부피 ▲ 커져요',W/2,y1+30,'#7cf29a',32,'center',900)}
      if(st===3){arrow(c,BX[1].x-10,BY+BH/2+30,BX[0].x+BW+10,BY+BH/2+30,'#8fd3ff',6);arrow(c,BX[2].x-10,BY+BH/2+30,BX[1].x+BW+10,BY+BH/2+30,'#8fd3ff',6);label(c,'응고 · 액화 : 거리가 가까워져 부피 ▼ 작아져요',W/2,y1+30,'#8fd3ff',32,'center',900)}
    }else{
      WB.forEach(function(b,i){
        c.fillStyle='rgba(150,170,190,.07)';rr(c,b.x,BY,WW,BH,14);c.fill();
        WM[i].draw(c);frame(b.x,WW,b.col,b.n);
        vbar(b.x,by-10,WW,b.v*2.5,b.col);label(c,'부피 '+b.v+'칸',b.x+WW/2,by+52,b.col,28,'center',800)});
      label(c,'물은 예외 : 얼음이 물보다 부피가 커요',W/2,by+130,'#ffb4a8',34,'center',900);
      label(c,'입자 수·크기는 같고, 얼음은 빈 곳이 많은 구조로 늘어서요',W/2,by+176,'#ffb4a8',24,'center',700)}
    label(c,'부피 눈금과 입자 크기, 기체의 듬성한 정도는 과장했어요',W-20,H-12,'rgba(255,255,255,.5)',18,'right',600)}
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;for(var i=0;i<3;i++)M[i].step(dt);WM.forEach(function(m){m.step(dt)});draw();rf=requestAnimationFrame(lp)}
  draw();reg('sc-conc',{enter:function(){lt=0;make();cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw()}});
})();

/* ---------- 표지: 저울 위에서 드라이아이스가 작아짐 (숫자·봉지·부풂 없음, 흰 김은 그리지 않음) ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#101a28');g.addColorStop(1,'#1e2c40');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.fillStyle='#252e3d';c.fillRect(0,900,W,180);
  var u=(t%12)/12,s=250*Math.cbrt(Math.max(.03,1-u));
  scale5(c,1380,560,760);ice5(c,1380,560-s/2,s);
  var sh=c.createLinearGradient(0,0,W*.62,0);sh.addColorStop(0,'rgba(8,12,20,.78)');sh.addColorStop(1,'rgba(8,12,20,0)');c.fillStyle=sh;c.fillRect(0,0,W*.62,H);
};

/* ---------- 정리 카드 ---------- */
var EP=[null,null,null],ET4=[0,0,0];
function endCloud(i,w,h,sp){if(!EP[i]){EP[i]=ST4.phaseCloud({x0:12,y0:62,x1:w-12,y1:h-10,sp:sp},'solid')}return EP[i]}
function endDt(i,t){var dt=Math.min(.05,Math.max(0,t-ET4[i]));ET4[i]=t;return dt}
var KN={solid:'고체',liquid:'액체',gas:'기체'};
function endBox(c,w,h){c.strokeStyle='rgba(220,235,255,.7)';c.lineWidth=4;c.beginPath();c.moveTo(12,58);c.lineTo(12,h-6);c.lineTo(w-12,h-6);c.lineTo(w-12,58);c.stroke()}
END=[
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var m=endCloud(0,w,h);
   var k=['solid','liquid','gas','liquid'][Math.floor(t/3.6)%4];m.setState(k);m.step(endDt(0,t));m.draw(c);endBox(c,w,h);
   label(c,KN[k],w*.18,36,k==='solid'?'#9fd3ff':k==='liquid'?'#ffd60a':'#7cf29a',Math.round(w*.05),'center',900);
   label(c,'입자 '+m.count()+'개 · 질량 그대로',w*.64,36,'#ffd60a',Math.round(w*.042),'center',900)},
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var m=endCloud(1,w,h);
   var ph=Math.floor(t/3.6)%2,k=ph?'gas':'solid';m.setState(k);m.step(endDt(1,t));m.draw(c);endBox(c,w,h);
   label(c,ph?'거리 멀어짐 · 부피 ▲':'거리 가까움 · 부피 ▼',w*.5,36,ph?'#7cf29a':'#9fd3ff',Math.round(w*.048),'center',900)},
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var m=endCloud(2,w,h,40);
   var ph=Math.floor(t/3.8)%2,k=ph?'liquid':'solid';m.setState(k);m.step(endDt(2,t));m.draw(c);endBox(c,w,h);
   label(c,ph?'물 · 촘촘해서 부피 ▼':'얼음 · 빈 곳이 많아 부피 ▲',w*.5,36,ph?'#ffd60a':'#9fd3ff',Math.round(w*.043),'center',900)}
];
window.END_ENTER=function(){EP=[null,null,null];ET4=[0,0,0]};
}catch(e){console.error(e)}
runScenes();
