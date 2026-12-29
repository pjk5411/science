/* 물질의 상태 변화 7차시 「열 방출」 · 장면 그림과 실험 연결
   실험: st7-core.js 의 ST7.createCool (로르산 식히기) · ST7.createCurve (냉각 곡선 읽기) · ST7.createSort (열 출입 분류). 개념·정리는 ST3.stateCloud · ST4.phaseCloud · ST7.curveCloud
   과학 약속: 입자는 36개 그대로. 열을 방출하는 변화(응고·액화·기체→고체 승화) 동안 배열이 규칙적으로 바뀌며 내놓는 열이 나가는 열을 채워 온도가 일정하다. 다 변하면 온도가 다시 내려간다.
   같은 온도에서 입자의 평균 빠르기는 같다 → 굳는 동안 「움직일 수 있는 범위」만 줄어든다.
   결과(온도 숫자·그래프)는 시험관을 공기 중에 건 뒤에만. 도입·표지에는 온도 숫자·그래프·열 방출 표시·얼음 속 정답 단서를 그리지 않는다. 과장은 화면에 밝힌다. 분자·비열·열량 계산·녹는점·어는점·과냉각 용어는 쓰지 않는다.
   이 차시에서 다루지 않음: 열 이용 사례(8차시).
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
bindLab('sc-cool','#coolCv','#coolLog','#coolRe',function(){return ST7.createCool()});
bindLab('sc-ccurve','#ccurveCv','#ccurveLog','#ccurveRe',function(){return ST7.createCurve()});
bindLab('sc-hsort','#hsortCv','#hsortLog','#hsortRe',function(){return ST7.createSort()});
}catch(e){console.error(e)}

try{
var TAU2=6.2832;
function cl7(v,a,b){return Math.max(a,Math.min(b,v))}
/* ---------- 과수원 그림 ---------- */
var ORANGES=[[-62,-92],[34,-120],[78,-60],[-20,-40],[-92,-30],[44,-18],[6,-150],[-52,-148]];
/* 오렌지 나무 (x,y 는 줄기 아래) · ice: 얼음 껍질 두께 0~1 */
function tree7(c,x,y,s,ice){
  c.fillStyle='#5a3d28';c.fillRect(x-9*s,y-90*s,18*s,90*s);
  c.fillStyle='#2f7d3e';c.beginPath();c.ellipse(x,y-150*s,118*s,92*s,0,0,TAU2);c.fill();
  c.fillStyle='#3d9650';c.beginPath();c.ellipse(x-24*s,y-168*s,76*s,56*s,0,0,TAU2);c.fill();
  ORANGES.forEach(function(o){var ox=x+o[0]*s,oy=y-150*s+o[1]*s*.55+8*s,r=17*s;
    if(ice>0.02){c.fillStyle='rgba(205,235,255,'+(.35+.5*ice)+')';c.beginPath();c.arc(ox,oy,r+6*s*ice,0,TAU2);c.fill();}
    var g=c.createRadialGradient(ox-r*.35,oy-r*.4,r*.15,ox,oy,r);g.addColorStop(0,'#ffc766');g.addColorStop(1,'#f08a0a');c.fillStyle=g;c.beginPath();c.arc(ox,oy,r,0,TAU2);c.fill();
    if(ice>0.02){c.strokeStyle='rgba(235,248,255,.95)';c.lineWidth=2.5*s;c.beginPath();c.arc(ox,oy,r+6*s*ice,0,TAU2);c.stroke()}});
}
/* 스프링클러 (x,y 바닥 · 물줄기는 위로 퍼짐) */
function sprinkler7(c,x,y,s,t,on){
  c.fillStyle='#6b7380';c.fillRect(x-4*s,y-70*s,8*s,70*s);c.fillStyle='#8a929e';rr(c,x-12*s,y-80*s,24*s,14*s,4*s);c.fill();
  if(!on)return;
  for(var i=0;i<14;i++){var a=-Math.PI/2+((i%7)-3)*.28,ph=((t*1.3+i*.17)%1),R=(150+((i*31)%60))*s,px=x+Math.cos(a)*R*ph*1.1,py=y-80*s+Math.sin(a)*R*ph+ph*ph*R*.9;
    c.fillStyle='rgba(150,205,255,'+(.9-ph*.5)+')';c.beginPath();c.arc(px,py,3.6*s,0,TAU2);c.fill()}
}
function night7(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#08111f');g.addColorStop(1,'#13233a');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var i=0;i<26;i++){var x=(((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*100))/100*W,y=(((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*46))/100*H;c.globalAlpha=.35+.5*Math.abs(Math.sin(t*1.2+i));c.fillStyle='#fff';c.beginPath();c.arc(x,y,1.8+(i%3)*.5,0,TAU2);c.fill()}
  c.globalAlpha=1;c.fillStyle='#e9eef7';c.beginPath();c.arc(W*.82,H*.14,H*.045,0,TAU2);c.fill();
  c.fillStyle='#1c2c24';c.fillRect(0,H*.82,W,H*.18);
}
function frost7(c,W,H,t,n){for(var i=0;i<n;i++){var a=(Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1),b=(Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1),x=a*W,y=(H*(((t*.04+b)%1)));c.globalAlpha=.25+.45*Math.abs(Math.sin(t*1.7+i));c.fillStyle='#dff1ff';c.beginPath();c.arc(x,y,2+(i%3),0,TAU2);c.fill()}c.globalAlpha=1}

/* ---------- 도입 · 한파의 과수원 (온도 숫자·열 표시 없음) ---------- */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0,ice=0;
  function draw(t){now=t;c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();
    night7(c,W,H,t);frost7(c,W,H,t,st<2?26:10);
    var on=st>=2;ice=st>=3?cl7((t%14)/5,0,1):0;
    tree7(c,300,640,1.18,ice);tree7(c,830,650,1.0,ice);
    sprinkler7(c,560,672,1.1,t,on);
    if(st>=2&&st<3)tag(c,'나무에 물을 뿌려요',560,120,'#ffd60a',32);
    if(st>=3&&st<4)tag(c,'오렌지가 얼음에 감싸여요',560,120,'#7cf29a',32);
    if(st>=4)tag(c,'물이 얼 때 열은 어떻게 될까?',560,120,'#ffd60a',34);
    label(c,'시간은 빠르게 보여 줘요',W-20,H-14,'rgba(255,255,255,.55)',20,'right',600);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();

/* ---------- 개념 · 열 방출 · 배열 · 냉각 곡선 · 주위 온도 ---------- */
(function(){
  var cv=$('#concCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,lt=0,st=0,t=0,M=null;
  var BX=[{x:30,k:'gas',n:'기체',col:'#7cf29a'},{x:420,k:'liquid',n:'액체',col:'#ffd60a'},{x:810,k:'solid',n:'고체',col:'#9fd3ff'}],BW=280,BY=84,BH=250;
  var CC=ST7.curveCloud({x0:100,y0:470,w:860,h:180});
  function make(){M=BX.map(function(b){return ST3.stateCloud({x0:b.x+8,y0:BY+8,x1:b.x+BW-8,y1:BY+BH-8},b.k)})}
  make();
  function frame(x,w,nm,col){c.strokeStyle='rgba(220,235,255,.85)';c.lineWidth=6;c.beginPath();c.moveTo(x,BY-6);c.lineTo(x,BY+BH);c.lineTo(x+w,BY+BH);c.lineTo(x+w,BY-6);c.stroke();label(c,nm,x+w/2,BY-26,col,38,'center',900)}
  function relArrow(x0,x1,y,nm){arrow(c,x0,y,x1,y,'#ff6a4a',8);label(c,nm,(x0+x1)/2,y-22,'#ff9f6a',24,'center',900);label(c,'열 방출',(x0+x1)/2,y+44,'#ff6a4a',22,'center',900)}
  function draw(){c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    if(st<=2){
      BX.forEach(function(b,i){c.fillStyle='rgba(150,170,190,.07)';rr(c,b.x,BY,BW,BH,14);c.fill();
        if(b.k==='liquid'){c.fillStyle='rgba(70,150,230,.16)';c.fillRect(b.x+4,M[i].top,BW-8,BY+BH-4-M[i].top)}
        M[i].draw(c);frame(b.x,BW,b.n,b.col)});
      relArrow(BX[0].x+BW+8,BX[1].x-8,BY+BH/2,'액화');relArrow(BX[1].x+BW+8,BX[2].x-8,BY+BH/2,'응고');
      if(st===1){label(c,'기체에서 고체로 바로 변하는 승화도 열을 방출해요',W/2,400,'#ff9f6a',32,'center',900);label(c,'열을 방출하는 변화 : 응고 · 액화 · 기체→고체 승화',W/2,460,'#e8eef6',30,'center',800)}
      if(st===2){[['매우 불규칙한 배열','#7cf29a'],['불규칙한 배열','#ffd60a'],['규칙적 배열','#9fd3ff']].forEach(function(q,i){label(c,q[0],BX[i].x+BW/2,BY+BH+44,q[1],26,'center',900)});
        label(c,'열을 방출하면 배열이 규칙적으로 바뀌어요',W/2,470,'#bf5af2',29,'center',900);label(c,'움직일 수 있는 범위가 줄어요',W/2,516,'#bf5af2',29,'center',900);label(c,'입자의 수·크기는 그대로예요 (36개)',W/2,566,'#e8eef6',26,'center',700)}
    }
    if(st===3){var ds=(t%9)/9;label(c,'냉각 곡선 : 시간에 따른 온도를 나타낸 그래프',W/2,60,'#e8eef6',28,'center',800);
      label(c,'온도',100,452,'#aeb8c6',20,'left',700);label(c,'시간',970,690,'#aeb8c6',20,'right',700);
      CC.draw(c,null,{labels:true,hi:[1,3],fs:24});
      label(c,'열을 방출하는데도 온도가 일정한 구간',W/2,740,'#ffd60a',27,'center',900);
      label(c,'배열이 바뀌며 내놓는 열이 나가는 열을 채워요',W/2,120,'#e8eef6',26,'center',700)}
    if(st>=4){
      var rise=(t%6)/6;
      label(c,'열을 방출하면 주위가 따뜻해져요',W/2,70,'#ff9f6a',32,'center',900);
      /* 왼쪽 : 방출 / 오른쪽 : 흡수 */
      [[160,'열 방출','#ff6a4a',1],[640,'열 흡수','#7ab8ff',-1]].forEach(function(q){var x=q[0];
        c.fillStyle='rgba(150,170,190,.1)';rr(c,x,130,300,250,14);c.fill();c.strokeStyle='rgba(220,235,255,.8)';c.lineWidth=5;rr(c,x,130,300,250,14);c.stroke();
        label(c,q[1]+(q[3]>0?'':''),x+150,190,q[2],34,'center',900);
        label(c,q[3]>0?'응고 · 액화':'융해 · 기화',x+150,240,'#e8eef6',28,'center',800);
        label(c,q[3]>0?'배열이 규칙적으로':'배열이 불규칙하게',x+150,290,'#bf5af2',25,'center',800);
        arrow(c,q[3]>0?x+310:x+310+120,q[3]>0?255:255,q[3]>0?x+420:x+310,255,q[2],8);
        label(c,q[3]>0?'열 나감':'열 들어옴',x+(q[3]>0?365:370),q[3]>0?226:226,q[2],24,'center',900);
        var by=410,bh=170,fill=q[3]>0?(.35+.45*rise):(.8-.45*rise);
        c.fillStyle='rgba(255,255,255,.12)';rr(c,x+120,by,60,bh,28);c.fill();c.fillStyle=q[2];var hh=bh*fill;rr(c,x+120,by+bh-hh,60,hh,28);c.fill();
        label(c,'주위의 온도',x+150,by+bh+44,'#e8eef6',26,'center',800);
        label(c,q[3]>0?'▲ 높아져요':'▼ 낮아져요',x+150,by+bh+86,q[2],30,'center',900)});
      label(c,'막대는 모형이고, 변하는 정도는 과장했어요',W-20,H-12,'rgba(255,255,255,.5)',17,'right',600)}
    if(st<3&&st<=2)label(c,'입자 크기·기체의 듬성한 정도는 과장했어요',W-20,H-12,'rgba(255,255,255,.5)',17,'right',600)}
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;t+=dt;M.forEach(function(m){m.step(dt)});draw();rf=requestAnimationFrame(lp)}
  draw();reg('sc-conc',{enter:function(){lt=0;make();cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw()}});
})();

/* ---------- 표지: 한파가 온 밤의 과수원, 스프링클러가 나무에 물을 뿌림 (숫자·그래프·온도계·열 표시 없음) ---------- */
COVER=function(c,W,H,t){
  night7(c,W,H,t);frost7(c,W,H,t,40);
  tree7(c,980,930,2.3,0);tree7(c,1500,950,1.7,0);
  sprinkler7(c,1760,980,2.6,t,true);
  var sh=c.createLinearGradient(0,0,W*.62,0);sh.addColorStop(0,'rgba(8,12,20,.78)');sh.addColorStop(1,'rgba(8,12,20,0)');c.fillStyle=sh;c.fillRect(0,0,W*.62,H);
};

/* ---------- 정리 카드 ---------- */
var EP=[null,null,null],ET4=[0,0,0];
function endCloud(i,w,h,sp){if(!EP[i]){EP[i]=ST4.phaseCloud({x0:12,y0:62,x1:w-12,y1:h-10,sp:sp},'gas')}return EP[i]}
function endDt(i,t){var dt=Math.min(.05,Math.max(0,t-ET4[i]));ET4[i]=t;return dt}
var KN={solid:'고체',liquid:'액체',gas:'기체'};
function endBox(c,w,h){c.strokeStyle='rgba(220,235,255,.7)';c.lineWidth=4;c.beginPath();c.moveTo(12,58);c.lineTo(12,h-6);c.lineTo(w-12,h-6);c.lineTo(w-12,58);c.stroke()}
var ECC=null;
END=[
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var m=endCloud(0,w,h);
   var ph=Math.floor(t/3.6)%3,k=['gas','liquid','solid'][ph];m.setState(k);m.step(endDt(0,t));m.draw(c);endBox(c,w,h);
   label(c,KN[k],w*.2,36,k==='solid'?'#9fd3ff':k==='liquid'?'#ffd60a':'#7cf29a',Math.round(w*.05),'center',900);
   if(ph>0){var a=.55+.45*Math.sin(t*4);c.globalAlpha=a;label(c,'열 방출 ▶',w*.66,36,'#ff6a4a',Math.round(w*.05),'center',900);c.globalAlpha=1}
   else label(c,'열을 방출하면?',w*.66,36,'#ff6a4a',Math.round(w*.045),'center',900)},
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var m=endCloud(1,w,h,46);
   var ph=Math.floor(t/4.2)%2,k=ph?'solid':'liquid';m.setState(k);m.step(endDt(1,t));m.draw(c);c.fillStyle='#0c1824';c.fillRect(w-86,62,74,h-70);endBox(c,w,h);
   /* 온도 막대는 변하지 않음 */
   c.fillStyle='rgba(255,255,255,.14)';rr(c,w-70,70,26,h-130,12);c.fill();c.fillStyle='#ff9f0a';rr(c,w-70,70+(h-130)*.45,26,(h-130)*.55,12);c.fill();
   label(c,'온도',w-57,h-40,'#ff9f0a',Math.round(w*.032),'center',900);
   label(c,'온도 일정 · 배열은 규칙적으로',w*.46,36,'#ffd60a',Math.round(w*.04),'center',900)},
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');
   var rise=(t%6)/6;
   label(c,'열을 방출하면 주위의 온도는 ▲',w*.5,40,'#ff9f6a',Math.round(w*.045),'center',900);
   var x=w*.18,bw=w*.3;c.fillStyle='rgba(150,170,190,.12)';rr(c,x,70,bw,h-110,14);c.fill();c.strokeStyle='rgba(220,235,255,.8)';c.lineWidth=4;rr(c,x,70,bw,h-110,14);c.stroke();
   label(c,'열 방출',x+bw/2,h*.42,'#ff6a4a',Math.round(w*.05),'center',900);label(c,'응고 · 액화',x+bw/2,h*.6,'#e8eef6',Math.round(w*.04),'center',800);
   var a=.5+.5*Math.sin(t*4);c.globalAlpha=a;arrow(c,x+bw+8,h*.5,x+bw+w*.14,h*.5,'#ff6a4a',8);c.globalAlpha=1;
   var bx=w*.78,bh=h-170,fill=.35+.45*rise;c.fillStyle='rgba(255,255,255,.12)';rr(c,bx,80,w*.1,bh,24);c.fill();c.fillStyle='#ff6a4a';var hh=bh*fill;rr(c,bx,80+bh-hh,w*.1,hh,24);c.fill();
   label(c,'주위의 온도',bx+w*.05,h-24,'#e8eef6',Math.round(w*.032),'center',800)}
];
window.END_ENTER=function(){EP=[null,null,null];ET4=[0,0,0];ECC=null};
}catch(e){console.error(e)}
runScenes();
