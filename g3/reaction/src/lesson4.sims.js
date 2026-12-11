/* 화학 반응 4차시 「화학 반응식으로 알 수 있는 것」 · 장면 그림과 실험 연결
   실험: 반응식 만들기는 react3-core.js 의 RX3.createAmm, 모형 만들기·다르게 해 보기는 react4-core.js 의 RX4 */
try{
/* 실험 3가지: 캔버스 1120×760 에 같은 core 를 올리고, 기록을 오른쪽에 쌓는다 */
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=Math.min(2,window.devicePixelRatio||1)*1.25;c.setTransform(d,0,0,d,0,0);
  /* 캔버스를 .80으로 줄인 만큼 그림 속 글자(30px 이하)는 ×1.32 (pt 로 쓴 첨자는 그대로) */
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
bindLab('sc-amm','#ammCv','#ammLog','#ammRe',function(){return RX3.createAmm()});
bindLab('sc-model','#modelCv','#modelLog','#modelRe',function(){return RX4.createModel()});
bindLab('sc-ratio','#ratioCv','#ratioLog','#ratioRe',function(){return RX4.createRatio()});
}catch(e){console.error(e)}

try{
/* ---------- 작은 그림들 ---------- */
function hsh(i,k){var h=Math.sin(i*127.1+k*311.7)*43758.5453;return h-Math.floor(h)}
function sm(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
/* 밀밭 (x0~x1, 땅 높이 gy). 이삭이 바람에 살짝 흔들린다 */
function wheat(c,x0,x1,gy,t,s){
  s=s||1;var g=c.createLinearGradient(0,gy-40*s,0,gy+200);g.addColorStop(0,'#8a6a1e');g.addColorStop(1,'#4a3a12');c.fillStyle=g;c.fillRect(x0,gy,x1-x0,400);
  for(var row=0;row<3;row++){var yb=gy+row*34*s,k=1-row*.18;
    for(var x=x0+((row*17)%30);x<x1;x+=22*s*k){var sway=Math.sin(t*1.4+x*.02+row)*6*s*k,h=(70+hsh(x,row)*26)*s*k;
      c.strokeStyle='rgba(214,176,74,'+(.7+row*.1)+')';c.lineWidth=2.4*s*k;c.beginPath();c.moveTo(x,yb);c.quadraticCurveTo(x+sway*.4,yb-h*.6,x+sway,yb-h);c.stroke();
      c.fillStyle=row===2?'#f2c94c':'#e0b441';for(var q=0;q<5;q++){c.beginPath();c.ellipse(x+sway+(q%2?3:-3)*s*k,yb-h-q*6*s*k,3.2*s*k,5.2*s*k,(q%2?.5:-.5),0,6.2832);c.fill()}}}
}
/* 비료 공장: x = 왼쪽 아래, gy = 땅. 둥근 탱크와 굴뚝, 관 */
function factory(c,x,gy,s,t,lab){
  c.save();c.translate(x,gy);c.scale(s,s);
  rr(c,0,-170,220,170,10,'#5b6676');for(var w=0;w<3;w++)rr(c,22+w*66,-140,44,40,6,'rgba(255,214,120,.35)');rr(c,80,-60,60,60,6,'#3d4552');
  rr(c,150,-250,34,90,6,'#6d7888');for(var k=0;k<3;k++){var p=(t*.25+k/3)%1;c.globalAlpha=(1-p)*.35;dot(c,167+p*30,-262-p*70,12+p*18,'#cfd6de')}c.globalAlpha=1;
  rr(c,240,-112,170,112,56,'#c9d3de');rr(c,240,-112,170,30,28,'rgba(255,255,255,.35)');rr(c,220,-60,24,12,4,'#8e9aa8');
  c.restore();
  if(lab)tag(c,'암모니아 탱크',x+325*s,gy-128*s,'#cfe6ff',22);
}
function sky(c,W,H){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#14304e');g.addColorStop(.7,'#2c4f6e');g.addColorStop(1,'#46607a');c.fillStyle=g;c.fillRect(0,0,W,H)}

/* 도입 · 밀밭과 비료 공장 */
(function(){
  var cv=$('#farmCv');if(!cv)return;var W=1180,H=760,c=hiDPI(cv,W,H),rf=0,t0=0;
  function draw(t){
    sky(c,W,H);dot(c,1040,110,46,'rgba(255,224,150,.85)');
    factory(c,660,520,1.15,t,true);
    wheat(c,0,W,560,t,1.1);
    /* 공장 위 공기 속 질소 분자, 따로 만든 수소 분자 (원료) */
    for(var i=0;i<7;i++){var a=t*.3+i,ox=600+(i%4)*130+Math.sin(a)*16,oy=110+Math.floor(i/4)*90+hsh(i,3)*30+Math.cos(a*1.3)*8;RX3.drawMol(c,i<4?'N2':'H2',ox,oy,1.15,Math.sin(a)*.6)}
    tag(c,'질소 분자 · 수소 분자 (원료)',800,64,'#f5f5f7',22);
    tag(c,'밀밭',140,600,'#ffe08a',24);
    label(c,'입자는 크게 그린 모형',W-24,740,'#e8e0c8',22,'right',600);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(1);reg('sc-farm',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 개념 · 반응식 아래 모형: 질소 분자 1개, 수소 분자 3개, 암모니아 분자 2개 + 계수의 비 = 입자 수의 비 */
(function(){
  var cv=$('#readCv');if(!cv)return;var W=1640,H=330,c=cv.getContext('2d'),d=Math.min(2,window.devicePixelRatio||1)*1.25;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);
  var X=[300,640,1180],rf=0,t0=0;
  function draw(t){
    c.clearRect(0,0,W,H);rr(c,0,0,W,H,16,'#0c1824');
    var ew=RX3.eqW(c,['N2','H2'],['NH3'],[1,3,2],56);RX3.drawEq(c,['N2','H2'],['NH3'],[1,3,2],W/2-ew/2,70,56,'#f5f5f7');
    label(c,'반응물',470,120,'#9fb3c8',26);label(c,'생성물',X[2],120,'#9fb3c8',26);
    c.strokeStyle='rgba(255,255,255,.18)';c.setLineDash([8,8]);c.lineWidth=2;c.beginPath();c.moveTo(900,96);c.lineTo(900,230);c.stroke();c.setLineDash([]);
    RX3.drawMol(c,'N2',X[0],178,1.3,0);
    for(var i=0;i<3;i++)RX3.drawMol(c,'H2',X[1]-110+i*110,178,1.3,0);
    for(var j=0;j<2;j++)RX3.drawMol(c,'NH3',X[2]-90+j*180,176,1.3,0);
    label(c,'분자 1개',X[0],250,'#cfe0f1',26);label(c,'분자 3개',X[1],250,'#cfe0f1',26);label(c,'분자 2개',X[2],250,'#cfe0f1',26);
    label(c,'계수의 비   1  :  3  :  2   =   입자 수의 비   1  :  3  :  2',W/2-40,298,'#ffd60a',34);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-read',{enter:function(){cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 표지 모션: 저녁 노을 아래 밀밭과 비료 공장, 떠다니는 질소·수소 분자 (재배열 장면은 넣지 않는다) */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c1a30');g.addColorStop(.55,'#3a3550');g.addColorStop(.8,'#8a5a3a');g.addColorStop(1,'#3a2a18');c.fillStyle=g;c.fillRect(0,0,W,H);
  var gl=c.createRadialGradient(1500,640,40,1500,640,700);gl.addColorStop(0,'rgba(255,190,110,.35)');gl.addColorStop(1,'rgba(255,190,110,0)');c.fillStyle=gl;c.fillRect(700,0,1220,1080);
  factory(c,1180,760,1.6,t,false);
  wheat(c,0,W,790,t,1.7);
  for(var i=0;i<10;i++){var a=t*.25+i*1.7,mx=1000+(i%5)*175+Math.sin(a)*30,my=140+Math.floor(i/5)*120+hsh(i,4)*60+Math.cos(a*1.2)*16;RX3.drawMol(c,i%3===0?'H2':'N2',mx,my,1.5,Math.sin(a)*.7)}
  sparkles(c,W,H,t,30,'#ffe9c0',.3);
};

/* 정리 카드 */
END=[
  /* ① 반응식으로 아는 것: 반응물·생성물 종류, 분자 1·3·2 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var p=t%9;
    var ew=RX3.eqW(c,['N2','H2'],['NH3'],[1,3,2],34);RX3.drawEq(c,['N2','H2'],['NH3'],[1,3,2],w/2-ew/2,64,34,'#f5f5f7');
    c.globalAlpha=sm(p/.8);label(c,'반응물',150,112,'#9fb3c8',22);label(c,'생성물',400,112,'#9fb3c8',22);
    c.globalAlpha=sm((p-1.5)/.8);RX3.drawMol(c,'N2',64,170,.9,0);
    c.globalAlpha=sm((p-2.5)/.8);for(var i=0;i<3;i++)RX3.drawMol(c,'H2',150+i*58,170,.9,0);
    c.globalAlpha=sm((p-3.5)/.8);RX3.drawMol(c,'NH3',352,172,.9,0);RX3.drawMol(c,'NH3',446,172,.9,0);
    c.globalAlpha=sm((p-4.5)/.8);label(c,'1  :  3  :  2',w/2,258,'#ffd60a',40);
    c.globalAlpha=1},
  /* ② 계수의 비 = 입자 수의 비: 1:3:2 → 2:6:4 → 3:9:6 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');
    var cx=[110,248,386];['N2','H2','NH3'].forEach(function(f,i){RX3.fml(c,f,cx[i],62,34,'#cfe0f1')});
    label(c,':',179,62,'#cfe0f1',34);label(c,':',317,62,'#cfe0f1',34);
    for(var r=0;r<3;r++){var u=sm((t%9-r*2)/.7),y=124+r*60;c.globalAlpha=u;var k=r+1;
      [k,3*k,2*k].forEach(function(v,i){label(c,String(v),cx[i],y,r?'#f5f5f7':'#ffd60a',40)});label(c,':',179,y,'#9fb3c8',34);label(c,':',317,y,'#9fb3c8',34);
      label(c,'×'+k,452,y-4,'#7f93a8',24)}
    c.globalAlpha=1;label(c,'몇 배로 늘려도 분자 수의 비는 1 : 3 : 2',w/2,284,'#cfe0f1',22)},
  /* ③ 원자 수는 그대로, 분자 수는 4 → 2 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var after=(t%8)>4,u=sm(((t%4))/.6);
    c.globalAlpha=u;
    if(!after){RX3.drawMol(c,'N2',90,120,1,0);for(var i=0;i<3;i++)RX3.drawMol(c,'H2',200+i*90,120,1,0);label(c,'반응 전',w/2,48,'#9fb3c8',24)}
    else{RX3.drawMol(c,'NH3',180,124,1.05,0);RX3.drawMol(c,'NH3',316,124,1.05,0);label(c,'반응 후',w/2,48,'#9fb3c8',24)}
    c.globalAlpha=1;
    label(c,after?'원자 8개 → 8개 (그대로)':'원자 8개',w/2,214,'#f5f5f7',26);
    label(c,'분자 '+(after?'4개 → 2개':'4개'),w/2,262,'#ffd60a',28)}
];
}catch(e){console.error(e)}
runScenes();
