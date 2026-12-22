/* 빛과 파동 1차시 「빛이 가는 길」 · 장면 그림과 실험 연결
   실험: lt1-core.js 의 LT1.createMirror · createWater. 공기 → 물 굴절률 1.333 으로 계산.
   과학 약속: 각은 법선 기준, 눈에서 빛이 나가는 그림 없음, 표지·도입·예상 화면에는 빛의 길(답)을 그리지 않음.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.15):n)+'px'}))}});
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
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab('sc-mirror','#mrCv','#mrLog','#mrRe',function(){return LT1.createMirror()});
bindLab('sc-water','#wtCv','#wtLog','#wtRe',function(){return LT1.createWater()});
}catch(e){console.error(e)}

try{
var TAU=6.28318,D2R=Math.PI/180;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function pulse(t){return .65+.35*Math.sin(t*3)}
function ring(c,t,x,y,r){c.save();c.strokeStyle='#ffd60a';c.lineWidth=5;c.globalAlpha=pulse(t);c.setLineDash([12,9]);c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();c.restore()}
function seg(c,x1,y1,x2,y2,col,w,dash){c.save();if(dash)c.setLineDash(dash);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.restore()}
function pill(c,s,x,y,col,px){c.font='800 '+px+'px Pretendard Variable, system-ui';var w=c.measureText(s).width+30,z=parseFloat((/([\d.]+)px/.exec(c.font)||[0,px])[1]);c.fillStyle='rgba(5,10,18,.9)';rr(c,x-w/2,y-z*1.05,w,z*1.5,12);c.fill();c.fillStyle=col;c.textAlign='center';c.fillText(s,x,y)}
function glow(c,x,y,r,col){var g=c.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(255,220,120,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}

/* ---------- 물건 그림 ---------- */
function lamp(c,x,y,k,on){c.save();c.translate(x,y);c.scale(k,k);
  if(on)glow(c,0,-118,170,'rgba(255,230,150,.75)');
  c.fillStyle='#5c6676';rr(c,-50,70,100,18,8);c.fill();c.fillRect(-8,-80,16,155);
  c.fillStyle=on?'#ffe7a0':'#6b6f78';c.beginPath();c.moveTo(-70,-70);c.lineTo(-34,-160);c.lineTo(34,-160);c.lineTo(70,-70);c.closePath();c.fill();
  c.restore()}
function book(c,x,y,k){c.save();c.translate(x,y);c.scale(k,k);c.fillStyle='#c0392b';rr(c,-80,-18,160,36,6);c.fill();c.fillStyle='#f3efe2';c.fillRect(-72,-8,148,14);c.fillStyle='#2e6fb5';rr(c,-70,-52,142,32,6);c.fill();c.fillStyle='#f3efe2';c.fillRect(-62,-43,130,12);c.restore()}
function ball(c,x,y,r){var g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);g.addColorStop(0,'#ffd9a6');g.addColorStop(1,'#d2691e');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.strokeStyle='rgba(90,40,10,.6)';c.lineWidth=3;c.beginPath();c.moveTo(x-r,y);c.quadraticCurveTo(x,y+r*.4,x+r,y);c.stroke()}
function mirrorStand(c,x,y,k){c.save();c.translate(x,y);c.scale(k,k);c.fillStyle='#8a6a45';rr(c,-52,-190,104,180,48);c.fill();var g=c.createLinearGradient(-40,-180,40,-20);g.addColorStop(0,'#e8f8ff');g.addColorStop(1,'#88aec4');c.fillStyle=g;rr(c,-40,-178,80,156,38);c.fill();c.fillStyle='#8a6a45';c.fillRect(-10,-12,20,22);rr(c,-46,8,92,12,6);c.fill();c.restore()}
function moon(c,x,y,r){c.fillStyle='#cfd3da';c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.fillStyle='rgba(110,118,135,.45)';[[-.3,-.25,.22],[.28,.15,.16],[-.1,.45,.12],[.35,-.4,.1]].forEach(function(m){c.beginPath();c.arc(x+m[0]*r,y+m[1]*r,m[2]*r,0,TAU);c.fill()})}
function sunIcon(c,x,y,r,t){glow(c,x,y,r*2,'rgba(255,200,80,.8)');var g=c.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,'#fff6c8');g.addColorStop(1,'#ffb21e');c.fillStyle=g;c.beginPath();c.arc(x,y,r*(1+.03*Math.sin(t*2)),0,TAU);c.fill()}
function firefly(c,x,y,t){glow(c,x+14,y+4,46+8*Math.sin(t*3),'rgba(200,255,90,.9)');c.fillStyle='#4a3b22';c.beginPath();c.ellipse(x-10,y,26,14,-.15,0,TAU);c.fill();c.fillStyle='#e9ff8a';c.beginPath();c.ellipse(x+16,y+4,14,11,-.15,0,TAU);c.fill();c.fillStyle='rgba(220,235,255,.55)';c.beginPath();c.ellipse(x-18,y-18,24,9,-.6,0,TAU);c.fill();c.beginPath();c.ellipse(x,y-20,22,8,.5,0,TAU);c.fill()}
/* 방: lit 0(캄캄) ~ 1(환함) */
function room(c,x,y,w,h,lit,t){
  c.save();c.translate(x,y);var sx=w/1000,sy=h/620;c.scale(sx,sy);
  c.fillStyle='#2b3850';c.fillRect(0,0,1000,470);c.fillStyle='#5a4232';c.fillRect(0,470,1000,150);
  c.fillStyle='#86603f';rr(c,200,430,600,30,8);c.fill();c.fillRect(240,455,26,150);c.fillRect(734,455,26,150);
  lamp(c,310,340,1,lit>.05);book(c,500,412,1);ball(c,660,380,50);mirrorStand(c,800,408,1);
  c.fillStyle='rgba(2,4,8,'+(1-lit)*.985+')';c.fillRect(0,0,1000,620);
  c.restore();
}

/* ---------- 도입 ---------- */
concept('sc-look','#lkCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);
  if(s<=2){
    var lit=s===1?0:Math.min(1,t/.8);room(c,0,0,W,H,lit,t);
    pill(c,s===1?'불을 끈 방':'전등을 켠 방',W/2,76,'#ffd60a',40);
    if(s===1)pill(c,'눈을 떠도 캄캄해요',W/2,H/2,'#c9d6ee',34);
  }else if(s===3){
    pill(c,'스스로 빛을 내요',292,70,'#ffd60a',36);pill(c,'스스로 빛을 내지 않아요',828,70,'#9fd3ff',36);
    seg(c,560,40,560,720,'rgba(255,255,255,.25)',3,[14,12]);
    lamp(c,292,300,.95,true);sunIcon(c,170,520,58,t);firefly(c,400,520,t);
    pill(c,'전등',292,440,'#fff',30);pill(c,'태양',170,650,'#fff',30);pill(c,'반딧불이',400,650,'#fff',30);
    book(c,720,260,1.1);moon(c,960,240,70);mirrorStand(c,828,590,1.05);
    pill(c,'책',720,360,'#fff',30);pill(c,'달',960,360,'#fff',30);pill(c,'거울',828,672,'#fff',30);
  }else{
    lamp(c,190,330,1,true);
    LT1.beam(c,260,250,560,250,1);
    mirrorStand(c,330,690,.9);
    var g=c.createLinearGradient(0,520,0,680);g.addColorStop(0,'rgba(70,160,235,.5)');g.addColorStop(1,'rgba(40,110,200,.6)');c.fillStyle=g;rr(c,700,530,300,150,16);c.fill();c.strokeStyle='#cfeaff';c.lineWidth=4;rr(c,700,470,300,210,16);c.stroke();
    pill(c,'거울',330,738,'#fff',30);pill(c,'물',850,738,'#fff',30);
    pill(c,'?',660,272,'#ffd60a',64);
    pill(c,'거울이나 물을 만나면?',700,120,'#ffd60a',40);
  }
});

/* ---------- 개념 1 · 광원과 반사 ---------- */
var M={x:560,y:590};
function mirrorBase(c){var g=c.createLinearGradient(0,M.y,0,M.y+20);g.addColorStop(0,'#eaf7ff');g.addColorStop(1,'#7fa8bf');c.fillStyle=g;c.fillRect(110,M.y,900,20);for(var i=120;i<1000;i+=34)seg(c,i+18,M.y+22,i,M.y+44,'rgba(160,190,210,.55)',3);pill(c,'거울',190,M.y+100,'#bfe6ff',30)}
function rayAt(c,a,len,out){var x=M.x+(out?1:-1)*Math.sin(a*D2R)*len,y=M.y-Math.cos(a*D2R)*len;if(out)LT1.beam(c,M.x,M.y,x,y,1);else LT1.beam(c,x,y,M.x,M.y,1);return [x,y]}
function arcA(c,a,r,out,col,w){c.save();c.strokeStyle=col;c.lineWidth=w||7;c.beginPath();if(out)c.arc(M.x,M.y,r,-Math.PI/2,-Math.PI/2+a*D2R);else c.arc(M.x,M.y,r,-Math.PI/2-a*D2R,-Math.PI/2);c.stroke();c.restore()}
concept('sc-c1','#c1Cv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st),A=45;
  if(s===1){
    sunIcon(c,230,260,90,t);lamp(c,600,330,1.15,true);firefly(c,920,280,t);
    pill(c,'태양',230,500,'#fff',32);pill(c,'전등',600,500,'#fff',32);pill(c,'반딧불이',920,500,'#fff',32);
    pill(c,ok(1)?'광원 : 스스로 빛을 내는 물체':'? : 스스로 빛을 내는 물체',560,640,'#ffd60a',40);
    return;
  }
  mirrorBase(c);
  var p=rayAt(c,A,520,false);rayAt(c,A,520,true);LT1.source(c,p[0],p[1],M.x,M.y,true);
  if(s===2){ring(c,t,M.x,M.y,56);pill(c,ok(2)?'빛의 반사':'빛의 ?',560,120,'#ff8a75',44);return}
  seg(c,M.x,M.y,M.x,110,s===3?'#ffd60a':'rgba(255,255,255,.75)',s===3?7:4,[14,11]);
  pill(c,ok(3)?'법선 (거울 면에 수직인 선)':'? (거울 면에 수직인 선)',560,80,s===3?'#ffd60a':'#fff',34);
  if(s===3){c.strokeStyle='#ffd60a';c.lineWidth=5;c.strokeRect(M.x,M.y-34,34,34);return}
  arcA(c,A,130,false,'#ffd60a',s===4?5:8);arcA(c,A,150,true,'#7cf29a',8);
  pill(c,'입사각',M.x-120,M.y-180,'#ffd60a',34);
  pill(c,ok(4)?'반사각':'?',M.x+130,M.y-200,'#7cf29a',34);
  if(s>=5){ring(c,t,M.x,M.y-130,74);pill(c,'입사각 = 반사각',560,720,'#9fd3ff',42)}
});

/* ---------- 개념 2 · 굴절 ---------- */
var Q={x:560,y:360};
function waterBase(c){var g=c.createLinearGradient(0,Q.y,0,760);g.addColorStop(0,'rgba(70,160,235,.34)');g.addColorStop(1,'rgba(30,90,170,.5)');c.fillStyle=g;c.fillRect(0,Q.y,1120,400);seg(c,0,Q.y,1120,Q.y,'rgba(200,235,255,.85)',4);pill(c,'공기',90,Q.y-30,'#dfeaff',32);pill(c,'물',90,Q.y+56,'#9fd3ff',32)}
function thet(a){return Math.asin(Math.sin(a*D2R)/LT1.N)/D2R}
function pair(c,a,col,len1,len2){var r=thet(a);var x0=Q.x-Math.sin(a*D2R)*len1,y0=Q.y-Math.cos(a*D2R)*len1;LT1.beam(c,x0,y0,Q.x,Q.y,1);LT1.beam(c,Q.x,Q.y,Q.x+Math.sin(r*D2R)*len2,Q.y+Math.cos(r*D2R)*len2,1);return r}
function norm(c){seg(c,Q.x,40,Q.x,720,'rgba(255,255,255,.7)',4,[14,11])}
concept('sc-c2','#c2Cv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st),A=50;waterBase(c);
  if(s===3){
    [[30,290],[60,830]].forEach(function(v){var a=v[0],cx=v[1],r=thet(a);
      seg(c,cx,80,cx,700,'rgba(255,255,255,.7)',4,[14,11]);
      LT1.beam(c,cx-Math.sin(a*D2R)*270,Q.y-Math.cos(a*D2R)*270,cx,Q.y,1);LT1.beam(c,cx,Q.y,cx+Math.sin(r*D2R)*300,Q.y+Math.cos(r*D2R)*300,1);
      pill(c,'입사각 '+a+'°',cx-20,52,'#ffd60a',34);pill(c,'굴절각 약 '+Math.round(r)+'°',cx+20,735,'#7cf29a',34)});
    return;
  }
  if(s===4){norm(c);LT1.beam(c,Q.x,60,Q.x,Q.y,1);LT1.beam(c,Q.x,Q.y,Q.x,700,1);ring(c,t,Q.x,Q.y,56);pill(c,'입사각 0° → 꺾이지 않아요',820,200,'#dfe8f2',36);return}
  if(s>=2)norm(c);
  var r=thet(A);
  if(s===5){LT1.beam(c,Q.x,Q.y,Q.x+Math.sin(A*D2R)*300,Q.y-Math.cos(A*D2R)*300,.4)}
  pair(c,A,null,330,370);
  if(s===1){ring(c,t,Q.x,Q.y,56);pill(c,ok(5)?'빛의 굴절':'빛의 ?',850,200,'#9fd3ff',44);
    seg(c,Q.x,Q.y,Q.x+Math.sin(A*D2R)*330,Q.y+Math.cos(A*D2R)*330,'rgba(255,255,255,.45)',3,[10,10]);pill(c,'곧게 갔다면',900,600,'#c9d6ee',28)}
  else if(s===2){c.save();c.strokeStyle='#7cf29a';c.lineWidth=8;c.beginPath();c.arc(Q.x,Q.y,150,Math.PI/2-r*D2R,Math.PI/2);c.stroke();c.restore();
    pill(c,'굴절각',Q.x+110,Q.y+230,'#7cf29a',36);pill(c,'법선',Q.x-80,90,'#fff',32)}
  else{ring(c,t,Q.x,Q.y,56);pill(c,'일부는 반사',Q.x+310,Q.y-220,'#ff8a75',34);pill(c,'일부는 굴절',Q.x+310,Q.y+200,'#9fd3ff',34)}
});

/* ---------- 표지: 캄캄한 방이 천천히 밝아졌다 어두워짐 (빛의 길은 그리지 않음) ---------- */
COVER=function(c,W,H,t){
  c.fillStyle='#04070d';c.fillRect(0,0,W,H);
  /* 불이 켜진 방 → 꺼진 방 → 다시 켜짐 (꺼져도 윤곽은 남김) */
  var u=(t%10)/10,on=u<.45?1:u<.55?1-(u-.45)/.1:u<.85?0:(u-.85)/.15,lit=.14+.86*on;
  c.save();c.globalAlpha=1;room(c,900,110,960,600,lit,t);
  var g=c.createLinearGradient(900,0,1060,0);g.addColorStop(0,'rgba(4,7,13,1)');g.addColorStop(1,'rgba(4,7,13,0)');c.fillStyle=g;c.fillRect(898,108,164,604);
  c.restore();
};

/* ---------- 정리 카드 ---------- */
function endBg(c,w,h){var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1d2f45');g.addColorStop(1,'#0b121c');c.fillStyle=g;c.fillRect(0,0,w,h)}
END=[
 function(c,w,h,t){endBg(c,w,h);sunIcon(c,100,140,46,t);lamp(c,250,190,.8,true);firefly(c,400,140,t)},
 function(c,w,h,t){endBg(c,w,h);var a=40+12*Math.sin(t),mx=248,my=240,L=190;c.fillStyle='#bfe0ef';c.fillRect(40,my,416,12);seg(c,mx,my,mx,36,'rgba(255,255,255,.7)',3,[9,8]);
   LT1.beam(c,mx-Math.sin(a*D2R)*L,my-Math.cos(a*D2R)*L,mx,my,1);LT1.beam(c,mx,my,mx+Math.sin(a*D2R)*L,my-Math.cos(a*D2R)*L,1)},
 function(c,w,h,t){endBg(c,w,h);var a=40+18*Math.sin(t),r=thet(a),mx=248,my=140;c.fillStyle='rgba(70,160,235,.45)';c.fillRect(0,my,w,h-my);seg(c,mx,16,mx,284,'rgba(255,255,255,.7)',3,[9,8]);
   LT1.beam(c,mx-Math.sin(a*D2R)*150,my-Math.cos(a*D2R)*150,mx,my,1);LT1.beam(c,mx,my,mx+Math.sin(r*D2R)*150,my+Math.cos(r*D2R)*150,1)}
];
}catch(e){console.error(e)}
runScenes();
