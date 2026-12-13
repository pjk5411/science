/* 화학 반응 6차시 「화학 반응에서 보존되는 질량 (2)」 · 장면 그림과 실험 연결
   실험: react6-core.js 의 RX6.createBox / createWool / createSugar (원자·분자 그림은 react3-core.js 의 RX3) */
try{
if(window.RX6)RX6.ensure();
/* 실험 3가지: 캔버스 1120×760 에 core 를 올리고, 기록을 오른쪽에 쌓는다 */
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=Math.min(2,window.devicePixelRatio||1)*1.25;c.setTransform(d,0,0,d,0,0);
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
bindLab('sc-box','#boxCv','#boxLog','#boxRe',function(){return RX6.createBox()});
bindLab('sc-wool','#woolCv','#woolLog','#woolRe',function(){return RX6.createWool()});
bindLab('sc-sugar','#sugarCv','#sugarLog','#sugarRe',function(){return RX6.createSugar()});
}catch(e){console.error(e)}

try{
/* ---------- 작은 그림들 ---------- */
function sm(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
function lerp(a,b,u){return a+(b-a)*u}
/* 불꽃 (x, 바닥 y, 크기 k) */
function flame(c,x,y,k,t,s){s=s||1;for(var i=0;i<3;i++){var h=(110-i*28)*k*s,w=(40-i*11)*k*s,sw=Math.sin(t*8+i*2)*8*k*s;
  c.fillStyle=['rgba(255,120,40,.75)','rgba(255,190,60,.85)','rgba(255,245,190,.9)'][i];c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x-w*.8+sw*.3,y-h*.6,x+sw,y-h);c.quadraticCurveTo(x+w*.8+sw*.3,y-h*.6,x+w,y);c.closePath();c.fill()}}
/* 원자 단위로 반응물 → 생성물 자리 옮기기 (같은 원소끼리 차례로 짝) */
function rearr(list0,list1,s){var a=[],b=[];list0.forEach(function(m){RX3.molPts(m[0],m[1],m[2],s,m[3]||0).forEach(function(p){a.push(p)})});
  list1.forEach(function(m){RX3.molPts(m[0],m[1],m[2],s,m[3]||0).forEach(function(p){b.push(p)})});
  var used=b.map(function(){return false});return a.map(function(p){for(var i=0;i<b.length;i++)if(!used[i]&&b[i].el===p.el){used[i]=true;return {el:p.el,x0:p.x,y0:p.y,x1:b[i].x,y1:b[i].y}}return {el:p.el,x0:p.x,y0:p.y,x1:p.x,y1:p.y}})}
function drawPairs(c,pr,u,s){var o=pr.map(function(q){return {el:q.el,x:lerp(q.x0,q.x1,u),y:lerp(q.y0,q.y1,u)-Math.sin(u*Math.PI)*30*s}});
  o.sort(function(a,b){return (a.el==='H')-(b.el==='H')});o.forEach(function(q){RX3.atom(c,q.x,q.y,q.el,s)})}

/* 도입 · 저울 위 닫힌 상자 (속은 가려 둠). 저울 숫자는 그대로 */
(function(){
  var cv=$('#whyCv');if(!cv)return;var W=1180,H=760,c=hiDPI(cv,W,H),rf=0,t0=0;
  function draw(t){
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1a2230');g.addColorStop(1,'#10151d');c.fillStyle=g;c.fillRect(0,0,W,H);
    var by=700,py=560;c.fillStyle='#3a3128';c.fillRect(0,by,W,H-by);
    RX6.scale(c,200,980,py,by,'120.0',true);
    var bx=380,bw=420,bh=300,top=py-10-bh;
    rr(c,bx,top,bw,bh,18,'#2a3a4c');
    /* 반응 중: 안쪽 빛이 깜박이지만 속은 보이지 않음 */
    var k=.5+.5*Math.sin(t*3.1)*Math.sin(t*1.7+1);
    var gl=c.createRadialGradient(bx+bw/2,top+bh*.6,10,bx+bw/2,top+bh*.6,220);gl.addColorStop(0,'rgba(255,170,80,'+(.25+.35*k).toFixed(2)+')');gl.addColorStop(1,'rgba(255,170,80,0)');
    c.save();c.beginPath();c.roundRect(bx,top,bw,bh,18);c.clip();c.fillStyle=gl;c.fillRect(bx,top,bw,bh);
    c.fillStyle='rgba(200,215,230,.42)';c.fillRect(bx,top,bw,bh);
    for(var i=0;i<26;i++){c.globalAlpha=.18;dot(c,bx+((i*73.1)%1)*bw+((i*37)%bw),top+((i*53)%bh),18+(i%5)*6,'#eef3f8')}c.globalAlpha=1;c.restore();
    c.strokeStyle='#cfd6de';c.lineWidth=4;c.beginPath();c.roundRect(bx,top,bw,bh,18);c.stroke();
    rr(c,bx-14,top-22,bw+28,24,10,'#5b8def');
    label(c,'?',bx+bw/2,top+bh/2+48,'#1d2a38',140,'center',900);
    tag(c,'뚜껑을 닫은 상자',bx+bw/2,top-48,'#f5f5f7',26);
    label(c,'상자 속에서 반응 중',bx+bw/2,top+bh-24,'#1d2a38',24,'center',800);
    label(c,'저울 숫자는 예로 든 값',W-24,740,'#c8c0b0',20,'right',600);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-why',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 개념 · 라부아지에: 산화 수은 = 수은 + 산소 (양팔 저울 수평) */
(function(){
  var cv=$('#lavCv');if(!cv)return;var W=820,H=330,c=cv.getContext('2d'),d=Math.min(2,window.devicePixelRatio||1)*1.25;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);
  var rf=0,t0=0;
  function draw(t){
    c.clearRect(0,0,W,H);rr(c,0,0,W,H,16,'#0c1824');
    var px=W/2,py=215,L=270,wob=Math.sin(t*2.6)*Math.exp(-(t%7)*1.6)*.02;
    c.fillStyle='#8e9aa8';c.beginPath();c.moveTo(px-20,304);c.lineTo(px+20,304);c.lineTo(px+6,py);c.lineTo(px-6,py);c.closePath();c.fill();rr(c,px-110,302,220,12,6,'#8e9aa8');
    var ca=Math.cos(wob),sa=Math.sin(wob);
    c.save();c.translate(px,py);c.rotate(wob);rr(c,-L-20,-7,2*L+40,14,7,'#cfd6de');c.restore();
    [[-1,'반응 전'],[1,'반응 후']].forEach(function(p){var ex=px+p[0]*L*ca,ey=py+p[0]*L*sa,top=ey-40;
      c.fillStyle='#9aa3ad';c.fillRect(ex-5,top,10,ey-top);rr(c,ex-120,top-10,240,12,6,'#cfd6de');
      if(p[0]<0){rr(c,ex-80,top-96,160,84,14,'#c7564a');label(c,'산화 수은',ex,top-46,'#fff',26,'center',800)}
      else{rr(c,ex-112,top-96,120,84,14,'#b9c2cc');label(c,'수은',ex-52,top-46,'#1d2a38',26,'center',800);
        rr(c,ex+14,top-96,98,84,14,'rgba(255,138,128,.85)');label(c,'산소',ex+63,top-46,'#1d2a38',26,'center',800)}
      label(c,p[1],ex,ey+50,'#9fb3c8',24)});
    dot(c,px,py,8,'#ffd60a');
    label(c,'산화 수은의 질량 = 수은의 질량 + 산소의 질량',W/2,34,'#f5f5f7',24,'center',800);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-lav',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 개념 · 메테인 연소: 반응 전 분자 → 원자가 자리를 옮겨 → 반응 후 분자 (8초마다 되풀이) */
(function(){
  var cv=$('#eqCv');if(!cv)return;var W=1640,H=200,c=cv.getContext('2d'),d=Math.min(2,window.devicePixelRatio||1)*1.25;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);
  var s=1.25,y=96;
  var R0=[['CH4',170,y],['O2',400,y-36],['O2',400,y+36]],R1=[['CO2',1100,y],['H2O',1340,y-30],['H2O',1490,y+30]];
  var pr=rearr(R0,R1,s),rf=0,t0=0;
  function draw(t){
    c.clearRect(0,0,W,H);rr(c,0,0,W,H,16,'#0c1824');
    var p=t%8,u=sm((p-2)/2.4);
    drawPairs(c,pr,u,s);
    c.globalAlpha=u<.02?1:Math.max(0,1-u*3);label(c,'메테인',170,186,'#cfe0f1',24);label(c,'산소',400,186,'#cfe0f1',24);c.globalAlpha=1;
    if(u>.98){label(c,'이산화 탄소',1100,186,'#cfe0f1',24);label(c,'물',1415,186,'#cfe0f1',24)}
    if(u<.02||u>.98){label(c,'+',290,y+14,'#ffd60a',44,'center',800);arrow(c,640,y,880,y,'#ffd60a',6);if(u>.98)label(c,'+',1220,y+14,'#ffd60a',44,'center',800)}
    label(c,u<.02?'반응 전':u>.98?'반응 후 · 원자의 배열만 바뀌었어요':'원자가 다시 짝지어요',W/2,30,'#9fb3c8',22);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-reason',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 확인 문제 · 탄산 칼슘과 염산의 원자 수 표 (이온 모형은 그리지 않음) */
(function(){
  var sv=$('#sv-caco3');if(!sv)return;
  var cols=['칼슘 (Ca)','탄소 (C)','산소 (O)','수소 (H)','염소 (Cl)'],a=[1,1,3,2,2];
  var h='<rect x="0" y="0" width="1240" height="200" rx="18" fill="#1c2733"/>';
  h+='<text x="620" y="40" text-anchor="middle" font-size="30" font-weight="800" fill="#ffd60a">CaCO<tspan font-size="20" dy="8">3</tspan><tspan dy="-8"> + 2HCl → CaCl</tspan><tspan font-size="20" dy="8">2</tspan><tspan dy="-8"> + CO</tspan><tspan font-size="20" dy="8">2</tspan><tspan dy="-8"> + H</tspan><tspan font-size="20" dy="8">2</tspan><tspan dy="-8">O</tspan></text>';
  h+='<text x="40" y="90" font-size="28" fill="#a1a1a8">원자</text><text x="40" y="138" font-size="28" fill="#f5f5f7" font-weight="700">반응 전</text><text x="40" y="184" font-size="28" fill="#f5f5f7" font-weight="700">반응 후</text>';
  cols.forEach(function(n,i){var x=260+i*196;h+='<text x="'+x+'" y="90" text-anchor="middle" font-size="26" fill="#a1a1a8">'+n+'</text>'+
    '<text x="'+x+'" y="138" text-anchor="middle" font-size="32" font-weight="800" fill="#f5f5f7">'+a[i]+'</text><text x="'+x+'" y="184" text-anchor="middle" font-size="32" font-weight="800" fill="#f5f5f7">'+a[i]+'</text>'});
  h+='<line x1="30" y1="104" x2="1210" y2="104" stroke="rgba(255,255,255,.2)" stroke-width="2"/><line x1="30" y1="152" x2="1210" y2="152" stroke="rgba(255,255,255,.12)" stroke-width="2"/>';
  sv.innerHTML=h;
})();

/* 표지 모션: 불꽃 둘레를 도는 메테인·산소 분자, 아래에 저울 실루엣 (숫자 없음) */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c1220');g.addColorStop(.7,'#1a2032');g.addColorStop(1,'#241c16');c.fillStyle=g;c.fillRect(0,0,W,H);
  var cx0=1440,cy0=470;
  var gl=c.createRadialGradient(cx0,cy0+40,30,cx0,cy0+40,560);gl.addColorStop(0,'rgba(255,170,80,.30)');gl.addColorStop(1,'rgba(255,170,80,0)');c.fillStyle=gl;c.fillRect(700,0,1220,1080);
  /* 저울 실루엣 */
  c.globalAlpha=.35;c.fillStyle='#8e9aa8';c.beginPath();c.moveTo(cx0-30,880);c.lineTo(cx0+30,880);c.lineTo(cx0+10,690);c.lineTo(cx0-10,690);c.closePath();c.fill();
  rr(c,cx0-360,684,720,16,8,'#cfd6de');rr(c,cx0-200,878,400,18,9,'#8e9aa8');c.globalAlpha=1;
  /* 불꽃 */
  rr(c,cx0-40,610,80,60,10,'#3c4652');flame(c,cx0,612,1.25,t,1.3);
  /* 분자: 반응물(메테인·산소)이 불꽃 둘레를 돈다 */
  var M=['CH4','O2','O2','CH4','O2','O2'];
  M.forEach(function(f,i){var a=t*.3+i*Math.PI/3,x=cx0+Math.cos(a)*400,y=cy0-50+Math.sin(a)*240,fd=Math.max(0,Math.min(1,(600-y)/50));if(fd<=0)return;c.globalAlpha=fd;RX3.drawMol(c,f,x,y,1.7,t*.4+i);c.globalAlpha=1});
  sparkles(c,W,H,t,26,'#ffe9c0',.3);
};

/* 정리 카드 */
END=[
  /* ① 원자의 배열만 바뀐다: 메테인 + 산소 → 이산화 탄소 + 물 */
  (function(){var s=.8,y=160,pr=null;
    return function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');if(!pr)pr=rearr([['CH4',70,y],['O2',180,y-40],['O2',180,y+40]],[['CO2',290,y-36],['H2O',245,y+48],['H2O',355,y+48]],s);
      var p=t%7,u=sm((p-1.6)/2.2);drawPairs(c,pr,u,s);
      if(u<.02)arrow(c,230,y,282,y,'#ffd60a',4);
      label(c,u<.02?'반응 전':u>.98?'반응 후':'원자가 다시 짝지어요',w/2,40,'#9fb3c8',24);
      label(c,'원자는 생기지도 없어지지도 않아요',w/2,282,'#ffd60a',22)}})(),
  /* ② 종류와 수가 같으면 질량도 같다: 양쪽 접시에 같은 원자 (수평 저울) */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var wob=Math.sin(t*2)*Math.exp(-(t%6)*1.2)*.06,px=w/2,py=200,L=160;
    c.fillStyle='#8e9aa8';c.beginPath();c.moveTo(px-14,262);c.lineTo(px+14,262);c.lineTo(px+4,py);c.lineTo(px-4,py);c.closePath();c.fill();
    var ca=Math.cos(wob),sa=Math.sin(wob);c.save();c.translate(px,py);c.rotate(wob);rr(c,-L-30,-5,2*L+60,10,5,'#cfd6de');c.restore();
    [[-1,[['CH4',-50,0],['O2',0,0],['O2',50,0]],'반응 전'],[1,[['CO2',-48,0],['H2O',10,0],['H2O',56,0]],'반응 후']].forEach(function(p){
      var ex=px+p[0]*L*ca,ey=py+p[0]*L*sa,top=ey-30;c.fillStyle='#9aa3ad';c.fillRect(ex-4,top,8,ey-top);rr(c,ex-80,top-8,160,10,5,'#cfd6de');
      p[1].forEach(function(m){RX3.drawMol(c,m[0],ex+m[1],top-26+m[2],.55,0)});label(c,p[2],ex,ey+34,'#9fb3c8',20)});
    dot(c,px,py,6,'#ffd60a');
    label(c,'C 1 · H 4 · O 4 로 같아요',w/2,40,'#f5f5f7',24,'center',800);
    label(c,'전체 질량이 같다',w/2,288,'#ffd60a',24)},
  /* ③ 줄어 보일 때(빠져나감) · 늘어 보일 때(결합함) */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var u=(t%5)/5;
    /* 왼쪽: 열린 병에서 이산화 탄소가 빠져나감 */
    var x=w*.27;rr(c,x-54,110,108,120,16,'rgba(220,235,250,.14)');c.strokeStyle='rgba(220,235,250,.6)';c.lineWidth=2;c.beginPath();c.moveTo(x-54,110);c.lineTo(x-54,214);c.quadraticCurveTo(x-54,230,x-38,230);c.lineTo(x+38,230);c.quadraticCurveTo(x+54,230,x+54,214);c.lineTo(x+54,110);c.stroke();
    for(var k=0;k<3;k++){var q=(u+k/3)%1,yy=210-q*170;c.globalAlpha=yy<110?Math.max(0,(yy-60)/50):1;RX3.drawMol(c,'CO2',x-10+((k*37)%30),yy,.55,Math.sin(t+k)*.4)}c.globalAlpha=1;
    c.save();c.setLineDash([7,6]);c.strokeStyle='rgba(255,214,10,.7)';c.lineWidth=2;c.beginPath();c.roundRect(x-80,40,160,200,16);c.stroke();c.restore();
    label(c,'빠져나간 원자',x,268,'#ffd08a',22);
    /* 오른쪽: 철 원자에 산소 원자가 결합 */
    var x2=w*.73,n=Math.min(4,Math.floor(u*6));RX6.fePatch(c,x2,170,n,.8);
    if(n<4){var q2=(u*6)%1;RX3.drawMol(c,'O2',x2+80-q2*40,70+q2*30,.7,.3)}
    c.save();c.setLineDash([7,6]);c.strokeStyle='rgba(255,214,10,.7)';c.lineWidth=2;c.beginPath();c.roundRect(x2-90,40,180,200,16);c.stroke();c.restore();
    label(c,'결합한 원자',x2,268,'#ffd08a',22);
    label(c,'모두 세면 전체 질량은 같다',w/2,28,'#f5f5f7',22,'center',800)}
];
}catch(e){console.error(e)}
runScenes();
