/* 화학 반응 7차시 「일정 성분비 법칙」 · 장면 그림과 실험 연결
   실험: react7-core.js 의 RX7.createCu / createMg (구리는 가루 알갱이로만 그림, 원자 모형은 8차시) */
try{
/* 실험 2가지: 캔버스 1120×760 에 core 를 올리고, 기록을 오른쪽에 쌓는다 */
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
bindLab('sc-cu','#cuCv','#cuLog','#cuRe',function(){return RX7.createCu()});
bindLab('sc-mg','#mgCv','#mgLog','#mgRe',function(){return RX7.createMg()});
}catch(e){console.error(e)}

try{
/* AI 일러스트 PNG (assets/img): 로켓 몸통 */
var ROCKET_IMG=new Image();ROCKET_IMG.src='../../assets/img/rocket.png';
function sm(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
/* 로켓 (가운데 x, 아래 y, 크기 k, 연료·산소 탱크 눈금 f·o: 0~1) */
function rocket(c,x,y,k,f,o,fire,t){
  c.save();c.translate(x,y);c.scale(k,k);
  if(fire){for(var i=0;i<3;i++){var h=150-i*40,w=34-i*10,sw=Math.sin(t*14+i)*6;c.fillStyle=['rgba(255,120,40,.8)','rgba(255,200,80,.9)','rgba(255,250,220,.95)'][i];
    c.beginPath();c.moveTo(-w,0);c.quadraticCurveTo(-w*.6+sw,h*.6,sw,h);c.quadraticCurveTo(w*.6+sw,h*.6,w,0);c.closePath();c.fill()}}
  if(ROCKET_IMG.complete&&ROCKET_IMG.naturalWidth){
    /* 로켓 몸통 (AI PNG): 높이 660, 아래 끝 y+14 */
    var rh=660,rw=rh*ROCKET_IMG.naturalWidth/ROCKET_IMG.naturalHeight;c.drawImage(ROCKET_IMG,-rw/2,14-rh,rw,rh);
  }else{
    /* 몸통 */
    rr(c,-60,-520,120,520,24,'#e9edf2');
    c.fillStyle='#e9edf2';c.beginPath();c.moveTo(-60,-500);c.quadraticCurveTo(0,-660,60,-500);c.closePath();c.fill();
    c.fillStyle='#c7564a';c.beginPath();c.moveTo(-60,-60);c.lineTo(-110,10);c.lineTo(-60,0);c.closePath();c.fill();c.beginPath();c.moveTo(60,-60);c.lineTo(110,10);c.lineTo(60,0);c.closePath();c.fill();
    rr(c,-30,8,60,18,6,'#5b6670');
  }
  /* 탱크 두 칸: 위 산소, 아래 연료 (속이 보이게 그림) */
  [['산소',-470,o,'#7fd1ff'],['연료',-250,f,'#ffb35c']].forEach(function(p){
    rr(c,-46,p[1],92,192,16,'rgba(10,22,36,.78)');
    c.strokeStyle='rgba(220,235,250,.6)';c.lineWidth=2.5;c.beginPath();c.roundRect(-46,p[1],92,192,16);c.stroke();
    var hh=180*p[2];if(hh>1.5){rr(c,-41,p[1]+6+(180-hh),82,hh,10,p[3]);c.fillStyle='rgba(255,255,255,.28)';c.fillRect(-36,p[1]+10+(180-hh),8,Math.max(0,hh-8));}
    rr(c,-42,p[1]+80,84,42,10,'rgba(12,24,36,.88)');label(c,p[0],0,p[1]+112,'#f5f5f7',28,'center',900)});
  c.restore();
}
/* 도입 · 연료와 산소 탱크를 함께 쓰며 날아오르는 로켓 (되풀이) */
(function(){
  var cv=$('#rocketCv');if(!cv)return;var W=1180,H=760,c=hiDPI(cv,W,H),rf=0,t0=0;
  function draw(t){
    var p=t%9,g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#081022');g.addColorStop(1,'#1c2a40');c.fillStyle=g;c.fillRect(0,0,W,H);
    sparkles(c,W,H,t,40,'#dfe8ff',.2);
    var go=sm((p-2)/5),use=sm((p-2)/6),y=700-go*go*900;
    rr(c,380,700,420,60,8,'#3a3f48');
    rocket(c,590,y,.82,1-use*.92,1-use*.92,p>1.6&&p<8.6,t);
    label(c,p<2?'발사 준비':'연료와 산소를 함께 써요',W/2,60,'#9fb3c8',28);
    label(c,'탱크 속을 보이게 그렸어요',W-24,740,'#c8c0b0',20,'right',600);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-rocket',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 개념 · 구리 막대를 4칸으로 나누면 산소 막대는 늘 한 칸과 같다 */
(function(){
  var cv=$('#lawCv');if(!cv)return;var W=1640,H=250,c=cv.getContext('2d'),d=rxD(cv);cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);
  var R=[[2.0,0.5],[2.8,0.7],[4.0,1.0]],K=230,rf=0,t0=0;
  function draw(t){
    c.clearRect(0,0,W,H);rr(c,0,0,W,H,16,'#0c1824');
    R.forEach(function(r,i){var y=30+i*72,x0=250,cw=r[0]*K,ow=r[1]*K,u=sm((t-.6-i*.5)/1.2),v=sm((t-3-i*.4)/1);
      label(c,'구리 '+r[0].toFixed(1)+' g',x0-20,y+38,'#f5f5f7',28,'right',800);
      rr(c,x0,y+6,cw*u,46,8,'#c8783e');
      if(v>0){c.strokeStyle='rgba(255,255,255,'+(.8*v)+')';c.lineWidth=3;for(var k=1;k<4;k++){var xx=x0+cw*k/4;c.beginPath();c.moveTo(xx,y+6);c.lineTo(xx,y+52);c.stroke()}}
      var ox=x0+cw+30;rr(c,ox,y+6,ow*u,46,8,'#7fd1ff');
      if(v>0){c.save();c.globalAlpha=v;c.setLineDash([6,6]);c.strokeStyle='#ffd60a';c.lineWidth=2;c.beginPath();c.rect(x0+cw-cw/4,y+2,cw/4,54);c.rect(ox,y+2,ow,54);c.stroke();c.restore()}
      if(u>.98)label(c,'산소 '+r[1].toFixed(1)+' g',ox+ow+20,y+38,'#f5f5f7',28,'left',800)});
    if(t>4.5)label(c,'구리를 4칸으로 나누면 산소는 늘 1칸만큼',1620,70,'#ffd60a',26,'right',800);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-law',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 표지 모션: 발사대 위 로켓, 탱크 눈금에 물음표 (숫자 없음) */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#060b1a');g.addColorStop(.7,'#14203a');g.addColorStop(1,'#241c16');c.fillStyle=g;c.fillRect(0,0,W,H);
  sparkles(c,W,H,t,60,'#dfe8ff',.4);
  var gl=c.createRadialGradient(1420,640,40,1420,640,520);gl.addColorStop(0,'rgba(127,209,255,.18)');gl.addColorStop(1,'rgba(127,209,255,0)');c.fillStyle=gl;c.fillRect(800,0,1120,1080);
  rr(c,1200,720,440,40,8,'#3a3f48');c.fillStyle='#4a525c';c.fillRect(1560,220,24,500);
  var k=.5+.5*Math.sin(t*2.2);
  rocket(c,1420,720,.95,.25+.1*k,.25+.1*Math.sin(t*2.2+1.6),false,t);
  label(c,'?',1290,400,'#ffd60a',90,'center',900);
  for(var i=0;i<4;i++){var q=(t*.4+i/4)%1;c.globalAlpha=.4*(1-q);dot(c,1380+i*26,730-q*60,14+q*16,'#c9d3de')}c.globalAlpha=1;
};

/* 정리 카드 */
END=[
  /* ① 구리가 늘면 산소도 비례: 원점을 지나는 직선 위에 점이 하나씩 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var ox=70,oy=240,lx=380,ly=180;
    c.strokeStyle='#cfd6de';c.lineWidth=3;c.beginPath();c.moveTo(ox,oy-ly-6);c.lineTo(ox,oy);c.lineTo(ox+lx+6,oy);c.stroke();
    label(c,'구리 (g)',ox+lx-30,oy+34,'#9fb3c8',20);label(c,'산소 (g)',ox+12,oy-ly+16,'#9fb3c8',20,'left');
    var n=Math.min(5,Math.floor((t%8)/1)+1),P=[[1.2,.3],[2,.5],[2.8,.7],[3.6,.9],[4.4,1.1]];
    if(n>=3){c.save();c.setLineDash([8,6]);c.strokeStyle='rgba(255,214,10,.7)';c.lineWidth=3;c.beginPath();c.moveTo(ox,oy);c.lineTo(ox+lx,oy-ly);c.stroke();c.restore()}
    for(var i=0;i<n;i++)dot(c,ox+P[i][0]/5*lx,oy-P[i][1]/1.25*ly,8,'#ffd60a');
    label(c,'원점을 지나는 직선',w/2,32,'#f5f5f7',22,'center',800)},
  /* ② 일정 성분비 법칙: 구리 4칸 : 산소 1칸 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var u=sm(((t%7)-.5)/1.5);
    [[1,60],[1.6,150]].forEach(function(r,i){var y=r[1],cw=200*r[0]*u,x0=40;rr(c,x0,y,cw,40,6,'#c8783e');
      c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=2;for(var k=1;k<4;k++){c.beginPath();c.moveTo(x0+cw*k/4,y);c.lineTo(x0+cw*k/4,y+40);c.stroke()}
      rr(c,x0+cw+16,y,cw/4,40,6,'#7fd1ff');if(i===0&&u>.9){label(c,'구리',x0+cw/2,y+60,'#c8c0b0',18,'center',700);label(c,'산소',x0+cw+16+cw/8,y+60,'#c8c0b0',18,'center',700)}});
    label(c,'구리 : 산소 = 4 : 1',w/2,262,'#ffd60a',26,'center',800);
    label(c,'양이 달라도 같은 비',w/2,36,'#f5f5f7',22,'center',800)},
  /* ③ 화합물마다 고유한 질량비: 산화 구리(Ⅱ) 4:1, 산화 마그네슘 3:2 (막대 길이 = 질량, 원자 개수 아님) */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var u=sm(((t%7)-.5)/1.5),U=56*u,x0=40;
    [['산화 구리(Ⅱ)','구리',4,1,'#c8783e',52,'4 : 1'],['산화 마그네슘','마그네슘',3,2,'#d9dde2',160,'3 : 2']].forEach(function(r){var y=r[5];
      label(c,r[0]+' 속 질량',x0,y,'#f5f5f7',22,'left',800);
      rr(c,x0,y+14,U*r[2],40,6,r[4]);rr(c,x0+U*r[2]+8,y+14,U*r[3],40,6,'#7fd1ff');
      if(u>.9){label(c,r[1],x0+U*r[2]/2,y+42,'#1d2a38',18,'center',800);label(c,'산소',x0+U*r[2]+8+U*r[3]/2,y+42,'#1d2a38',18,'center',800)}
      label(c,r[6],w-50,y+42,'#ffd60a',24,'center',800)});
    label(c,'화합물마다 정해진 질량비',w/2,272,'#9fb3c8',20,'center',700)}
];
}catch(e){console.error(e)}
runScenes();
