/* 화학 반응 8차시 「일정 성분비 법칙이 성립하는 까닭」 · 장면 그림과 실험 연결
   실험: react8-core.js 의 RX8.createScale / createWater / createCrystal / createSalt (원자·분자 그림은 react3-core.js 의 RX3) */
try{
if(window.RX8)RX8.ensure();
/* 실험 4가지: 캔버스 1120×760 에 core 를 올리고, 기록을 오른쪽에 쌓는다 */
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
bindLab('sc-scale','#scaleCv','#scaleLog','#scaleRe',function(){return RX8.createScale()});
bindLab('sc-water','#waterCv','#waterLog','#waterRe',function(){return RX8.createWater()});
bindLab('sc-crystal','#crystalCv','#crystalLog','#crystalRe',function(){return RX8.createCrystal()});
bindLab('sc-salt','#saltCv','#saltLog','#saltRe',function(){return RX8.createSalt()});
}catch(e){console.error(e)}

try{
/* ---------- 작은 그림들 ---------- */
/* 결정 조각 (k×k, 금속 me) */
function lat(c,x,y,k,me,s,ch){var d=46*s;for(var i=0;i<k;i++)for(var j=0;j<k;j++)RX8.particle(c,x+(i-(k-1)/2)*d,y+(j-(k-1)/2)*d,(i+j)%2?'O':me,s,ch)}
/* 원자 그림 SVG (확인 문제용) */
var SV_EL={H:[15,'#e6edf5','#1d2a38'],O:[21,'#e25b50','#ffffff'],N:[19,'#4a7fe0','#ffffff']};
function svA(el,x,y,s){var e=SV_EL[el],r=e[0]*s;return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+e[1]+'" stroke="rgba(0,0,0,.3)"/><text x="'+x+'" y="'+(y+r*.38)+'" text-anchor="middle" font-size="'+Math.round(r*1.05)+'" font-weight="800" fill="'+e[2]+'">'+el+'</text>'}
function svM(f,x,y,s){var g=RX3.GEO[f];return g.map(function(p){return svA(p[0],x+p[1]*s,y+p[2]*s,s)}).join('')}

/* 도입 · 7차시 구리 가열 결과: 양이 다른 세 시료, 질량비는 모두 4 : 1 (예로 든 값) */
(function(){
  var cv=$('#whyCv');if(!cv)return;var W=1180,H=760,c=hiDPI(cv,W,H),rf=0,t0=0;
  var D=[[0.4,0.1,2],[0.8,0.2,4],[1.2,0.3,6]];
  function draw(t){
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1a2230');g.addColorStop(1,'#10151d');c.fillStyle=g;c.fillRect(0,0,W,H);
    label(c,'구리를 가열해 만든 산화 구리(Ⅱ)',W/2,64,'#f5f5f7',34,'center',800);
    D.forEach(function(r,i){var x=200+i*390,y=330,k=.5+i*.32;
      /* 검은 가루 더미 (크기만 다름) */
      var hw=95*k+40,hh=hw*.62;c.fillStyle='#2b2b2e';c.beginPath();c.ellipse(x,y+70,hw,hh,0,Math.PI,0);c.fill();
      for(var q=0;q<70;q++){var a=q*2.4,rq=Math.sqrt(q/70)*(hw-10);dot(c,x+Math.cos(a)*rq,y+66-Math.abs(Math.sin(a))*rq*.58,4.5,'#46464b')}
      rr(c,x-hw-16,y+70,2*hw+32,10,5,'#8e9aa8');
      rr(c,x-150,y+110,300,170,16,'rgba(255,255,255,.07)');
      label(c,'구리 '+r[0].toFixed(1)+' g',x,y+158,'#f6c39c',34,'center',700);
      label(c,'산소 '+r[1].toFixed(1)+' g',x,y+204,'#ff9f96',34,'center',700);
      var on=Math.sin(t*1.6-i*.7)>-.2;
      label(c,'4 : 1',x,y+258,on?'#ffd60a':'rgba(255,214,10,.55)',44,'center',900)});
    label(c,'?',W/2,660,'#ffd60a',90,'center',900);
    label(c,'예로 든 값',W-24,740,'#c8c0b0',20,'right',600);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-why',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 개념 · 물 분자 1개, 2개, 3개 */
(function(){
  var cv=$('#lawCv');if(!cv)return;var W=1640,H=170,c=cv.getContext('2d'),d=rxD(cv);cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);
  function draw(){c.clearRect(0,0,W,H);rr(c,0,0,W,H,16,'#0c1824');
    var col=[560,920,1330];label(c,'물 분자',240,100,'#cfe0f1',32,'center',800);
    [1,2,3].forEach(function(n,i){for(var k=0;k<n;k++)RX3.drawMol(c,'H2O',col[i]+(k-(n-1)/2)*110,92,1.5,0);label(c,n+'개',col[i],160,'#9fb3c8',22)})}
  draw();
})();

/* 확인 문제 그림 · 수소 분자 5개 + 산소 분자 2개 */
(function(){var sv=$('#sv-water');if(!sv)return;var h='<rect x="0" y="0" width="1240" height="160" rx="18" fill="#1c2733"/>';
  for(var i=0;i<5;i++)h+=svM('H2',110+i*120,80,1.5);
  h+='<text x="720" y="96" text-anchor="middle" font-size="48" font-weight="800" fill="#ffd60a">+</text>';
  for(var j=0;j<2;j++)h+=svM('O2',880+j*190,80,1.5);
  h+='<text x="370" y="150" text-anchor="middle" font-size="24" fill="#a1a1a8">수소 분자 5개</text><text x="975" y="150" text-anchor="middle" font-size="24" fill="#a1a1a8">산소 분자 2개</text>';
  sv.innerHTML=h})();
/* 확인 문제 그림 · 하이드라진 분자 */
(function(){var sv=$('#sv-hydra');if(!sv)return;var h='<rect x="0" y="0" width="1240" height="170" rx="18" fill="#1c2733"/>';
  h+=svM('N2H4',300,85,1.7);
  h+='<text x="760" y="74" text-anchor="middle" font-size="32" font-weight="700" fill="#f5f5f7">질소 원자 2개 · 수소 원자 4개</text>';
  h+='<text x="760" y="126" text-anchor="middle" font-size="30" font-weight="700" fill="#ffd60a">질소 원자 1개의 질량 = 수소 원자 1개의 14배</text>';
  sv.innerHTML=h})();

/* 표지 모션: 떠다니는 물 분자와 산화 구리(Ⅱ) 조각 (숫자 없음) */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b1422');g.addColorStop(.7,'#14202f');g.addColorStop(1,'#1c1a20');c.fillStyle=g;c.fillRect(0,0,W,H);
  var gl=c.createRadialGradient(1300,360,30,1300,360,620);gl.addColorStop(0,'rgba(110,170,240,.22)');gl.addColorStop(1,'rgba(110,170,240,0)');c.fillStyle=gl;c.fillRect(700,0,1220,1080);
  /* 물 분자: 오른쪽 위에서 천천히 돈다 (제목과 질문 칸을 가리지 않게) */
  for(var i=0;i<7;i++){var a=t*.22+i*2*Math.PI/7,x=1200+Math.cos(a)*300,y=330+Math.sin(a)*190;RX3.drawMol(c,'H2O',x,y,1.5,Math.sin(t*.5+i)*.5)}
  /* 산화 구리(Ⅱ) 알갱이: 규칙 배열 */
  lat(c,1660,560,4,'Cu',1.0,false);
  sparkles(c,W,H,t,22,'#ffe9c0',.3);
};

/* 정리 카드 */
END=[
  /* ① 원자마다 질량이 다르다: 산소 원자 1개와 수소 원자 16개가 수평 (생각 실험) */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var px=w/2,py=190,L=170,wob=Math.sin(t*2)*Math.exp(-(t%6)*1.2)*.05,ca=Math.cos(wob),sa=Math.sin(wob);
    c.fillStyle='#8e9aa8';c.beginPath();c.moveTo(px-14,252);c.lineTo(px+14,252);c.lineTo(px+4,py);c.lineTo(px-4,py);c.closePath();c.fill();
    c.save();c.translate(px,py);c.rotate(wob);rr(c,-L-30,-5,2*L+60,10,5,'#cfd6de');c.restore();
    var lx=px-L*ca,ly=py-L*sa,rx=px+L*ca,ry=py+L*sa;
    [[lx,ly],[rx,ry]].forEach(function(p){c.fillStyle='#9aa3ad';c.fillRect(p[0]-3,p[1]-26,6,26);rr(c,p[0]-80,p[1]-34,160,9,4,'#cfd6de')});
    RX3.atom(c,lx,ly-52,'O',.9);
    for(var i=0;i<16;i++){var r=Math.floor(i/6),k=i%6,n=Math.min(6,16-r*6);RX3.atom(c,rx+(k-(n-1)/2)*24,ry-48-r*21,'H',.8)}
    label(c,'산소 원자 1개',lx,ly+30,'#9fb3c8',20);label(c,'수소 원자 16개',rx,ry+30,'#9fb3c8',20);
    label(c,'원자는 종류마다 질량이 달라요',w/2,40,'#f5f5f7',24,'center',800);label(c,'생각 실험',w/2,290,'#ffd08a',18)},
  /* ② 일정한 개수비: 물 분자 수가 늘어도 H : O = 2 : 1 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var n=1+Math.floor((t/1.6)%4);
    for(var i=0;i<n;i++)RX3.drawMol(c,'H2O',w/2+(i-(n-1)/2)*92,150,1.25,0);
    label(c,'물 분자 '+n+'개',w/2,60,'#f5f5f7',26,'center',800);
    label(c,'H '+2*n+' : O '+n+' = 2 : 1',w/2,232,'#cfe0f1',24);
    label(c,'질량비 1 : 8 그대로',w/2,276,'#ffd60a',24,'center',800)},
  /* ③ 화합물은 화학식으로, 혼합물은 아님 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');
    lat(c,w*.27,140,4,'Cu',.75,false);label(c,'CuO',w*.27,262,'#ffd60a',30,'center',800);
    var x=w*.73;rr(c,x-112,66,224,150,14,'rgba(120,180,240,.18)');
    var SL=[[-70,105],[0,105],[70,105],[-70,175],[0,175],[70,175]],ns=1+Math.floor((t/1.4)%2),salt=ns===1?[5]:[2,5];
    SL.forEach(function(p,i){if(salt.indexOf(i)>=0)rr(c,x+p[0]-12,p[1]-12,24,24,4,'#f4f6f8');else if(i<6)RX3.drawMol(c,'H2O',x+p[0],p[1]+Math.sin(t+i)*3,.62,Math.sin(t*.6+i)*.4)});
    label(c,'소금물: 화학식 없음',x,262,'#cfe0f1',24,'center',700)}
];
}catch(e){console.error(e)}
runScenes();
