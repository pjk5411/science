/* 빛과 파동 5차시 「물체의 색」 · 장면 그림과 실험 연결
   실험: lt5-core.js 의 LT5.createBox · createStage.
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
bindLab('sc-box','#bxCv','#bxLog','#bxRe',function(){return LT5.createBox()});
bindLab('sc-stage','#sgCv','#sgLog','#sgRe',function(){return LT5.createStage()});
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

var G5 = LT5, HX = LT5.HEX;
/* AI 일러스트 PNG (assets/img): 딸기 · 선인장 화분 · 컵 */
var STRAW5_IMG=new Image();STRAW5_IMG.src='../../assets/img/strawberry.png';
var CACTUS5_IMG=new Image();CACTUS5_IMG.src='../../assets/img/cactus-pot.png';
var MUG5_IMG=new Image();MUG5_IMG.src='../../assets/img/mug.png';
function scenery(c, light, x, y, k) {
  if(STRAW5_IMG.complete&&STRAW5_IMG.naturalWidth&&CACTUS5_IMG.complete&&CACTUS5_IMG.naturalWidth&&MUG5_IMG.complete&&MUG5_IMG.naturalWidth){
    c.save(); c.translate(x, y); c.scale(k, k);
    var sw=135,sh=sw*STRAW5_IMG.naturalHeight/STRAW5_IMG.naturalWidth; c.drawImage(STRAW5_IMG, 160-sw/2, 518-sh, sw, sh);
    var ch=310,cw=ch*CACTUS5_IMG.naturalWidth/CACTUS5_IMG.naturalHeight; c.drawImage(CACTUS5_IMG, 480-cw/2, 520-ch, cw, ch);
    c.drawImage(MUG5_IMG, 800-66, 394, 133, 132);
    c.restore(); return;
  }
  c.save(); c.translate(x, y); c.scale(k, k); G5.berry(c, 160, 420, 84, light); G5.cactus(c, 480, 406, 1.15, light); G5.pot(c, 480, 420, 1.1, light); G5.cup(c, 800, 398, 1.1, light); c.restore(); }
function table(c, y) { c.fillStyle = '#1d2433'; c.fillRect(0, y, 1120, 760 - y); }
concept('sc-look', '#lkCv', function (c, W, H, st, t) {
  var s = Math.max(1, st);
  table(c, 530); scenery(c, 'W', 60, 0, 1);
  if (s === 1) pill(c, '색이 서로 달라요', 560, 100, '#ff8a75', 40);
  if (s === 2) pill(c, '스스로 빛을 내지 않아요', 560, 100, '#9fd3ff', 40);
  if (s === 3) { ['R', 'G', 'B'].forEach(function (k, i) { G5.ray(c, 500 + i * 60, 40, 470 + i * 90, 250, HX[k], 9, t); }); pill(c, '백색광 : 여러 색의 빛이 함께', 560, 680, '#7cf29a', 40); }
  if (s >= 4) pill(c, '색은 어디에서 올까?', 560, 100, '#ffd60a', 42);
});
/* 흰색 빛(세 줄)이 물체에 닿고, 반사하는 색만 눈으로 */
function hitDemo(c, t, obj, ox, oy, eye) {
  ['R', 'G', 'B'].forEach(function (k, i) {
    G5.ray(c, 120 + i * 36, 80 + i * 4, ox - 40 + i * 40, oy - 40, HX[k], 8, t);
    if (obj === 'W' || obj === k) G5.ray(c, ox - 40 + i * 40, oy - 40, eye - 60, 200 + i * 34, HX[k], 8, t);
  });
}
function eyeSide(c, x, y) { LT2.eye(c, x, y, 1.3); }
concept('sc-c1', '#c1Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st), obj = s >= 4 ? 'K' : s === 3 ? 'W' : 'R';
  table(c, 620);
  if (obj === 'R') G5.berry(c, 520, 510, 100, 'W'); else if (obj === 'W') G5.cup(c, 520, 420, 1.6, 'W'); else { c.fillStyle = '#101116'; rr(c, 410, 440, 220, 180, 20); c.fill(); c.strokeStyle = '#8fa4c2'; c.lineWidth = 3; c.stroke(); }
  hitDemo(c, t, obj, 520, 552, 940); eyeSide(c, 960, 230);
  pill(c, '흰색 빛', 140, 60, '#fff', 32);
  if (s === 1) pill(c, ok(1) ? '빨간색 빛을 반사' : '빨간색 빛을 ?', 760, 560, '#ff8a75', 38);
  if (s === 2) { ring(c, t, 520, 440, 80); pill(c, ok(2) ? '초록·파랑 빛은 흡수' : '초록·파랑 빛은 ?', 800, 560, '#7cf29a', 38); }
  if (s === 3) pill(c, ok(3) ? '모든 색의 빛을 반사' : '? 색의 빛을 반사', 800, 560, '#dfe8f2', 38);
  if (s >= 4) pill(c, '거의 반사하지 않아요', 810, 560, '#c9d6ee', 38);
});
concept('sc-c2', '#c2Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st), L = s === 1 ? 'W' : s === 2 ? 'G' : 'B', LN = { W: '흰색 조명', G: '초록색 조명', B: '파란색 조명' };
  c.fillStyle = '#06080d'; c.fillRect(0, 0, W, H); table(c, 600);
  G5.cactus(c, 360, 500, 1.6, L); G5.pot(c, 360, 516, 1.3, L); G5.pot(c, 780, 516, 1.3, L);
  (L === 'W' ? ['R', 'G', 'B'] : [L]).forEach(function (k, i) { G5.ray(c, 540 + i * 30, 60, 380 + i * 20, 260, HX[k], 8, t); G5.ray(c, 580 + i * 30, 60, 760 + i * 20, 480, HX[k], 8, t); });
  pill(c, LN[L], 860, 90, '#fff', 36);
  if (s === 2) pill(c, ok(4) ? '화분은 검게' : '화분은 ?', 780, 700, '#9fd3ff', 36);
  if (s >= 3) pill(c, '선인장은 검게', 360, 700, '#7cf29a', 36);
});
/* 표지: 흰색 빛 아래의 딸기(빛만 천천히 흔들림) */
COVER = function (c, W, H, t) {
  var g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0b1020'); g.addColorStop(1, '#28324a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  var s = c.createRadialGradient(1380, 340, 20, 1380, 340, 520); s.addColorStop(0, 'rgba(255,255,255,' + (.2 + .05 * Math.sin(t)) + ')'); s.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = s; c.fillRect(800, 0, 1120, 740);
  G5.berry(c, 1380, 420, 220, 'W');
};
function endBg(c, w, h) { var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1d2f45'); g.addColorStop(1, '#0b121c'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
END = [
  function (c, w, h, t) { endBg(c, w, h); G5.ray(c, 60, 40, 220, 150, HX.R, 7, t); G5.ray(c, 280, 150, 440, 40, HX.R, 7, t); G5.berry(c, 250, 200, 70, 'W'); },
  function (c, w, h, t) { endBg(c, w, h); G5.cup(c, 150, 90, 1.2, 'W'); c.fillStyle = '#101116'; rr(c, 310, 90, 110, 130, 14); c.fill(); c.strokeStyle = '#8fa4c2'; c.lineWidth = 3; c.stroke(); },
  function (c, w, h, t) { var k = ['W', 'R', 'G', 'B'][Math.floor(t / 1.6) % 4]; endBg(c, w, h); G5.berry(c, 248, 170, 85, k); pill(c, { W: '흰색 조명', R: '빨간 조명', G: '초록 조명', B: '파란 조명' }[k], 248, 36, '#fff', 26); }
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
function EndSeg(c,ax,ay,bx,by,f){var x=ax+(bx-ax)*f,y=ay+(by-ay)*f,L=Math.hypot(bx-ax,by-ay)||1,k=Math.min(1,26/L);c.beginPath();c.moveTo(x-(bx-ax)*Math.min(k,f),y-(by-ay)*Math.min(k,f));c.lineTo(x,y);c.stroke()}
EndFx.add(1,function(c,w,h,t){var u=(t/2.4)%1,cols=["#ff5a4e","#34c759","#4da3ff"];c.lineWidth=5;c.lineCap="round";for(var i=0;i<3;i++){var dy=(i-1)*0.091*h;c.strokeStyle=cols[i];var ax=0.025*w,ay=0.118*h+dy,bx=0.196*w,by=0.502*h+dy,cx=0.046*w,cy=0.833*h+dy,dx=0.527*w,ex=0.679*w,f;if(u<.5){f=u/.5;EndSeg(c,ax,ay,bx,by,f);EndSeg(c,dx,ay,ex,by,f)}else{f=(u-.5)/.5;EndSeg(c,bx,by,cx,cy,f);c.globalAlpha=1-f;EndSeg(c,dx+(ex-dx)*.8,ay+(by-ay)*.8,ex,by,1);c.globalAlpha=1}}});
