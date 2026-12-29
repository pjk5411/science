/* 식물과 에너지 1차시 「식물이 양분을 만드는 일」 · 장면 그림과 실험 연결
   실험: pl1-core.js 의 PL1.createWillow · createCO2 · createLeaf. 그림 도구도 PL1.
   과학 약속: 빛은 물질(알갱이)로 그리지 않고 빛줄기로만 그린다. 정답 이름표는 번호 빈칸이 열린 뒤에 나온다.
   표지에는 기체 이름·화살표·결과를 그리지 않는다.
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
bindLab('sc-willow','#wiCv','#wiLog','#wiRe',function(){return PL1.createWillow()});
bindLab('sc-co2','#coCv','#coLog','#coRe',function(){return PL1.createCO2()});
bindLab('sc-leaf','#lfCv','#lfLog','#lfRe',function(){return PL1.createLeaf()});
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



var P = PL1, T = P.T, bx = P.box;
function ball(c, x, y, r, a, b) { var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
/* 분자 모형: 같은 분자의 원자는 맞닿게 */
function co2(c, x, y, r) { ball(c, x - r * 1.5, y, r * .95, '#ff9a8a', '#a8231a'); ball(c, x + r * 1.5, y, r * .95, '#ff9a8a', '#a8231a'); ball(c, x, y, r, '#b9c0ca', '#2c323c'); }
function o2(c, x, y, r) { ball(c, x - r * .8, y, r, '#ff9a8a', '#a8231a'); ball(c, x + r * .8, y, r, '#ff9a8a', '#a8231a'); }
function water(c, x, y, r) { P.drop(c, x, y, r, '#5fb4ff'); c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.arc(x - r * .35, y - r * .1, r * .22, 0, TAU); c.fill(); }
/* 포도당(육각 고리 모형)과 녹말(여럿이 이어짐) */
function hex(c, x, y, r, rot) { c.beginPath(); for (var i = 0; i < 6; i++) { var a = (rot || 0) + i * TAU / 6; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); c.fillStyle = P.lg(c, x - r, y - r, x + r, y + r, [[0, '#fff0b0'], [1, '#e0a017']]); c.fill(); c.strokeStyle = '#7a5300'; c.lineWidth = Math.max(1.5, r * .12); c.stroke(); }
function starch(c, x, y, r, n) { for (var i = 0; i < n; i++) { var hx = x + (i - (n - 1) / 2) * r * 1.85, hy = y + (i % 2 ? r * .55 : -r * .55); hex(c, hx, hy, r, Math.PI / 6); } }
function chloro(c, x, y, w, h, t, glow) {
  if (glow) { var g = c.createRadialGradient(x, y, h * .3, x, y, w * .75); g.addColorStop(0, 'rgba(255,240,140,.45)'); g.addColorStop(1, 'rgba(255,240,140,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, w * .75, 0, TAU); c.fill(); }
  c.fillStyle = P.lg(c, x, y - h / 2, x, y + h / 2, [[0, '#8fd46a'], [1, '#2d7a2c']]); c.beginPath(); c.ellipse(x, y, w / 2, h / 2, 0, 0, TAU); c.fill(); c.strokeStyle = '#d8f7b5'; c.lineWidth = Math.max(2, w * .012); c.stroke();
  c.lineWidth = Math.max(1, w * .006); c.strokeStyle = 'rgba(216,247,181,.55)'; c.beginPath(); c.ellipse(x, y, w * .46, h * .44, 0, 0, TAU); c.stroke();
  /* 납작한 주머니가 겹겹이 쌓인 모습 */
  [[-.27, -.04], [-.04, .1], [.2, -.08], [.05, -.22], [-.14, .23], [.28, .15]].forEach(function (p, i) {
    var sx = x + p[0] * w, sy = y + p[1] * h; if (i) { c.strokeStyle = 'rgba(20,80,25,.55)'; c.lineWidth = w * .008; c.beginPath(); c.moveTo(x - .27 * w, y - .04 * h); c.lineTo(sx, sy); c.stroke(); }
    for (var k = 2; k >= -2; k--) { c.fillStyle = k % 2 ? '#1d5f24' : '#245f20'; c.beginPath(); c.ellipse(sx, sy + k * h * .037, w * .072, h * .028, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(190,240,150,.6)'; c.lineWidth = 1.2; c.stroke(); }
  });
}
/* 잎살 세포: 투명한 세포 안에 초록 알갱이 */
function cells(c, x, y, R, t, hi) {
  c.save(); c.beginPath(); c.arc(x, y, R, 0, TAU); c.clip(); c.fillStyle = '#163226'; c.fillRect(x - R, y - R, 2 * R, 2 * R);
  var r = P.rnd(9);
  [[-100, -95], [6, -112], [110, -80], [-112, 22], [-4, -2], [108, 34], [-72, 128], [46, 116], [148, 128], [-190, -40]].forEach(function (p, n) {
    var cx = x + p[0], cy = y + p[1];
    bx(c, cx - 48, cy - 56, 98, 112, 36, 'rgba(190,240,175,.22)', '#bfe8a8', 4);
    for (var i = 0; i < 9; i++) {
      var a = i / 9 * TAU + n, px = cx + 1 + Math.cos(a) * 32, py = cy + Math.sin(a) * 39;
      c.fillStyle = '#4fae3e'; c.beginPath(); c.ellipse(px, py, 12, 8, a + 1.57, 0, TAU); c.fill(); c.strokeStyle = '#c4efa0'; c.lineWidth = 1.2; c.stroke();
      if (hi && i % 3 === 0 && (n === 4 || n === 1)) { c.strokeStyle = '#ffd60a'; c.lineWidth = 3; c.globalAlpha = pulse(t); c.beginPath(); c.arc(px, py, 17, 0, TAU); c.stroke(); c.globalAlpha = 1; }
    }
  });
  c.restore(); c.strokeStyle = '#dfeee6'; c.lineWidth = 5; c.beginPath(); c.arc(x, y, R, 0, TAU); c.stroke();
}
function lightBeams(c, x, y, tx, ty, t, n) { c.save(); c.lineCap = 'round'; for (var i = 0; i < n; i++) { var off = (i - (n - 1) / 2) * 44, x2 = tx + off, y2 = ty - off * .5; c.strokeStyle = 'rgba(255,226,110,.8)'; c.lineWidth = 7; c.setLineDash([30, 20]); c.lineDashOffset = -t * 70; c.beginPath(); c.moveTo(x + off * .4, y - off * .3); c.lineTo(x2, y2); c.stroke(); } c.restore(); }
function flow(c, pts, t, k, fn) { for (var i = 0; i < k; i++) { var f = (t * .16 + i / k) % 1, a = pts[0], m = pts[1], b = pts[2], u = 1 - f; fn(u * u * a[0] + 2 * u * f * m[0] + f * f * b[0], u * u * a[1] + 2 * u * f * m[1] + f * f * b[1], f); } }

/* 도입: 먹이 그릇(동물)과 물뿌리개·화분(식물). 3단계에 화분 쪽에 물음표 */
function bowl(c, x, y) {
  c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(x, y + 96, 200, 24, 0, 0, TAU); c.fill();
  c.fillStyle = P.lg(c, x - 190, 0, x + 190, 0, [[0, '#2b5f8f'], [.35, '#74b4e8'], [.65, '#3f7fb5'], [1, '#1e4468']]); c.beginPath(); c.moveTo(x - 150, y - 6); c.quadraticCurveTo(x, y + 30, x + 150, y - 6); c.lineTo(x + 190, y + 92); c.quadraticCurveTo(x, y + 128, x - 190, y + 92); c.closePath(); c.fill();
  c.fillStyle = '#244d73'; c.beginPath(); c.ellipse(x, y - 4, 152, 40, 0, 0, TAU); c.fill(); c.strokeStyle = '#bfe0ff'; c.lineWidth = 5; c.stroke();
  var r = P.rnd(4); for (var i = 0; i < 70; i++) { var a = r() * TAU, d = Math.sqrt(r()), px = x + Math.cos(a) * d * 120, py = y - 8 + Math.sin(a) * d * 24 - (1 - d) * 34; ball(c, px, py, 13 + r() * 4, '#e0a868', '#7a4a22'); }
}
concept('sc-look', '#lkCv', function (c, W, H, s, t) {
  c.fillStyle = P.lg(c, 0, 0, 0, H, [[0, '#274b6d'], [1, '#12233a']]); c.fillRect(0, 0, W, H);
  c.fillStyle = P.lg(c, 0, 620, 0, H, [[0, '#b9895a'], [.12, '#8a6038'], [1, '#4a321f']]); c.fillRect(0, 620, W, H - 620);
  P.sun(c, 1010, 100, 46, t);
  seg(c, 520, 60, 520, 600, 'rgba(255,255,255,.18)', 4, [14, 12]);
  bowl(c, 270, 512); pill(c, '먹이를 먹어요', 270, 706, '#ffd60a', 38);
  plant(c, 800, 466, 1.15, t, 8); pot(c, 800, 490, 220, 140);
  P.wcan(c, 1010, 372, .8); for (var i = 0; i < 6; i++) { var f = (t * .9 + i / 6) % 1; P.drop(c, 908 - f * 40 + (i % 3) * 8, 362 + f * 108, 6); }
  pill(c, '물만 줬어요', 800, 706, '#9fd3ff', 38);
  if (s === 1) ring(c, t, 270, 540, 215);
  if (s === 2) ring(c, t, 800, 410, 265);
  if (s >= 3) { c.fillStyle = 'rgba(8,12,20,.9)'; c.beginPath(); c.arc(620, 170, 70, 0, TAU); c.fill(); c.strokeStyle = '#ffd60a'; c.lineWidth = 5; c.stroke(); T(c, '?', 620, 200, '#ffd60a', 90); }
});
concept('sc-c1', '#c1Cv', function (c, W, H, s, t, ok) {
  var dim = function (k) { return !s || s === k ? 1 : .5; };
  P.sun(c, 96, 92, 44, t);
  if (s >= 3) { c.globalAlpha = dim(3); lightBeams(c, 140, 130, 250, 330, t, 3); c.globalAlpha = 1; pill(c, ok(3) ? '빛에너지' : '?', 290, 120, '#ffd60a', 38); }
  P.leaf(c, 70, 700, 540, 360, -.72, { shadow: true });
  /* 확대 */
  seg(c, 350, 440, 560, 92, 'rgba(255,255,255,.45)', 3, [10, 8]); seg(c, 350, 440, 700, 414, 'rgba(255,255,255,.45)', 3, [10, 8]);
  c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.arc(350, 440, 26, 0, TAU); c.stroke();
  cells(c, 700, 222, 192, t, s === 1);
  seg(c, 700, 222, 745, 480, 'rgba(255,255,255,.45)', 3, [10, 8]); seg(c, 700, 222, 1035, 480, 'rgba(255,255,255,.45)', 3, [10, 8]);
  chloro(c, 890, 560, 390, 240, t, s === 1);
  if (s === 1) ring(c, t, 890, 560, 205);
  pill(c, ok(1) ? '엽록체' : '?', 890, 728, '#7cf29a', 40);
  T(c, '잎', 112, 724, '#fff', 34); T(c, '잎 속 세포', 960, 92, '#fff', 30);
  if (s >= 2) {
    c.globalAlpha = dim(2);
    flow(c, [[38, 748], [130, 640], [300, 500]], t, 4, function (x, y) { water(c, x, y, 13); });
    flow(c, [[640, 450], [520, 540], [400, 520]], t, 4, function (x, y) { co2(c, x, y, 13); });
    c.globalAlpha = 1; pill(c, '물', 236, 668, '#9fd3ff', 36); pill(c, ok(2) ? '이산화 탄소' : '?', 556, 650, '#fff', 36); T(c, '기공으로', 556, 694, '#cfd8e3', 26);
  }
});
concept('sc-c2', '#c2Cv', function (c, W, H, s, t, ok) {
  P.sun(c, 96, 90, 42, t); lightBeams(c, 140, 128, 390, 290, t, 3);
  chloro(c, 540, 350, 640, 420, t, false);
  flow(c, [[20, 300], [130, 390], [290, 360]], t, 3, function (x, y) { co2(c, x, y, 17); });
  flow(c, [[40, 660], [150, 520], [310, 440]], t, 3, function (x, y) { water(c, x, y, 16); });
  pill(c, '이산화 탄소', 130, 250, '#fff', 34); if (s < 4) pill(c, '물', 98, 690, '#9fd3ff', 36); pill(c, '빛에너지', 250, 70, '#ffd60a', 34); T(c, '엽록체', 540, 180, '#eaffd8', 34);
  if (s >= 1) { if (s < 2) { for (var i = 0; i < 4; i++) hex(c, 480 + (i % 2) * 120, 290 + Math.floor(i / 2) * 110 + Math.sin(t * 2 + i) * 6, 40); ring(c, t, 540, 345, 130); } pill(c, ok(4) ? '포도당' : '?', 540, s < 2 ? 510 : 300, '#ffd60a', 40); }
  if (s >= 2) { starch(c, 540, 420, 30, 7); if (s === 2) ring(c, t, 540, 420, 200); pill(c, '녹말', 540, 510, '#ffe9a8', 36); if (ok(4)) seg(c, 540, 322, 540, 366, '#ffd60a', 6); }
  if (s >= 3) { flow(c, [[800, 300], [940, 210], [1070, 190]], t, 3, function (x, y) { o2(c, x, y, 18); }); pill(c, ok(5) ? '산소' : '?', 990, 290, '#ff9d8f', 40); }
  if (s >= 4) { bx(c, 36, 594, 1048, 140, 22, 'rgba(8,14,22,.95)', '#ffd60a', 3); T(c, '빛에너지', 470, 638, '#ffd60a', 32); T(c, '이산화 탄소 + 물', 230, 696, '#fff', 40); seg(c, 396, 684, 540, 684, '#ffd60a', 7); seg(c, 522, 672, 542, 684, '#ffd60a', 7); seg(c, 522, 696, 542, 684, '#ffd60a', 7); T(c, ok(4) && ok(5) ? '포도당 + 산소' : '? + ?', 720, 696, '#fff', 40); T(c, '광합성', 965, 680, '#7cf29a', 44); }
});

/* 표지: 햇빛 드는 창가의 화분 (무엇을 쓰고 만드는지는 그리지 않음) */
function pot(c, x, y, w, h) { c.fillStyle = P.lg(c, x - w / 2, 0, x + w / 2, 0, [[0, '#7a3520'], [.35, '#d8774c'], [.6, '#b85a36'], [1, '#63291a']]); c.beginPath(); c.moveTo(x - w * .46, y); c.lineTo(x + w * .46, y); c.lineTo(x + w * .34, y + h); c.quadraticCurveTo(x, y + h + 12, x - w * .34, y + h); c.closePath(); c.fill(); bx(c, x - w / 2, y - 24, w, 30, 7, P.lg(c, x - w / 2, 0, x + w / 2, 0, [[0, '#8a3d25'], [.35, '#e58a5e'], [1, '#722f1e']])); c.fillStyle = '#35241a'; c.beginPath(); c.ellipse(x, y - 22, w * .43, 9, 0, 0, TAU); c.fill(); }
function plant(c, x, y, k, t, seed) {
  var r = P.rnd(seed), i;
  for (i = 0; i < 11; i++) {
    var a = -Math.PI / 2 + (i - 5) * .24 + (r() - .5) * .2, d = (60 + r() * 190) * k, sway = Math.sin(t * .9 + i + seed) * .045;
    var bxx = x + Math.cos(a + sway) * d * .75, byy = y + Math.sin(a + sway) * d;
    c.strokeStyle = '#4f8a34'; c.lineWidth = 6 * k; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + (bxx - x) * .25, y + (byy - y) * .75, bxx, byy); c.stroke();
    P.leaf(c, bxx, byy, (105 + r() * 55) * k, (68 + r() * 30) * k, a + (a + Math.PI / 2) * .65 + sway, { shadow: true });
  }
}
COVER = function (c, W, H, t) {
  c.fillStyle = P.lg(c, 0, 0, 0, H, [[0, '#2f6ea8'], [.62, '#9cc9e6'], [.7, '#d8e8ee'], [1, '#d8e8ee']]); c.fillRect(0, 0, W, H);
  P.sun(c, 1690, 190, 74, t);
  var i; for (i = 0; i < 4; i++) { var cx = ((i * 560 + t * 9) % 2300) - 180, cy = 130 + (i % 3) * 90; c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); [[0, 0, 46], [52, -18, 56], [112, 0, 42], [56, 14, 50]].forEach(function (p) { c.moveTo(cx + p[0] + p[2], cy + p[1]); c.arc(cx + p[0], cy + p[1], p[2], 0, TAU); }); c.fill(); }
  c.fillStyle = P.lg(c, 0, 560, 0, 730, [[0, '#7fae7a'], [1, '#4f7f52']]); c.beginPath(); c.moveTo(0, 730); c.lineTo(0, 640); for (i = 0; i <= 12; i++) c.quadraticCurveTo(i * 170 - 85, 560 + (i * 53) % 70, i * 170, 630 + (i * 29) % 40); c.lineTo(W, 730); c.fill();
  c.fillStyle = 'rgba(6,16,30,.5)'; c.fillRect(0, 0, W, H);
  c.fillStyle = P.lg(c, 0, 0, W, 0, [[0, 'rgba(4,10,20,.55)'], [.55, 'rgba(4,10,20,0)']]); c.fillRect(0, 0, W, H);
  [1010, 1868].forEach(function (x) { bx(c, x, 0, 26, 700, 0, P.lg(c, x, 0, x + 26, 0, [[0, '#d9cdb8'], [1, '#a89a82']])); });
  bx(c, 1010, 40, 884, 20, 0, '#c9bca5');
  c.fillStyle = 'rgba(255,240,170,.08)'; c.beginPath(); c.moveTo(1640, 190); c.lineTo(1760, 260); c.lineTo(1420, 700); c.lineTo(1050, 700); c.fill();
  c.fillStyle = P.lg(c, 0, 690, 0, 760, [[0, '#c99b6a'], [1, '#7a5433']]); c.fillRect(0, 690, W, 60); c.fillStyle = '#4a321f'; c.fillRect(0, 750, W, H - 750);
  plant(c, 1230, 590, .95, t, 3); pot(c, 1230, 612, 190, 90);
  plant(c, 1520, 530, 1.3, t, 8); pot(c, 1520, 552, 250, 150);
  plant(c, 1760, 610, .72, t, 21); pot(c, 1760, 630, 150, 74);
  P.wcan(c, 850, 640, 1.25);
  for (i = 0; i < 7; i++) { var f = (t * .9 + i / 7) % 1; P.drop(c, 692 - f * 30 + (i % 3) * 8, 612 + f * 74, 6); }
  plant(c, 660, 668, .42, t, 5); pot(c, 660, 690 - 8, 110, 40);
};
function endBg(c, w, h) { var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1d2f45'); g.addColorStop(1, '#0b121c'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
END = [
  function (c, w, h, t) { endBg(c, w, h); var x = w / 2; P.sun(c, 62, 56, 26, t); lightBeams(c, 92, 78, x - 20, 126, t, 2); P.leaf(c, x - 130, 196, 230, 150, -.25, {}); co2(c, 66 + Math.sin(t * 2) * 12, 190, 15); water(c, w - 70, 168 + Math.sin(t * 2.4) * 10, 17); T(c, '이산화 탄소', 116, 244, '#fff', 28); T(c, '물', w - 70, 244, '#9fd3ff', 28); T(c, '+ 빛에너지', x, 285, '#ffd60a', 32); },
  function (c, w, h, t) { endBg(c, w, h); hex(c, 96, 112, 42, t * .4); T(c, '포도당', 96, 196, '#ffd60a', 30); seg(c, 156, 112, 202, 112, '#fff', 6); seg(c, 188, 101, 204, 112, '#fff', 6); seg(c, 188, 123, 204, 112, '#fff', 6); starch(c, 278, 112, 17, 5); T(c, '녹말', 278, 196, '#ffe9a8', 30); o2(c, 428, 112 - Math.sin(t * 2) * 14, 22); T(c, '산소', 428, 196, '#ff9d8f', 30); T(c, '양분과 산소', w / 2, 285, '#ffd60a', 32); },
  function (c, w, h, t) { endBg(c, w, h); chloro(c, w / 2, 122, 370, 210, t, true); T(c, '엽록체', w / 2, 285, '#7cf29a', 34); }
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(2,function(c,w,h,t){var k=EndFx.k(t,6,0.9);if(k===0){EndFx.ring(c,0.295*w,0.376*h,0.063*w,t)}if(k===1){EndFx.ring(c,0.468*w,0.474*h,0.063*w,t)}if(k===2){EndFx.ring(c,0.536*w,0.244*h,0.063*w,t)}if(k===3){EndFx.ring(c,0.648*w,0.348*h,0.063*w,t)}if(k===4){EndFx.ring(c,0.707*w,0.505*h,0.063*w,t)}if(k===5){EndFx.ring(c,0.395*w,0.564*h,0.063*w,t)}});
