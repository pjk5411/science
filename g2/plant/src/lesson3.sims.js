/* 식물과 에너지 3차시 「식물의 호흡」 · 장면 그림과 실험 연결
   실험: pl3-core.js 의 PL3.createDark · createParts · createHeat. 그림 도구는 PL1·PL3.
   과학 약속: 호흡은 살아 있는 모든 세포에서 낮에도 밤에도 일어난다. 정답 낱말은 번호 빈칸이 열린 뒤에 나온다.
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
bindLab('sc-dark','#dkCv','#dkLog','#dkRe',function(){return PL3.createDark()});
bindLab('sc-parts','#ptCv','#ptLog','#ptRe',function(){return PL3.createParts()});
bindLab('sc-heat','#htCv','#htLog','#htRe',function(){return PL3.createHeat()});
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



var P = PL1, L = PL3, T = P.T, bx = P.box;
function sky(c, W, H, ground) { c.fillStyle = P.lg(c, 0, 0, 0, ground, [[0, '#2f6595'], [1, '#a9cfe2']]); c.fillRect(0, 0, W, ground); L.soilBg(c, 0, ground, W, H - ground); c.fillStyle = '#4f7a3c'; c.fillRect(0, ground - 8, W, 12); }
/* 싹이 트는 차례: g 0(씨앗) ~ 1(어린 식물) */
function seedling(c, x, y, k, g, t) {
  c.save(); c.translate(x, y); c.scale(k, k);
  if (g > .12) L.root(c, 0, 66, 120 * Math.min(1, (g - .12) * 1.5));
  if (g > .35) { var h = 190 * Math.min(1, (g - .35) * 1.6), sw = Math.sin(t) * 3; c.strokeStyle = '#8fc35a'; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 46); c.quadraticCurveTo(-18, 30 - h * .5, sw, 46 - h); c.stroke(); if (g > .7) { var s = Math.min(1, (g - .7) * 3.4); P.leaf(c, sw, 46 - h, 82 * s, 54 * s, -2.55, { shadow: true }); P.leaf(c, sw, 46 - h, 82 * s, 54 * s, -.6, { shadow: true }); } }
  L.bean(c, 0, 52, 30, -.1, g > .1 && g < .4 ? .2 : 0);
  c.restore();
}
concept('sc-look', '#lkCv', function (c, W, H, s, t) {
  sky(c, W, H, 500); P.sun(c, 1030, 84, 44, t);
  var cyc = (t % 8) / 6;
  seedling(c, 190, 500, 1.15, .06, t);
  seedling(c, 470, 500, 1.15, s >= 2 ? Math.min(1, .35 + cyc) : .55, t);
  L.plant(c, 860, 500, 1.1, t);
  ['싹 틔우기', '자라기', '꽃 피우고 열매 맺기'].forEach(function (n, i) { pill(c, n, [190, 470, 860][i], 716, s >= 2 ? '#ffd60a' : '#fff', 34); });
  if (s === 1) { ring(c, t, 190, 562, 70); }
  if (s >= 3) { c.fillStyle = 'rgba(8,12,20,.9)'; c.beginPath(); c.arc(330, 130, 68, 0, TAU); c.fill(); c.strokeStyle = '#ffd60a'; c.lineWidth = 5; c.stroke(); T(c, '?', 330, 160, '#ffd60a', 88); }
});
/* 기체 알갱이 */
function o2(c, x, y, r) { c.fillStyle = '#e5675a'; c.beginPath(); c.arc(x - r * .8, y, r, 0, TAU); c.fill(); c.beginPath(); c.arc(x + r * .8, y, r, 0, TAU); c.fill(); }
function co2(c, x, y, r) { [[-1.5, '#e5675a'], [1.5, '#e5675a'], [0, '#9aa3b2']].forEach(function (a) { c.fillStyle = a[1]; c.beginPath(); c.arc(x + a[0] * r, y, r, 0, TAU); c.fill(); }); }
concept('sc-c1', '#c1Cv', function (c, W, H, s, t, ok) {
  L.soilBg(c, 0, 640, W, 120);
  L.plant(c, 560, 650, 1.42, t);
  var i, f;
  if (s >= 1) { for (i = 0; i < 4; i++) { f = (t * .22 + i / 4) % 1; o2(c, 60 + f * 380, 250 + f * 190 + Math.sin(f * 9) * 8, 13); } arrow(c, 120, 200, 330, 306, '#ff9d8f', 9); pill(c, '들어가요: ' + (ok(1) ? '산소' : '?'), 210, 130, '#ff9d8f', 38); }
  if (s >= 2) { for (i = 0; i < 4; i++) { f = (t * .22 + i / 4) % 1; co2(c, 680 + f * 380, 440 - f * 190 + Math.sin(f * 9) * 8, 10); } arrow(c, 790, 306, 1000, 200, '#cfe0ff', 9); pill(c, '나와요: ' + (ok(2) ? '이산화 탄소' : '?'), 900, 130, '#cfe0ff', 38); }
  if (s >= 3) pill(c, '이 과정 = 호흡', 560, 716, '#7cf29a', 42);
});
function burst(c, x, y, r, t, col) { c.fillStyle = col; c.beginPath(); for (var i = 0; i < 24; i++) { var a = i / 24 * TAU + t * .25, q = i % 2 ? r * .72 : r; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q * .8); } c.fill(); }
function mito(c, x, y, k, t, hi) {
  c.save(); c.translate(x, y); c.scale(k, k); c.rotate(-.12);
  c.fillStyle = '#c9643a'; c.beginPath(); c.ellipse(0, 0, 150, 82, 0, 0, TAU); c.fill(); c.strokeStyle = hi ? '#ffd60a' : '#ffc9a6'; c.lineWidth = hi ? 9 : 6; c.stroke();
  c.fillStyle = '#f0a070'; c.beginPath(); c.ellipse(0, 0, 133, 66, 0, 0, TAU); c.fill();
  c.strokeStyle = '#a84a28'; c.lineWidth = 9; c.lineCap = 'round';
  for (var i = -4; i <= 4; i++) { var px = i * 27, h = 60 * Math.sqrt(1 - Math.pow(px / 140, 2)), d = i % 2 ? 1 : -1; c.beginPath(); c.moveTo(px, d * h); c.bezierCurveTo(px + 18, d * h * .5, px - 16, d * h * .2, px + 4, -d * h * .28); c.stroke(); }
  c.restore();
}
concept('sc-c2', '#c2Cv', function (c, W, H, s, t, ok) {
  /* 식물 세포 (일부) */
  bx(c, 40, 30, 1040, 420, 70, '#2f6b45', '#a9d98a', 12); bx(c, 62, 52, 996, 376, 54, '#3f8558', '#d6f0b8', 3);
  bx(c, 110, 100, 260, 210, 90, 'rgba(190,225,255,.22)', 'rgba(220,240,255,.5)', 3);
  [[180, 372], [920, 110], [960, 340]].forEach(function (p, i) { c.fillStyle = '#62b34a'; c.beginPath(); c.ellipse(p[0], p[1], 66, 36, i * .5 - .4, 0, TAU); c.fill(); c.strokeStyle = '#c9ee9a'; c.lineWidth = 3; c.stroke(); });
  mito(c, 590, 240, 1.45, t, s === 3);
  if (s >= 3) pill(c, '마이토콘드리아', 590, 410, '#ffd60a', 34);
  if (s >= 2) { burst(c, 880, 226, 118 + 6 * Math.sin(t * 3), t, '#ffd60a'); T(c, ok(4) ? '에너지' : '?', 880, 244, '#1c1c1e', 44, 'center', 900, 170); }
  /* 반응 */
  if (s >= 1) {
    var row = [[150, (ok(3) ? '포도당' : '?'), '#ffd60a'], [380, '산소', '#ff9d8f'], [720, '이산화 탄소', '#cfe0ff'], [965, '물', '#8fd0ff']];
    row.forEach(function (r, i) { var w = i === 2 ? 250 : 180; bx(c, r[0] - w / 2, 540, w, 120, 22, '#14253a', r[2], 4); T(c, r[1], r[0], 616, r[2], 38, 'center', 900, w - 20); });
    T(c, '+', 265, 616, '#fff', 54); T(c, '+', 892, 616, '#fff', 54);
    arrow(c, 490, 600, 578, 600, '#fff', 10);
    T(c, '양분을 분해', 530, 722, 'rgba(255,255,255,.75)', 30);
    var f = (t * .35) % 1; c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(200 + f * 330, 520 - Math.sin(f * 3.14) * 200, 13, 0, TAU); c.fill();
  }
});
concept('sc-c3', '#c3Cv', function (c, W, H, s, t, ok) {
  if (s === 2) {
    [[0, '#3f7fb8', '#a9cfe2', '낮'], [560, '#0d1430', '#27355e', '밤']].forEach(function (a) { c.fillStyle = P.lg(c, 0, 0, 0, 600, [[0, a[1]], [1, a[2]]]); c.fillRect(a[0], 0, 560, 600); });
    P.sun(c, 120, 110, 46, t); c.fillStyle = '#f2efd5'; c.beginPath(); c.arc(1000, 110, 44, 0, TAU); c.fill(); c.fillStyle = '#121a38'; c.beginPath(); c.arc(982, 98, 40, 0, TAU); c.fill();
    L.soilBg(c, 0, 560, W, 200);
    [280, 840].forEach(function (x, i) { L.plant(c, x, 560, 1.15, t); burst(c, x + 190, 420, 62 + 5 * Math.sin(t * 3), t, '#ffd60a'); T(c, '호흡', x + 190, 434, '#1c1c1e', 34, 'center', 900); pill(c, i ? '밤' : '낮', x - 160, 250, '#fff', 40); });
  } else if (s === 3) {
    sky(c, W, H, 560); P.sun(c, 130, 110, 50, t); L.plant(c, 560, 560, 1.3, t);
    var i, f;
    for (i = 0; i < 6; i++) { f = (t * .2 + i / 6) % 1; o2(c, 670 + f * 380, 330 - f * 120 + i % 2 * 30, 15); }
    for (i = 0; i < 1; i++) { f = (t * .2) % 1; o2(c, 180 + f * 260, 330 + f * 50, 8); }
    arrow(c, 760, 200, 1010, 140, '#ff9d8f', 16); arrow(c, 250, 420, 360, 440, '#ff9d8f', 5);
    pill(c, '광합성에서 나온 산소가 많아요', 850, 90, '#ffd60a', 32); pill(c, '호흡에 쓰는 산소는 적어요', 240, 500, '#fff', 30);
    pill(c, '둘 다 일어나요', 560, 716, '#7cf29a', 36);
  } else if (s >= 4) {
    var names = ['싹 틔우기', '자라기', '꽃 피우기', '무기 양분 흡수'];
    names.forEach(function (n, i) {
      var x = 24 + (i % 2) * 544, y = 20 + Math.floor(i / 2) * 366; bx(c, x, y, 528, 354, 22, '#132438', '#7e93ad', 3);
      c.save(); c.beginPath(); c.roundRect(x + 4, y + 4, 520, 346, 18); c.clip();
      L.soilBg(c, x, y + 190, 528, 164);
      if (i === 0) seedling(c, x + 264, y + 140, 1, .5 + .08 * Math.sin(t), t);
      else if (i === 1) seedling(c, x + 264, y + 208, .82, .75 + Math.min(.25, (t % 4) / 12), t);
      else if (i === 2) { c.strokeStyle = '#5f9a3c'; c.lineWidth = 12; c.beginPath(); c.moveTo(x + 264, y + 200); c.lineTo(x + 264, y + 130); c.stroke(); L.flower(c, x + 264, y + 130, 40 + 40 * Math.min(1, (t % 4) / 2)); }
      else { L.root(c, x + 264, y + 170, 160); for (var k = 0; k < 6; k++) { var f2 = (t * .3 + k / 6) % 1, side = k % 2 ? 1 : -1; c.fillStyle = '#8fd0ff'; c.fillRect(x + 264 + side * (210 - f2 * 170) - 8, y + 240 + (k % 3) * 34, 16, 16); } }
      c.restore();
      pill(c, n, x + 264, y + 46, '#ffd60a', 32);
    });
  } else {
    sky(c, W, H, 546); L.plant(c, 560, 546, 1.42, t);
    if (s >= 1) { [['꽃', 557, 76, 290, 90], ['잎', 422, 368, 180, 358], ['열매', 701, 236, 940, 242], ['줄기', 556, 468, 920, 458], ['뿌리', 560, 660, 250, 668]].forEach(function (p) { ring(c, t, p[1], p[2], 34); seg(c, p[1] + (p[3] > p[1] ? 36 : -36), p[2], p[3], p[4], '#ffd60a', 4); pill(c, p[0], p[3], p[4] + 10, '#ffd60a', 36); }); pill(c, (ok(5) ? '모든' : '?') + ' 살아 있는 세포', 850, 716, '#7cf29a', 38); }
  }
});

/* 표지: 흙 속에서 싹이 트는 모습 (값·화살표는 그리지 않음) */
COVER = function (c, W, H, t) {
  c.fillStyle = P.lg(c, 0, 0, 0, 600, [[0, '#14223f'], [.65, '#3d5a7c'], [1, '#d59a72']]); c.fillRect(0, 0, W, 600);
  L.soilBg(c, 0, 600, W, H - 600); c.fillStyle = '#3f6a34'; c.fillRect(0, 590, W, 14);
  var g = function (p) { return Math.min(1, p + ((t * .05) % 1) * .12); };
  seedling(c, 1070, 590, 1.05, .08, t);
  seedling(c, 1240, 590, 1.2, g(.4), t);
  seedling(c, 1440, 590, 1.4, g(.66), t);
  L.plant(c, 1684, 596, 1.3, t);
  seedling(c, 330, 600, .8, g(.3), t); seedling(c, 620, 600, .8, g(.55), t);
};
function endBg(c, w, h) { c.fillStyle = P.lg(c, 0, 0, 0, h, [[0, '#1d2f45'], [1, '#0b121c']]); c.fillRect(0, 0, w, h); }
END = [
  function (c, w, h, t) { endBg(c, w, h); mito(c, w * .36, h * .52, .9, t); burst(c, w * .79, h * .5, 74 + 5 * Math.sin(t * 3), t, '#ffd60a'); T(c, '에너지', w * .79, h * .5 + 12, '#1c1c1e', 32, 'center', 900); },
  function (c, w, h, t) { endBg(c, w, h); P.leaf(c, w * .34, h * .72, 180, 120, -.75, { shadow: true }); var f = (t * .25) % 1; o2(c, 20 + f * 150, 60 + f * 70, 13); co2(c, 310 + f * 140, 130 - f * 70, 10); arrow(c, 40, 100, 140, 146, '#ff9d8f', 8); arrow(c, 356, 146, 456, 100, '#cfe0ff', 8); T(c, '산소', 90, h - 30, '#ff9d8f', 34); T(c, '이산화 탄소', w - 120, h - 30, '#cfe0ff', 30); },
  function (c, w, h, t) { c.fillStyle = '#5f97c4'; c.fillRect(0, 0, w / 2, h); c.fillStyle = '#17213f'; c.fillRect(w / 2, 0, w / 2, h); P.sun(c, 50, 50, 24, t); c.fillStyle = '#f2efd5'; c.beginPath(); c.arc(w - 50, 50, 22, 0, TAU); c.fill(); L.soilBg(c, 0, 218, w, h - 218); L.plant(c, w / 2, 218, .55, t); T(c, '낮', 60, 180, '#fff', 36); T(c, '밤', w - 60, 180, '#fff', 36); }
];
}catch(e){console.error(e)}
runScenes();
